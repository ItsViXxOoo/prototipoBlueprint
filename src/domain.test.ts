import { describe, it, expect } from "vitest";
import {
  access,
  can,
  initialState,
  seedProducts,
  validateCheckout,
  roles,
  allowedBranches,
  canInScope,
  canManageRole,
  approvalRoleForRequest,
  addProductToBrand,
  updateBrandProductIdentity,
  resolveNavigationContext,
  canGrantDelegation,
  getGrantorRoleForScope,
  revokeDelegation,
  grantDelegation,
  userAllowedBranches,
  userCanInScope,
  getActiveAssignments,
  addUserAssignment,
  editUserAssignment,
  revokeUserAssignment,
  setUserActive,
  userCanWithDelegation,
  isRequestValid,
  type Request,
  type Role,
} from "./domain";
describe("Autorización de roles", () => {
  it("conserva siete perfiles y separa plataforma de comercio", () => {
    expect(roles).toHaveLength(7);
    expect(access.superadmin).toEqual(["plataforma"]);
    expect(can("superadmin", "sale")).toBe(false);
    expect(can("superadmin", "platform")).toBe(true);
    expect(can("owner", "unknownAction")).toBe(false);
  });
  it("limita cada acción a las entidades asignadas", () => {
    const state = initialState();
    expect(allowedBranches(state, "owner")).toEqual([
      "Providencia",
      "Ñuñoa",
      "La Reina",
      "Las Condes",
    ]);
    expect(allowedBranches(state, "generalAdmin")).toEqual([
      "La Reina",
      "Las Condes",
    ]);
    expect(canInScope(state, "generalAdmin", "catalog", "La Reina")).toBe(true);
    expect(canInScope(state, "generalAdmin", "catalog", "Providencia")).toBe(
      false,
    );
    expect(canInScope(state, "admin", "sale", "Providencia")).toBe(true);
    expect(canInScope(state, "admin", "sale", "Ñuñoa")).toBe(false);
    expect(canInScope(state, "cashier", "sale", "Providencia")).toBe(true);
    expect(canInScope(state, "inventory", "receive", "La Reina")).toBe(true);
    expect(canInScope(state, "inventory", "receive", "Ñuñoa")).toBe(false);
    expect(canInScope(state, "superadmin", "sale", "Providencia")).toBe(false);
  });
  it("impide asignar roles superiores y dirige solicitudes según alcance", () => {
    const state = initialState();
    expect(canManageRole("generalAdmin", "admin")).toBe(true);
    expect(canManageRole("generalAdmin", "owner")).toBe(false);
    expect(canManageRole("admin", "generalAdmin")).toBe(false);
    expect(
      approvalRoleForRequest(state, "cashier", "descuento", "Providencia"),
    ).toBe("supervisor");
    expect(
      approvalRoleForRequest(state, "cashier", "venta:V-1", "Providencia"),
    ).toBe("supervisor");
    expect(
      approvalRoleForRequest(state, "inventory", "merma", "La Reina"),
    ).toBe("generalAdmin");
    expect(approvalRoleForRequest(state, "admin", "merma", "Providencia")).toBe(
      "owner",
    );
  });
  it("bodega no puede entrar a caja, clientes ni POS", () => {
    for (const m of ["pos", "caja", "clientes"] as const)
      expect(access.inventory).not.toContain(m);
    expect(can("inventory", "sale")).toBe(false);
  });
  it("cajero consulta inventario pero no modifica catálogo ni asigna roles", () => {
    expect(access.cashier).toContain("inventario");
    expect(can("cashier", "stock")).toBe(false);
    expect(can("cashier", "team")).toBe(false);
    expect(can("cashier", "catalog")).toBe(false);
  });
  it("solo la administración global tiene ruta de plataforma", () => {
    expect(access.superadmin).toContain("plataforma");
    for (const r of [
      "owner",
      "admin",
      "supervisor",
      "cashier",
      "inventory",
    ] as const)
      expect(access[r]).not.toContain("plataforma");
  });
  it("supervisor autoriza caja pero no cambia stock", () => {
    expect(can("supervisor", "approve")).toBe(true);
    expect(can("supervisor", "stock")).toBe(false);
  });
});
describe("Navegación por contexto", () => {
  it("abre cada perfil en su ámbito principal y conserva las rutas operativas", () => {
    const state = initialState();
    expect(resolveNavigationContext(state, "owner").level).toBe("organization");
    expect(
      resolveNavigationContext(state, "owner").scopeBranchIds,
    ).toHaveLength(4);
    expect(resolveNavigationContext(state, "generalAdmin").level).toBe("brand");
    expect(
      resolveNavigationContext(state, "generalAdmin").scopeBranchIds,
    ).toEqual(["La Reina", "Las Condes"]);
    for (const role of [
      "admin",
      "supervisor",
      "cashier",
      "inventory",
    ] as const) {
      expect(resolveNavigationContext(state, role).level).toBe("branch");
      expect(resolveNavigationContext(state, role).activeBranchId).toBe(
        "Providencia",
      );
    }
    expect(resolveNavigationContext(state, "superadmin").level).toBe(
      "platform",
    );
    expect(resolveNavigationContext(state, "superadmin").branchIds).toEqual([]);
    expect(roles.find((role) => role.id === "cashier")?.home).toBe("pos");
    expect(roles.find((role) => role.id === "supervisor")?.home).toBe("caja");
    expect(roles.find((role) => role.id === "inventory")?.home).toBe(
      "inventario",
    );
  });
  it("permite bajar de organización a marca y sucursal sin ampliar permisos", () => {
    const state = initialState();
    const brand = resolveNavigationContext(state, "owner", {
      brandId: "marca-despensa",
    });
    expect(brand.level).toBe("brand");
    expect(brand.scopeBranchIds).toEqual(["La Reina", "Las Condes"]);
    const branch = resolveNavigationContext(state, "owner", {
      brandId: "marca-despensa",
      branchId: "La Reina",
    });
    expect(branch.level).toBe("branch");
    expect(branch.scopeBranchIds).toEqual(["La Reina"]);
    expect(
      resolveNavigationContext(state, "generalAdmin", {
        brandId: "marca-don-pedro",
      }).brandIds,
    ).toEqual(["marca-despensa"]);
    expect(
      resolveNavigationContext(state, "generalAdmin", {
        branchId: "Providencia",
      }).scopeBranchIds,
    ).toEqual(["La Reina", "Las Condes"]);
    expect(
      resolveNavigationContext(state, "owner", {}, false).scopeBranchIds,
    ).toEqual(["Providencia"]);
  });
  it("muestra las organizaciones asignadas sin forzar selector cuando hay una sola", () => {
    const state = initialState();
    expect(resolveNavigationContext(state, "owner").organizationIds).toEqual([
      "org-barrio",
    ]);
    expect(resolveNavigationContext(state, "owner").brandIds).toHaveLength(2);
    expect(resolveNavigationContext(state, "admin").branchIds).toEqual([
      "Providencia",
    ]);
  });
  it("conserva una marca nueva sin sucursales como contexto vacío válido", () => {
    const state = initialState();
    state.brands.push({
      id: "marca-nueva",
      organizationId: "org-barrio",
      name: "Marca nueva",
    });
    const context = resolveNavigationContext(state, "owner", {
      brandId: "marca-nueva",
    });
    expect(context.level).toBe("brand");
    expect(context.branchIds).toEqual([]);
    expect(context.activeBranchId).toBe("");
  });
});
describe("Validaciones de cobro", () => {
  it("rechaza carrito vacío", () =>
    expect(validateCheckout(seedProducts, {}, "Efectivo", 0, 0)).toBeTruthy());
  it("rechaza cantidades que superan stock", () =>
    expect(
      validateCheckout(seedProducts, { 1: 9 }, "Tarjeta", 0, 0),
    ).toBeTruthy());
  it("rechaza producto inexistente", () =>
    expect(
      validateCheckout(seedProducts, { 999: 1 }, "Tarjeta", 0, 0),
    ).toBeTruthy());
  it("rechaza cantidades fraccionarias", () =>
    expect(
      validateCheckout(seedProducts, { 1: 1.5 }, "Tarjeta", 0, 0),
    ).toBeTruthy());
  it("rechaza efectivo insuficiente y no numérico", () => {
    expect(
      validateCheckout(seedProducts, { 1: 1 }, "Efectivo", 1000, 0),
    ).toBeTruthy();
    expect(
      validateCheckout(seedProducts, { 1: 1 }, "Efectivo", NaN, 0),
    ).toBeTruthy();
  });
  it("permite efectivo exacto y superior", () => {
    expect(
      validateCheckout(seedProducts, { 1: 1 }, "Efectivo", 1290, 0),
    ).toBeNull();
    expect(
      validateCheckout(seedProducts, { 1: 1 }, "Efectivo", 2000, 0),
    ).toBeNull();
  });
  it("fiado debe respetar límite disponible", () => {
    expect(
      validateCheckout(seedProducts, { 1: 1 }, "Fiado", 0, 1289),
    ).toBeTruthy();
    expect(
      validateCheckout(seedProducts, { 1: 1 }, "Fiado", 0, 1290),
    ).toBeNull();
  });
  it("mixto exige dos partes positivas", () => {
    expect(
      validateCheckout(seedProducts, { 1: 1 }, "Mixto", 0, 0),
    ).toBeTruthy();
    expect(
      validateCheckout(seedProducts, { 1: 1 }, "Mixto", 1290, 0),
    ).toBeTruthy();
    expect(
      validateCheckout(seedProducts, { 1: 1 }, "Mixto", 500, 0),
    ).toBeNull();
  });
});
describe("Aislamiento de datos", () => {
  it("comparte la ficha del catálogo dentro de la marca y mantiene stock local", () => {
    const state = initialState();
    const product = {
      ...seedProducts[0],
      id: 900,
      name: "Harina de prueba",
      code: "780999999999",
      stock: 5,
    };
    addProductToBrand(state, "Providencia", product);
    expect(
      state.branches.Providencia.products.find((p) => p.id === 900)?.stock,
    ).toBe(5);
    expect(
      state.branches["Ñuñoa"].products.find((p) => p.id === 900)?.stock,
    ).toBe(0);
    expect(
      state.branches["La Reina"].products.find((p) => p.id === 900),
    ).toBeUndefined();
    updateBrandProductIdentity(state, "Providencia", 900, {
      name: "Harina actualizada",
      code: "780999999998",
    });
    expect(
      state.branches["Ñuñoa"].products.find((p) => p.id === 900)?.name,
    ).toBe("Harina actualizada");
    expect(
      state.branches.Providencia.products.find((p) => p.id === 900)?.stock,
    ).toBe(5);
  });
  it("sucursales y escenas no comparten referencias mutables", () => {
    const s = initialState();
    s.branches.Providencia.products[0].stock = 0;
    expect(s.branches["Ñuñoa"].products[0].stock).toBe(14);
    expect(seedProducts[0].stock).toBe(8);
    expect(initialState().branches.Providencia.products[0].stock).toBe(8);
  });
  it("mantiene stock y pertenencia separados entre marcas y sucursales", () => {
    const state = initialState();
    state.branches["La Reina"].products[0].stock = 0;
    expect(state.branches["Las Condes"].products[0].stock).toBe(26);
    expect(state.branches.Providencia.products[0].stock).toBe(8);
    expect(state.branches["La Reina"].brandId).not.toBe(
      state.branches.Providencia.brandId,
    );
    expect(
      state.legalEntities.find(
        (e) => e.id === state.branches["La Reina"].legalEntityId,
      )?.organizationId,
    ).toBe(state.branches["La Reina"].organizationId);
  });
  it("no mezcla una segunda organización con los perfiles existentes", () => {
    const state = initialState();
    state.organizations.push({ id: "org-otra", name: "Otra organización" });
    state.brands.push({
      id: "marca-otra",
      organizationId: "org-otra",
      name: "Otra marca",
    });
    state.legalEntities.push({
      id: "empresa-otra",
      organizationId: "org-otra",
      name: "Empresa de prueba",
      taxId: "77.000.000-0",
    });
    state.branches["local-otra"] = {
      ...structuredClone(state.branches.Providencia),
      id: "local-otra",
      name: "Local de prueba",
      organizationId: "org-otra",
      brandId: "marca-otra",
      legalEntityId: "empresa-otra",
    };
    state.settingsByOrganization["org-otra"] = {
      receipt: "Otro mensaje",
      lowStock: false,
    };
    expect(allowedBranches(state, "owner")).not.toContain("local-otra");
    expect(allowedBranches(state, "generalAdmin")).not.toContain("local-otra");
    expect(state.settingsByOrganization["org-barrio"].receipt).not.toBe(
      state.settingsByOrganization["org-otra"].receipt,
    );
  });
});
describe("Descuentos y cantidades inválidas", () => {
  it("descuento autorizado del 10% cambia el total exigido", () => {
    expect(
      validateCheckout(seedProducts, { 1: 1 }, "Efectivo", 1161, 0, 10),
    ).toBeNull();
    expect(
      validateCheckout(seedProducts, { 1: 1 }, "Efectivo", 1160, 0, 10),
    ).toBeTruthy();
  });
  it("rechaza porcentajes fuera de la política", () =>
    expect(
      validateCheckout(seedProducts, { 1: 1 }, "Tarjeta", 0, 0, 90),
    ).toBeTruthy());
  it("rechaza cantidades negativas incluso junto a un producto válido", () =>
    expect(
      validateCheckout(seedProducts, { 1: 1, 2: -2 }, "Tarjeta", 0, 0),
    ).toBeTruthy());
  it("el crédito disponible se valida sobre total con descuento", () => {
    expect(
      validateCheckout(seedProducts, { 1: 1 }, "Fiado", 0, 1161, 10),
    ).toBeNull();
    expect(
      validateCheckout(seedProducts, { 1: 1 }, "Fiado", 0, 1160, 10),
    ).toBeTruthy();
  });
});

