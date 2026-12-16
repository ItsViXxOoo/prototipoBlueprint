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
    expect(owner).toContain("Cambiar contexto: Comercial Barrio Vivo");
    expect(owner).toContain("MARCAS COMERCIALES");
    expect(owner).toContain("Elegir sucursal para vender");

    const general = renderRoute("/app/generalAdmin/dashboard");
    expect(general).toContain("Cambiar contexto: La Despensa");
    expect(general).toContain("SUCURSALES");
    expect(general).not.toContain("Todas las marcas de Comercial Barrio Vivo");

    const admin = renderRoute("/app/admin/dashboard");
    expect(admin).toContain("workspace-context-fixed");
    expect(admin).not.toContain("Cambiar contexto:");
    expect(admin).toContain("Vender en");
    expect(admin).toContain("Providencia");
    const inventory = renderRoute("/app/inventory/inventario");
    expect(inventory).toContain("Cambiar contexto: Providencia");
    expect(inventory).toContain("La Reina");
  });

  it("conserva las tareas directas y separa la plataforma del negocio", () => {
    const cashier = renderRoute("/app/cashier/pos");
    expect(cashier).toContain('href="/app/cashier/pos"');
    expect(cashier).toContain("workspace-context-fixed");
    expect(cashier).not.toContain("MARCAS COMERCIALES");
    const cashierNav = cashier.split("<nav>")[1].split("</nav>")[0];
    expect(cashierNav).toContain("VENTA Y CAJA");
    expect(cashierNav.match(/href="\/app\/cashier\/pos"/g)).toHaveLength(1);
    const supervisor = renderRoute("/app/supervisor/caja");
    expect(supervisor).toContain('href="/app/supervisor/caja"');
    const superadmin = renderRoute("/app/superadmin/plataforma");
    expect(superadmin).toContain("Plataforma global");
    expect(superadmin).not.toContain("SUCURSALES");
  });

  it("prioriza la comparación correcta en los resúmenes consolidados", () => {
    const owner = renderRoute("/app/owner/dashboard");
    expect(owner.indexOf("Marcas comerciales")).toBeLessThan(owner.indexOf("Ventas registradas"));
    expect(owner).not.toContain("quick-links");
    const general = renderRoute("/app/generalAdmin/dashboard");
    expect(general.indexOf("Sucursales de la marca")).toBeLessThan(general.indexOf("Ventas registradas"));
    expect(general).toContain("Elegir sucursal para vender");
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

  it("muestra edición de roles solo a gestores dentro de su alcance", () => {
    const owner = renderRoute("/app/owner/equipo");
    expect(owner).toContain("Ver asignaciones");
    const general = renderRoute("/app/generalAdmin/equipo");
    expect(general).toContain("Valentina Soto");
    expect(general).toContain("Ver asignaciones");
    const admin = renderRoute("/app/admin/equipo");
    expect(admin).toContain("Ver asignaciones");
    expect(renderRoute("/app/cashier/equipo")).toContain("Este acceso no está habilitado");
  });
});
