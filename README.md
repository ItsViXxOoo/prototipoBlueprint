# Blueprint · Gestión para almacenes de barrio

Prototipo navegable de alta fidelidad para almacenes chilenos. Siete roles, datos ficticios en CLP y operaciones conectadas mediante estado de React.

## Iniciar

Requiere Node.js 22.12+ (verificado con Node 24).

```powershell
npm.cmd install
npm.cmd run dev
```

Abre la dirección que indique Vite (normalmente http://127.0.0.1:5173). Si el puerto está ocupado, Vite selecciona el siguiente. En macOS/Linux usa `npm` sin `.cmd`.

```powershell
npm.cmd run build
npm.cmd test
npm.cmd run preview
```

La compilación queda en `dist/`. Para alojamiento estático con BrowserRouter, configura el fallback de rutas hacia `index.html`. Este trabajo no publica ni contrata servicios.

## Qué puedes explorar

El contexto activo se elige desde el encabezado. El propietario entra al resumen de su organización y puede bajar a una marca o sucursal; el Administrador General entra al resumen de su marca asignada. Los demás perfiles llegan directamente a su sucursal y módulo principal. El selector aparece cuando hay opciones relevantes; con una sola sucursal se muestra un nombre fijo. El menú lateral agrupa los módulos por tareas. POS, inventario, caja, clientes y compras siguen operando en una sucursal concreta.

- **Landing:** presenta una organización de ejemplo con dos marcas, cuatro sucursales y siete roles. El recorrido visual muestra Resumen de organización → Indicadores → Inventario de Providencia → POS de Providencia → Resumen. Sus datos proceden de la semilla local, pero la animación sigue independiente del estado operativo. Incluye controles de escena, pausa y respeto al movimiento reducido.
- **Acceso:** siete tarjetas de rol, sin credenciales. Al escoger una se muestra su pantalla inicial y sus tareas; cada tarjeta conserva entrada directa.
- **Dueño:** organización, dos marcas comerciales, sucursales, equipo, configuración y operaciones. Puede crear marcas y empresas legales de ejemplo, además de cambiar roles inferiores de integrantes.
- **Administrador General:** operación y reportes consolidados de las marcas asignadas; administra roles operativos dentro de su alcance.
- **Administrador:** coordinación de la sucursal asignada, pedidos, caja, clientes y aprobaciones; edita roles operativos cuando tiene delegación.
- **Supervisor:** caja, incidencias, descuentos, devoluciones y fiados autorizados.
- **Cajero:** POS, apertura y cierre, sus ventas, consultas y solicitudes.
- **Bodega:** stock, conteos, mermas, transferencias, recepción parcial y propuestas de reposición.
- **Superadministrador:** organizaciones, estados, planes simulados, soporte y bitácora global. No accede por defecto a operaciones comerciales.

El selector del encabezado muestra el nivel activo y permite cambiar entre los ámbitos autorizados. En los resúmenes se puede volver a la marca u organización. Configuración identifica el negocio activo y separa identidad, documentos, conexiones y actividad; solo el Propietario puede guardar los ajustes comerciales.

## Recorrido sugerido de 10 minutos

1. Entra como **Cajero**, abre caja con $20.000 y agrega una leche Colun de $1.290.
2. Cobra en efectivo, recibe $2.000 y comprueba el vuelto de $710. Consulta el comprobante simulado y el stock (8 → 7).
3. Prueba tarjeta con **Simular un pago rechazado**. El primer intento no crea venta; el reintento sí.
4. En Ventas, solicita devolución parcial o total de una venta creada. También puedes solicitar una anulación completa mientras su turno esté abierto. Cambia a **Supervisor**, revisa la solicitud y aprueba con motivo.
5. Como **Bodega**, recibe 12 unidades de la OC-201, indicando lote y vencimiento. El pedido queda parcial. Propón una merma o reposición.
6. Cambia a **Administrador** y resuelve la propuesta en Autorizaciones. Una reposición aprobada crea un pedido; un ajuste aprobado modifica stock.
7. Como **Dueño**, edita un precio, crea una sucursal y cambia de ubicación con el selector superior. La nueva sucursal comienza con catálogo y stock cero.
8. Como **Superadministrador**, suspende un almacén de ejemplo con justificación y revisa la bitácora.

Para probar un fiado o descuento como cajero: crea una solicitud del tipo correspondiente, cambia al supervisor para aprobarla y vuelve al cajero. La autorización se consume en una sola venta. El descuento de demostración es del 10%; el fiado respeta el saldo disponible del cliente.

## Datos y límites deliberados

Todo vive en memoria React. Cambiar de rol mediante la aplicación conserva las operaciones; **recargar la página reinicia la demo**. Cada pestaña tiene su propio estado. No existe autenticación real: las rutas de roles son un selector de experiencias, no una frontera de seguridad para producción.

La demo usa una organización con dos marcas, cuatro sucursales iniciales y dos contribuyentes de ejemplo vinculados a sus locales. Permite crear marcas, contribuyentes y sucursales. Los perfiles tienen ámbitos asignados; el propietario puede recorrer toda su organización y el Administrador General solo la marca asignada. El calendario está situado en diciembre de 2026. Los gráficos y períodos de reportes se calculan desde operaciones locales fechadas. Los registros históricos iniciales no se pueden devolver porque no contienen detalle de ítems ni turno.

Venta, pago y comprobante simulado mantienen estados separados. Los turnos y movimientos de caja permanecen durante la sesión; los gastos operativos y retiros personales se clasifican aparte de los cobros. Clientes conserva cargos y abonos y calcula el saldo desde ese historial. Ningún documento de la demo tiene validez tributaria.

En Equipo se pueden agregar integrantes y cambiar sus roles dentro del alcance autorizado. Esos registros son locales y no modifican los siete perfiles fijos de entrada a la demostración.

No hay backend, base remota, pagos, SII, facturación, invitaciones enviadas ni contratación. Los planes, incidencias de conexión y cuentas globales son simulados. La imagen de cielo aportada por el componente Skyline usa un recurso público de 21st.dev; si falla, quedan el fondo CSS y las nubes SVG.

## Código

- `src/domain.ts`: roles, permisos, tipos, datos iniciales y validación de cobro.
- `src/commerce.ts`: reglas locales de venta, fiados, correcciones, caja y reportes.
- `src/App.tsx`: estado compartido, rutas protegidas por rol y módulos.
- `src/Landing.tsx`: landing y selector de roles.
- `src/components/ui/skyline-freelance-hero.tsx`: base Skyline incorporada por OpenCode, conservada y ajustada.
- `src/components/ui/product-tour.tsx`: recorrido visual independiente.
- `src/components/ui/index.tsx`: botón de composición shadcn/ui y diálogo Radix con gestión de foco.
- `src/styles.css`: sistema visual, estados y adaptación móvil.
- `src/domain.test.ts`: pruebas de permisos, cantidades, pagos, crédito y aislamiento.
- `src/commerce.test.ts`: pruebas de operaciones comerciales y financieras encadenadas.

React, TypeScript, Vite, Tailwind CSS 4, patrones shadcn/ui, Radix, Lucide, Framer Motion, React Router y Recharts. Gráficos y animación se compilan en archivos separados.

Consulta [decisiones y permisos](docs/DECISIONES.md) y [validación](docs/VALIDACION.md).
