# Validación del prototipo

Fecha: 11 de diciembre de 2026.

## Comprobaciones automatizadas

- Compilación TypeScript y producción Vite correctas.
- 17 pruebas unitarias de permisos y validación de ventas aprobadas.
- Auditoría de dependencias de producción: 0 vulnerabilidades reportadas.

## Recorridos comprobados en navegador

- Venta en efectivo, vuelto, comprobante y descuento de stock.
- Descuento del propietario aplicado al total.
- Pago con tarjeta rechazado y reintento exitoso sin duplicar la venta.
- Solicitud de devolución del cajero y aprobación del supervisor: reposición de stock y reversión del cobro.
- Recepción parcial de compra y registro de lote.
- Solicitud de merma desde bodega y aprobación del administrador.
- Cierre de caja con diferencia y solicitud de revisión.
- Creación de sucursal por propietario con existencias independientes en cero.
- Suspensión de comercio desde superadministración.
- Bloqueo del acceso directo de inventario al POS.
- Navegación móvil, selección de rol y POS a 390 px sin desbordamiento horizontal.
- Selección manual de escenas de la landing, pausa y valores CLP del POS decorativo.
- Encuadre completo de la escena POS: 620 px en escritorio y 580 px en móvil, sin desbordamiento vertical interno.

## Alcance de la evidencia

Son comprobaciones manuales representativas, no una suite E2E exhaustiva. El respeto a movimiento reducido, la pausa al ocultar la pestaña y el aislamiento del recorrido decorativo se revisaron en código. No se simuló la preferencia de movimiento reducido mediante el navegador.

Los datos viven en memoria y se reinician al recargar. No se probaron servicios externos porque no forman parte del prototipo. Los supuestos de permisos y las limitaciones de investigación están en DECISIONES.md.

## Actualización del 15 de diciembre de 2026

- Compilación TypeScript y producción Vite: correcta tras la migración organizacional.
- Pruebas unitarias: 23 aprobadas. Cubren siete roles, asignaciones por organización/marca/sucursal, restricciones del Superadministrador, escalamiento de solicitudes, aislamiento de stock y configuración entre organizaciones, además de las validaciones comerciales previas.
- Se conservan los módulos de POS, inventario, caja, compras, clientes, fiados y reportes; la compilación los integra sin errores de tipos.
- No se logró verificar visualmente esta actualización: el navegador integrado no pudo conectar con el servidor local y la herramienta del navegador de escritorio dejó de responder. Las comprobaciones manuales de la sección anterior corresponden a la implementación previa y no se atribuyen a esta actualización.

## Navegación contextual · 15 de diciembre de 2026

- Compilación TypeScript y producción Vite: correcta.
- 36 pruebas aprobadas. Las nuevas comprueban los ámbitos iniciales, descenso autorizado de organización a marca y sucursal, marca sin locales, entradas renderizadas de los siete roles, bloqueo de POS al Superadministrador y aparición de selectores solo cuando existe más de una asignación.
- `git diff --check` sin errores de espacios. No se realizó una nueva inspección visual en navegador por la limitación de acceso local indicada arriba; el diseño se revisó mediante código y renderizado de rutas.

## Portada actualizada · 15 de diciembre de 2026

- La prueba de renderizado de la portada comprueba siete roles, Comercial Barrio Vivo, La Despensa y ausencia del texto antiguo de seis roles.
- Los productos e indicadores del recorrido visual se derivan de los datos iniciales sin escribir en el estado operativo. La inspección visual en navegador sigue pendiente por el problema de acceso local indicado arriba.

## Entrada, contexto y Configuración · 15 de diciembre de 2026

- Compilación TypeScript y Vite correcta; 39 pruebas aprobadas. Las nuevas pruebas comprueban las siete entradas directas, la vista previa inicial y la diferencia entre edición de Propietario y consulta de Administrador General en Configuración.
- `git diff --check` sin errores de espacios. La navegación contextual conserva los selectores condicionales comprobados por las pruebas previas.
- Se intentó abrir la aplicación local en Microsoft Edge; la ventana mostró `ERR_CONNECTION_TIMED_OUT` para `127.0.0.1:5174` aunque Vite estaba activo. Por tanto, no hay inspección visual confirmada de esta iteración, incluida la vista móvil.
- Configuración sí se verificó en Chrome headless contra `vite preview` a 1440×900, 768×1024 y 390×844. Se corrigió el desborde de los badges «Marca» y «Organización» (medían 37×37 px por una regla aplicada al icono); ahora miden su ancho natural, sin desborde horizontal, sin errores de consola. La vista de consulta de Administrador General también se comprobó.

## Rediseño de navegación · 15 de diciembre de 2026

- Compilación TypeScript y producción Vite: correcta. 41 pruebas aprobadas. Las pruebas de rutas comprueban los destinos de los siete roles, el selector de contexto según asignaciones, POS del Cajero, Caja del Supervisor, aislamiento de la plataforma y la prioridad de comparaciones en los resúmenes consolidados.
- `git diff --check` sin errores de espacios. El modelo organizacional, las reglas de permisos y los datos simulados no se modificaron.
- Shell verificado en Chrome headless contra `vite preview` a 1440×900 y 390×844: el selector de contexto abre con Organización, Marcas comerciales y Sucursales; al elegir Providencia el encabezado pasa a «Sucursal / Providencia» y el resumen cambia a «Tu sucursal, al día». El botón «Elegir sucursal para vender» abre el selector y este se cierra al hacer clic fuera.
- Los grupos del sidebar se pliegan y despliegan; «Principal» y el grupo de la tarea activa parten abiertos. En móvil el encabezado ocupa el ancho disponible, el menú abre con fondo oscuro (scrim) y cierra al tocarlo. Sin desborde horizontal (`scrollWidth` = viewport) ni errores de consola en `/demo`, resúmenes de Propietario y Administrador General, Configuración, POS de Cajero y Plataforma. Falta la revisión en el navegador de escritorio del usuario.

