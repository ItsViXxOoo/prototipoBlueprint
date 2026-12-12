export const roles = [
  {
    id: "owner",
    name: "Dueño / Propietario",
    short: "Propietario",
    person: "Vicente López",
    initials: "VL",
    description:
      "Una mirada completa a tu negocio, tus sucursales y tu equipo.",
    scope: "Toda la empresa",
    home: "dashboard",
  },
  {
    id: "admin",
    name: "Administrador de Sucursal",
    short: "Administrador",
    person: "Camila Rojas",
    initials: "CR",
    description:
      "Coordina la operación diaria y resuelve lo que tu sucursal necesita.",
    scope: "Sucursal Providencia",
    home: "dashboard",
  },
  {
    id: "supervisor",
    name: "Supervisor de Caja",
    short: "Supervisor",
    person: "Andrés Soto",
    initials: "AS",
    description:
      "Supervisa turnos, revisa cierres y autoriza operaciones de caja.",
    scope: "Cajas de Providencia",
    home: "caja",
  },
  {
    id: "cashier",
    name: "Cajero / Vendedor",
    short: "Cajero",
    person: "Javiera Muñoz",
    initials: "JM",
    description:
      "Atiende a tus vecinos, registra ventas y administra tu turno.",
    scope: "Providencia · Caja 01",
    home: "pos",
  },
  {
    id: "inventory",
    name: "Encargado de Inventario / Bodega",
    short: "Inventario",
    person: "Diego Pérez",
    initials: "DP",
    description:
      "Mantén el stock al día, recibe mercadería y organiza la reposición.",
    scope: "Bodega de Providencia",
    home: "inventario",
  },
  {
    id: "superadmin",
    name: "Superadministrador",
    short: "Superadministrador",
    person: "Equipo Blueprint",
    initials: "BP",
    description:
      "Administra almacenes, planes y soporte de toda la plataforma.",
    scope: "Plataforma global",
    home: "plataforma",
  },
] as const;
export type Role = (typeof roles)[number]["id"];
export type Module =
  | "dashboard"
  | "pos"
  | "inventario"
  | "ventas"
  | "caja"
  | "clientes"
  | "compras"
  | "calendario"
  | "reportes"
  | "sucursales"
  | "equipo"
  | "ajustes"
  | "plataforma"
  | "autorizaciones";
export const modules: { id: Module; name: string; group: string }[] = [
  { id: "dashboard", name: "Resumen", group: "TU NEGOCIO" },
  { id: "pos", name: "Punto de venta", group: "TU NEGOCIO" },
  { id: "ventas", name: "Ventas", group: "TU NEGOCIO" },
  { id: "caja", name: "Caja y turnos", group: "TU NEGOCIO" },
  { id: "autorizaciones", name: "Autorizaciones", group: "TU NEGOCIO" },
  { id: "inventario", name: "Inventario", group: "GESTIÓN" },
  { id: "compras", name: "Compras y proveedores", group: "GESTIÓN" },
  { id: "clientes", name: "Clientes y fiados", group: "GESTIÓN" },
  { id: "calendario", name: "Calendario", group: "GESTIÓN" },
  { id: "reportes", name: "Reportes", group: "GESTIÓN" },
  { id: "sucursales", name: "Sucursales", group: "ADMINISTRACIÓN" },
  { id: "equipo", name: "Equipo y permisos", group: "ADMINISTRACIÓN" },
  { id: "ajustes", name: "Configuración", group: "ADMINISTRACIÓN" },
  { id: "plataforma", name: "Plataforma global", group: "ADMINISTRACIÓN" },
];
export const access: Record<Role, Module[]> = {
  owner: modules.filter((m) => m.id !== "plataforma").map((m) => m.id),
  admin: [
    "dashboard",
    "pos",
    "ventas",
    "caja",
    "autorizaciones",
    "inventario",
    "compras",
    "clientes",
    "calendario",
    "reportes",
    "sucursales",
    "equipo",
    "ajustes",
  ],
  supervisor: [
    "pos",
    "ventas",
    "caja",
    "autorizaciones",
    "inventario",
    "clientes",
    "calendario",
    "reportes",
  ],
  cashier: [
    "pos",
    "ventas",
    "caja",
    "autorizaciones",
    "inventario",
    "clientes",
    "calendario",
    "reportes",
  ],
  inventory: [
    "inventario",
    "compras",
    "calendario",
    "reportes",
    "autorizaciones",
  ],
  superadmin: modules.map((m) => m.id),
};
export function can(role: Role, action: string) {
  if (role === "owner" || role === "superadmin") return true;
  const rights: Record<string, Role[]> = {
    stock: ["admin", "inventory"],
    catalog: [],
    purchase: ["admin"],
    receive: ["admin", "inventory"],
    approve: ["admin", "supervisor"],
    team: [],
    settings: ["admin"],
    customer: ["admin"],
    credit: ["admin", "supervisor"],
    cash: ["admin", "supervisor", "cashier"],
    sale: ["admin", "supervisor", "cashier"],
    event: ["admin", "inventory"],
  };
  return rights[action]?.includes(role) ?? false;
}
export const money = (n: number) =>
  new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(n);
