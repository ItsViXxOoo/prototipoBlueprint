import { canInScope, money, validateCheckout, type CashMovementKind, type Customer, type Role, type Sale, type State } from "./domain";

const nowIso = (at?: string) => at ?? new Date().toISOString();
const nextId = (items: { id: number }[]) => Math.max(0, ...items.map((item) => item.id)) + 1;
const businessDate = (at: string) => new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Santiago", year: "numeric", month: "2-digit", day: "2-digit",
}).format(new Date(at));

export function customerBalance(customer: Customer) {
  return customer.entries.reduce((total, entry) => total +
    (entry.kind === "charge" || entry.kind === "cash_return" ? entry.amount : -entry.amount), 0);
}

function addCustomerEntry(customer: Customer, kind: Customer["entries"][number]["kind"], amount: number, note: string, at: string, saleId?: string) {
  customer.entries.push({ id: nextId(customer.entries), at, kind, amount, note, saleId });
  customer.debt = customerBalance(customer);
}

function addMovement(state: State, branch: string, kind: CashMovementKind, amount: number, note: string, at: string, operator: Role, saleId?: string, customerId?: number) {
  const turnId = state.branches[branch].turnId;
  if (!turnId) throw new Error("Abre una caja antes de registrar dinero.");
  state.cashMovements.unshift({ id: nextId(state.cashMovements), branch, turnId, at, kind, operator, amount, note, saleId, customerId });
  state.branches[branch].movements.unshift(`${note} · ${money(Math.abs(amount))}`);
  if (["sale_cash", "credit_payment", "refund_cash", "income", "expense", "personal_withdrawal"].includes(kind))
    state.branches[branch].cash += amount;
  if (["sale_card", "refund_card"].includes(kind)) state.branches[branch].card += amount;
}

export function openCashTurn(state: State, branch: string, operator: Role, fund: number, at?: string) {
  const b = state.branches[branch];
  if (!b || !canInScope(state, operator, "cash", branch)) throw new Error("No tienes acceso a esta caja.");
  if (b.open) throw new Error("La caja ya está abierta.");
  if (!Number.isInteger(fund) || fund < 0) throw new Error("Ingresa un fondo válido.");
  const time = nowIso(at);
  const turn = { id: nextId(state.cashTurns), branch, operator, openedAt: time, openingFund: fund };
  state.cashTurns.unshift(turn);
  b.open = true;
  b.turnId = turn.id;
  b.fund = fund;
  b.cash = 0;
  b.card = 0;
  b.counted = null;
  addMovement(state, branch, "opening", fund, "Apertura de caja", time, operator);
  return turn;
}

export function closeCashTurn(state: State, branch: string, operator: Role, counted: number, reason = "", at?: string) {
  const b = state.branches[branch];
  if (!b || !canInScope(state, operator, "cash", branch) || !b.open) throw new Error("No hay una caja abierta autorizada.");
  if (!Number.isInteger(counted) || counted < 0) throw new Error("Ingresa un arqueo válido.");
  const expected = b.fund + b.cash;
  if (counted !== expected && reason.trim().length < 5) throw new Error("Explica la diferencia antes de cerrar.");
  const time = nowIso(at);
  const turn = state.cashTurns.find((item) => item.id === b.turnId && item.branch === branch);
  if (!turn) throw new Error("No se encontró el turno activo.");
  turn.closedAt = time;
  turn.expectedAtClose = expected;
  turn.counted = counted;
  addMovement(state, branch, "closing", counted - expected, `Cierre de caja${reason ? ` · ${reason}` : ""}`, time, operator);
  b.open = false;
  b.counted = counted;
  return { expected, difference: counted - expected, turn };
}

export function recordCashOperation(state: State, branch: string, operator: Role, kind: "income" | "expense" | "personal_withdrawal", amount: number, reason: string, at?: string) {
  const b = state.branches[branch];
  if (!b || !b.open || !canInScope(state, operator, "cash", branch) || operator === "cashier") throw new Error("Necesitas autorización y una caja abierta.");
  if (!Number.isInteger(amount) || amount <= 0 || reason.trim().length < 5) throw new Error("Ingresa un monto y motivo válidos.");
  const signed = kind === "income" ? amount : -amount;
  if (signed < 0 && b.fund + b.cash < amount) throw new Error("No hay efectivo suficiente.");
  addMovement(state, branch, kind, signed, reason, nowIso(at), operator);
}