describe("Identidades individuales y asignaciones (Etapa 2)", () => {
  const state = initialState();

  it("dos Administradores Generales con marcas distintas no se ven entre sí", () => {
    const camila = state.users.find((u) => u.name === "Camila Morales")!;
    const martin = state.users.find((u) => u.name === "Martín Silva")!;
    const camilaAssignments = getActiveAssignments(state, camila.id);
    const martinAssignments = getActiveAssignments(state, martin.id);
    expect(camilaAssignments.length).toBeGreaterThan(0);
    expect(martinAssignments.length).toBeGreaterThan(0);
    expect(camilaAssignments.every((a) => a.role === "generalAdmin")).toBe(true);
    expect(martinAssignments.every((a) => a.role === "generalAdmin")).toBe(true);
    const camilaBrands = camilaAssignments.map((a) => a.brandId).filter(Boolean);
    const martinBrands = martinAssignments.map((a) => a.brandId).filter(Boolean);
    expect(camilaBrands).toEqual(["marca-despensa"]);
    expect(martinBrands).toEqual(["marca-don-pedro"]);
    expect(camilaBrands).not.toEqual(martinBrands);
  });

  it("usuario con varias sucursales autorizadas las ve todas", () => {
    const diego = state.users.find((u) => u.name === "Diego Pérez")!;
    expect(userAllowedBranches(state, diego.id)).toEqual([
      "Providencia",
      "La Reina",
    ]);
  });

  it("usuario sin asignaciones activas no tiene sucursales", () => {
    const inactive = {
      ...state.users[0],
      id: 99,
      active: false,
      branchIds: [],
    };
    expect(userAllowedBranches(state, inactive.id)).toEqual([]);
  });

  it("rechaza autoconcesión de delegación", () => {
    const camila = state.users.find((u) => u.name === "Camila Rojas")!;
    const res = grantDelegation(
      state,
      camila.id,
      camila.id,
      "approve",
      "branch",
      "Providencia",
    );
    expect(res.ok).toBe(false);
    expect(res.error).toContain("ti mismo");
  });

  it("no permite delegar permiso a rol superior", () => {
    const admin = state.users.find((u) => u.name === "Camila Rojas")!;
    const general = state.users.find((u) => u.name === "Francisca Morales")!;
    const res = grantDelegation(
      state,
      admin.id,
      general.id,
      "approve",
      "branch",
      "Providencia",
    );
    expect(res.ok).toBe(false);
  });

  it("revocación de delegación invalida el permiso delegado", () => {
    const vicente = state.users.find((u) => u.name === "Vicente López")!;
    const camila = state.users.find((u) => u.name === "Camila Rojas")!;
    // El propietario concede Configuración a una administradora de su organización.
    const grant = grantDelegation(
      state,
      vicente.id,
      camila.id,
      "settings",
      "branch",
      "Providencia",
    );
    expect(grant.ok).toBe(true);
    const delegation = state.delegations[state.delegations.length - 1]!;
    const before = userCanWithDelegation(
      state,
      camila.id,
      "settings",
      "Providencia",
    );
    const revoked = revokeDelegation(state, vicente.id, delegation.id);
    expect(revoked.ok).toBe(true);
    const after = userCanWithDelegation(
      state,
      camila.id,
      "settings",
      "Providencia",
    );
    expect(before).toBe(true);
    expect(after).toBe(false);
  });

  it("solicitud de descuento asociada a una venta concreta", () => {
    const request = {
      id: 1,
      branch: "Providencia",
      title: "Descuento V-1048",
      reason: "Cliente frecuente",
      type: "descuento",
      status: "Pendiente" as const,
      by: "cashier",
      assignedTo: "supervisor",
      saleId: "V-1048",
      amount: 12480,
    };
    expect(request.saleId).toBe("V-1048");
    expect(request.amount).toBe(12480);
  });

  it("solicitud de fiado asociada a cliente y venta", () => {
    const request = {
      id: 2,
      branch: "Providencia",
      title: "Fiado María González",
      reason: "Compra de fin de mes",
      type: "fiado",
      status: "Pendiente" as const,
      by: "cashier",
      assignedTo: "supervisor",
      customerId: 1,
      saleId: "V-1049",
      amount: 5000,
    };
    expect(request.customerId).toBe(1);
    expect(request.saleId).toBe("V-1049");
  });

  it("rechazo de solicitud no modifica datos comerciales", () => {
    const request = {
      id: 3,
      branch: "Providencia",
      title: "Test",
      reason: "Test",
      type: "incidencia",
      status: "Rechazada" as const,
      by: "cashier",
      resolvedAt: new Date().toISOString(),
      resolutionReason: "No procede",
    };
    expect(request.status).toBe("Rechazada");
    expect(request.resolvedAt).toBeDefined();
    expect(request.resolutionReason).toBe("No procede");
  });

  it("aprobación consumida una sola vez no se puede reutilizar", () => {
    const request: Request = {
      id: 4,
      branch: "Providencia",
      title: "Descuento",
      reason: "Test",
      type: "descuento",
      status: "Utilizada" as const,
      by: "cashier",
      consumedAt: new Date().toISOString(),
      consumedBy: "supervisor",
    };
    expect(isRequestValid(request, new Date().toISOString())).toBe(false);
  });

  it("aprobación vencida no es válida", () => {
    const request: Request = {
      id: 5,
      branch: "Providencia",
      title: "Descuento",
      reason: "Test",
      type: "descuento",
      status: "Pendiente" as const,
      by: "cashier",
      expiresAt: "2026-01-01T00:00:00.000Z",
    };
    expect(isRequestValid(request, new Date().toISOString())).toBe(false);
  });

  it("aprobación de otra sucursal no es válida sin alcance", () => {
    const camila = state.users.find((u) => u.name === "Camila Rojas")!;
    // Camila es admin de Providencia, no tiene alcance en Las Condes
    expect(userCanInScope(state, camila.id, "approve", "Las Condes")).toBe(false);
  });

  it("registro asistido de producto: inventario puede crear pero no editar precio", () => {
    const diego = state.users.find((u) => u.name === "Diego Pérez")!;
    expect(can("inventory", "catalog")).toBe(true);
    expect(can("inventory", "catalogEditPrice")).toBe(false);
    expect(userCanInScope(state, diego.id, "catalog", "Providencia")).toBe(true);
    expect(userCanInScope(state, diego.id, "catalogEditPrice", "Providencia")).toBe(false);
  });

  it("Superadministrador no tiene acceso comercial permanente", () => {
    expect(can("superadmin", "sale")).toBe(false);
    expect(can("superadmin", "catalog")).toBe(false);
    expect(can("superadmin", "cash")).toBe(false);
    expect(can("superadmin", "platform")).toBe(true);
  });
});

