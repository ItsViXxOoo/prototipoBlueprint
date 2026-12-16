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
    catalog: ["generalAdmin", "admin", "inventory"],
    catalogEditPrice: ["generalAdmin", "admin"],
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
export interface User {
  id: number;
  name: string;
  active: boolean;
}
export interface UserAssignment {
  id: number;
  userId: number;
  role: Role;
  organizationId?: string;
  brandId?: string;
  branchId?: string;
  delegatedActions: string[];
  active: boolean;
}
export type AssignmentScope = Pick<UserAssignment, "organizationId" | "brandId" | "branchId">;
export type AssignmentResult = { ok: boolean; error?: string; assignment?: UserAssignment };
export interface Delegation {
  id: number;
  grantedBy: number;
  grantedToUserId: number;
  action: string;
  scopeType: "branch" | "brand" | "organization";
  scopeId: string;
  grantedAt: string;
  revokedAt?: string;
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
interface TeamMemberLike {
  role: Role;
  branchId?: string;
  branchIds?: string[];
}

export function canManageTeamMember(
  state: State,
  manager: Role,
  member: TeamMemberLike,
  nextRole: Role = member.role,
) {
  const branchIds = member.branchIds
    ? member.branchIds
    : member.branchId
      ? [member.branchId]
      : [];
  return (
    canManageRole(manager, member.role) &&
    canManageRole(manager, nextRole) &&
    branchIds.length > 0 &&
    branchIds.every((id) => canInScope(state, manager, "team", id))
  );
}
export function getUser(state: State, userId: number): User | undefined {
  return state.users.find((user) => user.id === userId);
}
export function getUserAssignments(
  state: State,
  userId: number,
): UserAssignment[] {
  return state.userAssignments.filter(
    (a) => a.userId === userId && a.active,
  );
}
export function getActiveAssignments(state: State, userId: number): UserAssignment[] {
  const user = getUser(state, userId);
  if (!user || !user.active) return [];
  return getUserAssignments(state, userId);
}
export function assignmentBranchIds(state: State, scope: AssignmentScope): string[] {
  if ([scope.organizationId, scope.brandId, scope.branchId].filter(Boolean).length !== 1) return [];
  if (scope.branchId) return state.branches[scope.branchId] ? [scope.branchId] : [];
  if (scope.brandId && !state.brands.some((brand) => brand.id === scope.brandId)) return [];
  if (scope.organizationId && !state.organizations.some((organization) => organization.id === scope.organizationId)) return [];
  return Object.entries(state.branches).filter(([, branch]) =>
    scope.brandId ? branch.brandId === scope.brandId : branch.organizationId === scope.organizationId,
  ).map(([id]) => id);
}
function validAssignmentScope(state: State, role: Role, scope: AssignmentScope): boolean {
  if (role === "superadmin" || role === "owner") return false;
  if (role === "generalAdmin") return !!scope.brandId && assignmentBranchIds(state, scope).length > 0;
  return !!scope.branchId && assignmentBranchIds(state, scope).length === 1;
}
export function canManageUserAssignment(
  state: State, actorUserId: number, targetUserId: number,
  role: Role, scope: AssignmentScope,
): boolean {
  if (actorUserId === targetUserId || !getUser(state, actorUserId)?.active || !getUser(state, targetUserId)) return false;
  if (state.userAssignments.some((assignment) => assignment.userId === targetUserId && (assignment.role === "owner" || assignment.role === "superadmin"))) return false;
  if (!validAssignmentScope(state, role, scope)) return false;
  const branches = assignmentBranchIds(state, scope);
  return getActiveAssignments(state, actorUserId).some((manager) =>
    canManageRole(manager.role, role) &&
    branches.every((id) => assignmentCanInScope(state, manager, "team", id)),
  );
}
export function addUserAssignment(
  state: State, actorUserId: number, targetUserId: number,
  role: Role, scope: AssignmentScope,
): AssignmentResult {
  if (!getUser(state, targetUserId)?.active) return { ok: false, error: "La persona está desactivada." };
  if (!canManageUserAssignment(state, actorUserId, targetUserId, role, scope)) return { ok: false, error: "No puedes asignar ese rol o alcance." };
  if (state.userAssignments.some((a) => a.userId === targetUserId && a.active && a.role === role &&
    a.organizationId === scope.organizationId && a.brandId === scope.brandId && a.branchId === scope.branchId))
    return { ok: false, error: "Esta asignación ya existe." };
  const assignment: UserAssignment = {
    id: Math.max(0, ...state.userAssignments.map((a) => a.id)) + 1,
    userId: targetUserId, role, ...scope, delegatedActions: [], active: true,
  };
  state.userAssignments.push(assignment);
  state.audit.unshift(`${new Date().toISOString()} · Usuario ${actorUserId} asignó ${role} a ${targetUserId} en ${scope.organizationId ?? scope.brandId ?? scope.branchId}`);
  return { ok: true, assignment };
}
export function editUserAssignment(
  state: State, actorUserId: number, assignmentId: number,
  role: Role, scope: AssignmentScope,
): AssignmentResult {
  const existing = state.userAssignments.find((a) => a.id === assignmentId && a.active);
  if (!existing) return { ok: false, error: "La asignación no está activa." };
  if (!canManageUserAssignment(state, actorUserId, existing.userId, existing.role, existing) ||
      !canManageUserAssignment(state, actorUserId, existing.userId, role, scope))
    return { ok: false, error: "No puedes modificar ese rol o alcance." };
  if (state.userAssignments.some((a) => a.id !== assignmentId && a.userId === existing.userId && a.active && a.role === role &&
    a.organizationId === scope.organizationId && a.brandId === scope.brandId && a.branchId === scope.branchId))
    return { ok: false, error: "Esta asignación ya existe." };
  const previous = `${existing.role}:${existing.organizationId ?? existing.brandId ?? existing.branchId}`;
  Object.assign(existing, { role, organizationId: scope.organizationId, brandId: scope.brandId, branchId: scope.branchId, delegatedActions: [] });
  state.audit.unshift(`${new Date().toISOString()} · Usuario ${actorUserId} cambió asignación ${assignmentId} de ${previous} a ${role}:${scope.organizationId ?? scope.brandId ?? scope.branchId}`);
  return { ok: true, assignment: existing };
}
export function revokeUserAssignment(state: State, actorUserId: number, assignmentId: number): AssignmentResult {
  const existing = state.userAssignments.find((a) => a.id === assignmentId && a.active);
  if (!existing) return { ok: false, error: "La asignación no está activa." };
  if (!canManageUserAssignment(state, actorUserId, existing.userId, existing.role, existing))
    return { ok: false, error: "No puedes revocar esta asignación." };
  existing.active = false;
  state.audit.unshift(`${new Date().toISOString()} · Usuario ${actorUserId} revocó asignación ${assignmentId}`);
  return { ok: true, assignment: existing };
}
export function setUserActive(state: State, actorUserId: number, targetUserId: number, active: boolean): AssignmentResult {
  const user = getUser(state, targetUserId);
  if (!user || actorUserId === targetUserId) return { ok: false, error: "No puedes cambiar el estado de esta persona." };
  const activeAssignments = state.userAssignments.filter((a) => a.userId === targetUserId && a.active);
  const assignments = activeAssignments.length ? activeAssignments : state.userAssignments.filter((a) => a.userId === targetUserId);
  if (!assignments.length || !assignments.every((a) => canManageUserAssignment(state, actorUserId, targetUserId, a.role, a)))
    return { ok: false, error: "No puedes cambiar el estado de una persona con asignaciones fuera de tu alcance." };
  user.active = active;
  state.audit.unshift(`${new Date().toISOString()} · Usuario ${actorUserId} ${active ? "reactivó" : "desactivó"} a ${targetUserId}`);
  return { ok: true };
}
export function userAllowedBranches(state: State, userId: number): string[] {
  const assignments = getActiveAssignments(state, userId);
  if (assignments.length === 0) return [];
  const branchIds = new Set<string>();
  assignments.forEach((a) => {
    if (a.branchId) {
      branchIds.add(a.branchId);
    } else if (a.brandId) {
      Object.entries(state.branches).forEach(([id, b]) => {
        if (b.brandId === a.brandId) branchIds.add(id);
      });
    } else if (a.organizationId) {
      Object.entries(state.branches).forEach(([id, b]) => {
        if (b.organizationId === a.organizationId) branchIds.add(id);
      });
    }
  });
  return Array.from(branchIds);
}
export function assignmentCanInScope(
  state: State,
  assignment: UserAssignment,
  action: string,
  branchId: string,
): boolean {
  if (!assignment.active) return false;
  if (!can(assignment.role, action)) return false;
  const branch = state.branches[branchId];
  if (!branch) return false;
  const inScope =
    (assignment.branchId && assignment.branchId === branchId) ||
    (assignment.brandId && branch.brandId === assignment.brandId) ||
    (assignment.organizationId &&
      branch.organizationId === assignment.organizationId);
  if (!inScope) return false;
  if (
    ["team", "settings"].includes(action) &&
    assignment.role !== "owner"
  ) {
    return assignment.delegatedActions.includes(
      action === "team" ? "manageTeam" : "manageSettings",
    );
  }
  return true;
}
export function userCanInScope(
  state: State,
  userId: number,
  action: string,
  branchId: string,
): boolean {
  const user = getUser(state, userId);
  if (!user || !user.active) return false;
  return getActiveAssignments(state, userId).some((a) =>
    assignmentCanInScope(state, a, action, branchId),
  );
}
export function getActiveDelegation(
  state: State,
  userId: number,
  action: string,
  branchId: string,
): Delegation | undefined {
  if (!getUser(state, userId)?.active || !state.branches[branchId]) return undefined;
  if (!getActiveAssignments(state, userId).some((a) => can(a.role, action) && assignmentBranchIds(state, a).includes(branchId))) return undefined;
  return state.delegations.find(
    (d) =>
      d.grantedToUserId === userId &&
      d.action === action &&
      !d.revokedAt &&
      canGrantDelegation(state, d.grantedBy, d.action, d.scopeType, d.scopeId) &&
      ((d.scopeType === "branch" && d.scopeId === branchId) ||
        (d.scopeType === "brand" &&
          state.branches[branchId]?.brandId === d.scopeId) ||
        (d.scopeType === "organization" &&
          state.branches[branchId]?.organizationId === d.scopeId)),
  );
}
export function userCanWithDelegation(
  state: State,
  userId: number,
  action: string,
  branchId: string,
): boolean {
  if (userCanInScope(state, userId, action, branchId)) return true;
  return !!getActiveDelegation(state, userId, action, branchId);
}
export function getGrantorRoleForScope(
  state: State,
  grantorUserId: number,
  scopeType: Delegation["scopeType"],
  scopeId: string,
): Role | undefined {
  const grantor = getUser(state, grantorUserId);
  if (!grantor || !grantor.active) return undefined;
  const scope: AssignmentScope = scopeType === "branch" ? { branchId: scopeId }
    : scopeType === "brand" ? { brandId: scopeId } : { organizationId: scopeId };
  const branches = assignmentBranchIds(state, scope);
  if (!branches.length) return undefined;
  return getActiveAssignments(state, grantorUserId).find((a) =>
    ["owner", "generalAdmin", "admin"].includes(a.role) &&
    branches.every((id) => assignmentCanInScope(state, a, "team", id)),
  )?.role;
}
export function canGrantDelegation(
  state: State,
  grantorUserId: number,
  action: string,
  scopeType: Delegation["scopeType"],
  scopeId: string,
): boolean {
  const scope: AssignmentScope = scopeType === "branch" ? { branchId: scopeId }
    : scopeType === "brand" ? { brandId: scopeId } : { organizationId: scopeId };
  const branches = assignmentBranchIds(state, scope);
  if (!branches.length || !["approve", "catalog", "stock", "cash", "team", "settings"].includes(action)) return false;
  return getActiveAssignments(state, grantorUserId).some((a) =>
    ["owner", "generalAdmin", "admin"].includes(a.role) &&
    branches.every((id) => assignmentCanInScope(state, a, "team", id) && assignmentCanInScope(state, a, action, id)),
  );
}
export function grantDelegation(
  state: State,
  grantorUserId: number,
  grantedToUserId: number,
  action: string,
  scopeType: Delegation["scopeType"],
  scopeId: string,
): { ok: boolean; error?: string } {
  const grantor = getUser(state, grantorUserId);
  const grantee = getUser(state, grantedToUserId);
  if (!grantor || !grantor.active)
    return { ok: false, error: "El otorgante no existe o está inactivo." };
  if (!grantee || !grantee.active)
    return { ok: false, error: "El beneficiario no existe o está inactivo." };
  if (grantor.id === grantee.id)
    return { ok: false, error: "No puedes delegarte a ti mismo." };
  if (!canGrantDelegation(state, grantorUserId, action, scopeType, scopeId))
    return {
      ok: false,
      error: "No tienes autoridad para delegar esa acción en ese alcance.",
    };
  const scope: AssignmentScope = scopeType === "branch" ? { branchId: scopeId }
    : scopeType === "brand" ? { brandId: scopeId } : { organizationId: scopeId };
  const branches = assignmentBranchIds(state, scope);
  if (!getActiveAssignments(state, grantedToUserId).some((a) =>
    can(a.role, action) && branches.every((id) => assignmentBranchIds(state, a).includes(id)) &&
    getActiveAssignments(state, grantorUserId).some((manager) => canManageRole(manager.role, a.role) &&
      branches.every((id) => assignmentCanInScope(state, manager, "team", id) && assignmentCanInScope(state, manager, action, id))),
  )) return { ok: false, error: "El beneficiario no tiene un rol y alcance compatibles con esta acción." };
  state.delegations.push({
    id: Date.now(),
    grantedBy: grantorUserId,
    grantedToUserId,
    action,
    scopeType,
    scopeId,
    grantedAt: new Date().toISOString(),
  });
  state.audit.unshift(`${new Date().toISOString()} · Usuario ${grantorUserId} delegó ${action} a ${grantedToUserId} en ${scopeType}:${scopeId}`);
  return { ok: true };
}
export function revokeDelegation(
  state: State,
  revokerUserId: number,
  delegationId: number,
): { ok: boolean; error?: string } {
  const delegation = state.delegations.find((d) => d.id === delegationId);
  if (!delegation)
    return { ok: false, error: "La delegación no existe." };
  if (delegation.revokedAt) return { ok: false, error: "La delegación ya fue revocada." };
  if (delegation.grantedBy !== revokerUserId)
    return {
      ok: false,
      error: "Solo quien concedió la delegación puede revocarla.",
    };
  delegation.revokedAt = new Date().toISOString();
  state.audit.unshift(`${delegation.revokedAt} · Usuario ${revokerUserId} revocó delegación ${delegationId}`);
  return { ok: true };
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
  cardPaid?: number;
  creditPaid?: number;
  customerId?: number;
  discount?: number;
  createdAt: string;
  commercialStatus: "completed" | "partially_refunded" | "refunded" | "voided";
  paymentStatus: "confirmed" | "pending" | "partially_refunded" | "refunded" | "voided";
  documentStatus: "simulated" | "adjustment_simulated" | "voided";
  refundedItems: Record<number, number>;
  refundedTotal: number;
  refundedCash: number;
  refundedCard: number;
  id: string;
  branch: string;
  cashier: string;
  total: number;
  method: string;
  time: string;
  items: { id: number; qty: number; price: number }[];
  status: string;
}
export type RequestStatus =
  | "Pendiente"
  | "Aprobada"
  | "Rechazada"
  | "Vencida"
  | "Utilizada"
  | "En tránsito"
  | "Recibida";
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
  status: RequestStatus;
  by: Role;
  assignedTo?: Role;
  organizationId?: string;
  brandId?: string;
  saleAction?: "refund" | "void";
  returnItems?: Record<number, number>;
  customerId?: number;
  saleId?: string;
  amount?: number;
  expiresAt?: string;
  consumedAt?: string;
  consumedBy?: Role;
  resolvedAt?: string;
  resolutionReason?: string;
}
export function isRequestValid(request: Request, now: string): boolean {
  if (request.status !== "Pendiente") return false;
  if (request.expiresAt && new Date(request.expiresAt).getTime() <= new Date(now).getTime())
    return false;
  return true;
}
export function approvalRoleForRequest(
  state: State,
  by: Role,
  type: string,
  branchId: string,
): Role {
  if (
    by === "cashier" &&
    (["descuento", "fiado", "ingreso", "retiro", "income", "expense", "personal_withdrawal", "incidencia"].includes(type) ||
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
  entries: CustomerEntry[];
}
export interface CustomerEntry {
  id: number;
  at: string;
  kind: "charge" | "payment" | "refund" | "cash_return";
  amount: number;
  saleId?: string;
  note: string;
}
export interface CashTurn {
  id: number;
  branch: string;
  operator: Role;
  openedAt: string;
  closedAt?: string;
  openingFund: number;
  expectedAtClose?: number;
  counted?: number;
}
export type CashMovementKind =
  | "opening" | "sale_cash" | "sale_card" | "credit_payment"
  | "refund_cash" | "refund_card" | "income" | "expense"
  | "personal_withdrawal" | "closing";
export interface CashMovement {
  id: number;
  branch: string;
  turnId: number;
  at: string;
  kind: CashMovementKind;
  operator: Role;
  amount: number;
  note: string;
  saleId?: string;
  customerId?: number;
}
export interface PaymentAttempt {
  id: number;
  branch: string;
  at: string;
  method: string;
  amount: number;
  status: "rejected";
}
export interface SaleAdjustment {
  id: number;
  saleId: string;
  branch: string;
  at: string;
  action: "refund" | "void";
  amount: number;
  items: Record<number, number>;
  operator: Role;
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
  cashTurns: CashTurn[];
  cashMovements: CashMovement[];
  paymentAttempts: PaymentAttempt[];
  saleAdjustments: SaleAdjustment[];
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
  users: User[];
  userAssignments: UserAssignment[];
  delegations: Delegation[];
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
      createdAt: new Date().toISOString(),
      commercialStatus: "completed",
      paymentStatus: "confirmed",
      documentStatus: "simulated",
      refundedItems: {},
      refundedTotal: 0,
      refundedCash: 0,
      refundedCard: 0,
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
      createdAt: new Date().toISOString(),
      commercialStatus: "completed",
      paymentStatus: "confirmed",
      documentStatus: "simulated",
      refundedItems: {},
      refundedTotal: 0,
      refundedCash: 0,
      refundedCard: 0,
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
      createdAt: new Date().toISOString(),
      commercialStatus: "completed",
      paymentStatus: "confirmed",
      documentStatus: "simulated",
      refundedItems: {},
      refundedTotal: 0,
      refundedCash: 0,
      refundedCard: 0,
      branch: "Ñuñoa",
      cashier: "cashier",
      total: 16750,
      method: "Tarjeta",
      time: "14:29",
      items: [],
      status: "Completada",
    },
  ],
  cashTurns: [
    { id: 101, branch: "Providencia", operator: "cashier", openedAt: new Date().toISOString(), closedAt: new Date().toISOString(), openingFund: 0, expectedAtClose: 8390, counted: 8390 },
    { id: 102, branch: "Ñuñoa", operator: "cashier", openedAt: new Date().toISOString(), closedAt: new Date().toISOString(), openingFund: 0, expectedAtClose: 0, counted: 0 },
  ],
  cashMovements: [
    { id: 1, branch: "Providencia", turnId: 101, at: new Date().toISOString(), kind: "sale_card", operator: "cashier", amount: 12480, note: "Venta V-1048 · tarjeta simulada", saleId: "V-1048" },
    { id: 2, branch: "Providencia", turnId: 101, at: new Date().toISOString(), kind: "sale_cash", operator: "owner", amount: 8390, note: "Venta V-1047 · efectivo", saleId: "V-1047" },
    { id: 3, branch: "Ñuñoa", turnId: 102, at: new Date().toISOString(), kind: "sale_card", operator: "cashier", amount: 16750, note: "Venta V-1046 · tarjeta simulada", saleId: "V-1046" },
  ],
  paymentAttempts: [],
  saleAdjustments: [],
  requests: [],
  customers: [
    {
      id: 1,
      name: "María González",
      debt: 12500,
      limit: 30000,
      branch: "Providencia",
      entries: [{ id: 1, at: new Date().toISOString(), kind: "charge", amount: 12500, note: "Saldo inicial de demostración" }],
    },
    {
      id: 2,
      name: "Pedro Ramírez",
      debt: 6800,
      limit: 20000,
      branch: "Providencia",
      entries: [{ id: 2, at: new Date().toISOString(), kind: "charge", amount: 6800, note: "Saldo inicial de demostración" }],
    },
    { id: 3, name: "Ana Torres", debt: 0, limit: 25000, branch: "Ñuñoa", entries: [] },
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
    {
      id: 4,
      name: "Valentina Soto",
      role: "cashier",
      branch: "La Reina",
      branchIds: ["La Reina"],
      active: true,
    },
  ],
  users: [
    { id: 1, name: "Camila Rojas", active: true },
    { id: 2, name: "Javiera Muñoz", active: true },
    { id: 3, name: "Diego Pérez", active: true },
    { id: 4, name: "Valentina Soto", active: true },
    { id: 5, name: "Camila Morales", active: true },
    { id: 6, name: "Martín Silva", active: true },
    { id: 7, name: "Vicente López", active: true },
    { id: 8, name: "Francisca Morales", active: true },
    { id: 9, name: "Andrés Soto", active: true },
  ],
  userAssignments: [
    { id: 8, userId: 7, role: "owner", organizationId: "org-barrio", delegatedActions: [], active: true },
    { id: 9, userId: 8, role: "generalAdmin", brandId: "marca-despensa", delegatedActions: ["manageTeam"], active: true },
    { id: 10, userId: 9, role: "supervisor", branchId: "Providencia", delegatedActions: [], active: true },
    {
      id: 1,
      userId: 1,
      role: "admin",
      branchId: "Providencia",
      delegatedActions: ["manageTeam"],
      active: true,
    },
    {
      id: 2,
      userId: 2,
      role: "cashier",
      branchId: "Providencia",
      delegatedActions: [],
      active: true,
    },
    {
      id: 3,
      userId: 3,
      role: "inventory",
      branchId: "Providencia",
      delegatedActions: [],
      active: true,
    },
    {
      id: 4,
      userId: 3,
      role: "inventory",
      branchId: "La Reina",
      delegatedActions: [],
      active: true,
    },
    {
      id: 5,
      userId: 4,
      role: "cashier",
      branchId: "La Reina",
      delegatedActions: [],
      active: true,
    },
    {
      id: 6,
      userId: 5,
      role: "generalAdmin",
      brandId: "marca-despensa",
      delegatedActions: ["manageTeam"],
      active: true,
    },
    {
      id: 7,
      userId: 6,
      role: "generalAdmin",
      brandId: "marca-don-pedro",
      delegatedActions: ["manageTeam"],
      active: true,
    },
  ],
  delegations: [],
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