export function recordRejectedPayment(state: State, branch: string, method: string, amount: number, at?: string) {
  if (!state.branches[branch]) throw new Error("Sucursal inválida.");
  state.paymentAttempts.unshift({ id: nextId(state.paymentAttempts), branch, at: nowIso(at), method, amount, status: "rejected" });
}

export interface CheckoutInput {
  branch: string;
  operator: Role;
  cart: Record<number, number>;
  method: string;
  received: number;
  customerId?: number;
  discountPercent?: number;
  at?: string;
}

export function confirmSale(state: State, input: CheckoutInput): Sale {
  const { branch, operator, cart, method, received } = input;
  if (!["Efectivo", "Tarjeta", "Mixto", "Fiado"].includes(method)) throw new Error("Selecciona un medio de pago válido.");
  const b = state.branches[branch];
  if (!b || !b.open || !canInScope(state, operator, "sale", branch)) throw new Error("La caja debe estar abierta y autorizada.");
  const customer = state.customers.find((item) => item.id === input.customerId && item.branch === branch);
  const discountAuthorization = state.requests.find((r) => r.branch === branch && r.by === operator && r.type === "descuento" && r.status === "Aprobada");
  const creditAuthorization = state.requests.find((r) => r.branch === branch && r.by === operator && r.type === "fiado" && r.status === "Aprobada");
  if (input.discountPercent && !canInScope(state, operator, "approve", branch) && !discountAuthorization) throw new Error("El descuento requiere autorización.");
  if (method === "Fiado" && (!customer || (!canInScope(state, operator, "credit", branch) && !creditAuthorization))) throw new Error("El fiado requiere cliente y autorización.");
  const validation = validateCheckout(b.products, cart, method, received, customer ? customer.limit - customerBalance(customer) : 0, input.discountPercent ?? 0);
  if (validation) throw new Error(validation);
  const time = nowIso(input.at);
  const items = Object.entries(cart).filter(([, qty]) => qty > 0).map(([id, qty]) => ({ id: Number(id), qty, price: b.products.find((p) => p.id === Number(id))!.price }));
  const subtotal = items.reduce((sum, item) => sum + item.qty * item.price, 0);
  const total = Math.round(subtotal * (1 - (input.discountPercent ?? 0) / 100));
  const cashPaid = method === "Efectivo" ? total : method === "Mixto" ? received : 0;
  const cardPaid = method === "Tarjeta" ? total : method === "Mixto" ? total - received : 0;
  const sale: Sale = {
    id: `V-${new Date(time).getTime().toString().slice(-6)}-${state.sales.length + 1}`, branch, cashier: operator,
    total, method, time: new Date(time).toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit", timeZone: "America/Santiago" }),
    createdAt: time, turnId: b.turnId, items, cashPaid, cardPaid, creditPaid: 0,
    discount: subtotal - total, status: "Completada", commercialStatus: "completed",
    paymentStatus: method === "Fiado" ? "pending" : "confirmed", documentStatus: "simulated",
    refundedItems: {}, refundedTotal: 0, refundedCash: 0, refundedCard: 0, customerId: method === "Fiado" ? customer?.id : undefined,
  };
  state.sales.unshift(sale);
  items.forEach((item) => { b.products.find((p) => p.id === item.id)!.stock -= item.qty; });
  if (cashPaid) addMovement(state, branch, "sale_cash", cashPaid, `Venta ${sale.id} · efectivo`, time, operator, sale.id);
  if (cardPaid) addMovement(state, branch, "sale_card", cardPaid, `Venta ${sale.id} · tarjeta simulada`, time, operator, sale.id);
  if (method === "Fiado" && customer) addCustomerEntry(customer, "charge", total, `Fiado ${sale.id}`, time, sale.id);
  if (input.discountPercent && discountAuthorization) discountAuthorization.status = "Utilizada";
  if (method === "Fiado" && creditAuthorization) creditAuthorization.status = "Utilizada";
  return sale;
}