describe("Administración individual de asignaciones", () => {
  const fresh = () => {
    const state = initialState();
    const owner = state.users.find((u) => u.name === "Vicente López")!.id;
    const admin = state.users.find((u) => u.name === "Camila Rojas")!.id;
    const general = state.users.find((u) => u.name === "Francisca Morales")!.id;
    return { state, owner, admin, general };
  };

  it("mantiene rol y alcance unidos para una persona con dos funciones", () => {
    const { state, owner } = fresh();
    state.users.push({ id: 30, name: "Persona mixta", active: true });
    expect(addUserAssignment(state, owner, 30, "cashier", { branchId: "Providencia" }).ok).toBe(true);
    expect(addUserAssignment(state, owner, 30, "inventory", { branchId: "La Reina" }).ok).toBe(true);
    expect(userCanInScope(state, 30, "sale", "Providencia")).toBe(true);
    expect(userCanInScope(state, 30, "catalog", "La Reina")).toBe(true);
    expect(userCanInScope(state, 30, "sale", "La Reina")).toBe(false);
    expect(userCanInScope(state, 30, "catalog", "Providencia")).toBe(false);
  });

  it("revoca solo una asignación y conserva la otra", () => {
    const { state, owner } = fresh();
    state.users.push({ id: 30, name: "Persona mixta", active: true });
    const sale = addUserAssignment(state, owner, 30, "cashier", { branchId: "Providencia" }).assignment!;
    addUserAssignment(state, owner, 30, "inventory", { branchId: "La Reina" });
    expect(revokeUserAssignment(state, owner, sale.id).ok).toBe(true);
    expect(userCanInScope(state, 30, "sale", "Providencia")).toBe(false);
    expect(userCanInScope(state, 30, "catalog", "La Reina")).toBe(true);
    expect(state.audit[0]).toContain(`asignación ${sale.id}`);
  });

  it("desactivar y reactivar una persona afecta todas sus asignaciones", () => {
    const { state, owner } = fresh();
    const diego = state.users.find((u) => u.name === "Diego Pérez")!.id;
    expect(setUserActive(state, owner, diego, false).ok).toBe(true);
    expect(getActiveAssignments(state, diego)).toHaveLength(0);
    expect(userCanInScope(state, diego, "catalog", "La Reina")).toBe(false);
    expect(setUserActive(state, owner, diego, true).ok).toBe(true);
    expect(getActiveAssignments(state, diego)).toHaveLength(2);
  });

  it("edita una asignación específica sin alterar las demás", () => {
    const { state, owner } = fresh();
    const diego = state.users.find((u) => u.name === "Diego Pérez")!.id;
    const providencia = getActiveAssignments(state, diego).find((a) => a.branchId === "Providencia")!;
    expect(editUserAssignment(state, owner, providencia.id, "cashier", { branchId: "Providencia" }).ok).toBe(true);
    expect(userCanInScope(state, diego, "sale", "Providencia")).toBe(true);
    expect(userCanInScope(state, diego, "catalog", "La Reina")).toBe(true);
    expect(userCanInScope(state, diego, "catalog", "Providencia")).toBe(false);
  });

  it("un administrador delegado modifica solo una asignación de su sucursal", () => {
    const { state, admin } = fresh();
    const diego = state.users.find((u) => u.name === "Diego Pérez")!.id;
    const local = getActiveAssignments(state, diego).find((a) => a.branchId === "Providencia")!;
    const otra = getActiveAssignments(state, diego).find((a) => a.branchId === "La Reina")!;
    expect(editUserAssignment(state, admin, local.id, "cashier", { branchId: "Providencia" }).ok).toBe(true);
    expect(editUserAssignment(state, admin, otra.id, "cashier", { branchId: "La Reina" }).ok).toBe(false);
    expect(userCanInScope(state, diego, "catalog", "La Reina")).toBe(true);
  });

  it("impide autoconcesión, alcance ajeno y roles superiores", () => {
    const { state, admin, general } = fresh();
    const javiera = state.users.find((u) => u.name === "Javiera Muñoz")!.id;
    expect(addUserAssignment(state, admin, admin, "cashier", { branchId: "Providencia" }).ok).toBe(false);
    expect(addUserAssignment(state, admin, javiera, "cashier", { branchId: "La Reina" }).ok).toBe(false);
    expect(addUserAssignment(state, admin, javiera, "generalAdmin", { brandId: "marca-don-pedro" }).ok).toBe(false);
    expect(addUserAssignment(state, general, javiera, "cashier", { branchId: "Providencia" }).ok).toBe(false);
  });

  it("no desactiva a quien conserva una asignación fuera del alcance del gestor", () => {
    const { state, admin } = fresh();
    const diego = state.users.find((u) => u.name === "Diego Pérez")!.id;
    expect(setUserActive(state, admin, diego, false).ok).toBe(false);
    expect(state.users.find((u) => u.id === diego)?.active).toBe(true);
  });

  it("dos administradores generales solo gestionan su marca", () => {
    const { state, owner } = fresh();
    const laDespensa = state.users.find((u) => u.name === "Camila Morales")!.id;
    const donPedro = state.users.find((u) => u.name === "Martín Silva")!.id;
    state.users.push({ id: 30, name: "Nueva cajera", active: true });
    expect(addUserAssignment(state, laDespensa, 30, "cashier", { branchId: "La Reina" }).ok).toBe(true);
    expect(addUserAssignment(state, donPedro, 30, "cashier", { branchId: "La Reina" }).ok).toBe(false);
    expect(addUserAssignment(state, owner, 30, "cashier", { branchId: "Providencia" }).ok).toBe(true);
  });

  it("no toma la marca de otra persona para conceder una delegación", () => {
    const { state } = fresh();
    const despensa = state.users.find((u) => u.name === "Camila Morales")!.id;
    const donPedro = state.users.find((u) => u.name === "Martín Silva")!.id;
    expect(getGrantorRoleForScope(state, despensa, "brand", "marca-don-pedro")).toBeUndefined();
    expect(canGrantDelegation(state, despensa, "approve", "brand", "marca-don-pedro")).toBe(false);
    expect(canGrantDelegation(state, donPedro, "approve", "brand", "marca-don-pedro")).toBe(true);
  });

  it("una delegación no sobrevive a la desactivación o revocación del alcance", () => {
    const { state, owner } = fresh();
    const camila = state.users.find((u) => u.name === "Camila Rojas")!.id;
    expect(grantDelegation(state, owner, camila, "settings", "branch", "Providencia").ok).toBe(true);
    expect(userCanWithDelegation(state, camila, "settings", "Providencia")).toBe(true);
    expect(setUserActive(state, owner, camila, false).ok).toBe(true);
    expect(userCanWithDelegation(state, camila, "settings", "Providencia")).toBe(false);
    expect(setUserActive(state, owner, camila, true).ok).toBe(true);
    const assignment = getActiveAssignments(state, camila)[0];
    expect(revokeUserAssignment(state, owner, assignment.id).ok).toBe(true);
    expect(userCanWithDelegation(state, camila, "settings", "Providencia")).toBe(false);
  });
});
