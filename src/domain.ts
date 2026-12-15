export const roles = [
  {
    id: "owner",
    name: "Dueño / Propietario",
    short: "Propietario",
    person: "Vicente López",
    initials: "VL",
    description:
      "Una mirada completa a tu organización, tus marcas y tu equipo.",
    teamHint: "Ve toda la organización, sus marcas y su equipo.",
    scope: "Toda la organización",
    home: "dashboard",
  },
  {
    id: "generalAdmin",
    name: "Administrador General",
    short: "Administrador General",
    person: "Francisca Morales",
    initials: "FM",
    description: "Coordina las marcas asignadas, sus equipos y resultados.",
    teamHint: "Coordina marcas, equipos y resultados.",
    scope: "Marca La Despensa",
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
    teamHint: "Opera una sucursal de punta a punta.",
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
    teamHint: "Abre y cierra caja y autoriza diferencias.",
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
    teamHint: "Cobra, registra fiado y cierra su turno.",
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
    teamHint: "Repone, cuenta stock y recibe compras.",
    scope: "Providencia y La Reina",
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
    teamHint: "Administra la plataforma, no las sucursales.",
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
  generalAdmin: modules.filter((m) => m.id !== "plataforma").map((m) => m.id),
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
  superadmin: ["plataforma"],
};
export function can(role: Role, action: string) {
  if (role === "superadmin") return action === "platform";
  if (role === "owner")
    return [
      "stock",
      "catalog",
      "purchase",
      "receive",
      "approve",
      "team",
      "settings",
      "customer",
      "credit",
      "cash",
      "sale",
      "event",
    ].includes(action);
  const rights: Record<string, Role[]> = {
    stock: ["generalAdmin", "admin", "inventory"],
    catalog: ["generalAdmin", "admin"],
    purchase: ["generalAdmin", "admin"],
    receive: ["generalAdmin", "admin", "inventory"],
    approve: ["generalAdmin", "admin", "supervisor"],
    team: ["generalAdmin", "admin"],
    settings: ["generalAdmin", "admin"],
    customer: ["generalAdmin", "admin"],
    credit: ["generalAdmin", "admin", "supervisor"],
    cash: ["generalAdmin", "admin", "supervisor", "cashier"],
    sale: ["generalAdmin", "admin", "supervisor", "cashier"],
    event: ["generalAdmin", "admin", "inventory"],
  };
  return rights[action]?.includes(role) ?? false;
}
export interface Organization {
  id: string;
  name: string;
}
export interface CommercialBrand {
  id: string;
  organizationId: string;
  name: string;
}
export interface LegalEntity {
  id: string;
  organizationId: string;
  name: string;
  taxId: string;
}
export interface RoleAssignment {
  organizationIds: string[];
  brandIds: string[];
  branchIds: string[];
  delegatedActions: string[];
}
export function allowedBranches(state: State, role: Role): string[] {
  const assignment = state.assignments[role];
  if (!assignment || role === "superadmin") return [];
  return Object.entries(state.branches)
    .filter(
      ([id, branch]) =>
        assignment.branchIds.includes(id) ||
        assignment.brandIds.includes(branch.brandId) ||
        assignment.organizationIds.includes(branch.organizationId),
    )
    .map(([id]) => id);
}
export type NavigationLevel = "organization" | "brand" | "branch" | "platform";
export interface NavigationSelection {
  organizationId?: string;
  brandId?: string;
  branchId?: string;
}
export interface NavigationContext {
  level: NavigationLevel;
  organizationId: string;
  selectedBrandId: string;
  selectedBranchId: string;
  activeBranchId: string;
  scopeBranchIds: string[];
  label: string;
  organizationIds: string[];
  brandIds: string[];
  branchIds: string[];
}
export function resolveNavigationContext(
  state: State,
  role: Role,
  selection: NavigationSelection = {},
  summary = true,
): NavigationContext {
  const empty: NavigationContext = {
    level: "platform",
    organizationId: "",
    selectedBrandId: "",
    selectedBranchId: "",
    activeBranchId: "",
    scopeBranchIds: [],
    label: "Plataforma Blueprint",
    organizationIds: [],
    brandIds: [],
    branchIds: [],
  };
  if (role === "superadmin") return empty;
  const assignment = state.assignments[role];
  const permittedBranches = allowedBranches(state, role);
  const organizationIds = state.organizations
    .filter(
      (organization) =>
        assignment.organizationIds.includes(organization.id) ||
        state.brands.some(
          (brand) =>
            brand.organizationId === organization.id &&
            assignment.brandIds.includes(brand.id),
        ) ||
        permittedBranches.some(
          (id) => state.branches[id].organizationId === organization.id,
        ),
    )
    .map((organization) => organization.id);
  const organizationId =
    selection.organizationId &&
    organizationIds.includes(selection.organizationId)
      ? selection.organizationId
      : organizationIds[0] || "";
  const brandIds = state.brands
    .filter(
      (brand) =>
        brand.organizationId === organizationId &&
        (assignment.organizationIds.includes(organizationId) ||
          assignment.brandIds.includes(brand.id) ||
          permittedBranches.some(
            (id) => state.branches[id].brandId === brand.id,
          )),
    )
    .map((brand) => brand.id);
  const preferredBranch =
    selection.branchId &&
    permittedBranches.includes(selection.branchId) &&
    state.branches[selection.branchId].organizationId === organizationId
      ? selection.branchId
      : "";
  const preferredBrand = preferredBranch
    ? state.branches[preferredBranch].brandId
    : "";
  const selectedBrandId =
    selection.brandId && brandIds.includes(selection.brandId)
      ? selection.brandId
      : preferredBrand || (role === "owner" ? "" : brandIds[0] || "");
  const branchIds = permittedBranches.filter(
    (id) =>
      state.branches[id].organizationId === organizationId &&
      (!selectedBrandId || state.branches[id].brandId === selectedBrandId),
  );
  const selectedBranchId =
    preferredBranch && branchIds.includes(preferredBranch)
      ? preferredBranch
      : "";
  const activeBranchId = selectedBranchId || branchIds[0] || "";
  const level: NavigationLevel =
    !summary || !["owner", "generalAdmin"].includes(role)
      ? "branch"
      : selectedBranchId
        ? "branch"
        : selectedBrandId
          ? "brand"
          : "organization";
  const scopeBranchIds =
    level === "branch" ? (activeBranchId ? [activeBranchId] : []) : branchIds;
  const label =
    level === "organization"
      ? state.organizations.find(
          (organization) => organization.id === organizationId,
        )?.name || "Organización"
      : level === "brand"
        ? state.brands.find((brand) => brand.id === selectedBrandId)?.name ||
          "Marca comercial"
        : state.branches[activeBranchId]?.name || "Sin sucursal asignada";
  return {
    level,
    organizationId,
    selectedBrandId,
    selectedBranchId,
    activeBranchId,
    scopeBranchIds,
    label,
    organizationIds,
    brandIds,
    branchIds,
  };
}
export function canInScope(
  state: State,
  role: Role,
  action: string,
  branchId: string,
) {
  return (
    can(role, action) &&
    allowedBranches(state, role).includes(branchId) &&
    (!(["team", "settings"].includes(action) && role !== "owner") ||
      state.assignments[role].delegatedActions.includes(
        action === "team" ? "manageTeam" : "manageSettings",
      ))
  );
}
export function canManageRole(manager: Role, target: Role) {
  if (manager === "owner") return target !== "owner" && target !== "superadmin";
  if (manager === "generalAdmin")
    return ["admin", "supervisor", "cashier", "inventory"].includes(target);
  if (manager === "admin")
    return ["supervisor", "cashier", "inventory"].includes(target);
  return false;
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
  destinationBranchId?: string;
  id: number;
  branch: string;
  title: string;
  reason: string;
  type: string;
  productId?: number;
  quantity?: number;
  status: string;
  by: Role;
  assignedTo?: Role;
  organizationId?: string;
  brandId?: string;
}
export function approvalRoleForRequest(
  state: State,
  by: Role,
  type: string,
  branchId: string,
): Role {
  if (
    by === "cashier" &&
    (["descuento", "fiado", "ingreso", "retiro", "incidencia"].includes(type) ||
      type.startsWith("venta:"))
  )
    return "supervisor";
  if (by === "inventory" || by === "supervisor") {
    if (allowedBranches(state, "admin").includes(branchId)) return "admin";
    if (allowedBranches(state, "generalAdmin").includes(branchId))
      return "generalAdmin";
  }
  if (
    by === "admin" &&
    allowedBranches(state, "generalAdmin").includes(branchId)
  )
    return "generalAdmin";
  return "owner";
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
  id: string;
  name: string;
  organizationId: string;
  brandId: string;
  legalEntityId: string;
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
  organizations: Organization[];
  brands: CommercialBrand[];
  legalEntities: LegalEntity[];
  assignments: Record<Role, RoleAssignment>;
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
    branchIds: string[];
    active: boolean;
  }[];
  stores: { id: number; name: string; plan: string; active: boolean }[];
  settingsByOrganization: Record<
    string,
    { receipt: string; lowStock: boolean }
  >;
}
export function addProductToBrand(
  state: State,
  sourceBranchId: string,
  product: Product,
) {
  const brandId = state.branches[sourceBranchId].brandId;
  Object.entries(state.branches).forEach(([id, branch]) => {
    if (branch.brandId !== brandId) return;
    branch.products.push({
      ...product,
      stock: id === sourceBranchId ? product.stock : 0,
    });
  });
}
export function updateBrandProductIdentity(
  state: State,
  sourceBranchId: string,
  productId: number,
  identity: Pick<Product, "name" | "code">,
) {
  const brandId = state.branches[sourceBranchId].brandId;
  Object.values(state.branches).forEach((branch) => {
    if (branch.brandId !== brandId) return;
    const product = branch.products.find((item) => item.id === productId);
    if (product) {
      product.name = identity.name;
      product.code = identity.code;
    }
  });
}
export const initialState = (): State => ({
  organizations: [{ id: "org-barrio", name: "Comercial Barrio Vivo" }],
  brands: [
    {
      id: "marca-don-pedro",
      organizationId: "org-barrio",
      name: "Almacén Don Pedro",
    },
    { id: "marca-despensa", organizationId: "org-barrio", name: "La Despensa" },
  ],
  legalEntities: [
    {
      id: "empresa-vicente",
      organizationId: "org-barrio",
      name: "Comercial Vicente López SpA",
      taxId: "76.123.456-7",
    },
    {
      id: "empresa-barrio",
      organizationId: "org-barrio",
      name: "Inversiones Barrio Vivo SpA",
      taxId: "77.234.567-8",
    },
  ],
  assignments: {
    owner: {
      organizationIds: ["org-barrio"],
      brandIds: [],
      branchIds: [],
      delegatedActions: [],
    },
    generalAdmin: {
      organizationIds: [],
      brandIds: ["marca-despensa"],
      branchIds: [],
      delegatedActions: ["manageTeam"],
    },
    admin: {
      organizationIds: [],
      brandIds: [],
      branchIds: ["Providencia"],
      delegatedActions: ["manageTeam"],
    },
    supervisor: {
      organizationIds: [],
      brandIds: [],
      branchIds: ["Providencia"],
      delegatedActions: [],
    },
    cashier: {
      organizationIds: [],
      brandIds: [],
      branchIds: ["Providencia"],
      delegatedActions: [],
    },
    inventory: {
      organizationIds: [],
      brandIds: [],
      branchIds: ["Providencia", "La Reina"],
      delegatedActions: [],
    },
    superadmin: {
      organizationIds: [],
      brandIds: [],
      branchIds: [],
      delegatedActions: [],
    },
  },
  branches: Object.fromEntries(
    ["Providencia", "Ñuñoa", "La Reina", "Las Condes"].map((b, i) => [
      b,
      {
        id: b,
        name: b,
        organizationId: "org-barrio",
        brandId: i < 2 ? "marca-don-pedro" : "marca-despensa",
        legalEntityId: i < 2 ? "empresa-vicente" : "empresa-barrio",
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
      branchIds: ["Providencia"],
      active: true,
    },
    {
      id: 2,
      name: "Javiera Muñoz",
      role: "cashier",
      branch: "Providencia",
      branchIds: ["Providencia"],
      active: true,
    },
    {
      id: 3,
      name: "Diego Pérez",
      role: "inventory",
      branch: "Providencia",
      branchIds: ["Providencia", "La Reina"],
      active: true,
    },
  ],
  stores: [
    { id: 1, name: "Almacén Don Pedro", plan: "Crece", active: true },
    { id: 2, name: "La Esquina de Ana", plan: "Esencial", active: true },
    { id: 3, name: "Minimarket Los Aromos", plan: "Crece", active: false },
  ],
  settingsByOrganization: {
    "org-barrio": {
      receipt: "¡Gracias por preferir el negocio de tu barrio!",
      lowStock: true,
    },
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
