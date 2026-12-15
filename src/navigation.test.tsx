import { describe, expect, it } from "vitest";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

function renderRoute(path: string) {
  return renderToString(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

describe("Recorridos de entrada por rol", () => {
  it("permite elegir un perfil, conocer su destino y entrar directamente", () => {
    const picker = renderRoute("/demo");
    expect(picker).toContain("Elige cómo quieres explorar Blueprint");
    expect(picker).toContain("PERFIL SELECCIONADO");
    expect(picker).toContain("Resumen de organización");
    expect(picker.match(/Entrar directamente/g)).toHaveLength(7);
    expect(picker).toContain('aria-pressed="true"');
  });
  it("presenta en la portada la estructura y los siete perfiles actuales", () => {
    const landing = renderRoute("/");
    expect(landing).toContain("Siete roles para explorar");
    expect(landing).toContain("Comercial Barrio Vivo");
    expect(landing).toContain("La Despensa");
    expect(landing).toContain("Explorar los siete roles");
    expect(landing).not.toContain("Explorar los seis roles");
  });
  it.each([
    ["owner", "dashboard", "Resumen de la organización"],
    ["generalAdmin", "dashboard", "Resumen de la marca"],
    ["admin", "dashboard", "Tu sucursal, al día"],
    ["supervisor", "caja", "Caja y turnos"],
    ["cashier", "pos", "Punto de venta"],
    ["inventory", "inventario", "Inventario"],
    ["superadmin", "plataforma", "Panel global"],
  ])("muestra el destino de %s", (role, module, heading) => {
    expect(renderRoute(`/app/${role}/${module}`)).toContain(heading);
  });

  it("bloquea un módulo comercial directo al Superadministrador", () => {
    expect(renderRoute("/app/superadmin/pos")).toContain(
      "Este acceso no está habilitado",
    );
  });

  it("ofrece cambios solo cuando hay más de una asignación", () => {
    const owner = renderRoute("/app/owner/dashboard");
    expect(owner).toContain("Marca comercial activa");
    expect(owner).not.toContain("Organización activa");
    expect(owner).not.toContain("Sucursal activa");

    const general = renderRoute("/app/generalAdmin/dashboard");
    expect(general).toContain("Sucursal activa");
    expect(general).not.toContain("Marca comercial activa");

    const admin = renderRoute("/app/admin/dashboard");
    expect(admin).not.toContain("Sucursal activa");
    const inventory = renderRoute("/app/inventory/inventario");
    expect(inventory).toContain("Marca comercial activa");
  });

  it("muestra edición al propietario y consulta a los administradores en Configuración", () => {
    const owner = renderRoute("/app/owner/ajustes");
    expect(owner).toContain("Edición autorizada");
    expect(owner).toContain("Guardar cambios");
    expect(owner).toContain("Bitácora");
    const general = renderRoute("/app/generalAdmin/ajustes");
    expect(general).toContain("Solo lectura");
    expect(general).toContain("Vista de consulta");
    expect(general).not.toContain("Guardar cambios");
    expect(general).not.toContain("Bitácora");
  });
});
