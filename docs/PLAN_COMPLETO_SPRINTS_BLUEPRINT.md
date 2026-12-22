# Blueprint de Almacenes · Plan de sprints de diseño

> **Versión 2.1 · 22 de diciembre de 2026 · Propuesta para validación del equipo.** Sustituye la distribución anterior en 22 sprints de implementación funcional por **7 sprints orientativos para prototipado visual en Figma**. Se relaciona con el [Product Backlog v5.1](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md) (144 historias documentadas, incluidas dieciocho complementarias).

## Alcance y criterios de lectura

**Producto en esta práctica:** blueprint de gestión para almacenes, con estructura Blueprint → Organización → Marca → Sucursal. Se trabajará en Figma con referencias visuales de shadcn/ui y datos simulados. **No incluye construcción de backend, DER, autenticación real, integraciones reales, cobros, emisión SII ni despliegue**.

Este plan representa una **propuesta**, no sprints comprometidos ni calendario aprobado. No presume que los Developers hayan estimado capacidad, velocidad o duración. El Product Owner y el equipo revisarán prioridades, esfuerzo, dependencias y Sprint Goal en cada Sprint Planning. La cadencia y los responsables quedan por acordar.

**Diferencias con la planificación anterior:** los 22 sprints previos describían el producto funcional íntegro. No se afirma que ese desarrollo se haya ejecutado. La etapa actual se concentra en pantallas, estados y navegabilidad, manteniendo las 144 historias como especificación de referencia y sin convertirlas todas en compromisos del prototipo.

## Ajuste de alcance v2.1

Las diez historias nuevas del backlog v5.1 se distribuyen por afinidad funcional en los siete sprints **como referencias de diseño, no como compromisos automáticos**. Los recorridos de formulario y estados de error deben incorporarse en cada sprint y comprobarse visualmente.

## Definition of Ready para diseño (DoR)

- Historia relacionada con un rol, perfil funcional y alcance válido.
- Ruta macro identificada en un diagrama (o brecha registrada).
- Pantalla/estado a diseñar identificable y dependencia visual disponible.
- Criterios de éxito, error, vacío y denegación definidos cuando correspondan.
- Decisiones funcionales críticas resueltas para el recorrido simulado, o marcadas expresamente como supuesto de prototipo.

## Definition of Done para diseño (DoD)

- Pantallas nombradas, organizadas y con componentes consistentes en Figma.
- Flujo navegable desde un inicio hasta un resultado, con retorno y estados alternativos relevantes.
- Contexto activo (organización, marca, sucursal, rol/perfil) claramente visible.
- Funciones restringidas no se presentan como autorizadas.
- Casos vacíos, errores, confirmación y acciones sensibles representados cuando corresponde.
- Evidencia de revisión del equipo y trazabilidad con historias/diagramas.
- No se presenta una interacción simulada como pago, autenticación o integración real.

## Mapa de sprints

| Sprint propuesto | Objetivo de diseño | Historias de referencia | Diagramas |
|---:|---|---:|---|
| 1 | Acceso y estructura administrativa | 12 | 00, 01, 03, 05, 07 |
| 2 | Roles y administración de equipo | 15 | 00, 01–08 |
| 3 | Inventario y registro de productos | 14 | 10, 06, 07 |
| 4 | Ventas, POS y caja | 19 | 09, 12 |
| 5 | Compras, proveedores y transferencias | 15 | 10, 11, 06 |
| 6 | Clientes, fiados, excepciones y devoluciones | 21 | 09, 12, 13 |
| 7 | Reportes, soporte y revisión integral | 16 | 01–13 |

> **Interpretación:** las historias de referencia sirven para seleccionar escenarios y criterios; su inclusión en la tabla **no significa que todos sus criterios técnicos se implementen**. Algunas historias del backlog funcional quedan fuera de estos siete cortes sin ser eliminadas.

## Plan detallado

### Sprint 01 · Acceso y estructura administrativa

**Sprint Goal propuesto.** Navegar desde inicio de sesión simulado a Blueprint, Organización, Marca y Sucursal con permisos visibles.

**Pantallas y estados esperados.** Acceso, selector de contexto, estados sin permiso, resumen de organización, marcas, sucursales y alta simulada.

**Historias de referencia:** `HU-ACC-01`, `HU-ACC-02`, `HU-ACC-03`, `HU-ACC-04`, `HU-ACC-06`, `HU-ORG-01`, `HU-ORG-02`, `HU-ORG-03`, `HU-ORG-05`, `HU-BLP-01`, `HU-BRD-01`, `HU-ACC-12`.

**Diagramas macro:** 00, 01, 03, 05, 07.

