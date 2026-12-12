import { describe, it, expect } from "vitest";
import {
  access,
  can,
  initialState,
  seedProducts,
  validateCheckout,
} from "./domain";
describe("Autorización de roles", () => {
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
  it("sucursales y escenas no comparten referencias mutables", () => {
    const s = initialState();
    s.branches.Providencia.products[0].stock = 0;
    expect(s.branches["Ñuñoa"].products[0].stock).toBe(14);
    expect(seedProducts[0].stock).toBe(8);
    expect(initialState().branches.Providencia.products[0].stock).toBe(8);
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