export function recordCustomerPayment(state: State, branch: string, customerId: number, amount: number, operator: Role, at?: string) {
  const customer = state.customers.find((item) => item.id === customerId && item.branch === branch);
  const b = state.branches[branch];
  if (!customer || !b?.open || !canInScope(state, operator, "sale", branch)) throw new Error("Necesitas un cliente y una caja abierta autorizada.");
  if (!Number.isInteger(amount) || amount <= 0 || amount > customerBalance(customer)) throw new Error("El abono debe ser positivo y no superar la deuda.");
  const time = nowIso(at);
  let remaining = amount;
  const legacyCharge = customer.entries.filter((entry) => !entry.saleId).reduce((sum, entry) => sum + (entry.kind === "charge" ? entry.amount : entry.kind === "payment" ? -entry.amount : 0), 0);
  if (legacyCharge > 0) {
    const paid = Math.min(remaining, legacyCharge);
    addCustomerEntry(customer, "payment", paid, "Abono a saldo inicial", time);
    remaining -= paid;
  }
  const creditSales = state.sales.filter((sale) => sale.customerId === customerId && sale.commercialStatus !== "voided").sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  for (const sale of creditSales) {
    if (!remaining) break;
    const due = sale.total - sale.refundedTotal - (sale.creditPaid ?? 0);
    if (due <= 0) continue;
    const paid = Math.min(remaining, due);
    sale.creditPaid = (sale.creditPaid ?? 0) + paid;
    sale.paymentStatus = sale.creditPaid >= sale.total - sale.refundedTotal ? "confirmed" : "pending";
    addCustomerEntry(customer, "payment", paid, `Abono a ${sale.id}`, time, sale.id);
    remaining -= paid;
  }
  if (remaining) throw new Error("No se pudo asignar el abono a las deudas pendientes.");
  addMovement(state, branch, "credit_payment", amount, `Abono de ${customer.name}`, time, operator, undefined, customerId);
  return customerBalance(customer);
}

export function adjustSale(state: State, branch: string, saleId: string, action: "refund" | "void", quantities: Record<number, number>, operator: Role, at?: string) {
  if (!canInScope(state, operator, "approve", branch)) throw new Error("No puedes autorizar esta corrección.");
  const sale = state.sales.find((item) => item.id === saleId && item.branch === branch);
  const b = state.branches[branch];
  if (!sale || !b?.open || !sale.items.length || sale.commercialStatus === "voided" || sale.commercialStatus === "refunded") throw new Error("La venta no admite esta corrección.");
  if (action === "void" && (sale.turnId !== b.turnId || sale.refundedTotal > 0)) throw new Error("Solo puedes anular una venta completa del turno activo.");
  if (Object.keys(quantities).some((id) => !sale.items.some((item) => item.id === Number(id)))) throw new Error("Producto ajeno a la venta.");
  const selected = sale.items.map((item) => ({ ...item, returning: quantities[item.id] ?? 0 }));
  if (selected.some((item) => !Number.isInteger(item.returning) || item.returning < 0 || item.returning > item.qty - (sale.refundedItems[item.id] ?? 0)) || selected.every((item) => !item.returning)) throw new Error("Revisa las cantidades a devolver.");
  const allRemaining = selected.every((item) => item.returning === item.qty - (sale.refundedItems[item.id] ?? 0));
  if (action === "void" && !allRemaining) throw new Error("La anulación debe revertir toda la venta.");
  const originalGross = sale.items.reduce((sum, item) => sum + item.qty * item.price, 0);
  const returnedGross = selected.reduce((sum, item) => sum + item.returning * item.price, 0);
  const amount = allRemaining ? sale.total - sale.refundedTotal : Math.round(sale.total * returnedGross / originalGross);
  const cashAmount = sale.method === "Fiado" ? 0 : allRemaining ? (sale.cashPaid ?? 0) - sale.refundedCash : Math.min((sale.cashPaid ?? 0) - sale.refundedCash, Math.round(amount * (sale.cashPaid ?? 0) / sale.total));
  const cardAmount = sale.method === "Fiado" ? 0 : amount - cashAmount;
  const creditDue = sale.method === "Fiado" ? Math.max(0, sale.total - sale.refundedTotal - (sale.creditPaid ?? 0)) : 0;
  const creditReversal = Math.min(amount, creditDue);
  const creditCashBack = sale.method === "Fiado" ? amount - creditReversal : 0;
  if (b.fund + b.cash < cashAmount + creditCashBack) throw new Error("La caja no tiene efectivo suficiente para devolver este monto.");
  const time = nowIso(at);
  selected.forEach((item) => {
    if (!item.returning) return;
    const product = b.products.find((p) => p.id === item.id);
    if (!product) throw new Error("Falta un producto de la venta en esta sucursal.");
    product.stock += item.returning;
    sale.refundedItems[item.id] = (sale.refundedItems[item.id] ?? 0) + item.returning;
  });
  sale.refundedTotal += amount;
  sale.refundedCash += cashAmount;
  sale.refundedCard += cardAmount;
  state.saleAdjustments.unshift({ id: nextId(state.saleAdjustments), saleId, branch, at: time, action, amount, items: Object.fromEntries(selected.filter((item) => item.returning).map((item) => [item.id, item.returning])), operator });
  sale.commercialStatus = action === "void" ? "voided" : allRemaining ? "refunded" : "partially_refunded";
  sale.status = action === "void" ? "Anulada" : allRemaining ? "Devuelta" : "Devolución parcial";
  sale.documentStatus = action === "void" ? "voided" : "adjustment_simulated";
  sale.paymentStatus = action === "void" ? "voided" : allRemaining ? "refunded" : "partially_refunded";
  if (cashAmount) addMovement(state, branch, "refund_cash", -cashAmount, `${sale.status} ${sale.id} · efectivo`, time, operator, sale.id);
  if (cardAmount) addMovement(state, branch, "refund_card", -cardAmount, `${sale.status} ${sale.id} · tarjeta simulada`, time, operator, sale.id);
  if (sale.customerId) {
    const customer = state.customers.find((item) => item.id === sale.customerId)!;
    if (creditReversal) addCustomerEntry(customer, "refund", creditReversal, `${sale.status} ${sale.id}`, time, sale.id);
    if (creditCashBack) {
      addCustomerEntry(customer, "refund", creditCashBack, `${sale.status} ${sale.id}`, time, sale.id);
      addCustomerEntry(customer, "cash_return", creditCashBack, `Efectivo devuelto por ${sale.id}`, time, sale.id);
      sale.creditPaid = Math.max(0, (sale.creditPaid ?? 0) - creditCashBack);
      addMovement(state, branch, "refund_cash", -creditCashBack, `Devolución de abono ${sale.id}`, time, operator, sale.id, customer.id);
    }
    sale.paymentStatus = action === "void" ? "voided" : allRemaining ? (creditCashBack > 0 ? "refunded" : "voided") : creditCashBack > 0 ? "partially_refunded" : sale.total - sale.refundedTotal - (sale.creditPaid ?? 0) > 0 ? "pending" : "confirmed";
  }
  return { amount, commercialStatus: sale.commercialStatus };
}

