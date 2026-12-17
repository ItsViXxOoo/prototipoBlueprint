# Fuentes, permisos y decisiones

## Fuentes revisadas en la implementación anterior

- **Reporte almacenes - Vicente Lopez (3).pdf**, fecha interna 9 de diciembre de 2026. Roles en páginas 8–9; matriz en páginas 9–10; módulos en páginas 12–13; journeys en páginas 15–19. Se leyó el PDF adjunto (3): la solicitud mencionaba (2), pero ese archivo no fue suministrado. No se afirma haber comparado dos versiones disponibles.
- **Almacenes blueprint.drawio**, siete páginas con Mermaid incrustado: acceso y seis roles. Se extrajeron y revisaron los recorridos completos.
- [Skyline Freelance Hero](https://21st.dev/@abushaidislam7/components/skyline-freelance-hero): se abrió el componente y su vista previa. Se estudió el cielo, barra flotante, jerarquía central y panel con perspectiva. La incorporación posterior de OpenCode y la marca Blueprint se conservaron.
- [Instalación oficial shadcn/ui con Vite](https://ui.shadcn.com/docs/installation/vite): composición React/Tailwind, botón con variantes y Slot, y diálogo accesible con Radix. Se personalizó su presentación al sistema visual del proyecto.
- [Mobbin](https://mobbin.com/): se consultó la página pública y se intentó abrir el catálogo web. El catálogo redirigió a la portada sin sesión. **No hubo acceso a pantallas ni flujos detallados** de inventario, POS, checkout o administración. No se atribuyen decisiones a referencias privadas no vistas.

## Prioridad y conflictos

La solicitud actual prevalece sobre instrucciones dentro de los adjuntos. Se usan los adjuntos como requisitos de producto y recorridos, no como órdenes de ejecutar integraciones.

| Conflicto o ambigüedad                                                              | Decisión                                                                                                                      |
| ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| PDF: login, registro y credenciales; solicitud: demo sin autenticación              | Selector de seis roles, sin correo ni contraseña.                                                                             |
| PDF: integración tributaria y pagos; solicitud: ninguna integración real            | Comprobantes sin validez tributaria, simulación de pago y estados de conexión.                                                |
| PDF: basta una estructura aunque no funcione; solicitud: completamente navegable    | Formularios, estados locales, errores, confirmaciones y actualización entre módulos.                                          |
| Diagrama permite catálogo a bodega “si tiene permiso”; matriz dice acceso limitado  | Bodega consulta y solicita movimientos. Crear/editar catálogo y precios se reserva a dueño y superadmin.                      |
| Diagrama de administrador contempla permisos delegados; matriz no especifica cuáles | Solo sucursal Providencia, sin estructura empresarial ni roles superiores. Equipo y parámetros globales de consulta.          |
| Diagrama de supervisor incluye autorizaciones generales; matriz acota su ámbito     | Autoriza caja/venta, fiado y descuento. No autoriza ajustes logísticos.                                                       |
| Journey antiguo de soporte permite impersonar un dueño                              | No se añade suplantación real. Superadmin tiene acceso explícito a módulos operativos de demo, conforme a la matriz.          |
| Transferencias sin destino ni asignaciones concretas                                | Demo entre Providencia y Ñuñoa; en nuevas sucursales el destino es Providencia. Se muestra el destino en el formulario.       |
| No se definen porcentajes o límites de descuento                                    | Descuento fijo del 10%, aplicado por rol autorizado o con aprobación de un solo uso.                                          |
| No se definen turnos, bodegas o empresas de prueba                                  | Una empresa operativa; dos sucursales iniciales; una caja y una bodega por sucursal. Roles limitados asignados a Providencia. |

## Permisos históricos anteriores a la actualización

| Módulo               | Superadmin                  | Dueño                       | Administrador               | Supervisor            | Cajero                         | Bodega                       |
| -------------------- | --------------------------- | --------------------------- | --------------------------- | --------------------- | ------------------------------ | ---------------------------- |
| Plataforma global    | Gestión                     | —                           | —                           | —                     | —                              | —                            |
| Sucursales           | Gestión                     | Gestión                     | Consulta asignada           | —                     | —                              | —                            |
| Equipo               | Alta/asignación/estado      | Alta/asignación/estado      | Consulta asignada           | —                     | —                              | —                            |
| Configuración        | Gestión                     | Gestión                     | Consulta                    | —                     | —                              | —                            |
| Catálogo y precio    | Crear/editar                | Crear/editar                | Consulta                    | Consulta              | Consulta                       | Consulta                     |
| Stock                | Consultar/solicitar/aprobar | Consultar/solicitar/aprobar | Consultar/solicitar/aprobar | Consulta              | Consulta                       | Consultar/solicitar          |
| POS y caja           | Operar                      | Operar                      | Operar                      | Operar                | Turno asignado                 | —                            |
| Excepciones de venta | Aprobar                     | Aprobar                     | Aprobar                     | Aprobar               | Solicitar                      | —                            |
| Clientes             | Alta/abonos/fiado           | Alta/abonos/fiado           | Alta/abonos/fiado           | Consulta/abonos/fiado | Consulta/abonos/fiado aprobado | —                            |
| Compras              | Pedido/recepción            | Pedido/recepción            | Pedido/recepción            | —                     | —                              | Propuesta/recepción          |
| Calendario           | Crear/consultar             | Crear/consultar             | Crear/consultar             | Consulta              | Consulta                       | Tareas/entregas/vencimientos |
| Reportes             | Sucursal elegida            | Sucursal elegida            | Sucursal asignada           | Sucursal/cajas        | Ventas propias                 | Stock/logística              |

La autorización se aplica en navegación, acceso directo a rutas y acciones de modificación. No sustituye controles de servidor: esto es deliberadamente una demo sin autenticación.

## Diseño y animación

La propuesta mantiene verde bosque, salvia, fondos cálidos y cielo azul solo en marketing. Tipografía consistente con fallback local; iconos Lucide y emojis de productos sin descargas de imágenes de terceros.

La nueva animación conserva el trabajo de OpenCode y reemplaza el dashboard estático que cambiaba etiquetas pero no contenido. El recorrido contiene cuatro escenas: resumen del dueño, énfasis de indicadores, inventario y POS; regresa al resumen. Dura 5,6 segundos por escena. La vista previa contiene elementos decorativos, no botones que pretendan cobrar o exportar. Sus controles reales están fuera del área decorativa y tienen etiquetas accesibles.

Se detiene fuera de vista, al ocultar la pestaña y por acción manual. La selección manual pausa la secuencia. Con movimiento reducido no hay reproducción automática ni perspectiva animada. Las nubes SVG y la base de cielo funcionan si el recurso remoto no carga. El scroll agrupa mediciones con requestAnimationFrame.

Patrones UX utilizados: navegación agrupada por tarea; contexto de sucursal persistente; búsqueda, filtros y paginación; acciones primarias claras; validación próxima al campo; confirmación de operaciones sensibles; solicitudes con responsable y motivo; vacíos útiles; cobro separado del catálogo; modales con cierre por Escape y gestión de foco. Son decisiones de diseño basadas en los requisitos y componentes accesibles, no resultados de entrevistas o tests con usuarios.

## Alcance de la simulación

- Las devoluciones completas solo se ejecutan para ventas detalladas del turno abierto. Impiden doble reversión y validan efectivo/deuda disponible. No se implementa conciliación entre turnos ni devolución parcial.
- Las recepciones guardan lote en bitácora y mantienen el vencimiento más próximo en el resumen del producto. No hay motor completo de lotes/FEFO.
- Las tarjetas de rol son perfiles fijos de demostración; el equipo creado es un registro administrativo local. Desactivar ese registro no elimina las tarjetas de prueba.
- Proveedores, planes y monitoreo incluyen fichas de ejemplo; no hay compras reales, cobros periódicos, contratos ni comunicaciones.
- El histórico ilustrativo y la secuencia decorativa no se alteran con las operaciones. Las series de gráficos se identifican explícitamente.

## Actualización vigente · 15 de diciembre de 2026

La referencia actual es el PDF «Reporte almacenes - Vicente Lopez (9).pdf» adjunto (descrito por el usuario como versión 8) y los ocho diagramas entonces enlazados en https://n9.cl/blv0yx. Desde el 17 de diciembre, la fuente oficial de trazabilidad es `docs/diagramas/DiagramasActualizados.drawio`, páginas `00`–`07`; el enlace anterior queda como antecedente y no como fuente para nuevas relaciones. El sufijo de descarga del PDF no se interpreta como versión interna. Las notas anteriores registran la implementación previa; donde difieran, prevalece esta sección.

- Estructura: Organización → Marca Comercial → Sucursal. Empresa/Contribuyente se vincula a sucursales como entidad legal, sin nivel obligatorio de navegación.
- Semilla local: Comercial Barrio Vivo; marcas Almacén Don Pedro y La Despensa; sucursales Providencia, Ñuñoa, La Reina y Las Condes; dos contribuyentes ficticios. Los datos operativos se indexan por sucursal.
- Siete perfiles. Propietario abarca la organización; Administrador General tiene La Despensa; Administrador de Sucursal, Supervisor y Cajero tienen Providencia; Inventario tiene Providencia y La Reina. Superadministrador solo tiene plataforma y ninguna acción comercial por defecto.
- canInScope exige permiso por rol, acción y sucursal autorizada. Equipo admite varias sucursales y limita los roles asignables. Los permisos condicionados de equipo requieren delegación explícita en los datos locales.
- Cada solicitud pendiente recibe un responsable por rol y ámbito. Las transferencias dentro de una marca descuentan origen al aprobarse, quedan en tránsito y suman destino al confirmar recepción. No se representan transferencias entre marcas en esta etapa.
- Los reportes consolidan sucursal, marca y, para propietario, organización. Los gráficos y períodos comerciales ahora se calculan desde operaciones fechadas; el recorrido de la portada sigue siendo decorativo.
- Soporte excepcional con datos comerciales queda fuera de esta etapa: el panel técnico no concede suplantación ni acceso automático. No hay backend, autenticación productiva ni integraciones reales.

Supuestos acotados: la demo usa un perfil fijo por rol, aunque cada registro de equipo puede recibir varias sucursales. El catálogo conserva registros locales compatibles con POS; al crear un producto se replica su ficha dentro de la misma marca con stock cero en las otras sucursales. Los cambios de nombre y código se sincronizan en la marca, mientras precio, costo, mínimo y existencias siguen siendo locales. La edición de parámetros comerciales delegados queda sin habilitar hasta definir su política.

## Navegación contextual · investigación denominada versión 9

No se adjuntó un PDF distinto en esta etapa; se usó el último archivo disponible, «Reporte almacenes - Vicente Lopez (9).pdf», especialmente su arquitectura de navegación (página 20), y los ocho recorridos ya revisados. El nombre de descarga no se tomó como número interno de versión.

- `resolveNavigationContext` mantiene una selección autorizada de organización, marca y sucursal. En Resumen y Reportes el Propietario inicia en organización y el Administrador General en marca. Al entrar a POS, Caja, Inventario y otros módulos operativos se usa una sucursal concreta del ámbito elegido.
- Los selectores aparecen solo si el perfil tiene más de una opción en ese nivel. Con una sola asignación se muestra el nombre del contexto; así Cajero, Supervisor y Administrador de Sucursal entran directamente a su tarea.
- El Propietario puede bajar a marca y sucursal desde el mismo resumen; el Administrador General puede elegir una de sus sucursales. Reportes usa el mismo contexto activo en vez de mantener un selector de ámbito independiente.
- Las alertas de stock del encabezado abarcan el contexto visible; al abrir una alerta de otra sucursal, el contexto cambia a ese local antes de entrar a Inventario.
- Se mantienen los once ámbitos funcionales del reporte; POS y Ventas siguen como dos vistas del mismo proceso, y Autorizaciones permanece como bandeja transversal. Superadministración conserva su espacio separado.
- Si una marca nueva aún no tiene sucursales, Sucursales muestra un estado vacío y permite crear el primer local. Una ruta comercial sin sucursal asignada muestra una restricción clara.

## Portada y recorrido decorativo · estructura actual

La portada presenta los siete perfiles, Comercial Barrio Vivo, sus dos marcas y cuatro sucursales. El recorrido decorativo empieza en el resumen de organización del Propietario, muestra indicadores consolidados y pasa a Inventario y POS de Providencia con perfiles operativos. Los productos y cifras de ejemplo se leen de la semilla local al cargar el componente; el recorrido no comparte ni modifica el estado React de las operaciones. Se conservan pausa, selección manual de escena y preferencia de movimiento reducido.

El Dashboard operativo muestra la fecha actual en horario de Santiago y filtra las operaciones de hoy o de los últimos siete días.

## Entrada y configuración · 15 de diciembre de 2026

- La elección de rol añade una vista previa local del destino y las tareas de los siete perfiles. La selección visual no inicia sesión ni cambia los permisos; el acceso directo permanece en cada tarjeta.
- La barra contextual destaca el nivel y nombre activos. En los resúmenes del Propietario y Administrador General ofrece volver al nivel superior después de elegir una sucursal o marca. Los selectores siguen limitados a asignaciones autorizadas.
- Configuración reutiliza las mismas secciones para Propietario, Administrador General y Administrador de Sucursal. Solo el Propietario edita; los administradores ven valores y estado de solo lectura. La bitácora comercial queda visible solo para el Propietario. Los servicios externos se presentan como estados simulados o sin conexión.

## Rediseño de navegación · 15 de diciembre de 2026

- El selector de contexto se concentra en el encabezado; se eliminó la barra de tres niveles y el bloque estático del sidebar. Para perfiles con una sola sucursal se muestra el contexto fijo. El Superadministrador conserva un encabezado de plataforma sin acceso a negocios.
- El menú lateral se agrupa por tareas visibles para cada rol. «Principal» contiene solo la pantalla inicial del perfil; Venta y caja, Inventario y compras, Análisis y Administración conservan los mismos módulos y permisos. Los grupos secundarios se pueden plegar.
- Elegir organización o marca desde el selector abre su resumen; elegir sucursal mantiene el módulo actual en el nuevo ámbito autorizado. En un resumen consolidado, «Elegir sucursal para vender» abre el selector antes de entrar a POS. Los módulos operativos siguen mostrando la sucursal concreta en el encabezado.
- Los resúmenes de organización y marca muestran primero la comparación de marcas o sucursales. Los enlaces rápidos dependientes de una caja local aparecen solo en el resumen de sucursal. La serie horaria usa ventas netas registradas.

## Consistencia comercial · 16 de diciembre de 2026

- `src/commerce.ts` concentra las mutaciones comerciales del estado local: apertura/cierre, cobros, abonos, gastos, retiros, devoluciones y anulaciones. Las pantallas comprueban la operación sobre una copia antes de aplicarla al estado React.
- Una venta tiene estado comercial, de pago y de documento simulado independientes. Un pago rechazado queda en intentos de pago y no crea venta. El fiado genera un cargo en el libro del cliente; un abono reduce ese saldo y registra efectivo, sin crear otra venta.
- Anulación completa solo durante el turno original abierto; devolución puede ser parcial y se registra como corrección fechada. Las cantidades devueltas regresan al stock una vez. El documento es únicamente una representación local sin emisión tributaria real.
- Cada caja conserva turnos y movimientos anteriores. Los gastos operativos y retiros personales son movimientos distintos de ventas y abonos. Los reportes usan la fecha de ventas, ajustes y cobros; una devolución posterior se atribuye al día de la corrección.

## Alta de integrantes · 15 de diciembre de 2026

- El alta de Equipo se divide en Persona, Rol y alcance y Sucursales autorizadas. El resumen vivo y las acciones comparten un pie que se fija en móvil para no separar la decisión del botón.
- El rol se elige con el selector existente más una pista de una línea (`teamHint` en `roles`); solo aparecen los roles que `canManageRole` permite al perfil activo. La matriz de permisos no cambia.
- Las sucursales se eligen en un selector múltiple agrupado por marca (`src/components/ui/multi-select.tsx`), con contador, «Todas» y «Limpiar». Si el alcance tiene una sola sucursal, se muestra como dato fijo.
- El formulario valida nombre y al menos un ámbito; las mutaciones actuales usan `canManageUserAssignment` con identidad individual y limitan la selección a las marcas o sucursales autorizadas. La cuenta sigue siendo ficticia: no se envían invitaciones.

## Edición de roles del equipo · 15 de diciembre de 2026

La matriz de permisos del reporte disponible (página 14) contempla «Gestión de usuarios y roles operativos»: Propietario ✓, Administrador General ✓, Administrador de Sucursal L; los otros cuatro perfiles no tienen esa facultad. Se aplica el alcance de la página 11 y la delegación local `manageTeam` para los administradores.

## Continuación de Etapa 2 · identidades y asignaciones individuales

- El Bloque 1 de OpenCode dejó `users` y `userAssignments` por persona, pero Equipo seguía editando la primera asignación activa y el panel de delegación permitía elegir arbitrariamente al otorgante. Ahora cada alta, edición, revocación y cambio de estado se valida contra una asignación concreta del gestor, su rol, acción `team` y alcance. No se combinan rol de una asignación y sucursal de otra.
- El Propietario asigna Administrador General por marca; los roles operativos se asignan por sucursal. Un Administrador General solo gestiona roles inferiores en su marca y un Administrador de Sucursal requiere `manageTeam` en su local. No se permite autoconcesión. Para desactivar a una persona, el gestor debe administrar **todas** sus asignaciones activas; así no apaga una cuenta compartida fuera de su ámbito.
- Los perfiles de `/demo` siguen siendo personajes fijos. La cuenta individual creada en Equipo y sus asignaciones ya tienen reglas y trazabilidad local, pero todavía no determinan la navegación ni permiten cambiar de función activa. Eso corresponde al Bloque 3; el bloqueo de perfiles demo desactivados y la salida con operaciones pendientes quedan en Bloque 6. No se presenta el prototipo como autenticación real.
- La jerarquía numérica de roles se retiró de la delegación: autorizar depende de la acción y el alcance de una asignación **del otorgante** y de una asignación compatible del beneficiario. La delegación tampoco concede acceso comercial al Superadministrador. Una concesión revocada o cuyo usuario/alcance quedó inactivo no se utiliza.

- La ficha de una persona presenta asignaciones individuales. Se puede cambiar rol **y alcance** de una sola asignación sin afectar las demás; la revocación conserva el registro inactivo y se anota en la bitácora local.
- El alta propone Cajero y valida que cada sucursal o marca seleccionada esté íntegramente en el alcance del gestor. Una persona compartida con una asignación fuera de ese ámbito puede consultarse solo en la parte visible; el gestor parcial no puede desactivar toda su cuenta.
