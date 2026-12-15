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
