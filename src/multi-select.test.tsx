import { describe, expect, it } from "vitest";
import { renderToString } from "react-dom/server";
import { MultiSelect } from "./components/ui/multi-select";

const groups = [
  {
    label: "Almacén Don Pedro",
    options: [
      { value: "Providencia", label: "Providencia" },
      { value: "Nunoa", label: "Ñuñoa" },
    ],
  },
  {
    label: "La Despensa",
    options: [{ value: "La Reina", label: "La Reina" }],
  },
];

function render(value: string[], placeholder?: string) {
  return renderToString(
    <MultiSelect
      groups={groups}
      value={value}
      onChange={() => {}}
      label="Sucursales autorizadas"
      placeholder={placeholder}
    />,
  );
}

describe("Selector múltiple de sucursales", () => {
  it("resume las sucursales marcadas con un contador", () => {
    const html = render(["Providencia", "Nunoa"]);
    expect(html).toContain("Providencia · Ñuñoa");
    expect(html).toContain("2/3");
    expect(html).toContain('aria-haspopup="listbox"');
    expect(html).toContain('aria-expanded="false"');
  });

  it("muestra el marcador cuando no hay sucursales seleccionadas", () => {
    const html = render([], "Seleccionar sucursales");
    expect(html).toContain("Seleccionar sucursales");
    expect(html).not.toContain("multi-select-count");
  });

  it("expone el nombre accesible del control", () => {
    expect(render(["La Reina"])).toContain(
      'aria-label="Sucursales autorizadas"',
    );
  });
});
