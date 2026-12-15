import { describe, expect, it } from "vitest";
import { canManageRole, roles } from "./domain";

describe("Alta de integrantes", () => {
  it("cada rol explica en una línea qué aporta al equipo", () => {
    for (const role of roles) {
      expect(role.teamHint.length).toBeGreaterThan(10);
      expect(role.teamHint.length).toBeLessThan(60);
    }
  });

  it("el dueño no puede asignarse a sí mismo ni crear superadministradores", () => {
    expect(canManageRole("owner", "generalAdmin")).toBe(true);
    expect(canManageRole("owner", "cashier")).toBe(true);
    expect(canManageRole("owner", "owner")).toBe(false);
    expect(canManageRole("owner", "superadmin")).toBe(false);
  });

  it("un administrador de sucursal no crea otros administradores", () => {
    expect(canManageRole("admin", "cashier")).toBe(true);
    expect(canManageRole("admin", "admin")).toBe(false);
    expect(canManageRole("admin", "generalAdmin")).toBe(false);
  });
});