export type ReportPeriod = "today" | "week";
export function inReportPeriod(at: string, period: ReportPeriod, now: string) {
  if (period === "today") return businessDate(at) === businessDate(now);
  const elapsed = new Date(now).getTime() - new Date(at).getTime();
  return elapsed >= 0 && elapsed < 7 * 24 * 60 * 60 * 1000;
}

export function buildSalesReport(state: State, branches: string[], period: ReportPeriod, now = new Date().toISOString(), cashier?: string) {
  const sales = state.sales.filter((sale) => branches.includes(sale.branch) && (!cashier || sale.cashier === cashier) && inReportPeriod(sale.createdAt, period, now));
  const adjustments = state.saleAdjustments.filter((item) => branches.includes(item.branch) && (!cashier || state.sales.find((sale) => sale.id === item.saleId)?.cashier === cashier) && inReportPeriod(item.at, period, now));
  const movements = state.cashMovements.filter((item) => branches.includes(item.branch) && (!cashier || (item.saleId ? state.sales.find((sale) => sale.id === item.saleId)?.cashier === cashier : item.operator === cashier)) && inReportPeriod(item.at, period, now));
  const netSales = sales.reduce((sum, sale) => sum + sale.total, 0) - adjustments.reduce((sum, item) => sum + item.amount, 0);
  const collections = movements.filter((item) => ["sale_cash", "sale_card", "credit_payment", "refund_cash", "refund_card"].includes(item.kind)).reduce((sum, item) => sum + item.amount, 0);
  const expenses = -movements.filter((item) => item.kind === "expense").reduce((sum, item) => sum + item.amount, 0);
  const personalWithdrawals = -movements.filter((item) => item.kind === "personal_withdrawal").reduce((sum, item) => sum + item.amount, 0);
  return { sales, adjustments, movements, netSales, collections, expenses, personalWithdrawals, transactionCount: sales.length };
}