export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  min: number;
  unit: string;
  emoji: string;
  code: string;
  expiry: string;
}
export const seedProducts: Product[] = [
  {
    id: 1,
    name: "Leche entera Colun",
    category: "Lácteos",
    price: 1290,
    cost: 870,
    stock: 8,
    min: 12,
    unit: "1 L",
    emoji: "🥛",
    code: "780000000001",
    expiry: "2026-12-15",
  },
  {
    id: 2,
    name: "Arroz grado 1 Tucapel",
    category: "Despensa",
    price: 1590,
    cost: 1050,
    stock: 42,
    min: 10,
    unit: "1 kg",
    emoji: "🍚",
    code: "780000000002",
    expiry: "2027-06-20",
  },
  {
    id: 3,
    name: "Pan marraqueta",
    category: "Panadería",
    price: 2190,
    cost: 1400,
    stock: 18,
    min: 5,
    unit: "1 kg",
    emoji: "🥖",
    code: "780000000003",
    expiry: "2026-12-12",
  },
  {
    id: 4,
    name: "Coca-Cola original",
    category: "Bebidas",
    price: 2690,
    cost: 1850,
    stock: 32,
    min: 12,
    unit: "1,5 L",
    emoji: "🥤",
    code: "780000000004",
    expiry: "2027-03-10",
  },
  {
    id: 5,
    name: "Huevos de campo",
    category: "Despensa",
    price: 3490,
    cost: 2400,
    stock: 6,
    min: 10,
    unit: "12 un.",
    emoji: "🥚",
    code: "780000000005",
    expiry: "2026-12-28",
  },
  {
    id: 6,
    name: "Aceite vegetal Chef",
    category: "Despensa",
    price: 2290,
    cost: 1650,
    stock: 24,
    min: 8,
    unit: "1 L",
    emoji: "🫙",
    code: "780000000006",
    expiry: "2027-08-10",
  },
  {
    id: 7,
    name: "Fideos spaghetti Carozzi",
    category: "Despensa",
    price: 990,
    cost: 620,
    stock: 56,
    min: 15,
    unit: "400 g",
    emoji: "🍝",
    code: "780000000007",
    expiry: "2027-05-15",
  },
  {
    id: 8,
    name: "Yogur frutilla Soprole",
    category: "Lácteos",
    price: 490,
    cost: 310,
    stock: 4,
    min: 12,
    unit: "125 g",
    emoji: "🍓",
    code: "780000000008",
    expiry: "2026-12-13",
  },
  {
    id: 9,
    name: "Té Ceylán Supremo",
    category: "Despensa",
    price: 2490,
    cost: 1750,
    stock: 20,
    min: 6,
    unit: "100 bolsas",
    emoji: "🍵",
    code: "780000000009",
    expiry: "2027-10-01",
  },
  {
    id: 10,
    name: "Lavalozas Quix",
    category: "Aseo",
    price: 1890,
    cost: 1240,
    stock: 16,
    min: 6,
    unit: "750 ml",
    emoji: "🧴",
    code: "780000000010",
    expiry: "2028-01-01",
  },
  {
    id: 11,
    name: "Galletas Tritón",
    category: "Dulces",
    price: 890,
    cost: 550,
    stock: 38,
    min: 10,
    unit: "126 g",
    emoji: "🍪",
    code: "780000000011",
    expiry: "2027-02-21",
  },
  {
    id: 12,
    name: "Papas fritas Marco Polo",
    category: "Dulces",
    price: 1490,
    cost: 980,
    stock: 22,
    min: 8,
    unit: "150 g",
    emoji: "🥔",
    code: "780000000012",
    expiry: "2027-02-01",
  },
];
export interface Sale {
  turnId?: number;
  cashPaid?: number;
  customerId?: number;
  discount?: number;
  id: string;
  branch: string;
  cashier: string;
  total: number;
  method: string;
  time: string;
  items: { id: number; qty: number; price: number }[];
  status: string;
}
export interface Request {
  supplier?: string;
  id: number;
  branch: string;
  title: string;
  reason: string;
  type: string;
  productId?: number;
  quantity?: number;
  status: string;
  by: Role;
}
export interface Customer {
  id: number;
  name: string;
  debt: number;
  limit: number;
  branch: string;
}
export interface Purchase {
  id: number;
  branch: string;
  supplier: string;
  productId: number;
  qty: number;
  received: number;
  status: string;
}
export interface Event {
  id: number;
  branch: string;
  title: string;
  date: string;
  type: string;
}
export interface BranchData {
  turnId?: number;
  address?: string;
  hours?: string;
  warehouse?: string;
  products: Product[];
  open: boolean;
  fund: number;
  cash: number;
  card: number;
  counted: number | null;
  movements: string[];
}
export interface State {
  branches: Record<string, BranchData>;
  sales: Sale[];
  requests: Request[];
  customers: Customer[];
  purchases: Purchase[];
  events: Event[];
  audit: string[];
  team: {
    id: number;
    name: string;
    role: Role;
    branch: string;
    active: boolean;
  }[];
  stores: { id: number; name: string; plan: string; active: boolean }[];
  business: string;
  settings: { receipt: string; lowStock: boolean };
}
export const initialState = (): State => ({
  branches: Object.fromEntries(
    ["Providencia", "Ñuñoa"].map((b, i) => [
      b,
      {
        products: seedProducts.map((p) => ({ ...p, stock: p.stock + i * 6 })),
        open: false,
        fund: 0,
        cash: 0,
        card: 0,
        counted: null,
        movements: [],
      },
    ]),
  ),
  sales: [
    {
      id: "V-1048",
      branch: "Providencia",
      cashier: "cashier",
      total: 12480,
      method: "Tarjeta",
      time: "14:42",
      items: [],
      status: "Completada",
    },
    {
      id: "V-1047",
      branch: "Providencia",
      cashier: "owner",
      total: 8390,
      method: "Efectivo",
      time: "14:36",
      items: [],
      status: "Completada",
    },
    {
      id: "V-1046",
      branch: "Ñuñoa",
      cashier: "cashier",
      total: 16750,
      method: "Tarjeta",
      time: "14:29",
      items: [],
      status: "Completada",
    },
  ],
  requests: [],
  customers: [
    {
      id: 1,
      name: "María González",
      debt: 12500,
      limit: 30000,
      branch: "Providencia",
    },
    {
      id: 2,
      name: "Pedro Ramírez",
      debt: 6800,
      limit: 20000,
      branch: "Providencia",
    },
    { id: 3, name: "Ana Torres", debt: 0, limit: 25000, branch: "Ñuñoa" },
  ],
  purchases: [
    {
      id: 201,
      branch: "Providencia",
      supplier: "Distribuidora Colun",
      productId: 1,
      qty: 24,
      received: 0,
      status: "Por recibir",
    },
    {
      id: 202,
      branch: "Ñuñoa",
      supplier: "Comercial Abarrotes Sur",
      productId: 2,
      qty: 30,
      received: 0,
      status: "Por recibir",
    },
  ],
  events: [
    {
      id: 1,
      branch: "Providencia",
      title: "Entrega de lácteos · Colun",
      date: "2026-12-12",
      type: "Entrega",
    },
    {
      id: 2,
      branch: "Providencia",
      title: "Revisar vencimientos de yogures",
      date: "2026-12-13",
      type: "Vencimiento",
    },
    {
      id: 3,
      branch: "Providencia",
      title: "Conteo de despensa",
      date: "2026-12-14",
      type: "Tarea",
    },
  ],
  audit: ["14:00 · Sistema · Demostración iniciada"],
  team: [
    {
      id: 1,
      name: "Camila Rojas",
      role: "admin",
      branch: "Providencia",
      active: true,
    },
    {
      id: 2,
      name: "Javiera Muñoz",
      role: "cashier",
      branch: "Providencia",
      active: true,
    },
    {
      id: 3,
      name: "Diego Pérez",
      role: "inventory",
      branch: "Providencia",
      active: true,
    },
  ],
  stores: [
    { id: 1, name: "Almacén Don Pedro", plan: "Crece", active: true },
    { id: 2, name: "La Esquina de Ana", plan: "Esencial", active: true },
    { id: 3, name: "Minimarket Los Aromos", plan: "Crece", active: false },
  ],
  business: "Almacén Don Pedro",
  settings: {
    receipt: "¡Gracias por preferir el negocio de tu barrio!",
    lowStock: true,
  },
});
export function validateCheckout(
  products: Product[],
  cart: Record<number, number>,
  method: string,
  received: number,
  creditAvailable: number,
  discountPercent = 0,
) {
  if (Object.values(cart).some((q) => !Number.isInteger(q) || q < 0))
    return "Cantidad inválida.";
  if (![0, 10].includes(discountPercent))
    return "Descuento fuera de la política de demostración.";
  const entries = Object.entries(cart).filter(([, q]) => q > 0);
  if (!entries.length) return "Agrega al menos un producto.";
  if (
    entries.some(
      ([id, q]) =>
        !Number.isInteger(q) ||
        q < 1 ||
        !products.find((p) => p.id === +id) ||
        q > (products.find((p) => p.id === +id)?.stock ?? 0),
    )
  )
    return "Revisa las cantidades y el stock disponible.";
  const subtotal = entries.reduce(
    (s, [id, q]) => s + products.find((p) => p.id === +id)!.price * q,
    0,
  );
  const total = Math.round(subtotal * (1 - discountPercent / 100));
  if (method === "Efectivo" && (!Number.isFinite(received) || received < total))
    return "El efectivo recibido no cubre el total.";
  if (
    method === "Mixto" &&
    (!Number.isFinite(received) || received <= 0 || received >= total)
  )
    return "Ingresa una parte en efectivo mayor a cero y menor al total.";
  if (method === "Fiado" && total > creditAvailable)
    return "La compra supera el crédito disponible.";
  return null;
}