**Evidencia del resultado:** prototipo navegable con al menos un recorrido principal, una ruta alternativa/denegada relevante y revisión del alcance según permisos. Las pantallas adicionales se negocian en Sprint Planning.


### Sprint 02 · Roles y administración de equipo

**Sprint Goal propuesto.** Simular invitación, asignación, múltiples perfiles y revocación de accesos por contexto.

**Pantallas y estados esperados.** Listado de usuarios, ficha de trabajador, invitación simulada, roles y alcances, permisos delegables, historial y estados de denegación.

**Historias de referencia:** `HU-USR-01`, `HU-USR-02`, `HU-USR-03`, `HU-USR-04`, `HU-USR-05`, `HU-USR-06`, `HU-USR-10`, `HU-ORG-10`, `HU-ORG-09`, `HU-ORG-14`, `HU-ORG-15`, `HU-BRD-02`, `HU-BRH-01`, `HU-OPS-01`, `HU-USR-12`.

**Diagramas macro:** 00, 01–08.

**Evidencia del resultado:** prototipo navegable con al menos un recorrido principal, una ruta alternativa/denegada relevante y revisión del alcance según permisos. Las pantallas adicionales se negocian en Sprint Planning.


### Sprint 03 · Inventario y registro de productos

**Sprint Goal propuesto.** Diseñar el ciclo visual de producto, stock, conteo y regularización con trazabilidad por ubicación.

**Pantallas y estados esperados.** Catálogo, alta por código/manual, ficha de producto, lista stock por sucursal, conteos, solicitud y autorización de ajuste, alertas y movimientos.

**Historias de referencia:** `HU-INV-01`, `HU-INV-02`, `HU-INV-03`, `HU-INV-04`, `HU-INV-05`, `HU-INV-06`, `HU-INV-07`, `HU-INV-08`, `HU-INV-09`, `HU-INV-16`, `HU-INV-17`, `HU-INV-18`, `HU-INV-19`, `HU-INV-20`.

**Diagramas macro:** 10, 06, 07.

**Evidencia del resultado:** prototipo navegable con al menos un recorrido principal, una ruta alternativa/denegada relevante y revisión del alcance según permisos. Las pantallas adicionales se negocian en Sprint Planning.


### Sprint 04 · Ventas, POS y caja

**Sprint Goal propuesto.** Demostrar navegación de ventas, cobros simulados, apertura y cierre de caja, más incidencias y autorizaciones.

**Pantallas y estados esperados.** POS, carrito, selección de pago, éxito/rechazo/pago incierto simulados, apertura, arqueo, cierre, solicitud de aprobación y cierre supervisado.

**Historias de referencia:** `HU-POS-01`, `HU-POS-02`, `HU-POS-03`, `HU-POS-04`, `HU-POS-05`, `HU-POS-06`, `HU-POS-09`, `HU-POS-10`, `HU-POS-11`, `HU-POS-13`, `HU-CAJ-01`, `HU-CAJ-02`, `HU-CAJ-04`, `HU-CAJ-05`, `HU-CAJ-06`, `HU-CAJ-10`, `HU-CAJ-11`, `HU-POS-16`, `HU-POS-17`.

**Diagramas macro:** 09, 12.

**Evidencia del resultado:** prototipo navegable con al menos un recorrido principal, una ruta alternativa/denegada relevante y revisión del alcance según permisos. Las pantallas adicionales se negocian en Sprint Planning.


### Sprint 05 · Compras, proveedores y transferencias

**Sprint Goal propuesto.** Simular la reposición y las decisiones entre pedido, recepción, existencias y transferencia sin contabilización automática.

**Pantallas y estados esperados.** Proveedores, compra nueva, seguimiento, aprobación, recepción completa/parcial, transferencia, tránsito y diferencias.

**Historias de referencia:** `HU-COM-01`, `HU-COM-02`, `HU-COM-03`, `HU-COM-04`, `HU-COM-05`, `HU-COM-06`, `HU-COM-07`, `HU-COM-08`, `HU-INV-10`, `HU-INV-11`, `HU-INV-12`, `HU-INV-13`, `HU-INV-15`, `HU-OPS-02`, `HU-COM-09`.

**Diagramas macro:** 10, 11, 06.

**Evidencia del resultado:** prototipo navegable con al menos un recorrido principal, una ruta alternativa/denegada relevante y revisión del alcance según permisos. Las pantallas adicionales se negocian en Sprint Planning.


### Sprint 06 · Clientes, fiados, excepciones y devoluciones

**Sprint Goal propuesto.** Representar la atención de clientes y las excepciones sin confundir deuda, cobro, devolución y anulación.

