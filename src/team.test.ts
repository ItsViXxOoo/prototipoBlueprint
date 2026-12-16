import { describe, expect, it } from "vitest";
import { canManageTeamMember, canManageRole, initialState, roles } from "./domain";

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

describe("Edición de roles del equipo", () => {
  it("permite al propietario cambiar roles inferiores y bloquea roles superiores", () => {
    const state = initialState();
    const cashier = state.team.find((member) => member.name === "Javiera Muñoz")!;
    expect(canManageTeamMember(state, "owner", cashier, "supervisor")).toBe(true);
    expect(canManageTeamMember(state, "owner", cashier, "owner")).toBe(false);
    expect(canManageTeamMember(state, "superadmin", cashier, "supervisor")).toBe(false);
  });

  it("limita al Administrador General a su marca y al de Sucursal a su local", () => {
    const state = initialState();
    const despensa = state.team.find((member) => member.name === "Valentina Soto")!;
    const cashier = state.team.find((member) => member.name === "Javiera Muñoz")!;
    const shared = state.team.find((member) => member.name === "Diego Pérez")!;
    expect(canManageTeamMember(state, "generalAdmin", despensa, "admin")).toBe(true);
    expect(canManageTeamMember(state, "generalAdmin", cashier, "supervisor")).toBe(false);
    expect(canManageTeamMember(state, "admin", cashier, "supervisor")).toBe(true);
    expect(canManageTeamMember(state, "admin", shared, "cashier")).toBe(false);
    state.assignments.admin.delegatedActions = [];
    expect(canManageTeamMember(state, "admin", cashier, "supervisor")).toBe(false);
  });
});
