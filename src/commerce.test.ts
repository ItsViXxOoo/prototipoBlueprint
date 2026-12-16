import { describe, expect, it } from "vitest";
import { initialState } from "./domain";
import { adjustSale, buildSalesReport, closeCashTurn, confirmSale, customerBalance, openCashTurn, recordCashOperation, recordCustomerPayment, recordRejectedPayment } from "./commerce";

const day = "2026-12-16T15:00:00.000Z";
const later = "2026-12-16T16:00:00.000Z";

function cleanState() {
  const state = initialState();
  state.sales = [];
  state.cashTurns = [];
  state.cashMovements = [];
  state.saleAdjustments = [];
  return state;
}

describe("operaciones comerciales y financieras", () => {
  it("confirma una venta una sola vez, descuenta stock y registra cobro y comprobante simulado por separado", () => {
    const state = cleanState();
    openCashTurn(state, "Providencia", "cashier", 1000, day);
    const before = state.branches.Providencia.products[0].stock;
    const sale = confirmSale(state, { branch: "Providencia", operator: "cashier", cart: { 1: 2 }, method: "Efectivo", received: 10000, at: day });
    expect(state.sales).toHaveLength(1);
    expect(state.branches.Providencia.products[0].stock).toBe(before - 2);
    expect(state.branches.Providencia.cash).toBe(sale.total);
    expect(sale.commercialStatus).toBe("completed");
    expect(sale.paymentStatus).toBe("confirmed");
    expect(sale.documentStatus).toBe("simulated");
    expect(state.cashMovements.filter((item) => item.saleId === sale.id)).toHaveLength(1);
  });

  it("un pago rechazado queda como intento y no confirma venta ni mueve stock o caja", () => {
    const state = cleanState();
    openCashTurn(state, "Providencia", "cashier", 0, day);
    const before = state.branches.Providencia.products[0].stock;
    recordRejectedPayment(state, "Providencia", "Tarjeta", 1500, day);
    expect(state.paymentAttempts[0].status).toBe("rejected");
    expect(state.sales).toHaveLength(0);
    expect(state.branches.Providencia.products[0].stock).toBe(before);
    expect(state.branches.Providencia.cash).toBe(0);
    expect(state.branches.Providencia.card).toBe(0);
  });

  it("fiado y abono modifican el libro del cliente y el efectivo sin crear otra venta", () => {
    const state = cleanState();
    state.customers.push({ id: 99, name: "Cliente de prueba", branch: "Providencia", debt: 0, limit: 20000, entries: [] });
    openCashTurn(state, "Providencia", "owner", 0, day);
    const sale = confirmSale(state, { branch: "Providencia", operator: "owner", cart: { 1: 1 }, method: "Fiado", received: 0, customerId: 99, at: day });
    const customer = state.customers.find((item) => item.id === 99)!;
    expect(sale.paymentStatus).toBe("pending");
    expect(customerBalance(customer)).toBe(sale.total);
    expect(state.branches.Providencia.cash).toBe(0);
    recordCustomerPayment(state, "Providencia", 99, sale.total, "owner", later);
    expect(customerBalance(customer)).toBe(0);
    expect(customer.entries.map((entry) => entry.kind)).toEqual(["charge", "payment"]);
    expect(sale.paymentStatus).toBe("confirmed");
    expect(state.sales).toHaveLength(1);
    expect(state.branches.Providencia.cash).toBe(sale.total);
    expect(buildSalesReport(state, ["Providencia"], "today", later).netSales).toBe(sale.total);
  });

  it("una devolución de fiado ya abonado reintegra efectivo sin dejar saldo negativo", () => {
    const state = cleanState();
    state.customers.push({ id: 99, name: "Cliente de prueba", branch: "Providencia", debt: 0, limit: 20000, entries: [] });
    openCashTurn(state, "Providencia", "owner", 10000, day);
    const sale = confirmSale(state, { branch: "Providencia", operator: "owner", cart: { 1: 1 }, method: "Fiado", received: 0, customerId: 99, at: day });
    recordCustomerPayment(state, "Providencia", 99, sale.total, "owner", later);
    adjustSale(state, "Providencia", sale.id, "refund", { 1: 1 }, "owner", later);
    expect(customerBalance(state.customers.find((item) => item.id === 99)!)).toBe(0);
    expect(sale.paymentStatus).toBe("refunded");
    expect(state.branches.Providencia.cash).toBe(0);
    expect(state.sales).toHaveLength(1);
  });

  it("prorratea un pago mixto en devoluciones sucesivas sin perder centavos", () => {
    const state = cleanState();
    openCashTurn(state, "Providencia", "owner", 10000, day);
    const sale = confirmSale(state, { branch: "Providencia", operator: "owner", cart: { 1: 3 }, method: "Mixto", received: 1000, at: day });
    adjustSale(state, "Providencia", sale.id, "refund", { 1: 1 }, "owner", later);
    adjustSale(state, "Providencia", sale.id, "refund", { 1: 1 }, "owner", later);
    adjustSale(state, "Providencia", sale.id, "refund", { 1: 1 }, "owner", later);
    expect(sale.refundedCash).toBe(sale.cashPaid);
    expect(sale.refundedCard).toBe(sale.cardPaid);
    expect(state.branches.Providencia.cash).toBe(0);
    expect(state.branches.Providencia.card).toBe(0);
  });

  it("devolución parcial y total restituyen exactamente unidades y cobros, sin permitir otra devolución", () => {
    const state = cleanState();
    openCashTurn(state, "Providencia", "cashier", 10000, day);
    const before = state.branches.Providencia.products[0].stock;
    const sale = confirmSale(state, { branch: "Providencia", operator: "cashier", cart: { 1: 2 }, method: "Efectivo", received: 10000, at: day });
    const first = adjustSale(state, "Providencia", sale.id, "refund", { 1: 1 }, "supervisor", later);
    expect(first.amount).toBe(sale.total / 2);
    expect(sale.commercialStatus).toBe("partially_refunded");
    expect(sale.documentStatus).toBe("adjustment_simulated");
    expect(state.branches.Providencia.products[0].stock).toBe(before - 1);
    adjustSale(state, "Providencia", sale.id, "refund", { 1: 1 }, "supervisor", later);
    expect(sale.commercialStatus).toBe("refunded");
    expect(sale.refundedTotal).toBe(sale.total);
    expect(state.branches.Providencia.products[0].stock).toBe(before);
    expect(state.branches.Providencia.cash).toBe(0);
    expect(buildSalesReport(state, ["Providencia"], "today", later, "cashier").collections).toBe(0);
    expect(() => adjustSale(state, "Providencia", sale.id, "refund", { 1: 1 }, "supervisor", later)).toThrow();
  });

  it("anulación completa conserva su estado propio y deja sin efecto el documento simulado", () => {
    const state = cleanState();
    openCashTurn(state, "Providencia", "cashier", 10000, day);
    const sale = confirmSale(state, { branch: "Providencia", operator: "cashier", cart: { 1: 1 }, method: "Efectivo", received: 10000, at: day });
    adjustSale(state, "Providencia", sale.id, "void", { 1: 1 }, "supervisor", later);
    expect(sale.commercialStatus).toBe("voided");
    expect(sale.status).toBe("Anulada");
    expect(sale.paymentStatus).toBe("voided");
    expect(sale.documentStatus).toBe("voided");
    expect(state.saleAdjustments[0].action).toBe("void");
  });

  it("conserva turnos y movimientos, y separa gastos de retiros personales", () => {
    const state = cleanState();
    openCashTurn(state, "Providencia", "owner", 10000, day);
    recordCashOperation(state, "Providencia", "owner", "income", 3000, "Ingreso adicional", day);
    recordCashOperation(state, "Providencia", "owner", "expense", 1200, "Compra de bolsas", day);
    recordCashOperation(state, "Providencia", "owner", "personal_withdrawal", 500, "Retiro del dueño", day);
    closeCashTurn(state, "Providencia", "owner", 11300, "", day);
    openCashTurn(state, "Providencia", "owner", 2000, later);
    closeCashTurn(state, "Providencia", "owner", 2000, "", later);
    expect(state.cashTurns).toHaveLength(2);
    expect(state.cashTurns.every((turn) => !!turn.closedAt)).toBe(true);
    expect(state.cashMovements.filter((movement) => movement.turnId === state.cashTurns[1].id)).toHaveLength(5);
    const report = buildSalesReport(state, ["Providencia"], "today", later);
    expect(report.netSales).toBe(0);
    expect(report.expenses).toBe(1200);
    expect(report.personalWithdrawals).toBe(500);
    expect(report.collections).toBe(0);
  });

  it("atribuye una devolución al día de la corrección y aplica filtros de período reales", () => {
    const state = cleanState();
    const older = "2026-12-14T15:00:00.000Z";
    openCashTurn(state, "Providencia", "owner", 10000, older);
    const sale = confirmSale(state, { branch: "Providencia", operator: "owner", cart: { 1: 1 }, method: "Efectivo", received: 10000, at: older });
    closeCashTurn(state, "Providencia", "owner", 10000 + sale.total, "", older);
    openCashTurn(state, "Providencia", "owner", 10000, day);
    adjustSale(state, "Providencia", sale.id, "refund", { 1: 1 }, "owner", later);
    expect(buildSalesReport(state, ["Providencia"], "today", later).netSales).toBe(-sale.total);
    expect(buildSalesReport(state, ["Providencia"], "week", later).netSales).toBe(0);
    expect(buildSalesReport(state, ["Ñuñoa"], "week", later).netSales).toBe(0);
  });
});