## Alta de integrantes en Equipo · 15 de diciembre de 2026

- Compilación TypeScript y producción Vite: correctas. 47 pruebas aprobadas. Las nuevas cubren el resumen del selector múltiple (nombres, contador y nombre accesible) y las pistas de rol del alta. Vite advierte un chunk principal de ~505 kB; no impide la compilación.
- `git diff --check` sin errores de espacios. El modelo de permisos, las asignaciones y los datos simulados no cambiaron; solo se añadió `teamHint` a los siete roles.
- Formulario verificado en Chrome headless contra `vite preview` a 1440×900, 768×1024 y 390×844: bloques Persona, Rol y alcance y Sucursales autorizadas; el selector de rol actualiza la pista al cambiar de perfil; el selector múltiple agrupa por marca, abre hacia arriba cuando falta espacio y muestra «1 de 4 seleccionadas», «Todas» y «Limpiar».
- Ciclo completo comprobado: nombre obligatorio, aviso al quedarse sin sucursales, error al enviar sin sucursal, alta con cuatro sucursales y aviso «Integrante agregado sin enviar invitaciones». El perfil Administrador de Sucursal ve una sola sucursal como dato fijo y solo tres roles asignables.
- `Escape` con el menú abierto cierra solo la lista y conserva el diálogo; el foco vuelve al disparador. Sin desborde horizontal ni errores de consola en las tres resoluciones. En móvil el pie con resumen y acciones queda fijo, deja visible el selector de sucursales y muestra el error dentro del propio pie. Falta la revisión en el navegador de escritorio del usuario.

## Edición de roles en Equipo · 15 de diciembre de 2026

- La matriz del reporte disponible (página 14) confirma gestión de usuarios y roles para Propietario, Administrador General y, de forma limitada, Administrador de Sucursal.
- Compilación TypeScript y Vite correcta; 50 pruebas aprobadas. Las nuevas verifican rol anterior y nuevo, restricción por marca/sucursal, delegación `manageTeam`, ocultación de acciones al Cajero y presentación del caso de alcance compartido.
- La edición conserva sucursales y actualiza solo el registro de Equipo y la bitácora local. Las tarjetas fijas de acceso a la demostración permanecen sin cambios. No se realizó una nueva inspección visual interactiva del diálogo en esta iteración.

## Consistencia comercial · 16 de diciembre de 2026

- `npm.cmd test`: 59 pruebas aprobadas. `src/commerce.test.ts` recorre venta con stock y cobro, rechazo de pago, fiado y abono, devolución parcial y total, devolución de fiado abonado, prorrateo de medio mixto, anulación, múltiples turnos, conservación de movimientos, gastos y retiros personales, y atribución de devoluciones al período correcto.
- `npm.cmd run build`: TypeScript y Vite correctos. Vite mantiene el aviso informativo de un chunk principal superior a 500 kB.
- No se ejecutó una inspección visual interactiva en navegador para esta iteración. El estado continúa siendo local y se reinicia al recargar.

## Trazabilidad de viajes · 16 de diciembre de 2026

- Se cotejaron las láminas `01`–`08` del archivo local `Blueprint_Almacenes_Flujos_Actualizados.drawio` con el PDF v9, el documento anterior y el código de `dev`. El enlace abreviado remoto no se pudo consultar; no se afirma paridad entre ambos.
- Comprobación automática del Markdown: 125 identificadores de viaje únicos; 44 subflujos distribuidos en ocho diagramas; todas las referencias de la matriz apuntan a identificadores existentes; los 125 viajes contienen los once campos exigidos. Se agregaron `INV-17`, `AUT-06` y `SUP-08`.
- Esta es una validación de trazabilidad documental. No se volvieron a ejecutar pruebas de aplicación ni recorridos manuales de interfaz para esta actualización. Los estados «Implementado en demo» se basan en revisión estática y pruebas previas, y requieren certificación del recorrido completo.

## Etapa 2 · Bloques 1 y 2 · 16 de diciembre de 2026

- Línea base al retomar `dev`: 73 pruebas aprobadas, `npx.cmd tsc --noEmit` correcto y compilación Vite correcta. Había cambios locales previos en código y documentación; no se descartaron ni se creó commit.
- Auditoría del Bloque 1: `userCanInScope` ya mantenía rol y alcance en la misma asignación, pero Equipo editaba la primera asignación de una persona. La delegación buscaba un rol del otorgante por separado del alcance y permitía elegir otro otorgante desde la interfaz. El rol numérico no era una regla suficiente para autorizar acciones.
- Tras los cambios, las pruebas unitarias comprueban dos gestores de marcas distintas, una persona con Cajero en Providencia e Inventario en La Reina, edición y revocación individual, desactivación completa, autoconcesión, alcance ajeno y delegación de otra marca. La prueba de navegación por URL existente conserva el bloqueo de `/app/cashier/equipo` y el aislamiento de plataforma; no prueba aún una URL por identidad individual.
- Resultado al cierre: **83 pruebas aprobadas**, TypeScript sin errores y `npm.cmd run build` correcto. `git diff --check` no detectó errores de espacios. Vite conserva el aviso de tamaño del paquete principal. No se hizo prueba manual interactiva del nuevo diálogo; la navegación por persona y el bloqueo de un perfil demo desactivado siguen pendientes de Bloques 3 y 6.