**Pantallas y estados esperados.** Clientes, detalle de deuda, venta a fiado, abono, solicitud/aprobación, devolución parcial/total, anulación y derivación.

**Historias de referencia:** `HU-FIA-01`, `HU-FIA-02`, `HU-FIA-03`, `HU-FIA-04`, `HU-FIA-05`, `HU-FIA-06`, `HU-POS-07`, `HU-AUT-01`, `HU-AUT-02`, `HU-AUT-03`, `HU-AUT-04`, `HU-AUT-05`, `HU-DEV-01`, `HU-DEV-02`, `HU-DEV-03`, `HU-DEV-04`, `HU-DEV-05`, `HU-DEV-07`, `HU-OPS-03`, `HU-FIA-07`, `HU-AUT-08`.

**Diagramas macro:** 09, 12, 13.

**Evidencia del resultado:** prototipo navegable con al menos un recorrido principal, una ruta alternativa/denegada relevante y revisión del alcance según permisos. Las pantallas adicionales se negocian en Sprint Planning.


### Sprint 07 · Reportes, soporte y revisión integral

**Sprint Goal propuesto.** Conectar recorridos, completar estados transversales y validar prototipo navegable para demostración con el maestro guía.

**Pantallas y estados esperados.** Paneles de organización/marca/sucursal, filtros y estados vacíos, reportes, incidencias de soporte y calendario, revisión de accesibilidad y consistencia.

**Historias de referencia:** `HU-REP-01`, `HU-REP-02`, `HU-REP-03`, `HU-REP-04`, `HU-REP-05`, `HU-REP-06`, `HU-ORG-06`, `HU-SUP-02`, `HU-SUP-03`, `HU-SUP-05`, `HU-CAL-01`, `HU-CAL-03`, `HU-CFG-01`, `HU-CFG-02`, `HU-POS-15`, `HU-REP-07`.

**Diagramas macro:** 01–13.

**Evidencia del resultado:** prototipo navegable con al menos un recorrido principal, una ruta alternativa/denegada relevante y revisión del alcance según permisos. Las pantallas adicionales se negocian en Sprint Planning.


## Registro de decisiones y riesgos

| Decisión / riesgo | Tratamiento de la etapa Figma |
|---|---|
| Roles transversales, incluido Brand Owner | Mantener los cuatro niveles y comprobar la matriz de permisos sin elevar automáticamente facultades. |
| Cinco perfiles operativos de almacenes | Utilizar sus pantallas y acciones autorizadas; son especializaciones propuestas, no roles administrativos nuevos. |
| Autenticación y datos multi-organización | Simular selección y denegación visual; aislamiento técnico queda fuera de esta fase. |
| SII, pagos, GS1, Open Food Facts | Usar estados simulados y rótulos explícitos; integraciones reales pendientes. |
| Reglas de compras, descuentos, fiado y cierre | Incorporar decisiones y aprobaciones simuladas sin asumir umbrales no definidos. |
| Archivo de 14 diagramas | La versión ajustada aportada por el usuario es la referencia de navegación; validar que se incorpore en `docs/diagramas/DiagramasAjustados.drawio`. |
| Reglas de negocio posteriores a PDF v1 | Verificar documento actualizado antes de cerrar criterios en los sprints respectivos. |

## Prioridad del primer prototipo demostrable

Si hay poco tiempo, **priorizar un corte vertical navegable**: selección de organización/marca/sucursal → ingreso como Sales Operator → POS → venta y pago simulados → resultado → consulta de inventario. El primer entregable no necesita simular toda la administración ni todas las opciones de los 14 diagramas, pero debe dejar claro el alcance de rol y sucursal.

## Seguimiento Scrum sin sobrecomprometer

- **Product Backlog:** lista de todas las historias y decisiones, priorizada de forma continua.
- **Sprint Backlog:** Sprint Goal, elementos seleccionados con capacidad real y plan de diseño.
- **Sprint Review:** mostrar recorridos clicables, errores y permisos simulados; recopilar observaciones.
- **Retrospectiva:** mejorar consistencia de componentes y claridad de pantallas.
- **Trazabilidad:** [historias](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md) ↔ [diagramas previos en repositorio](diagramas/DiagramasActualizados.drawio); archivo ajustado de 14 páginas aportado separadamente.

## Referencias

- [Product Backlog v5.1](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md).
- Reporte de Almacenes, última versión PDF disponible en esta sesión (v11).
- Reglas de negocio del blueprint, versión PDF disponible (v1, con correcciones posteriores comunicadas).
- `DiagramasAjustados.drawio` aportado en este turno (14 páginas).
- [Scrum Guide 2020](https://scrumguides.org/scrum-guide.html).
