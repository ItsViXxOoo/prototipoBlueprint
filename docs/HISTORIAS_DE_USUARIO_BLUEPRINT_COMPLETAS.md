# Historias de usuario — Blueprint de Almacenes

> **Product Backlog de producto · versión 4.0 · 22 de diciembre de 2026.**
> 134 historias documentadas: 126 originales revisadas y 8 nuevas para la jerarquía y perfiles operativos. Esta versión distingue el prototipo interactivo en Figma de la implementación funcional futura.

## Contenido

- [Estado del proyecto y distinción de alcance](#estado-del-proyecto-y-distinción-de-alcance)

- [Product Goal y alcance](#product-goal-y-alcance)
- [Personas y roles](#personas-y-roles)
- [Glosario](#glosario)
- [Cómo leer este documento](#cómo-leer-este-documento)
- [Orden del backlog](#orden-del-backlog)
- [Catálogo de historias](#catálogo-de-historias)
- [Decisiones de producto pendientes](#decisiones-de-producto-pendientes)
- [Requisitos no funcionales y reglas transversales](#requisitos-no-funcionales-y-reglas-transversales)
- [Verificación del incremento](#verificación-del-incremento)
- [Definition of Ready y Definition of Done](#definition-of-ready-y-definition-of-done)
- [Planificación](#planificación)
- [Trazabilidad con diagramas macro](#trazabilidad-con-diagramas-macro)
- [Changelog](#changelog)
- [Fuentes](#fuentes)

## Estado del proyecto y distinción de alcance

**Etapa vigente (22-12-2026):** diseño de un prototipo visual/interactivo en Figma, utilizando referencias de componentes shadcn/ui, **sin backend, base de datos, autenticación real, SII real, pagos reales ni integraciones productivas**. Los criterios originales que describen persistencia, transacciones, seguridad de servidor o integración representan **comportamientos esperados de una futura implementación**, no requisitos de funcionamiento del prototipo visual.

- **En Figma:** simular estados, datos representativos, jerarquías, decisiones, autorizaciones, errores y recorridos, incluidas pantallas de acceso, administración, POS, inventario, compras, caja y fiados.
- **En implementación futura:** desarrollar, integrar y verificar técnicamente los criterios originales con su persistencia, seguridad, controles y conciliación; no afirmar que ya están implementados.
- **Estructura del alcance:** Blueprint → Organización → Marca → Sucursal. No se agrega un nivel independiente de «Plataforma».
- **Entidad legal:** Empresa / Razón Social es un dato vinculado para operación tributaria, no un quinto nivel.
- **Permisos:** acción autorizada = rol + permiso + alcance + perfil operativo (cuando aplique). Ningún usuario adquiere automáticamente todos los permisos del nivel.
- **Perfiles:** Sales Operator, Inventory Operator, Purchasing Operator y Customer Service Operator son especializaciones de Branch Operator; Cash Supervisor es especialización de Branch Supervisor, sujetas a validación del equipo.
- **Brand Owner:** se conserva como rol del nivel Marca; no equivale a Organization Owner ni hereda automáticamente poderes fuera de la marca.
- **Fuente de contraste:** último reporte PDF disponible en esta sesión (versión 11), reglas de negocio PDF aportadas previamente y el archivo de 14 diagramas ajustados del 22-12-2026. El usuario informó correcciones posteriores en el reporte y las reglas; no fueron verificadas en una versión PDF posterior. Deben reconciliarse antes de cerrar el diseño.

### Interpretación de criterios de aceptación durante el prototipo

Los CA originales **se conservan íntegros como especificación funcional**. Para validar en Figma un CA técnico, bastará representar visualmente la secuencia y sus estados principales usando datos simulados, sin afirmar autenticación, escritura, emisión, cobro, aislamiento real ni integración. Toda operación irreversible tendrá al menos estado inicial, confirmación, resultado exitoso y error/rechazo, cuando corresponda.

**Regla de alcance del prototipo:** una historia documentada no implica su inclusión automática en los sprints de diseño. Los sprints seleccionan las rutas demostrables, no pretenden entregar las 134 historias funcionando.

## Product Goal y alcance

**Product Goal.** Diseñar y validar una experiencia reutilizable para que un almacén de barrio en Chile pueda gestionar su negocio completo —ventas, caja, inventario, compras, clientes y reportes— desde un mismo lugar, con alcance por sucursal y trazabilidad de cada excepción, para que sus responsables decidan con datos confiables sin depender de planillas paralelas.

**Qué incluye el backlog funcional.** Capacidades de acceso, administración, inventario, compras, POS, caja, fiados, autorizaciones, devoluciones, reportes, soporte y configuraciones. Estas historias expresan el producto objetivo, no el alcance de software implementado durante la práctica.

**Entrega actual.** Prototipo navegable en Figma con recorridos clave y estados simulados, apoyado en las reglas de negocio y los diagramas de flujo por nivel/rol. Las integraciones reales y el almacenamiento se difieren a una etapa de ingeniería posterior.

**Planificación.** Consultar [PLAN_COMPLETO_SPRINTS_BLUEPRINT.md](PLAN_COMPLETO_SPRINTS_BLUEPRINT.md); los sprints son una **propuesta de diseño** que debe validar el equipo.


## Personas y roles

Los roles transversales se agrupan por alcance; se conservan todos los perfiles aprobados y **Brand Owner**. La siguiente tabla no sustituye la matriz de permisos del reporte.

| Nivel | Roles administrativos transversales |
|---|---|
| Blueprint | Blueprint Owner, Blueprint Admin, Blueprint Developer, Blueprint Editor, Blueprint Operator, Blueprint Support Agent, Blueprint Auditor, Blueprint Viewer |
| Organización | Organization Owner, Organization Admin, Organization Manager, Organization Finance Manager, Organization Operations Manager, Organization Staff Manager, Organization Auditor (por confirmar), Organization Viewer |
| Marca | Brand Owner, Brand Admin, Brand Manager, Brand Editor, Brand Finance Manager, Brand Operations Manager, Brand Staff Manager, Brand Inventory Manager, Brand Auditor, Brand Viewer |
| Sucursal | Branch Admin, Branch Manager, Branch Supervisor, Branch Operator, Branch Editor, Branch Auditor, Branch Viewer |

**Especializaciones propuestas para almacenes:** Sales Operator (cajero/vendedor), Inventory Operator (inventario/bodega), Purchasing Operator (compras), Cash Supervisor (supervisor de caja) y Customer Service Operator (atención a clientes). Su asignación nunca implica permisos de gestión general.

**Precaución sobre roles de origen:** el backlog v3.3 se redactó con siete cargos anteriores. En v4.0 se normalizan sus nombres, pero una equivalencia terminológica no constituye concesión de permisos. En especial, las acciones de Brand Admin, Branch Admin, Blueprint Admin y Organization Owner dependen de la matriz actualizada.

## Glosario

| Término | Definición |
|---|---|
| Organización | Negocio Organization Owner del conjunto de marcas y sucursales. |
| Marca comercial | Nombre e identidad con que opera un conjunto de sucursales. |
| Sucursal | Punto de venta con stock, caja y equipo propios. |
| Ámbito | Organización, marca, sucursal, caja o bodega sobre la que una persona tiene autoridad. |
| Asignación | Vínculo vigente entre una persona, un rol y un ámbito. |
| Delegación | Facultad limitada y temporal que una persona autorizada concede a otra. |
| Turno | Sesión de caja desde la apertura hasta el cierre. |
| Caja | Punto de cobro identificado dentro de una sucursal, con su turno y movimientos. |
| Fiado | Venta a crédito que genera una deuda del cliente. |
| Abono | Pago parcial o total de una deuda; no crea una nueva venta. |
| Ajuste | Corrección de inventario con motivo, autorización y trazabilidad. |
| En tránsito | Unidades despachadas entre sucursales que aún no se reciben en destino. |
| Documento de venta | Comprobante asociado a la venta y al contribuyente de la sucursal. Su estado de emisión se consulta por separado del estado del pago. |
| Decisión abierta | Política de producto aún no definida que afecta a una o más historias. |

## Cómo leer este documento

- **Historia:** «Como [rol], quiero [capacidad], para [beneficio]». Cada una es independiente, negociable y aporta valor por sí sola.
- **Criterios de aceptación (CA):** numerados. Cada uno presenta la situación inicial, la acción y el resultado comprobable en tres párrafos que empiezan con «Dado», «Cuando» y «Entonces». Los casos de rechazo, límite y reintento usan el mismo formato.
- **Bloqueada por:** historia cuya capacidad debe estar disponible para completar esta. La capacidad puede entregarse primero dentro del mismo Sprint si el equipo puede completar ambas. **Relacionada con:** comparte datos, un flujo o una condición de política. Un guion indica que no hay historias en ese campo.
- **Decisión abierta:** la historia se planifica, pero no está lista para un Sprint mientras su política no se resuelva. Todas están agrupadas en [Decisiones de producto pendientes](#decisiones-de-producto-pendientes).
- **Prioridad:** Alta (sin ella el producto no se puede operar), Media (completa la experiencia), Baja (mejora acotada).
- **Sin estimar todavía:** el dimensionamiento se realiza al seleccionar historias para un Sprint.
- Los viajes de origen se identifican en la [trazabilidad de viajes](#trazabilidad-de-viajes); allí se puede seguir la referencia a diagramas y al informe.

## Orden del backlog

El orden es una referencia del **producto funcional futuro** y sus dependencias. Para la etapa vigente de Figma prevalece el plan de sprints de prototipado; no se compromete desarrollo de backend.

| Orden | Resultado verificable | Valor | Riesgo si falta | Historias que abren el trabajo |
|---|---|---|---|---|
| 1 | Una persona autenticada entra al espacio de trabajo permitido y queda fuera del ámbito ajeno, incluso por acceso directo. | Base de confianza | No hay control de acceso | `HU-ACC-08` → `HU-ACC-01/02/03/04`, con `HU-USR-10` para verificar la revocación de una asignación existente. |
| 2 | Un Organization Owner registra el contribuyente y abre una sucursal con su identidad legal y catálogo inicial. | Operación habilitada | No existen locales para operar | `HU-ORG-04/03` → `HU-INV-01/03` y configuración de cajas en `HU-ORG-08`. |
| 3 | Un Sales Operator abre un turno, cobra una venta en efectivo y puede cuadrar el dinero con la venta y la salida de stock. | Primer ingreso real | No hay ventas ni caja | `HU-CAJ-01` → `HU-POS-01/02/03` → `HU-CAJ-04/05`, con `PRUEBA-TRV-01`. Si la política exige cierre supervisado, se incorpora HU-CAJ-10 → HU-CAJ-11 en este corte. |
| 4 | El comercio puede reponer existencias y rastrear recepciones, diferencias y ajustes. | Stock confiable | Quiebres y descuadres silenciosos | `HU-COM-03/04/05/06`, `HU-INV-05/06/18`, con HU-AUT-01 → HU-AUT-02 → HU-AUT-07 para el ajuste, y `HU-INV-10/11/12`, con `PRUEBA-TRV-02/03`. |
| 5 | La venta puede confirmarse por otros medios, acreditar deuda cuando corresponda y dar seguimiento al documento. | Cobertura de cobro | Ventas limitadas a efectivo | `HU-POS-04/05/07/10/15`, `HU-CAJ-08`, `HU-FIA-02/03` y `HU-CFG-01/02`, con `PRUEBA-TRV-04`. |
| 6 | Los responsables pueden resolver excepciones, corregir ventas, consultar resultados y dar soporte con alcance controlado. | Control y mejora | Excepciones sin trazabilidad | `HU-AUT-05`, `HU-CAJ-10/11`, `HU-DEV-02/03/04`, HU-DEV-05 con HU-DEV-07 si aplica autorización, `HU-REP-02/03` y `HU-SUP-03`, con `PRUEBA-TRV-05/06`. |

### Decisiones de alcance

- **POS del Supervisor.** El Supervisor puede registrar ventas en una de sus cajas asignadas con un turno habilitado; su identidad y función quedan registradas en la venta.
- **Edición de sucursales.** El Brand Admin puede administrar las sucursales de las marcas asignadas. Administrar la marca como entidad y los datos tributarios requiere una facultad limitada.
- **Consulta y acceso limitado.** Sales Operator y Supervisor pueden consultar su calendario. Consolidar una marca como Branch Admin o una organización como Brand Admin requiere una facultad definida y concedida.
- **Inicio por identidad.** Una persona autenticada elige entre las funciones y ámbitos que tiene asignados; su destino inicial depende de la combinación vigente.

## Catálogo de historias

Cada épica presenta su objetivo y una tabla de sus historias; a continuación se detalla cada tarjeta. Las prioridades son Alta, Media y Baja; las historias están sin estimar todavía.

### Roles transversales y especializaciones de Almacenes — historias nuevas (v4.0)

Estas ocho historias amplían el catálogo anterior sin borrar ninguna de las 126 tarjetas existentes. En etapa Figma se evalúan con **estados simulados**.

#### HU-BLP-01 · Administrar capacidades propias del Blueprint
**Épica:** Roles transversales y especializaciones · **Prioridad:** Alta · **Etapa:** prototipo visual

**Como** Blueprint Owner, **quiero** administrar las opciones generales del blueprint y delegar capacidades a Blueprint Admin, **para** mantener separado el control del blueprint de las operaciones comerciales.

**Criterios de aceptación para el prototipo**

CA-01 — Ruta principal

Dado que el usuario dispone de un rol y alcance autorizado,

Cuando utiliza la ruta correspondiente del prototipo,

Entonces muestra opciones globales y los ámbitos administrativos previstos.

CA-02 — Restricción y separación de funciones

Dado que el usuario no tiene permiso para una función del ámbito consultado,

Cuando intenta acceder a ella desde el recorrido,

Entonces bloquea visualmente las acciones fuera del perfil y ofrece un estado de restricción.

**Referencias:** diagramas macro por nivel/rol, matriz de permisos, RN-USR-02/03/04/09 como propuesta para validación.


#### HU-ORG-15 · Consultar y delegar gestión especializada de Organización
**Épica:** Roles transversales y especializaciones · **Prioridad:** Alta · **Etapa:** prototipo visual

**Como** Organization Owner, **quiero** asignar perfiles de finanzas, operaciones y personal dentro de mi organización, **para** delegar sin entregar el control total de la organización.

**Criterios de aceptación para el prototipo**

CA-01 — Ruta principal

Dado que el usuario dispone de un rol y alcance autorizado,

Cuando utiliza la ruta correspondiente del prototipo,

Entonces la vista ofrece roles Organization Finance Manager, Operations Manager y Staff Manager.

CA-02 — Restricción y separación de funciones

Dado que el usuario no tiene permiso para una función del ámbito consultado,

Cuando intenta acceder a ella desde el recorrido,

Entonces al escoger un rol, muestra el ámbito y las acciones autorizadas; no permite conceder permisos superiores.

**Referencias:** diagramas macro por nivel/rol, matriz de permisos, RN-USR-02/03/04/09 como propuesta para validación.


#### HU-BRD-01 · Administración superior de Marca
**Épica:** Roles transversales y especializaciones · **Prioridad:** Alta · **Etapa:** prototipo visual

**Como** Brand Owner, **quiero** administrar responsables y ajustes de mi marca, **para** mantener su control sin intervenir otras organizaciones ni marcas.

**Criterios de aceptación para el prototipo**

CA-01 — Ruta principal

Dado que el usuario dispone de un rol y alcance autorizado,

Cuando utiliza la ruta correspondiente del prototipo,

Entonces la pantalla identifica la marca y las funciones exclusivas de Brand Owner.

CA-02 — Restricción y separación de funciones

Dado que el usuario no tiene permiso para una función del ámbito consultado,

Cuando intenta acceder a ella desde el recorrido,

Entonces la asignación de Brand Admin o Manager exige selección de marca y permisos vigentes.

**Referencias:** diagramas macro por nivel/rol, matriz de permisos, RN-USR-02/03/04/09 como propuesta para validación.


#### HU-BRD-02 · Gestionar perfiles especializados por Marca
**Épica:** Roles transversales y especializaciones · **Prioridad:** Alta · **Etapa:** prototipo visual

**Como** Brand Admin, **quiero** consultar y gestionar responsables de finanzas, operaciones, inventario y personal de la marca, **para** separar cada responsabilidad por función.

**Criterios de aceptación para el prototipo**

CA-01 — Ruta principal

Dado que el usuario dispone de un rol y alcance autorizado,

Cuando utiliza la ruta correspondiente del prototipo,

Entonces permite seleccionar Brand Finance, Operations, Staff e Inventory Manager según el ámbito.

CA-02 — Restricción y separación de funciones

Dado que el usuario no tiene permiso para una función del ámbito consultado,

Cuando intenta acceder a ella desde el recorrido,

Entonces viewer y Auditor presentan solamente pantallas de consulta y trazabilidad.

**Referencias:** diagramas macro por nivel/rol, matriz de permisos, RN-USR-02/03/04/09 como propuesta para validación.


#### HU-BRH-01 · Distinguir administración y supervisión de Sucursal
**Épica:** Roles transversales y especializaciones · **Prioridad:** Alta · **Etapa:** prototipo visual

**Como** Branch Admin, **quiero** administrar recursos de la sucursal y asignar supervisores con permisos limitados, **para** evitar que la supervisión herede toda la administración local.

**Criterios de aceptación para el prototipo**

CA-01 — Ruta principal

Dado que el usuario dispone de un rol y alcance autorizado,

Cuando utiliza la ruta correspondiente del prototipo,

Entonces diferencia rutas de Branch Admin, Manager, Supervisor, Editor, Auditor y Viewer.

CA-02 — Restricción y separación de funciones

Dado que el usuario no tiene permiso para una función del ámbito consultado,

Cuando intenta acceder a ella desde el recorrido,

Entonces una opción restringida muestra denegación o solicitud de autorización; no concede acceso por jerarquía.

**Referencias:** diagramas macro por nivel/rol, matriz de permisos, RN-USR-02/03/04/09 como propuesta para validación.


#### HU-OPS-01 · Asignar perfiles operativos específicos de Almacenes
**Épica:** Roles transversales y especializaciones · **Prioridad:** Alta · **Etapa:** prototipo visual

**Como** Branch Admin, **quiero** asignar Sales, Inventory, Purchasing y Customer Service Operator a un trabajador, **para** habilitar solo las funciones que realmente desempeña.

**Criterios de aceptación para el prototipo**

CA-01 — Ruta principal

Dado que el usuario dispone de un rol y alcance autorizado,

Cuando utiliza la ruta correspondiente del prototipo,

Entonces la ficha permite asociar múltiples perfiles a una identidad y sucursal autorizada.

CA-02 — Restricción y separación de funciones

Dado que el usuario no tiene permiso para una función del ámbito consultado,

Cuando intenta acceder a ella desde el recorrido,

Entonces el menú y las acciones del perfil activo no muestran operaciones de otro perfil no asignado.

**Referencias:** diagramas macro por nivel/rol, matriz de permisos, RN-USR-02/03/04/09 como propuesta para validación.


#### HU-OPS-02 · Gestionar compras mediante Purchasing Operator
**Épica:** Roles transversales y especializaciones · **Prioridad:** Alta · **Etapa:** prototipo visual

**Como** Purchasing Operator, **quiero** consultar proveedores y gestionar solicitudes, órdenes y recepciones dentro de mi sucursal, **para** reponer productos con trazabilidad.

**Criterios de aceptación para el prototipo**

CA-01 — Ruta principal

Dado que el usuario dispone de un rol y alcance autorizado,

Cuando utiliza la ruta correspondiente del prototipo,

Entonces muestra opciones de proveedor, solicitud, orden, seguimiento y recepción.

CA-02 — Restricción y separación de funciones

Dado que el usuario no tiene permiso para una función del ámbito consultado,

Cuando intenta acceder a ella desde el recorrido,

Entonces distingue orden creada de recepción confirmada y contempla recepción parcial sin actualizar stock antes de tiempo.

**Referencias:** diagramas macro por nivel/rol, matriz de permisos, RN-USR-02/03/04/09 como propuesta para validación.


#### HU-OPS-03 · Atender solicitudes sin permiso comercial adicional
**Épica:** Roles transversales y especializaciones · **Prioridad:** Alta · **Etapa:** prototipo visual

**Como** Customer Service Operator, **quiero** consultar clientes y productos y derivar solicitudes, **para** atender al cliente sin poder vender, cobrar ni ajustar inventario sin otro perfil.

**Criterios de aceptación para el prototipo**

CA-01 — Ruta principal

Dado que el usuario dispone de un rol y alcance autorizado,

Cuando utiliza la ruta correspondiente del prototipo,

Entonces muestra consulta de información autorizada y registro o derivación de solicitudes cuando se concedan.

CA-02 — Restricción y separación de funciones

Dado que el usuario no tiene permiso para una función del ámbito consultado,

Cuando intenta acceder a ella desde el recorrido,

Entonces los botones de POS, modificación de fiado o stock muestran restricción si no hay un perfil adicional.

**Referencias:** diagramas macro por nivel/rol, matriz de permisos, RN-USR-02/03/04/09 como propuesta para validación.

### Acceso, identidad y contextos

Que cada persona entre con su identidad, elija una función y un ámbito autorizados y quede protegida frente a accesos indebidos.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-ACC-01 | Elegir función y ámbito al iniciar sesión | Alta | No |
| HU-ACC-02 | Ingreso directo al módulo principal del rol | Alta | No |
| HU-ACC-03 | Cambio de organización, marca o sucursal | Alta | No |
| HU-ACC-04 | Acceso restringido a recursos fuera del ámbito | Alta | Sí |
| HU-ACC-05 | Salida segura con operaciones pendientes | Media | Sí |
| HU-ACC-06 | Cuenta sin asignaciones, desactivada o suspendida | Alta | No |
| HU-ACC-07 | Registro de cuenta del Organization Owner | Alta | Sí |
| HU-ACC-08 | Inicio de sesión por credenciales | Alta | No |
| HU-ACC-09 | Recuperación de acceso | Media | Sí |
| HU-ACC-10 | Cambio de rol activo de una misma persona | Media | Sí |
| HU-ACC-11 | Reanudar una sesión vigente con permisos actuales | Media | Sí |

#### HU-ACC-01 · Elegir función y ámbito al iniciar sesión
**Épica:** Acceso, identidad y contextos · **Prioridad:** Alta

**Como** persona autenticada con varias funciones o ámbitos asignados, **quiero** elegir con cuál empezar, **para** trabajar desde el inicio en el negocio y la función correctos.

**Criterios de aceptación**

CA-01 — Elegir cómo empezar

Dado que la persona inició sesión y tiene dos combinaciones vigentes de función y ámbito,

Cuando elige una de la lista,

Entonces el sistema muestra la función y el ámbito elegidos y abre su pantalla de inicio.

CA-02 — Intentar usar una asignación revocada

Dado que una asignación fue revocada después de que la persona abrió la lista,

Cuando intenta elegirla,

Entonces el sistema rechaza la selección y actualiza la lista con las asignaciones vigentes.

CA-03 — Entrar con una sola opción

Dado que la cuenta solo tiene una combinación posible de función y ámbito,

Cuando la persona termina de iniciar sesión,

Entonces el sistema abre la pantalla de inicio de esa función sin pedirle que elija.

**Bloqueada por:** HU-ACC-08
**Relacionada con:** —

#### HU-ACC-02 · Ingreso directo al módulo principal del rol
**Épica:** Acceso, identidad y contextos · **Prioridad:** Alta

**Como** persona con una función asignada, **quiero** llegar directamente a mi espacio de trabajo, **para** comenzar mis tareas sin recorrer niveles organizacionales innecesarios.

**Criterios de aceptación**

CA-01 — Abrir la pantalla de inicio del rol

Dado que la persona inició sesión y tiene una única función en un único ámbito,

Cuando abre su espacio de trabajo,

Entonces el sistema abre la pantalla de su rol:

- Sales Operator: Punto de Venta (POS).
- Cash Supervisor: Caja y Turnos.
- Inventory Operator: Productos e Inventario.
- Branch Admin: resumen de la sucursal.
- Brand Admin: resumen de la marca.
- Organization Owner: resumen de la organización.
- Blueprint Admin: Administración de Blueprint.

CA-02 — Entrar sin un ámbito vigente

Dado que la persona tiene un rol operativo, pero ninguna asignación vigente para usarlo,

Cuando intenta entrar al espacio de trabajo,

Entonces el sistema indica que le falta una asignación y no carga datos comerciales.

**Bloqueada por:** HU-ACC-08
**Relacionada con:** HU-ACC-01, HU-ACC-03

#### HU-ACC-03 · Cambio de organización, marca o sucursal
**Épica:** Acceso, identidad y contextos · **Prioridad:** Alta

**Como** persona con varios establecimientos asignados, **quiero** cambiar entre establecimientos autorizados, **para** trabajar con los datos del negocio correcto.

**Criterios de aceptación**

CA-01 — Consultar el inventario de otra sucursal

Dado que un Inventory Operator tiene acceso a dos sucursales:

- La sucursal A tiene 8 unidades de un producto.
- La sucursal B tiene 20 unidades del mismo producto.

Cuando el encargado cambia de la sucursal A a la sucursal B,

Entonces el sistema identifica la sucursal B y muestra sus 20 unidades. El cambio no altera las existencias. Los permisos se mantienen separados por sucursal.

CA-02 — Volver a la sucursal anterior

Dado que el Inventory Operator está consultando la sucursal B y puede volver a la sucursal A:

- La sucursal B tiene 20 unidades del producto.
- La sucursal A tiene 8 unidades del mismo producto.

Cuando regresa a la sucursal A,

Entonces el sistema identifica la sucursal A y muestra sus 8 unidades con los permisos de ese local.

CA-03 — Cancelar el cambio con trabajo pendiente

Dado que la persona tiene una venta sin terminar o un formulario sin guardar en la sucursal A,

Cuando intenta cambiar a la sucursal B y cancela al ver la advertencia,

Entonces el sistema mantiene abierta la sucursal A y conserva los datos sin guardar.

CA-04 — Intentar cambiar a una sucursal sin permiso

Dado que la persona trabaja en una sucursal autorizada y carece de acceso a la sucursal C,

Cuando intenta seleccionar directamente la sucursal C,

Entonces el sistema rechaza el cambio y mantiene abierta la sucursal de origen.

**Bloqueada por:** HU-ACC-08
**Relacionada con:** HU-ACC-01, HU-ACC-02, HU-ACC-04, HU-ACC-05, HU-ACC-10, HU-ORG-06

#### HU-ACC-04 · Acceso restringido a recursos fuera del ámbito
**Épica:** Acceso, identidad y contextos · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** persona con una asignación vigente, **quiero** recibir una restricción clara cuando no tengo acceso, **para** proteger la información y regresar a una pantalla permitida.

**Criterios de aceptación**

CA-01 — Bloquear la consulta de datos ajenos

Dado que la persona carece de acceso al registro solicitado,

Cuando intenta abrirlo por un enlace directo o pedir sus datos al servicio,

Entonces el sistema deniega la consulta y no devuelve datos del registro. La pantalla ofrece volver a un destino autorizado.

CA-02 — Bloquear cambios fuera del ámbito

Dado que la persona carece de acceso al registro solicitado,

Cuando intenta modificarlo desde un enlace directo o mediante una solicitud al servicio,

Entonces el sistema deniega el cambio sin devolver datos ni modificar el registro. La pantalla ofrece volver a un destino autorizado.

CA-03 — Impedir cambios con permiso de consulta

Dado que la persona puede consultar un módulo, pero carece de permiso para editar sus registros,

Cuando intenta guardar una modificación,

Entonces el sistema deniega el cambio y conserva los datos que ya estaban guardados.

CA-04 — Registrar un intento denegado

Dado que la política de auditoría exige registrar los accesos denegados,

Cuando el sistema deniega una solicitud de acceso,

Entonces la bitácora identifica a la persona, el recurso solicitado, la fecha y el resultado del intento.

**Bloqueada por:** HU-ACC-08
**Relacionada con:** HU-ACC-03, HU-USR-06

#### HU-ACC-05 · Salida segura con operaciones pendientes
**Épica:** Acceso, identidad y contextos · **Prioridad:** Media · **Decisión abierta:** sí

**Como** persona que tiene una tarea abierta, **quiero** recibir una advertencia antes de abandonarla, **para** evitar perder cambios sin decidirlo.

**Criterios de aceptación**

CA-01 — Seguir trabajando después de cancelar la salida

Dado que la persona tiene cambios sin guardar y el sistema le advierte al iniciar la salida,

Cuando cancela la salida,

Entonces el sistema mantiene la sesión, el ámbito de trabajo y los datos que la persona escribió.

CA-02 — Confirmar la salida con una tarea pendiente

Dado que la persona tiene una tarea incompleta y el aviso de salida le indica qué ocurrirá con su borrador según la política vigente,

Cuando confirma la salida,

Entonces la sesión deja de dar acceso. El sistema guarda o descarta la tarea según la política de borradores y no la marca como completada.

**Bloqueada por:** HU-ACC-08
**Relacionada con:** HU-ACC-01, HU-ACC-03, HU-ACC-10, HU-POS-09

#### HU-ACC-06 · Cuenta sin asignaciones, desactivada o suspendida
**Épica:** Acceso, identidad y contextos · **Prioridad:** Alta

**Como** persona cuya cuenta o asignación no permite entrar, **quiero** conocer el motivo, **para** obtener una vía segura de recuperar el acceso.

**Criterios de aceptación**

CA-01 — Entrar sin asignaciones activas

Dado que la persona verificó su identidad, pero no tiene asignaciones activas,

Cuando intenta entrar,

Entonces el sistema indica que necesita una asignación y no carga datos comerciales.

CA-02 — Intentar operar con una cuenta desactivada

Dado que la cuenta de la persona está desactivada,

Cuando intenta operar en el ámbito afectado, incluso si ya tenía una sesión abierta,

Entonces el sistema deniega la operación e informa que la cuenta está desactivada sin mostrar datos de otros negocios.

CA-03 — Intentar operar en una organización suspendida

Dado que la organización está suspendida,

Cuando la persona intenta operar en esa organización, incluso si ya tenía una sesión abierta,

Entonces el sistema deniega la operación e informa que la organización está suspendida sin mostrar datos de otros negocios.

CA-04 — Volver a ingresar después de la reactivación

Dado que una persona con permiso reactivó la cuenta o la organización,

Cuando la persona afectada vuelve a ingresar,

Entonces el sistema solo habilita las asignaciones que siguen vigentes y conserva las operaciones anteriores.

**Bloqueada por:** HU-ACC-08
**Relacionada con:** HU-ACC-11, HU-USR-10, HU-USR-11

#### HU-ACC-07 · Registro de cuenta del Organization Owner
**Épica:** Acceso, identidad y contextos · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Organization Owner, **quiero** registrar y verificar mi cuenta, **para** identificarme y continuar a la configuración inicial del almacén.

**Criterios de aceptación**

CA-01 — Completar el registro de la cuenta

Dado que el Organization Owner usa un identificador nuevo y cumple la verificación exigida,

Cuando completa el registro,

Entonces puede ingresar con su cuenta y continuar a la configuración inicial. El registro no le concede acceso a negocios ya existentes.

CA-02 — Intentar registrar un identificador que no puede reutilizarse

Dado que el identificador ingresado no puede usarse para otra cuenta,

Cuando el Organization Owner envía el formulario de registro,

Entonces el sistema evita crear una cuenta duplicada y orienta al ingreso o a la recuperación de acceso sin divulgar información sensible.

CA-03 — Intentar operar con una cuenta pendiente

Dado que la cuenta del Organization Owner está pendiente de verificación,

Cuando intenta administrar el negocio,

Entonces el sistema mantiene la cuenta pendiente y deniega el acceso a la operación comercial.

**Bloqueada por:** —
**Relacionada con:** HU-ACC-08, HU-ACC-09, HU-ORG-01, HU-USR-01

#### HU-ACC-08 · Inicio de sesión por credenciales
**Épica:** Acceso, identidad y contextos · **Prioridad:** Alta

**Como** persona con una cuenta en la blueprint, **quiero** iniciar sesión con mis credenciales, **para** identificarme y acceder a mis asignaciones vigentes.

**Criterios de aceptación**

CA-01 — Iniciar sesión con credenciales válidas

Dado que la cuenta está activa y las credenciales son válidas,

Cuando la persona inicia sesión,

Entonces el sistema vincula la sesión con su identidad y carga solo las funciones y los ámbitos que tiene vigentes.

CA-02 — Rechazar credenciales incorrectas sin revelar cuentas

Dado que se prueban dos casos: un identificador desconocido y un identificador existente con contraseña incorrecta,

Cuando se intenta iniciar sesión con cada uno,

Entonces el sistema rechaza los dos intentos. El mensaje no revela cuál de las cuentas existe ni muestra la contraseña ingresada.

CA-03 — Distinguir asignaciones de personas con el mismo rol

Dado que dos personas tienen el mismo rol en sucursales distintas,

Cuando cada una inicia sesión con su cuenta,

Entonces cada persona obtiene solo sus propias asignaciones.

**Bloqueada por:** —
**Relacionada con:** HU-ACC-07

#### HU-ACC-09 · Recuperación de acceso
**Épica:** Acceso, identidad y contextos · **Prioridad:** Media · **Decisión abierta:** sí

**Como** persona que olvidó su contraseña, **quiero** recuperar el acceso a mi cuenta, **para** volver a usar la blueprint.

**Criterios de aceptación**

CA-01 — Usar la nueva credencial

Dado que la persona completó un mecanismo de recuperación válido dentro de su plazo,

Cuando establece una nueva credencial,

Entonces puede entrar con la nueva credencial y la anterior deja de servir para iniciar sesión.

CA-02 — Rechazar un enlace usado o vencido

Dado que el enlace de recuperación ya se usó o venció,

Cuando la persona intenta restablecer su contraseña con ese enlace,

Entonces el sistema conserva la credencial actual y ofrece iniciar una nueva recuperación.

CA-03 — Aplicar la política a las sesiones anteriores

Dado que la cuenta tiene sesiones abiertas y existe una política para esos casos,

Cuando la persona completa el restablecimiento,

Entonces cada sesión anterior permanece activa o se cierra según la política de recuperación.

CA-04 — Proteger la existencia de la cuenta

Dado que una persona necesita recuperar el acceso,

Cuando envía la solicitud de recuperación,

Entonces la respuesta no revela a terceros si la cuenta existe.

**Bloqueada por:** HU-ACC-08
**Relacionada con:** HU-ACC-07

#### HU-ACC-10 · Cambio de rol activo de una misma persona
**Épica:** Acceso, identidad y contextos · **Prioridad:** Media · **Decisión abierta:** sí

**Como** persona con varias funciones y contextos asignados, **quiero** elegir con cuál trabajar, **para** usar un único conjunto de permisos vigente.

**Criterios de aceptación**

CA-01 — Cambiar de Sales Operator a Inventory Operator

Dado que la misma persona es Sales Operator en la sucursal A y Inventory Operator en la sucursal B,

Cuando activa su función de Inventory Operator,

Entonces el sistema abre la sucursal B con las funciones de Inventario y bloquea el POS de la sucursal A, incluso si intenta acceder desde un enlace directo.

CA-02 — Cancelar el cambio con un carrito pendiente

Dado que la persona tiene un carrito pendiente en su función actual y el sistema le advierte al intentar cambiar de función,

Cuando cancela el cambio,

Entonces el sistema mantiene el carrito y la función que estaba usando.

CA-03 — Intentar activar un rol no asignado

Dado que la persona no tiene asignado el rol que solicitó,

Cuando intenta activarlo,

Entonces el sistema rechaza la selección y mantiene la función y el ámbito que la persona tenía autorizados.

**Bloqueada por:** HU-ACC-08, HU-USR-05
**Relacionada con:** HU-ACC-01, HU-ACC-03, HU-ACC-05, HU-ACC-11

#### HU-ACC-11 · Reanudar una sesión vigente con permisos actuales
**Épica:** Acceso, identidad y contextos · **Prioridad:** Media · **Decisión abierta:** sí

**Como** persona con una sesión vigente, **quiero** reanudar mi trabajo con mis asignaciones actuales, **para** continuar desde un ámbito autorizado.

**Criterios de aceptación**

CA-01 — Reanudar una sesión con acceso vigente

Dado que la sesión sigue vigente y la asignación de la persona permanece activa,

Cuando la persona vuelve a la blueprint,

Entonces el sistema comprueba la cuenta y la asignación y deja que la persona continúe sin volver a ingresar sus credenciales.

CA-02 — Retomar el trabajo tras una revocación o el vencimiento de la sesión

Dado que la asignación anterior fue revocada o la sesión ya no está vigente,

Cuando la persona intenta retomar su trabajo,

Entonces el sistema impide el acceso al ámbito anterior. Ofrece iniciar sesión o elegir otro ámbito vigente, según la situación de la cuenta.

**Bloqueada por:** HU-ACC-08
**Relacionada con:** HU-ACC-06, HU-ACC-10

### Organización, marcas y sucursales

Que el Organization Owner y los administradores modelen el negocio en organización, marcas y sucursales con sus datos legales.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-ORG-01 | Registro inicial de almacén único y configuración mínima | Alta | No |
| HU-ORG-02 | Crear marca comercial | Alta | No |
| HU-ORG-03 | Crear sucursal y asociar contribuyente | Alta | No |
| HU-ORG-04 | Registrar y editar Empresa/Contribuyente | Alta | No |
| HU-ORG-05 | Editar y consultar marca o sucursal | Alta | No |
| HU-ORG-06 | Cambiar entre vistas consolidadas y operativas | Media | No |
| HU-ORG-07 | Suspender o reactivar organización desde blueprint | Media | No |
| HU-ORG-08 | Configurar cajas de una sucursal | Alta | Sí |
| HU-ORG-09 | Configurar políticas comerciales por marca o sucursal | Media | Sí |
| HU-ORG-10 | Revisar y cambiar responsable de sucursal | Media | Sí |
| HU-ORG-11 | Administración delegada: crear sucursal con permiso excepcional | Baja | Sí |
| HU-ORG-12 | Configuración comercial delegada del Brand Admin | Baja | Sí |
| HU-ORG-13 | Crear una marca mediante delegación específica | Baja | Sí |
| HU-ORG-14 | Configurar bodegas de una sucursal | Alta | No |

#### HU-ORG-01 · Registro inicial de almacén único y configuración mínima
**Épica:** Organización, marcas y sucursales · **Prioridad:** Alta

**Como** Organization Owner, **quiero** configurar mi primer almacén en un flujo simple, **para** empezar a operar sin administrar jerarquías innecesarias.

**Criterios de aceptación**

CA-01 — Configurar el primer almacén

Dado que el Organization Owner inició sesión y tiene los datos comerciales, la dirección y el contribuyente requeridos,

Cuando confirma la configuración inicial,

Entonces el sistema vincula la organización, la marca y su primera sucursal. Después abre una pantalla autorizada sin pedir que vuelva a elegir esos datos.

CA-02 — Rechazar un alta incompleta o un vínculo inválido

Dado que falta un dato obligatorio o el vínculo con el contribuyente no es válido,

Cuando el Organization Owner confirma la configuración inicial,

Entonces el sistema indica qué dato debe corregir. No crea registros parciales ni emite documentos durante el alta.

**Bloqueada por:** HU-ACC-08
**Relacionada con:** HU-ACC-07, HU-ORG-02, HU-ORG-03, HU-ORG-04

#### HU-ORG-02 · Crear marca comercial
**Épica:** Organización, marcas y sucursales · **Prioridad:** Alta

**Como** Organization Owner, **quiero** crear una marca comercial dentro de mi organización, **para** administrar distintas marcas sin mezclar sus datos.

**Criterios de aceptación**

CA-01 — Crear una marca en la organización autorizada

Dado que el Organization Owner tiene permiso para crear marcas en la organización A,

Cuando registra una marca comercial en esa organización,

Entonces la marca aparece en la organización A con identidad comercial propia. El alta no crea un contribuyente ni asigna la marca automáticamente a los Administradores Generales.

CA-02 — Intentar crear una marca en otra organización

Dado que la organización elegida está fuera de los permisos del Organization Owner,

Cuando el Organization Owner intenta registrar una marca,

Entonces el sistema deniega el alta y las marcas existentes quedan intactas.

CA-03 — Reenviar un alta ya confirmada

Dado que la marca se creó, pero el Organization Owner no recibió la confirmación,

Cuando vuelve a enviar la misma solicitud,

Entonces el sistema devuelve la referencia de la marca creada sin generar otra.

**Bloqueada por:** —
**Relacionada con:** HU-ORG-01, HU-ORG-07

#### HU-ORG-03 · Crear sucursal y asociar contribuyente
**Épica:** Organización, marcas y sucursales · **Prioridad:** Alta

**Como** Organization Owner, **quiero** crear una sucursal y asociar su contribuyente, **para** operar un nuevo local con responsabilidad legal identificada.

**Criterios de aceptación**

CA-01 — Crear una sucursal con su contribuyente

Dado que la marca y el contribuyente pertenecen a la organización A,

Cuando el Organization Owner registra una sucursal para esa marca,

Entonces la ficha muestra la marca, la dirección y la identidad legal registrada. La sucursal inicia sin existencias ni turnos heredados.

CA-02 — Rechazar un contribuyente de otra organización

Dado que el contribuyente pertenece a la organización B,

Cuando el Organization Owner intenta asociarlo al dar de alta una sucursal en la organización A,

Entonces el sistema rechaza el vínculo y no deja una sucursal creada a medias.

CA-03 — Conservar el acceso limitado al local anterior

Dado que una persona solo está asignada a una sucursal existente,

Cuando el Organization Owner crea otra sucursal,

Entonces la asignación de la persona sigue limitada a la sucursal original.

**Bloqueada por:** HU-ORG-02, HU-ORG-04
**Relacionada con:** —

#### HU-ORG-04 · Registrar y editar Empresa/Contribuyente
**Épica:** Organización, marcas y sucursales · **Prioridad:** Alta

**Como** Organization Owner, **quiero** registrar y editar los datos de un contribuyente, **para** separar la identidad legal del nombre comercial.

**Criterios de aceptación**

CA-01 — Vincular un contribuyente válido a una sucursal

Dado que el Organization Owner administra la organización A,

Cuando registra un contribuyente válido y lo vincula a una sucursal de esa organización,

Entonces la ficha legal y la ficha de la sucursal muestran el RUT y la razón social registrados. El vínculo no crea otro nivel en la estructura comercial.

CA-02 — Señalar un RUT inválido o una razón social vacía

Dado que el RUT tiene un formato inválido o la razón social está vacía,

Cuando el Organization Owner intenta guardar la ficha,

Entonces el sistema indica qué campo debe corregir y conserva los datos ya guardados.

CA-03 — Impedir la edición de datos legales sin permiso

Dado que el Branch Admin solo tiene permiso de consulta, o el Brand Admin no tiene una facultad legal vigente,

Cuando intenta editar la ficha del contribuyente,

Entonces el sistema rechaza el cambio y los documentos anteriores mantienen sus datos originales.

**Bloqueada por:** —
**Relacionada con:** HU-ORG-01

#### HU-ORG-05 · Editar y consultar marca o sucursal
**Épica:** Organización, marcas y sucursales · **Prioridad:** Alta

**Como** Organization Owner o Brand Admin, **quiero** actualizar los datos de las marcas o sucursales que puedo administrar, **para** mantener la información comercial de mi ámbito al día.

**Criterios de aceptación**

CA-01 — Guardar un cambio permitido

Dado que el Organization Owner administra una marca, o el Brand Admin administra una sucursal dentro de su ámbito,

Cuando guarda un cambio permitido en la ficha que administra,

Entonces el sistema actualiza solo esa marca o sucursal. La bitácora muestra quién hizo el cambio, cuándo y qué cambió.

CA-02 — Consultar la estructura después de renombrar una marca

Dado que el Organization Owner cambió el nombre de la marca A y existe otra marca B,

Cuando consulta las marcas y sus sucursales,

Entonces la marca A conserva sus sucursales bajo el nombre nuevo y la marca B mantiene su nombre y sus sucursales.

CA-03 — Rechazar una edición fuera de los permisos

Dado que un Brand Admin carece de permiso para editar la marca, o un Branch Admin está fuera de su ámbito,

Cuando intenta guardar una modificación, incluido un cambio de titularidad desde la edición común,

Entonces el sistema deniega la edición y conserva los datos registrados.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** HU-ORG-09, HU-ORG-12

#### HU-ORG-06 · Cambiar entre vistas consolidadas y operativas
**Épica:** Organización, marcas y sucursales · **Prioridad:** Media

**Como** Organization Owner, **quiero** consultar indicadores de organización, marca o sucursal, **para** distinguir el consolidado de la operación de cada local.

**Criterios de aceptación**

CA-01 — Pasar del resumen de la organización al de una marca

Dado que el Organization Owner tiene dos marcas y eligió un período en el resumen de su organización,

Cuando abre el resumen de una de sus marcas,

Entonces la vista identifica la marca y muestra solo las cifras de esa marca. Mantiene el período elegido si la vista admite ese filtro.

CA-02 — Abrir el resumen de una sucursal

Dado que el Organization Owner está viendo el resumen de una marca y tiene un período seleccionado,

Cuando abre una sucursal de esa marca,

Entonces la vista identifica la sucursal y muestra solo sus cifras. Mantiene el período elegido si la vista admite ese filtro.

CA-03 — Regresar a un resumen general

Dado que el Organization Owner está consultando los datos de una sucursal,

Cuando regresa al resumen de la marca o de la organización,

Entonces el sistema identifica la marca o la organización que vuelve a mostrar, presenta solo sus cifras y conserva el período si esa vista lo admite.

CA-04 — Excluir las ventas de otra organización

Dado que otra organización registró ventas durante el mismo período,

Cuando el Organization Owner consulta el total de su organización,

Entonces el total excluye las ventas ajenas y la vista permite distinguir las cifras de cada local de las cifras consolidadas.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** HU-ACC-03, HU-REP-02, HU-REP-03

#### HU-ORG-07 · Suspender o reactivar organización desde blueprint
**Épica:** Organización, marcas y sucursales · **Prioridad:** Media

**Como** Blueprint Admin, **quiero** suspender o reactivar una organización vinculada a una cuenta, **para** administrar el servicio sin borrar sus movimientos.

**Criterios de aceptación**

CA-01 — Suspender el acceso de una organización

Dado que la cuenta de la blueprint está vinculada claramente a la organización A,

Cuando el Blueprint Admin confirma la suspensión,

Entonces el sistema registra el cambio en la bitácora. Las sesiones nuevas y las que ya estaban abiertas pierden acceso para operar en la organización A. Las demás organizaciones y el historial quedan intactos.

CA-02 — Reactivar el acceso de una organización

Dado que la cuenta de la organización está suspendida,

Cuando un Blueprint Admin autorizado confirma la reactivación,

Entonces las personas recuperan solo el acceso de sus asignaciones vigentes. Las ventas, las existencias y los turnos conservan su historial.

CA-03 — Detener la suspensión si la organización no está identificada

Dado que la cuenta no está vinculada claramente a una organización,

Cuando el Blueprint Admin intenta confirmar la suspensión,

Entonces el sistema pide identificar la organización y mantiene las cuentas en su estado anterior.

**Bloqueada por:** —
**Relacionada con:** HU-ACC-06, HU-ORG-02, HU-SUP-01

#### HU-ORG-08 · Configurar cajas de una sucursal
**Épica:** Organización, marcas y sucursales · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Organization Owner, **quiero** configurar las cajas de mi sucursal, **para** identificar dónde opera el personal y consultar por separado sus turnos y movimientos.

**Criterios de aceptación**

CA-01 — Registrar dos cajas en un local

Dado que la sucursal está habilitada,

Cuando el Organization Owner autorizado registra dos cajas,

Entonces el sistema identifica cada caja por separado y permite consultar sus turnos, asignaciones y movimientos.

CA-02 — Impedir la baja de una caja con turno abierto

Dado que la caja tiene un turno abierto,

Cuando el Organization Owner solicita desactivarla,

Entonces el sistema rechaza la baja y conserva la caja, su turno y sus movimientos.

CA-03 — Restringir el acceso directo a una caja

Dado que la persona carece de acceso a una caja,

Cuando intenta usarla desde un acceso directo,

Entonces el sistema deniega el acceso a esa caja.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** HU-CAJ-01, HU-ORG-14

#### HU-ORG-09 · Configurar políticas comerciales por marca o sucursal
**Épica:** Organización, marcas y sucursales · **Prioridad:** Media · **Decisión abierta:** sí

**Como** Organization Owner, **quiero** definir políticas comerciales con un ámbito explícito de marca o sucursal, **para** que cada operación aplique la regla vigente de su establecimiento.

**Criterios de aceptación**

CA-01 — Aplicar un cambio solo a operaciones nuevas de la marca

Dado que el Organization Owner dispone de un nuevo valor para un parámetro de la marca A y ya hay operaciones registradas con el valor anterior,

Cuando guarda el cambio y después se registra una operación nueva,

Entonces la nueva operación de la marca A usa el valor vigente. La marca B conserva su política y las operaciones anteriores mantienen los valores con que se registraron.

CA-02 — Denegar cambios y aprobaciones fuera de la delegación

Dado que un Brand Admin solo tiene permiso para editar un parámetro comercial concreto,

Cuando intenta modificar otro parámetro o aprobar una excepción sin autorización,

Entonces el sistema rechaza la acción que excede su permiso.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** HU-ORG-05

#### HU-ORG-10 · Revisar y cambiar responsable de sucursal
**Épica:** Organización, marcas y sucursales · **Prioridad:** Media · **Decisión abierta:** sí

**Como** Organization Owner, **quiero** cambiar el administrador responsable de un local, **para** mantener una responsabilidad operativa clara.

**Criterios de aceptación**

CA-01 — Cambiar al responsable de una sucursal

Dado que el Organization Owner puede reasignar la sucursal A y la persona candidata cumple las condiciones,

Cuando confirma el cambio de responsable,

Entonces la sucursal A muestra al nuevo responsable. La bitácora identifica a la persona anterior y a la nueva. La asignación respeta la política vigente sobre responsables.

CA-02 — Bloquear a quien dejó de ser responsable

Dado que el cambio de responsable retiró a una persona su asignación a la sucursal A,

Cuando esa persona intenta volver a operar en la sucursal,

Entonces el sistema bloquea el acceso retirado y conserva sus otras asignaciones y su historial.

**Bloqueada por:** HU-USR-03
**Relacionada con:** HU-USR-04, HU-USR-09

#### HU-ORG-11 · Administración delegada: crear sucursal con permiso excepcional
**Épica:** Organización, marcas y sucursales · **Prioridad:** Baja · **Decisión abierta:** sí

**Como** Brand Admin, **quiero** solicitar crear una sucursal usando delegación autorizada, **para** ampliar la operación de la marca sin exceder mis facultades.

**Criterios de aceptación**

CA-01 — Crear una sucursal con una delegación vigente

Dado que el Brand Admin tiene una delegación vigente para la marca A y el contribuyente pertenece a su organización,

Cuando registra una sucursal dentro del ámbito autorizado,

Entonces el sistema vincula el local a la marca A y registra qué delegación se utilizó.

CA-02 — Rechazar un alta con una delegación que no autoriza la acción

Dado que la delegación venció, fue revocada o corresponde a otra acción o a otro ámbito,

Cuando el Brand Admin intenta crear la sucursal,

Entonces el sistema rechaza el alta sin crear una sucursal ni otros registros.

CA-03 — Consultar el historial de una delegación

Dado que el Organization Owner concedió o revocó una delegación,

Cuando consulta su historial,

Entonces la bitácora muestra quién la concedió, quién la recibió, qué acción cubría, su ámbito y su vigencia. El rol base conserva sus permisos.

**Bloqueada por:** HU-ORG-03, HU-USR-02
**Relacionada con:** HU-ORG-12, HU-ORG-13, HU-USR-06

#### HU-ORG-12 · Configuración comercial delegada del Brand Admin
**Épica:** Organización, marcas y sucursales · **Prioridad:** Baja · **Decisión abierta:** sí

**Como** Brand Admin, **quiero** modificar parámetros comerciales delegados, **para** atender necesidades de la marca sin asumir permisos de Organization Owner.

**Criterios de aceptación**

CA-01 — Editar un parámetro delegado

Dado que el Brand Admin tiene una delegación vigente para un parámetro comercial de la marca A,

Cuando guarda un nuevo valor para ese parámetro,

Entonces el sistema cambia el valor solo en el ámbito autorizado y registra qué delegación se usó.

CA-02 — Rechazar un cambio con una delegación revocada

Dado que el Organization Owner revocó la delegación comercial,

Cuando el Brand Admin intenta guardar el cambio,

Entonces el sistema rechaza la edición y conserva el valor anterior.

CA-03 — Rechazar un cambio fuera de la delegación

Dado que la delegación comercial no cubre el cambio de titularidad, RUT u otro parámetro que se intenta editar,

Cuando el Brand Admin intenta guardar el cambio,

Entonces el sistema rechaza la edición y conserva los datos registrados.

**Bloqueada por:** HU-ORG-09, HU-USR-02
**Relacionada con:** HU-ORG-05, HU-ORG-11, HU-ORG-13, HU-USR-06

#### HU-ORG-13 · Crear una marca mediante delegación específica
**Épica:** Organización, marcas y sucursales · **Prioridad:** Baja · **Decisión abierta:** sí

**Como** Brand Admin, **quiero** crear una marca cuando el Organization Owner me delegue expresamente esa acción, **para** organizar negocios bajo la organización autorizada.

**Criterios de aceptación**

CA-01 — Crear una marca con permiso delegado

Dado que el Organization Owner autorizó expresamente al Brand Admin a crear marcas en la organización A y el permiso sigue vigente,

Cuando el Brand Admin registra una marca en esa organización,

Entonces la marca queda vinculada a la organización A y la bitácora identifica el permiso utilizado.

CA-02 — Intentar crear una marca sin autorización vigente

Dado que el Brand Admin carece de una delegación vigente para esa organización o solo tiene permiso de consulta,

Cuando intenta crear una marca,

Entonces el sistema rechaza el alta sin crear registros ni ampliar permisos legales.

**Bloqueada por:** HU-USR-02
**Relacionada con:** HU-ORG-11, HU-ORG-12, HU-USR-06

#### HU-ORG-14 · Configurar bodegas de una sucursal
**Épica:** Organización, marcas y sucursales · **Prioridad:** Alta

**Como** Organization Owner, **quiero** configurar las bodegas de mi sucursal, **para** identificar las ubicaciones donde el personal controla existencias.

**Criterios de aceptación**

CA-01 — Registrar una bodega en una sucursal

Dado que la sucursal está habilitada,

Cuando el Organization Owner autorizado registra una bodega,

Entonces el sistema vincula la bodega a la sucursal con un identificador propio. Sus asignaciones y movimientos se distinguen de los de otras ubicaciones.

CA-02 — Bloquear el acceso directo a una bodega

Dado que la persona carece de acceso a la bodega,

Cuando intenta usarla desde un acceso directo,

Entonces el sistema rechaza el acceso y mantiene intactas sus existencias.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** HU-INV-16, HU-ORG-08, HU-USR-03

### Equipo, roles y asignaciones

Que cada persona reciba solo las asignaciones y tareas que le corresponden, con delegación y revocación controladas.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-USR-01 | Registrar e invitar a un trabajador | Alta | Sí |
| HU-USR-02 | Asignar Brand Admin por persona y marca | Alta | No |
| HU-USR-03 | Asignar Admin. de Sucursal y colaboradores a locales | Alta | No |
| HU-USR-04 | Editar una asignación individual | Alta | No |
| HU-USR-05 | Usuario con dos funciones operativas | Media | No |
| HU-USR-06 | Proteger las asignaciones frente a concesiones indebidas | Alta | No |
| HU-USR-07 | Asignar tareas y seguimiento del personal de sucursal | Media | Sí |
| HU-USR-08 | Consultar y coordinar turnos operativos del equipo | Media | Sí |
| HU-USR-09 | Consultar historial de acciones y delegaciones | Media | No |
| HU-USR-10 | Revocar una asignación concreta | Alta | No |
| HU-USR-11 | Desactivar una persona sin borrar su historial | Media | No |

#### HU-USR-01 · Registrar e invitar a un trabajador
**Épica:** Equipo, roles y asignaciones · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** gestor autorizado, **quiero** registrar e invitar a un trabajador con una asignación inicial, **para** incorporarlo al equipo con el acceso que necesita.

**Criterios de aceptación**

CA-01 — Registrar a un trabajador con su asignación inicial

Dado que el gestor puede incorporar personas y ha elegido un rol y un ámbito permitidos,

Cuando registra al trabajador y envía la invitación,

Entonces el sistema vincula una sola identidad con la asignación elegida y distingue la invitación pendiente de una cuenta habilitada.

CA-02 — Consultar una invitación cuyo envío falló

Dado que el canal de envío informó un fallo,

Cuando el gestor consulta la invitación,

Entonces el sistema muestra que el envío falló.

CA-03 — Reenviar una invitación después de un fallo

Dado que el canal de envío informó un fallo y el trabajador ya está registrado,

Cuando el gestor vuelve a enviar la invitación,

Entonces el reenvío no crea otro trabajador ni concede permisos adicionales.

CA-04 — Rechazar una asignación fuera de los permisos del gestor

Dado que el gestor selecciona un rol superior o un ámbito que no puede conceder,

Cuando intenta guardar la ficha con esa asignación,

Entonces el sistema rechaza la concesión.

**Bloqueada por:** HU-ACC-08
**Relacionada con:** HU-ACC-07, HU-USR-02, HU-USR-03

#### HU-USR-02 · Asignar Brand Admin por persona y marca
**Épica:** Equipo, roles y asignaciones · **Prioridad:** Alta

**Como** Organization Owner, **quiero** asignar administradores generales a marcas concretas, **para** separar las responsabilidades entre gestores.

**Criterios de aceptación**

CA-01 — Separar la administración de dos marcas

Dado que las marcas A y B pertenecen al Organization Owner,

Cuando asigna un Brand Admin distinto a cada marca,

Entonces cada administrador puede gestionar los registros permitidos de su marca y no puede acceder a la otra.

CA-02 — Verificar el acceso a una marca nueva

Dado que el Organization Owner creó la marca C,

Cuando los Administradores Generales consultan las marcas que pueden administrar,

Entonces la marca C solo está disponible para quien recibió una asignación explícita.

CA-03 — Conservar el acceso a la otra marca tras una revocación

Dado que el Organization Owner retiró la asignación para la marca A,

Cuando los Administradores Generales consultan sus marcas autorizadas,

Entonces el acceso retirado a la marca A deja de estar disponible y la asignación para la marca B queda intacta.

CA-04 — Impedir que un Brand Admin conceda su propio rol

Dado que un Brand Admin intenta asignar ese mismo rol a otra persona,

Cuando envía la solicitud de asignación,

Entonces el sistema rechaza la solicitud y mantiene las asignaciones existentes.

**Bloqueada por:** HU-ORG-02
**Relacionada con:** HU-ORG-13, HU-USR-01, HU-USR-03, HU-USR-06

#### HU-USR-03 · Asignar Admin. de Sucursal y colaboradores a locales
**Épica:** Equipo, roles y asignaciones · **Prioridad:** Alta

**Como** Organization Owner, **quiero** asignar trabajadores y responsables a sucursales específicas, **para** evitar que un cargo conceda acceso a locales ajenos.

**Criterios de aceptación**

CA-01 — Consultar los recursos asignados al Sales Operator

Dado que un gestor autorizado asignó al Sales Operator a la sucursal A, con una caja y un turno específicos,

Cuando el Sales Operator inicia sesión y consulta sus recursos,

Entonces el sistema permite acceder a los recursos de la sucursal A que figuran en su asignación y bloquea los demás, incluso los del mismo local o los de otra marca.

CA-02 — Bloquear movimientos en una bodega no asignada

Dado que el Inventory Operator está asignado a una bodega concreta,

Cuando intenta registrar un movimiento en otra bodega,

Entonces el sistema rechaza el movimiento y conserva las existencias.

**Bloqueada por:** HU-ORG-08, HU-ORG-14
**Relacionada con:** HU-CAJ-01, HU-USR-01, HU-USR-02, HU-USR-06

#### HU-USR-04 · Editar una asignación individual
**Épica:** Equipo, roles y asignaciones · **Prioridad:** Alta

**Como** Organization Owner o gestor autorizado, **quiero** editar el rol o alcance de una asignación concreta, **para** corregir el acceso sin alterar otras funciones de la persona.

**Criterios de aceptación**

CA-01 — Editar una sola asignación

Dado que la persona tiene dos asignaciones y el gestor puede administrar solo una,

Cuando edita el rol o el ámbito permitido de esa asignación,

Entonces el sistema cambia solo la asignación elegida. La sesión aplica los nuevos permisos y el historial conserva la asignación anterior.

CA-02 — Rechazar una ampliación fuera de los permisos del gestor

Dado que el gestor eligió un nuevo ámbito que no tiene permiso para conceder,

Cuando intenta guardar la edición,

Entonces el sistema rechaza el cambio y todas las asignaciones conservan sus datos.

**Bloqueada por:** —
**Relacionada con:** HU-ORG-10, HU-USR-02, HU-USR-03, HU-USR-06, HU-USR-11

#### HU-USR-05 · Usuario con dos funciones operativas
**Épica:** Equipo, roles y asignaciones · **Prioridad:** Media

**Como** Organization Owner, **quiero** asignar más de una función a una persona, **para** evitar duplicar identidades y mantener separados los permisos.

**Criterios de aceptación**

CA-01 — Asignar dos funciones a la misma persona

Dado que el trabajador ya tiene una cuenta registrada,

Cuando el Organization Owner le asigna Sales Operator en la sucursal A y Inventory Operator en la sucursal B,

Entonces el sistema registra dos asignaciones para la misma identidad, cada una con su rol y su sucursal.

CA-02 — Restringir acciones de la función inactiva

Dado que el trabajador activó una de sus funciones,

Cuando intenta ejecutar una acción reservada a su otra función,

Entonces el sistema deniega la acción y sigue mostrando quién es, qué función está activa y dónde puede usarla.

**Bloqueada por:** HU-USR-03
**Relacionada con:** —

#### HU-USR-06 · Proteger las asignaciones frente a concesiones indebidas
**Épica:** Equipo, roles y asignaciones · **Prioridad:** Alta

**Como** responsable de administrar el equipo, **quiero** que los cambios de acceso respeten la autoridad de quien los solicita, **para** proteger los negocios de concesiones indebidas.

**Criterios de aceptación**

CA-01 — Impedir que un gestor amplíe sus propios permisos

Dado que el gestor puede administrar roles inferiores en la sucursal A,

Cuando intenta ampliar sus propios permisos,

Entonces el sistema deniega el cambio y conserva las asignaciones y delegaciones existentes.

CA-02 — Impedir que un gestor conceda acceso a otro local

Dado que el gestor solo puede administrar roles inferiores en la sucursal A,

Cuando intenta conceder acceso a la sucursal B,

Entonces el sistema rechaza la concesión y conserva las asignaciones y delegaciones existentes.

CA-03 — Aplicar los permisos a una solicitud directa

Dado que el gestor intenta ampliar sus permisos o conceder acceso fuera de su sucursal sin usar la pantalla,

Cuando envía el cambio directamente al servicio,

Entonces el sistema comprueba quién hizo la solicitud, qué acción pidió y sobre qué sucursal. Rechaza el cambio si excede sus permisos.

**Bloqueada por:** —
**Relacionada con:** HU-ACC-04, HU-USR-02, HU-USR-03, HU-USR-04, HU-USR-05

#### HU-USR-07 · Asignar tareas y seguimiento del personal de sucursal
**Épica:** Equipo, roles y asignaciones · **Prioridad:** Media · **Decisión abierta:** sí

**Como** Branch Admin, **quiero** asignar tareas al personal de mi sucursal, **para** coordinar responsabilidades y seguir su avance.

**Criterios de aceptación**

CA-01 — Asignar una tarea con vencimiento

Dado que el Branch Admin coordina a un trabajador de su local,

Cuando le asigna una tarea con fecha de vencimiento,

Entonces la tarea queda pendiente y la ficha muestra quién la asignó, quién debe completarla, la sucursal y las fechas de creación y vencimiento.

CA-02 — Confirmar que una tarea se completó

Dado que la tarea está pendiente y la persona tiene permiso para cerrarla,

Cuando confirma la finalización,

Entonces la ficha registra quién completó la tarea y cuándo.

CA-03 — Consultar una tarea pendiente sin completarla

Dado que la tarea sigue pendiente,

Cuando una persona autorizada abre su ficha para consultarla,

Entonces el sistema muestra la tarea sin cambiar su estado.

CA-04 — Intentar asignar una tarea a otro negocio

Dado que el trabajador pertenece a un negocio fuera del alcance del administrador,

Cuando el administrador intenta asignarle la tarea,

Entonces el sistema rechaza la asignación.

**Bloqueada por:** HU-USR-03
**Relacionada con:** HU-CAL-03, HU-USR-08

#### HU-USR-08 · Consultar y coordinar turnos operativos del equipo
**Épica:** Equipo, roles y asignaciones · **Prioridad:** Media · **Decisión abierta:** sí

**Como** Branch Admin, **quiero** coordinar turnos de trabajadores y cajas, **para** saber quién está a cargo durante cada jornada.

**Criterios de aceptación**

CA-01 — Detectar asignaciones de caja incompatibles

Dado que una caja ya tiene una asignación planificada para un período,

Cuando el Administrador intenta registrar otra asignación incompatible para el mismo período,

Entonces el sistema indica el conflicto y mantiene la primera asignación.

CA-02 — Cambiar al responsable de un turno abierto

Dado que la caja tiene un turno abierto y es necesario cambiar a la persona responsable,

Cuando el Administrador tramita el cambio,

Entonces el sistema exige cerrar o traspasar el turno según la política vigente. Registra la fecha, quién hizo el cambio y quiénes son las personas responsables, y conserva el historial.

CA-03 — Intentar asignar un turno a alguien sin permiso de caja

Dado que la persona no está autorizada a operar la caja,

Cuando el Administrador intenta asignarle el turno,

Entonces el sistema deniega la asignación y deja la planificación sin cambios.

**Bloqueada por:** HU-USR-03
**Relacionada con:** HU-CAJ-07, HU-USR-07

#### HU-USR-09 · Consultar historial de acciones y delegaciones
**Épica:** Equipo, roles y asignaciones · **Prioridad:** Media

**Como** Organization Owner, **quiero** consultar los cambios de asignaciones y delegaciones, **para** identificar responsables y antecedentes de acceso.

**Criterios de aceptación**

CA-01 — Consultar la concesión y la revocación de un permiso

Dado que primero se concedió y después se revocó una facultad,

Cuando el Organization Owner abre la bitácora,

Entonces puede ver ambos registros con la persona, la fecha, la acción y el ámbito.

CA-02 — Filtrar solo los eventos de la organización autorizada

Dado que hay eventos de dos organizaciones y el usuario solo administra una,

Cuando filtra por persona, período o tipo de acción,

Entonces los resultados muestran únicamente los eventos de su organización.

CA-03 — Impedir el borrado de eventos desde la ficha

Dado que el historial de una persona contiene registros de acciones o delegaciones,

Cuando el usuario busca borrarlos desde la ficha de esa persona,

Entonces la ficha no permite eliminar esos eventos.

**Bloqueada por:** —
**Relacionada con:** HU-AUT-02, HU-ORG-10, HU-USR-04, HU-USR-10, HU-USR-11

#### HU-USR-10 · Revocar una asignación concreta
**Épica:** Equipo, roles y asignaciones · **Prioridad:** Alta

**Como** Organization Owner o gestor autorizado, **quiero** revocar una asignación específica, **para** retirar ese acceso sin afectar las otras funciones de la persona.

**Criterios de aceptación**

CA-01 — Retirar el acceso a una sola sucursal

Dado que el trabajador está asignado a las sucursales A y B y el gestor puede administrar la sucursal A,

Cuando el gestor revoca la asignación a la sucursal A,

Entonces el siguiente acceso a la sucursal A se deniega, incluso si el trabajador tiene una sesión abierta. La asignación a la sucursal B sigue funcionando.

CA-02 — Reenviar una revocación ya registrada

Dado que el sistema ya registró la revocación,

Cuando el gestor vuelve a enviar la misma confirmación,

Entonces el historial conserva una sola revocación y las demás asignaciones conservan sus permisos y su vigencia.

**Bloqueada por:** —
**Relacionada con:** HU-ACC-06, HU-USR-02, HU-USR-03, HU-USR-04

#### HU-USR-11 · Desactivar una persona sin borrar su historial
**Épica:** Equipo, roles y asignaciones · **Prioridad:** Media

**Como** Organization Owner o gestor con facultad expresa, **quiero** desactivar a una persona, **para** bloquear todas sus funciones conservando las operaciones históricas.

**Criterios de aceptación**

CA-01 — Desactivar a un trabajador en todas sus funciones

Dado que el gestor puede desactivar a la persona en todos sus ámbitos,

Cuando confirma la desactivación,

Entonces el sistema bloquea las sesiones y las acciones de todas sus funciones. Las ventas, los turnos y los cambios anteriores siguen en el historial.

CA-02 — Impedir la desactivación con permiso sobre un solo local

Dado que el gestor solo puede administrar una asignación local,

Cuando intenta desactivar la cuenta completa,

Entonces el sistema rechaza la desactivación y mantiene todas las asignaciones en su estado anterior.

**Bloqueada por:** —
**Relacionada con:** HU-ACC-06, HU-SUP-07, HU-USR-04, HU-USR-09, HU-USR-10

### Catálogo, inventario y traslados

Que el stock sea confiable por sucursal, con trazabilidad de conteos, lotes, ajustes y transferencias.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-INV-01 | Consultar inventario de sucursal | Alta | No |
| HU-INV-02 | Buscar producto por código de barras local | Alta | No |
| HU-INV-03 | Registro asistido de producto nuevo | Alta | Sí |
| HU-INV-04 | Incorporar producto existente a otra sucursal | Alta | No |
| HU-INV-05 | Conteo físico sin diferencia | Alta | No |
| HU-INV-06 | Registrar diferencia y solicitar ajuste | Alta | No |
| HU-INV-07 | Registrar merma por daño o pérdida | Alta | Sí |
| HU-INV-08 | Registro y consulta de lote y vencimiento | Media | Sí |
| HU-INV-09 | Alertas de stock bajo y vencimiento | Media | No |
| HU-INV-10 | Solicitar transferencia entre sucursales | Alta | Sí |
| HU-INV-11 | Despachar transferencia y mantener en tránsito | Alta | No |
| HU-INV-12 | Recibir transferencia parcial y conciliar diferencias | Alta | Sí |
| HU-INV-13 | Devolución de mercadería al proveedor | Media | No |
| HU-INV-14 | Encargado consulta indicadores logísticos de su ámbito | Media | Sí |
| HU-INV-15 | Recepción con discrepancias ligada a orden y lote | Media | Sí |
| HU-INV-16 | Conteo y ajuste por ubicación autorizada | Media | No |
| HU-INV-17 | Producto ya registrado: abrir ficha y recepcionar unidades | Media | No |
| HU-INV-18 | Ejecutar un ajuste de inventario aprobado | Media | No |

#### HU-INV-01 · Consultar inventario de sucursal
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Alta

**Como** Inventory Operator, **quiero** consultar las existencias de una sucursal, **para** conocer el stock realmente disponible en ese local.

**Criterios de aceptación**

CA-01 — Consultar existencias de un local

Dado que de un mismo artículo hay 12 unidades físicas y 3 comprometidas en la sucursal A, y 20 unidades físicas en la sucursal B,

Cuando el Inventory Operator consulta el artículo en la sucursal A,

Entonces la ficha identifica la sucursal A y muestra 12 unidades físicas, 3 comprometidas y 9 disponibles.

CA-02 — Buscar sin encontrar artículos en la sucursal

Dado que ningún artículo de la sucursal A coincide con el filtro elegido,

Cuando la persona aplica el filtro,

Entonces el sistema indica que no encontró artículos y mantiene la búsqueda en la sucursal A.

CA-03 — Impedir ajustes con permiso de consulta

Dado que la persona solo tiene permiso para consultar el inventario,

Cuando intenta cambiar las existencias desde cualquier vía de acceso,

Entonces el sistema rechaza el ajuste y conserva las cantidades y los movimientos registrados.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** HU-POS-08

#### HU-INV-02 · Buscar producto por código de barras local
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Alta

**Como** Inventory Operator, **quiero** identificar un producto por código o nombre, **para** consultar su ficha y decidir si debo incorporarlo a mi sucursal.

**Criterios de aceptación**

CA-01 — Abrir una ficha existente desde su código

Dado que el producto y su código existen en el catálogo, pero la sucursal activa no tiene unidades,

Cuando el Inventory Operator escanea el código o lo escribe,

Entonces el sistema abre la ficha existente y muestra cero unidades disponibles en la sucursal. No crea otra ficha ni deduce el precio a partir del código.

CA-02 — Buscar un código sin coincidencias

Dado que el código no coincide con ninguna ficha que la persona pueda consultar,

Cuando la persona busca ese código,

Entonces el sistema indica que no encontró coincidencias y también permite buscar por texto sin necesitar un lector adicional.

**Bloqueada por:** —
**Relacionada con:** HU-INV-01

#### HU-INV-03 · Registro asistido de producto nuevo
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Inventory Operator autorizado, **quiero** registrar un producto nuevo con datos verificables, **para** incorporarlo al catálogo sin duplicarlo ni alterar precios fuera de mis facultades.

**Criterios de aceptación**

CA-01 — Revisar sugerencias para una ficha nueva

Dado que el Inventory Operator puede registrar productos y el código aún no existe en el catálogo de su ámbito,

Cuando consulta la fuente configurada,

Entonces el sistema identifica los datos devueltos como sugerencias y permite corregirlos antes de guardar.

CA-02 — Completar la ficha sin datos externos

Dado que la fuente no responde, no identifica el artículo o el producto no tiene código,

Cuando el Inventory Operator completa los datos a mano,

Entonces puede registrar una sola ficha dentro de sus permisos. El precio solo se guarda si tiene permiso para editarlo.

CA-03 — Evitar una ficha duplicada

Dado que otra persona ya registró un producto con el mismo identificador,

Cuando el Inventory Operator confirma el alta,

Entonces el sistema abre o señala la ficha existente sin duplicarla.

**Bloqueada por:** —
**Relacionada con:** HU-INV-02

#### HU-INV-04 · Incorporar producto existente a otra sucursal
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Alta

**Como** Inventory Operator autorizado, **quiero** habilitar en mi sucursal una ficha existente del catálogo, **para** operar con el mismo producto y su stock local.

**Criterios de aceptación**

CA-01 — Habilitar un producto existente en otra sucursal

Dado que el producto está en el catálogo de la marca y en la sucursal A, pero aún no está habilitado en la sucursal B,

Cuando la persona responsable incorpora la ficha existente a la sucursal B,

Entonces el producto conserva su identificador. La sucursal B comienza con cero unidades y la sucursal A mantiene sus existencias.

CA-02 — Repetir la incorporación de una ficha ya vinculada

Dado que la sucursal B ya tiene asociada la ficha del producto,

Cuando la persona responsable vuelve a incorporarla,

Entonces el sistema conserva una sola ficha vinculada y no registra un movimiento de inventario.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** HU-INV-01, HU-INV-03, HU-INV-17

#### HU-INV-05 · Conteo físico sin diferencia
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Alta

**Como** Inventory Operator, **quiero** registrar un conteo físico que coincide con el sistema, **para** dejar evidencia de la revisión sin ajustar existencias.

**Criterios de aceptación**

CA-01 — Registrar un conteo que coincide

Dado que el sistema registra 8 unidades en la ubicación y el Inventory Operator cuenta 8,

Cuando el encargado confirma el conteo,

Entonces el historial muestra quién hizo el conteo, la fecha, el producto y la ubicación. Las 8 unidades se conservan sin registrar un ajuste.

CA-02 — Consultar otra bodega tras el conteo

Dado que el mismo producto existe en otra bodega distinta de la que se contó,

Cuando el Inventory Operator consulta el historial de movimientos de esa otra bodega,

Entonces no aparecen conteos ni ajustes atribuidos a esa bodega por la operación anterior.

**Bloqueada por:** HU-INV-01
**Relacionada con:** HU-INV-06

#### HU-INV-06 · Registrar diferencia y solicitar ajuste
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Alta

**Como** Inventory Operator, **quiero** registrar una diferencia de conteo y solicitar su ajuste, **para** que un responsable la evalúe antes de cambiar existencias.

**Criterios de aceptación**

CA-01 — Solicitar un ajuste por diferencia

Dado que el sistema registra 8 unidades del producto en la ubicación y el Inventory Operator cuenta 6,

Cuando el encargado solicita un ajuste,

Entonces el sistema registra el producto, la ubicación, las 8 unidades registradas, las 6 contadas, el motivo y quién hizo la solicitud. Las existencias registradas siguen en 8.

CA-02 — Consultar un ajuste rechazado

Dado que la solicitud de ajuste fue rechazada,

Cuando el Inventory Operator consulta la solicitud y el historial del producto,

Entonces el sistema muestra el rechazo. El historial no registra una salida por esa solicitud y la cantidad permanece igual.

**Bloqueada por:** HU-INV-01, HU-AUT-01
**Relacionada con:** HU-AUT-02, HU-INV-05, HU-INV-07, HU-INV-16

#### HU-INV-07 · Registrar merma por daño o pérdida
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Inventory Operator, **quiero** registrar mermas de productos, **para** explicar pérdidas sin contabilizarlas como ventas.

**Criterios de aceptación**

CA-01 — Descontar una merma autorizada

Dado que hay unidades dañadas o perdidas y la persona tiene el permiso y la aprobación exigidos,

Cuando confirma la merma,

Entonces el sistema descuenta las unidades y registra tipo de merma, motivo, cantidad, responsable y ubicación. No registra venta ni cobro.

CA-02 — Rechazar una cantidad superior a la permitida

Dado que la cantidad de la merma supera lo que permite la política,

Cuando el Inventory Operator intenta confirmarla,

Entonces el sistema rechaza la salida y conserva la cantidad registrada.

CA-03 — Reenviar una merma ya registrada

Dado que el sistema ya descontó las unidades de esa merma,

Cuando el Inventory Operator vuelve a enviar la confirmación,

Entonces el sistema conserva un solo movimiento y no vuelve a descontar las unidades.

**Bloqueada por:** HU-INV-01
**Relacionada con:** HU-AUT-01, HU-AUT-07, HU-INV-06, HU-INV-18

#### HU-INV-08 · Registro y consulta de lote y vencimiento
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Media · **Decisión abierta:** sí

**Como** Inventory Operator, **quiero** registrar existencias por lote y vencimiento, **para** rastrear unidades y detectar productos vencidos.

**Criterios de aceptación**

CA-01 — Consultar cantidades y fechas por lote

Dado que el producto tiene dos lotes con fechas de vencimiento distintas y unidades sin lote,

Cuando el Inventory Operator abre la ficha,

Entonces la ficha muestra las unidades y la fecha por lote. El total coincide con la suma de las unidades registradas, incluidas las que no tienen lote.

CA-02 — Distinguir lotes vencidos y próximos a vencer

Dado que un lote ya venció y el otro vence fuera del plazo definido para alertas,

Cuando el Inventory Operator consulta las alertas en la fecha actual,

Entonces el sistema identifica el primer lote como vencido y excluye el segundo de las alertas de próximo vencimiento.

CA-03 — Registrar una salida del lote identificado

Dado que hay una regla vigente para elegir el lote del que salen las unidades,

Cuando el Inventory Operator confirma una salida,

Entonces el sistema identifica el lote afectado y solo descuenta de ese lote las unidades confirmadas una vez.

**Bloqueada por:** HU-INV-01
**Relacionada con:** HU-INV-03

#### HU-INV-09 · Alertas de stock bajo y vencimiento
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Media

**Como** Inventory Operator, **quiero** recibir alertas de mínimos y vencimientos, **para** reponer y revisar productos a tiempo.

**Criterios de aceptación**

CA-01 — Mostrar alertas de cantidad y vencimiento

Dado que el producto tiene 4 unidades frente a un mínimo de 12 y uno de sus lotes está próximo a vencer según el plazo vigente,

Cuando el Inventory Operator consulta las alertas,

Entonces cada alerta identifica el motivo, el producto y la sucursal. La alerta de existencias muestra las cantidades y la de vencimiento muestra la fecha.

CA-02 — Abrir una alerta de otro local autorizado

Dado que una alerta pertenece a la sucursal B y la persona tiene permiso para consultarla,

Cuando abre el detalle desde la sucursal A,

Entonces el sistema indica que cambió a la sucursal B y muestra la ficha de ese local sin incluir alertas de ámbitos ajenos.

**Bloqueada por:** HU-INV-08
**Relacionada con:** —

#### HU-INV-10 · Solicitar transferencia entre sucursales
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Inventory Operator, **quiero** solicitar una transferencia entre sucursales, **para** reubicar existencias sin alterar saldos prematuramente.

**Criterios de aceptación**

CA-01 — Solicitar un traslado entre dos locales

Dado que el encargado tiene permiso para operar en dos ubicaciones distintas y hay unidades suficientes en la de origen,

Cuando solicita el traslado,

Entonces el sistema guarda una solicitud pendiente con las sucursales, las personas responsables y la cantidad solicitada. Las existencias físicas quedan intactas.

CA-02 — Bloquear un traslado por falta de unidades

Dado que la ubicación de origen no tiene unidades suficientes,

Cuando el encargado intenta enviar la solicitud,

Entonces el sistema informa que faltan unidades y no genera un despacho ni un movimiento.

CA-03 — Bloquear un traslado a un destino sin permiso

Dado que el encargado carece de permiso para usar el destino elegido,

Cuando intenta enviar la solicitud,

Entonces el sistema informa la restricción de acceso y no genera un despacho ni un movimiento.

**Bloqueada por:** HU-INV-01
**Relacionada con:** HU-INV-12

#### HU-INV-11 · Despachar transferencia y mantener en tránsito
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Alta

**Como** Inventory Operator, **quiero** confirmar el despacho de una transferencia, **para** identificar las unidades que están en tránsito.

**Criterios de aceptación**

CA-01 — Dejar unidades en tránsito al despachar

Dado que el origen tiene 15 unidades y el traslado de 10 está aprobado,

Cuando el Inventory Operator confirma el despacho,

Entonces el origen queda con 5 unidades y el traslado registra 10 en tránsito. Las existencias físicas del destino permanecen iguales.

CA-02 — Repetir un despacho ya confirmado

Dado que el despacho ya está confirmado,

Cuando el Inventory Operator vuelve a enviar la confirmación,

Entonces el sistema conserva un solo despacho y mantiene las existencias del destino.

CA-03 — Rechazar un despacho sin autorización vigente

Dado que la autorización de despacho dejó de estar vigente,

Cuando el Inventory Operator intenta confirmarlo,

Entonces el sistema rechaza el despacho y no aumenta las existencias del destino.

**Bloqueada por:** HU-INV-10
**Relacionada con:** —

#### HU-INV-12 · Recibir transferencia parcial y conciliar diferencias
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Inventory Operator del local de destino, **quiero** recibir parcialmente una transferencia, **para** registrar solo lo recibido y mantener pendientes las diferencias.

**Criterios de aceptación**

CA-01 — Confirmar una recepción parcial

Dado que se despacharon 10 unidades y el responsable de destino recibió 6,

Cuando confirma la recepción parcial,

Entonces el destino suma 6 unidades. El traslado conserva 4 pendientes con su motivo y responsable, y las existencias de origen no vuelven a cambiar.

CA-02 — Bloquear el cierre con unidades pendientes

Dado que quedan 4 unidades pendientes sin resolver,

Cuando el responsable de destino intenta registrar la recepción como completa,

Entonces el traslado sigue pendiente y el sistema no incorpora las 4 unidades.

CA-03 — Reenviar la primera recepción

Dado que el destino ya registró la recepción de 6 unidades y aún faltan 4,

Cuando el responsable reenvía la confirmación de las primeras 6,

Entonces el sistema conserva las 6 registradas y las 4 pendientes sin sumar unidades otra vez.

CA-04 — Confirmar las unidades restantes

Dado que las 4 unidades pendientes llegaron al destino,

Cuando el responsable confirma la segunda recepción,

Entonces el historial del traslado muestra un despacho de 10 unidades y dos recepciones de 6 y 4. El pendiente queda en cero.

**Bloqueada por:** HU-INV-11
**Relacionada con:** HU-INV-10

#### HU-INV-13 · Devolución de mercadería al proveedor
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Media

**Como** Inventory Operator, **quiero** devolver mercadería a un proveedor, **para** ajustar existencias conservando el motivo y la referencia de compra.

**Criterios de aceptación**

CA-01 — Descontar mercancía al devolverla al proveedor

Dado que la recepción está vinculada al proveedor, hay unidades disponibles en el lote y la devolución fue solicitada y autorizada,

Cuando el Inventory Operator confirma la salida física,

Entonces las existencias disminuyen una sola vez al despachar. La salida queda vinculada al proveedor, la recepción y el lote.

CA-02 — Impedir una devolución superior a la cantidad disponible

Dado que la devolución al proveedor supera las unidades disponibles del lote,

Cuando el Inventory Operator intenta registrarla,

Entonces el sistema rechaza la cantidad excedente.

CA-03 — Impedir la confirmación de un crédito sin respaldo

Dado que el crédito del proveedor no tiene confirmación,

Cuando la persona intenta registrarlo como confirmado,

Entonces el sistema no confirma ese crédito.

**Bloqueada por:** HU-INV-01
**Relacionada con:** HU-COM-05, HU-COM-06

#### HU-INV-14 · Encargado consulta indicadores logísticos de su ámbito
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Media · **Decisión abierta:** sí

**Como** Inventory Operator autorizado a consultar indicadores, **quiero** ver existencias, vencimientos y movimientos de mi ámbito, **para** identificar necesidades de reposición y diferencias.

**Criterios de aceptación**

CA-01 — Consultar indicadores de inventario autorizados

Dado que el Inventory Operator tiene permiso limitado para consultar indicadores de la sucursal A y esa sucursal registra movimientos y vencimientos,

Cuando consulta los indicadores de la sucursal A,

Entonces los indicadores se calculan con los datos vigentes de la sucursal. El encargado puede abrir el movimiento autorizado que explica una diferencia.

CA-02 — Restringir costos, márgenes y datos de otros locales

Dado que el informe incluye información comercial fuera del permiso del encargado o datos de otra sucursal,

Cuando el encargado intenta abrir esa información por acceso directo,

Entonces el sistema deniega el acceso a esos datos y no muestra los costos, los márgenes ni la información ajena.

**Bloqueada por:** HU-INV-01
**Relacionada con:** HU-REP-01

#### HU-INV-15 · Recepción con discrepancias ligada a orden y lote
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Media · **Decisión abierta:** sí

**Como** Inventory Operator, **quiero** registrar discrepancias y lotes durante una recepción, **para** aceptar existencias reales y dejar evidencia de diferencias.

**Criterios de aceptación**

CA-01 — Recibir seis unidades de un lote identificado

Dado que la orden pide 10 unidades en una línea y llegan 6 aptas de un lote identificado,

Cuando el Inventory Operator confirma la primera recepción,

Entonces se suman 6 unidades al lote y quedan 4 pendientes. La recepción identifica la línea, el proveedor, la fecha, el lote y la persona responsable.

CA-02 — Completar una recepción con las unidades pendientes

Dado que las 4 unidades restantes llegaron,

Cuando el Inventory Operator confirma la segunda recepción,

Entonces la línea queda sin unidades pendientes. El historial conserva las dos recepciones y el sistema no vuelve a sumar las primeras 6.

CA-03 — Cancelar una recepción en borrador

Dado que la recepción todavía no se confirmó,

Cuando el Inventory Operator cancela el borrador,

Entonces las existencias y las cantidades recibidas de la orden mantienen los valores anteriores.

**Bloqueada por:** HU-COM-06, HU-INV-08
**Relacionada con:** HU-COM-05

#### HU-INV-16 · Conteo y ajuste por ubicación autorizada
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Media

**Como** Inventory Operator, **quiero** contar y ajustar stock de ubicaciones asignadas, **para** mantener existencias precisas por bodega.

**Criterios de aceptación**

CA-01 — Ajustar solo la bodega aprobada

Dado que dos bodegas tienen el mismo producto y la aprobación permite ajustarlo solo en la primera,

Cuando el Inventory Operator confirma el ajuste,

Entonces el sistema registra en la primera bodega las cantidades anterior y nueva, el motivo y quién hizo el ajuste. Las existencias de la otra bodega permanecen iguales.

CA-02 — Rechazar una aprobación para otro producto o bodega

Dado que la aprobación corresponde a otro producto o a otra bodega,

Cuando el Inventory Operator intenta confirmar el ajuste,

Entonces el sistema lo rechaza sin cambiar las existencias ni consumir la aprobación.

CA-03 — Rechazar un saldo negativo fuera de la política

Dado que el ajuste dejaría una cantidad negativa que la política no admite,

Cuando el Inventory Operator intenta confirmarlo,

Entonces el sistema rechaza el cambio, conserva las existencias y no consume una aprobación ajena.

**Bloqueada por:** HU-INV-18, HU-ORG-14
**Relacionada con:** HU-INV-05, HU-INV-06

#### HU-INV-17 · Producto ya registrado: abrir ficha y recepcionar unidades
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Media

**Como** Inventory Operator, **quiero** abrir una ficha existente y registrar su recepción, **para** evitar productos duplicados al ingresar mercadería.

**Criterios de aceptación**

CA-01 — Recibir contra una orden con una ficha existente

Dado que el Inventory Operator abrió la ficha por su código. El local cuenta con 8 unidades y la orden tiene 24 unidades pendientes,

Cuando el Encargado confirma la recepción de 5 unidades contra la orden,

Entonces el local queda con 13 unidades y la orden con 19 pendientes. El sistema no crea otra ficha ni cambia sus precios o costos.

CA-02 — Consultar el inventario antes de confirmar una recepción

Dado que el encargado abrió la ficha o creó una propuesta de pedido, pero aún no confirmó ninguna recepción,

Cuando consulta el inventario,

Entonces el local conserva las 8 unidades originales y las existencias de los demás locales no cambian.

**Bloqueada por:** HU-INV-02, HU-COM-06
**Relacionada con:** HU-COM-05, HU-INV-03, HU-INV-04

#### HU-INV-18 · Ejecutar un ajuste de inventario aprobado
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Media

**Como** Inventory Operator autorizado, **quiero** aplicar una aprobación al conteo que la originó, **para** corregir existencias una sola vez.

**Criterios de aceptación**

CA-01 — Aplicar un ajuste con autorización vigente

Dado que hay 8 unidades registradas y una aprobación vigente para dejar 6 en el producto y la ubicación indicados,

Cuando el Inventory Operator confirma el ajuste,

Entonces el saldo queda en 6. El sistema registra un movimiento con las cantidades anterior y nueva, el motivo y las personas responsables.

CA-02 — Reenviar un ajuste aplicado

Dado que el ajuste autorizado de 8 a 6 unidades ya quedó registrado,

Cuando el Inventory Operator reenvía la confirmación,

Entonces el saldo sigue en 6 y el historial conserva un solo movimiento con las cantidades, el motivo y las personas responsables.

CA-03 — Intentar usar una autorización para otro ajuste

Dado que hay 8 unidades registradas y la autorización corresponde a otro producto, ubicación o cantidad,

Cuando el Inventory Operator intenta usarla,

Entonces el sistema rechaza el ajuste, conserva las 8 unidades y no consume la aprobación.

**Bloqueada por:** HU-INV-06, HU-AUT-07
**Relacionada con:** HU-AUT-02, HU-INV-07

### Proveedores, compras y recepción

Que el comercio reponga existencias con órdenes, autorizaciones y recepciones trazables.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-COM-01 | Crear y editar proveedor | Alta | Sí |
| HU-COM-02 | Generar propuesta de reposición desde mínimos | Media | No |
| HU-COM-03 | Crear orden de compra manual | Alta | No |
| HU-COM-04 | Autorizar, rechazar o escalar compra | Media | Sí |
| HU-COM-05 | Registrar recepción completa | Alta | Sí |
| HU-COM-06 | Registrar recepción parcial y diferencias | Alta | Sí |
| HU-COM-07 | Seguimiento de orden y entrega atrasada | Media | No |
| HU-COM-08 | Repetir pedido anterior sin duplicar stock | Media | No |

#### HU-COM-01 · Crear y editar proveedor
**Épica:** Proveedores, compras y recepción · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Branch Admin, **quiero** registrar y mantener proveedores, **para** organizar las compras conservando su historial.

**Criterios de aceptación**

CA-01 — Registrar un proveedor

Dado que el Branch Admin tiene permiso para gestionar proveedores en su ámbito y completó los datos obligatorios,

Cuando guarda la ficha nueva,

Entonces la ficha recibe un identificador y el proveedor activo queda disponible para las nuevas órdenes autorizadas.

CA-02 — Editar la ficha sin cambiar sus vínculos

Dado que el proveedor está activo y tiene órdenes vinculadas,

Cuando un Administrador autorizado corrige un dato que puede editar,

Entonces el sistema guarda la ficha con el mismo identificador y las órdenes siguen vinculadas al proveedor.

CA-03 — Advertir una posible ficha duplicada

Dado que los datos coinciden con una ficha existente según la regla de identificación acordada,

Cuando el Administrador intenta registrar otra ficha,

Entonces el sistema muestra la coincidencia antes de confirmar el alta. La regla acordada determina si se permite guardar.

CA-04 — Desactivar a un proveedor y conservar sus órdenes

Dado que el proveedor tiene órdenes vinculadas,

Cuando un Administrador autorizado desactiva su ficha,

Entonces el proveedor deja de aparecer como opción en nuevas órdenes del ámbito afectado. Las órdenes existentes mantienen su vínculo y su historial.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** HU-COM-03, HU-COM-08

#### HU-COM-02 · Generar propuesta de reposición desde mínimos
**Épica:** Proveedores, compras y recepción · **Prioridad:** Media

**Como** Inventory Operator, **quiero** obtener una propuesta de reposición por mínimos, **para** pedir solo las unidades que realmente faltan.

**Criterios de aceptación**

CA-01 — Sugerir una reposición considerando los pedidos en curso

Dado que las existencias están por debajo del mínimo y parte de la reposición ya se pidió,

Cuando la persona genera una propuesta,

Entonces el sistema considera las cantidades pendientes de llegar y permite revisar la sugerencia antes de enviarla. Generar la propuesta no envía una orden al proveedor.

CA-02 — Evitar una propuesta con cantidades negativas

Dado que los pedidos pendientes ya cubren la reposición necesaria,

Cuando la persona genera una propuesta,

Entonces el sistema no sugiere cantidades negativas.

CA-03 — Evitar órdenes duplicadas al repetir una confirmación

Dado que ya se confirmó la propuesta,

Cuando la persona reenvía la confirmación,

Entonces el sistema no crea una segunda orden.

**Bloqueada por:** HU-INV-01, HU-COM-03
**Relacionada con:** HU-INV-09

#### HU-COM-03 · Crear orden de compra manual
**Épica:** Proveedores, compras y recepción · **Prioridad:** Alta

**Como** Purchasing Operator autorizado, **quiero** crear una orden de compra manual, **para** formalizar las cantidades y costos esperados.

**Criterios de aceptación**

CA-01 — Preparar una orden manual

Dado que el gestor de compras tiene permiso sobre la sucursal y sus productos,

Cuando prepara una orden de compra,

Entonces cada línea muestra el producto, la cantidad y el costo previsto. El gestor puede editarla antes de que se apruebe.

CA-02 — Consultar los saldos después de guardar una orden

Dado que el gestor ya guardó una orden válida,

Cuando consulta la orden, el inventario y la caja,

Entonces la orden queda disponible para seguimiento. Las existencias y el saldo de caja conservan sus valores anteriores.

CA-03 — Rechazar un producto fuera de los permisos

Dado que el gestor incluyó un producto de un ámbito no autorizado,

Cuando intenta confirmar la orden,

Entonces el sistema rechaza esa línea e indica qué debe corregir.

**Bloqueada por:** HU-COM-01
**Relacionada con:** HU-CAL-01, HU-COM-02

#### HU-COM-04 · Autorizar, rechazar o escalar compra
**Épica:** Proveedores, compras y recepción · **Prioridad:** Media · **Decisión abierta:** sí

**Como** Branch Admin, **quiero** decidir sobre compras dentro de mis facultades y escalar las restantes, **para** controlar el abastecimiento sin exceder mi alcance.

**Criterios de aceptación**

CA-01 — Aprobar una solicitud de compra

Dado que hay una solicitud pendiente dentro de las facultades de quien decide en la sucursal A,

Cuando esa persona aprueba la solicitud,

Entonces el sistema emite una orden vinculada a la solicitud y registra quién decidió y cuándo.

CA-02 — Repetir una aprobación ya registrada

Dado que la aprobación ya generó una orden de compra,

Cuando la persona reenvía la confirmación,

Entonces el sistema conserva una sola orden, vinculada a la solicitud con la identidad y la fecha de quien decidió.

CA-03 — Rechazar una solicitud de compra

Dado que la solicitud está dentro de las facultades de la persona responsable,

Cuando la rechaza e indica el motivo,

Entonces el sistema conserva la solicitud con las cantidades y el proveedor originales. No emite una orden de compra.

CA-04 — Derivar una solicitud que requiere otra autoridad

Dado que la solicitud supera las facultades de la persona responsable,

Cuando la deriva según la política vigente,

Entonces el sistema la asigna a quien tiene permiso para resolverla y conserva el historial. No emite una orden por el solo hecho de derivarla.

**Bloqueada por:** HU-COM-03, HU-AUT-02
**Relacionada con:** HU-AUT-04

#### HU-COM-05 · Registrar recepción completa
**Épica:** Proveedores, compras y recepción · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Inventory Operator, **quiero** registrar la recepción de una compra, **para** incorporar a inventario solamente la mercadería recibida.

**Criterios de aceptación**

CA-01 — Confirmar la recepción completa

Dado que el Inventory Operator autorizado recibió todas las unidades de la orden en condiciones aceptables,

Cuando confirma la recepción,

Entonces el inventario del local aumenta por la cantidad recibida y la orden queda sin unidades pendientes. La recepción registra la fecha, la persona responsable y el proveedor.

CA-02 — Reenviar una recepción completa ya registrada

Dado que el sistema ya sumó las unidades al inventario,

Cuando el encargado vuelve a enviar la confirmación,

Entonces el saldo y la orden reflejan un solo movimiento de entrada.

**Bloqueada por:** HU-COM-03
**Relacionada con:** HU-COM-04, HU-COM-06, HU-INV-17

#### HU-COM-06 · Registrar recepción parcial y diferencias
**Épica:** Proveedores, compras y recepción · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Inventory Operator, **quiero** registrar recepciones parciales y diferencias, **para** mantener pendientes verificables para el proveedor.

**Criterios de aceptación**

CA-01 — Registrar unidades aptas, dañadas y faltantes

Dado que la orden pide 10 unidades: llegaron 6 aptas, se detectaron 2 dañadas y faltan 2,

Cuando el Inventory Operator confirma la recepción parcial,

Entonces las existencias disponibles para venta aumentan en 6 y quedan 4 unidades por resolver. El daño y el faltante quedan vinculados a la línea, al proveedor y a la incidencia.

CA-02 — Impedir completar una orden con pendientes

Dado que la orden aún tiene unidades pendientes de resolver,

Cuando el encargado intenta marcarla como completa,

Entonces la orden no se completa y sigue mostrando las unidades pendientes.

CA-03 — Reenviar una entrega parcial ya registrada

Dado que la misma entrega parcial ya se incorporó al inventario,

Cuando el encargado reenvía la confirmación,

Entonces las unidades pendientes y las existencias mantienen sus cantidades sin duplicar la entrada.

**Bloqueada por:** HU-COM-03
**Relacionada con:** HU-COM-04, HU-COM-05, HU-INV-13, HU-INV-15, HU-INV-17

#### HU-COM-07 · Seguimiento de orden y entrega atrasada
**Épica:** Proveedores, compras y recepción · **Prioridad:** Media

**Como** Branch Admin, **quiero** consultar órdenes de compra atrasadas, **para** hacer seguimiento a las entregas pendientes.

**Criterios de aceptación**

CA-01 — Mostrar una orden atrasada

Dado que la orden tiene unidades pendientes y ya pasó la fecha de entrega prometida,

Cuando el Administrador revisa sus compras,

Entonces el sistema muestra la orden como atrasada. La revisión no la marca como recibida.

CA-02 — Consultar el historial de una reprogramación

Dado que una persona autorizada cambió la fecha de entrega,

Cuando el Administrador consulta el historial,

Entonces el historial muestra la fecha nueva, la anterior, quién hizo el cambio y cuándo.

**Bloqueada por:** HU-COM-03
**Relacionada con:** HU-COM-08

#### HU-COM-08 · Repetir pedido anterior sin duplicar stock
**Épica:** Proveedores, compras y recepción · **Prioridad:** Media

**Como** Branch Admin, **quiero** repetir una orden anterior como nueva propuesta, **para** agilizar un pedido sin alterar su historial.

**Criterios de aceptación**

CA-01 — Crear un borrador a partir de una orden anterior

Dado que existe una orden anterior y la persona puede comprar al proveedor vigente,

Cuando usa la orden como base de un nuevo pedido,

Entonces el sistema crea un borrador editable. La orden anterior y las existencias no cambian, y el borrador no hereda el estado de recepción.

CA-02 — Bloquear un pedido con un producto o proveedor no habilitado

Dado que el borrador incluye un producto inactivo o un proveedor que ya no se puede seleccionar,

Cuando la persona intenta continuar con el pedido,

Entonces el sistema identifica el producto o proveedor que debe corregir y no emite el pedido con esos datos.

**Bloqueada por:** HU-COM-03
**Relacionada con:** HU-COM-05, HU-COM-07

### Punto de venta y cobros

Que el Sales Operator y el Supervisor registren ventas correctas, cobren por cualquier medio y conserven venta, pago y documento separados.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-POS-01 | Iniciar venta en caja autorizada | Alta | No |
| HU-POS-02 | Añadir productos y validar stock/precio | Alta | Sí |
| HU-POS-03 | Venta en efectivo y cálculo de vuelto | Alta | No |
| HU-POS-04 | Pago con tarjeta aprobado o rechazado | Alta | Sí |
| HU-POS-05 | Pago mixto o transferencia | Alta | Sí |
| HU-POS-06 | Descuento autorizado vinculado al carrito | Media | Sí |
| HU-POS-07 | Venta a fiado con autorización | Media | No |
| HU-POS-08 | Venta con producto sin stock | Media | Sí |
| HU-POS-09 | Cancelar venta pendiente o abandonar carrito | Alta | Sí |
| HU-POS-10 | Estados independientes de venta, cobro y documento | Alta | No |
| HU-POS-11 | Consulta de historial y detalle de venta | Alta | No |
| HU-POS-12 | Supervisor registra una venta en una caja asignada | Media | No |
| HU-POS-13 | Sales Operator consulta productos y precios sin iniciar venta | Media | No |
| HU-POS-14 | Sales Operator consulta ventas propias autorizadas | Media | No |
| HU-POS-15 | Documento de venta pendiente y seguimiento | Media | Sí |

#### HU-POS-01 · Iniciar venta en caja autorizada
**Épica:** Punto de venta y cobros · **Prioridad:** Alta

**Como** Sales Operator, **quiero** abrir el punto de venta de mi caja autorizada, **para** atender clientes desde el turno correcto.

**Criterios de aceptación**

CA-01 — Preparar una venta con caja abierta

Dado que el Sales Operator tiene una sucursal, un terminal y un turno autorizados y la caja está abierta,

Cuando abre el Punto de Venta (POS),

Entonces el sistema muestra la sucursal, el terminal y el turno activos y permite preparar una venta dentro de esa asignación.

CA-02 — Impedir una venta con la caja cerrada o el turno inactivo

Dado que la caja requerida está cerrada o el turno no está habilitado,

Cuando el Sales Operator intenta confirmar la venta,

Entonces el sistema indica qué requisito falta y no registra la operación.

CA-03 — Impedir una venta en una caja ajena

Dado que la caja no está asignada al Sales Operator,

Cuando el Sales Operator intenta confirmar la venta,

Entonces el sistema informa que carece de acceso a esa caja y no registra la operación.

**Bloqueada por:** HU-CAJ-01
**Relacionada con:** HU-CAJ-04

#### HU-POS-02 · Añadir productos y validar stock/precio
**Épica:** Punto de venta y cobros · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Sales Operator, **quiero** buscar productos y modificar cantidades en el carrito, **para** preparar una venta con precio y stock correctos.

**Criterios de aceptación**

CA-01 — Añadir un producto con el precio de la sucursal

Dado que el precio final por unidad es $1.500 en la sucursal A y $1.700 en la sucursal B. La sucursal A tiene al menos tres unidades,

Cuando el Sales Operator de la sucursal A busca el artículo por nombre o código y añade dos unidades,

Entonces el carrito usa el precio de $1.500 de la sucursal A y muestra un total de $3.000. Las existencias aún no disminuyen.

CA-02 — Recalcular el total al cambiar la cantidad

Dado que el carrito tiene dos unidades de $1.500 de la sucursal A por un total de $3.000 y queda al menos una unidad más disponible,

Cuando el Sales Operator aumenta la cantidad a tres,

Entonces el carrito mantiene el precio unitario de la sucursal A y cambia el total a $4.500 sin registrar una salida de inventario.

CA-03 — Recalcular una venta con descuento o impuestos

Dado que la venta tiene un descuento autorizado o está sujeta a un tratamiento tributario vigente,

Cuando el Sales Operator cambia la cantidad de un artículo,

Entonces el carrito vuelve a calcular el importe de cada línea y el total con el descuento o tratamiento tributario vigente. El Sales Operator ve el nuevo importe antes de cobrar.

CA-04 — Avisar que la cantidad supera las existencias

Dado que el carrito pide más unidades de las que hay disponibles en la sucursal,

Cuando el Sales Operator valida el carrito,

Entonces el sistema identifica el artículo y muestra cuántas unidades están disponibles. El Sales Operator puede corregir la cantidad. HU-POS-08 describe la excepción de stock.

CA-05 — Impedir que el Sales Operator cambie un precio sin permiso

Dado que el Sales Operator carece de permiso para modificar precios,

Cuando intenta reemplazar el precio de un artículo del carrito,

Entonces el sistema rechaza el cambio y conserva el precio autorizado.

CA-06 — Mostrar el importe actualizado antes de cobrar

Dado que el precio del carrito difiere del que determina la política vigente para esa venta,

Cuando el Sales Operator intenta confirmar el cobro,

Entonces el sistema muestra el importe que debe revisar y no cobra el importe desactualizado sin confirmación.

**Bloqueada por:** HU-POS-01, HU-INV-01
**Relacionada con:** HU-POS-13

#### HU-POS-03 · Venta en efectivo y cálculo de vuelto
**Épica:** Punto de venta y cobros · **Prioridad:** Alta

**Como** Sales Operator, **quiero** cobrar una venta en efectivo y calcular vuelto, **para** registrar venta, efectivo y descuento de stock una sola vez.

**Criterios de aceptación**

CA-01 — Cobrar en efectivo y mostrar el vuelto

Dado que la venta cuesta $1.300 y el turno está habilitado,

Cuando el Sales Operator confirma que recibió $2.000 en efectivo,

Entonces el sistema muestra $700 de vuelto y suma $1.300 al efectivo del turno. Registra la venta y la salida de inventario una sola vez.

CA-02 — Avisar que el efectivo no alcanza

Dado que el cliente entrega $1.200 para pagar por completo una venta de $1.300,

Cuando el Sales Operator intenta confirmar el cobro,

Entonces el sistema avisa que faltan $100 y no registra el cobro, la venta ni la salida de inventario.

CA-03 — Recuperar la referencia de un cobro confirmado

Dado que el cobro fue confirmado, pero el Sales Operator no recibió la respuesta,

Cuando vuelve a enviar la misma operación,

Entonces el sistema devuelve la referencia original sin duplicar el cobro ni el movimiento.

**Bloqueada por:** HU-POS-02
**Relacionada con:** HU-CAJ-02, HU-POS-04

#### HU-POS-04 · Pago con tarjeta aprobado o rechazado
**Épica:** Punto de venta y cobros · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Sales Operator, **quiero** registrar el resultado de un pago con tarjeta, **para** evitar declarar cobrada una transacción rechazada.

**Criterios de aceptación**

CA-01 — Registrar el rechazo definitivo de una tarjeta

Dado que el medio de pago rechazó definitivamente la operación con tarjeta,

Cuando el sistema recibe la respuesta de rechazo,

Entonces el intento figura como rechazado y el carrito sigue disponible. No se registra una venta pagada, una salida de inventario ni un ingreso de efectivo.

CA-02 — Vincular un cobro confirmado con tarjeta

Dado que el medio de pago confirma el importe con una referencia única,

Cuando el sistema recibe la confirmación,

Entonces el cobro queda vinculado a la venta y el saldo de efectivo de la caja permanece igual.

CA-03 — Recibir de nuevo la confirmación de la tarjeta

Dado que la venta ya tiene vinculado el cobro confirmado con esa referencia,

Cuando el medio de pago reenvía la misma confirmación,

Entonces el sistema conserva un solo cobro vinculado y no altera el saldo de efectivo de la caja.

CA-04 — Consultar un pago aún pendiente

Dado que el medio de pago todavía no confirma el resultado,

Cuando el Sales Operator consulta la operación,

Entonces el cobro aparece pendiente hasta que se compruebe su resultado.

**Bloqueada por:** HU-POS-02
**Relacionada con:** HU-CAJ-08, HU-CFG-01, HU-POS-03

#### HU-POS-05 · Pago mixto o transferencia
**Épica:** Punto de venta y cobros · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Sales Operator, **quiero** combinar medios de pago en una venta, **para** cuadrar cada cobro sin confundirlo con efectivo.

**Criterios de aceptación**

CA-01 — Confirmar un pago con efectivo y transferencia

Dado que una venta de $10.000 se paga con $4.000 netos en efectivo y $6.000 por un medio de transferencia habilitado,

Cuando el Sales Operator confirma ambos pagos con la evidencia exigida para cada medio,

Entonces la venta queda pagada y muestra cuánto se recibió por cada medio. El efectivo del turno aumenta solo en $4.000.

CA-02 — Impedir el cierre con un pago incompleto o sin verificar

Dado que la transferencia aún no se verificó o las cantidades confirmadas no cubren el total,

Cuando el Sales Operator intenta marcar la venta como pagada,

Entonces el sistema conserva el importe y el estado registrados para cada medio y no muestra la venta como pagada.

**Bloqueada por:** HU-POS-03
**Relacionada con:** HU-POS-04, HU-POS-10

#### HU-POS-06 · Descuento autorizado vinculado al carrito
**Épica:** Punto de venta y cobros · **Prioridad:** Media · **Decisión abierta:** sí

**Como** Sales Operator, **quiero** solicitar y aplicar un descuento autorizado, **para** ofrecer excepciones sin exceder los límites de mi caja.

**Criterios de aceptación**

CA-01 — Solicitar autorización para un descuento

Dado que la política exige aprobar el descuento y el carrito está identificado,

Cuando el Sales Operator envía la solicitud,

Entonces la persona autorizada puede revisar el ámbito, el carrito y el descuento solicitado. El carrito conserva su total anterior hasta la aprobación.

CA-02 — Aplicar un descuento aprobado al carrito original

Dado que la aprobación para ese carrito está vigente y la venta conserva los datos aprobados,

Cuando el Sales Operator confirma la venta con el descuento,

Entonces el sistema registra una sola aplicación del descuento e identifica quién lo aprobó.

CA-03 — Bloquear un descuento que ya no está autorizado

Dado que el descuento fue rechazado, la aprobación venció o cambiaron los productos, las cantidades o el total aprobado,

Cuando el Sales Operator intenta aplicar la decisión anterior,

Entonces el sistema bloquea el descuento y exige una nueva validación.

**Bloqueada por:** HU-POS-02
**Relacionada con:** HU-AUT-05, HU-POS-07

#### HU-POS-07 · Venta a fiado con autorización
**Épica:** Punto de venta y cobros · **Prioridad:** Media

**Como** Sales Operator, **quiero** vender a fiado a un cliente autorizado, **para** registrar deuda sin confundirla con dinero cobrado.

**Criterios de aceptación**

CA-01 — Registrar una venta a fiado dentro del límite

Dado que el cliente debe $3.000, su límite es $10.000 y la compra de $5.000 cumple la política de fiado,

Cuando el Sales Operator confirma la venta a crédito,

Entonces el sistema registra la venta y un cargo en la cuenta del cliente. La deuda sube a $8.000 y la caja no recibe efectivo.

CA-02 — Impedir un fiado que no cumple las condiciones

Dado que el cliente no está identificado, el importe supera el límite autorizado o la aprobación pertenece a otra venta,

Cuando el Sales Operator intenta confirmar la venta a fiado,

Entonces el sistema no registra la venta a crédito y la deuda no cambia.

**Bloqueada por:** HU-POS-02, HU-FIA-01
**Relacionada con:** HU-AUT-05, HU-FIA-02, HU-FIA-05, HU-POS-06

#### HU-POS-08 · Venta con producto sin stock
**Épica:** Punto de venta y cobros · **Prioridad:** Media · **Decisión abierta:** sí

**Como** Sales Operator, **quiero** corregir un carrito con stock insuficiente, **para** evitar ventas de unidades inexistentes.

**Criterios de aceptación**

CA-01 — Avisar que faltan unidades al confirmar la venta

Dado que el carrito pide 3 unidades, pero la sucursal solo tiene 2 disponibles y no hay una excepción autorizada,

Cuando el Sales Operator intenta confirmar la venta,

Entonces el sistema identifica el artículo, muestra las 2 unidades disponibles y conserva el carrito para corregirlo. No genera un cobro ni deja existencias negativas.

CA-02 — Resolver la venta simultánea de la última unidad

Dado que dos carritos incluyen la última unidad disponible y ninguno tiene una excepción aprobada,

Cuando los Cajeros confirman las dos ventas,

Entonces solo una venta puede descontar la unidad. El otro Sales Operator recibe un aviso de existencias insuficientes.

**Bloqueada por:** HU-POS-02
**Relacionada con:** HU-INV-01, HU-POS-09

#### HU-POS-09 · Cancelar venta pendiente o abandonar carrito
**Épica:** Punto de venta y cobros · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Sales Operator, **quiero** cancelar una venta aún no confirmada, **para** dejar sin efecto su preparación sin registrar movimientos comerciales.

**Criterios de aceptación**

CA-01 — Descartar un carrito sin pago

Dado que el carrito no tiene cobros ni una venta confirmada y el Sales Operator ya recibió la advertencia de cancelación,

Cuando el Sales Operator confirma que quiere descartarlo,

Entonces el sistema elimina el carrito pendiente y permite iniciar otro. No registra una venta, anulación, documento ni deuda.

CA-02 — Mantener el carrito si el Sales Operator decide continuar

Dado que el sistema advierte que el carrito está por descartarse,

Cuando el Sales Operator cancela la salida,

Entonces el carrito se mantiene disponible.

CA-03 — Revisar el pago antes de descartar una operación

Dado que ya se inició un pago para el carrito,

Cuando el Sales Operator intenta abandonar la operación,

Entonces el sistema tramita el pago según su estado antes de presentar la operación como descartada.

**Bloqueada por:** HU-POS-02
**Relacionada con:** HU-ACC-05, HU-POS-08

#### HU-POS-10 · Estados independientes de venta, cobro y documento
**Épica:** Punto de venta y cobros · **Prioridad:** Alta

**Como** Sales Operator, **quiero** distinguir el estado de la venta, del pago y del documento, **para** saber qué acción corresponde ante una incidencia sin duplicar cobros.

**Criterios de aceptación**

CA-01 — Consultar una venta cobrada con emisión fallida

Dado que el pago está confirmado, pero falló la emisión del documento,

Cuando la persona consulta la venta,

Entonces la vista separa el estado de la venta, el cobro confirmado y el fallo de emisión. Ofrece una forma de dar seguimiento al documento y conserva un solo cobro.

CA-02 — Consultar una venta con un pago rechazado

Dado que el medio de pago rechazó el cobro,

Cuando la persona consulta el estado de la venta,

Entonces la venta no figura como pagada y se identifica al contribuyente de la sucursal.

CA-03 — Consultar un documento sin confirmación de emisión

Dado que el documento de venta sigue pendiente,

Cuando la persona consulta su estado,

Entonces el sistema identifica al contribuyente de la sucursal y no muestra el documento como emitido sin evidencia.

**Bloqueada por:** HU-POS-03
**Relacionada con:** HU-POS-05

#### HU-POS-11 · Consulta de historial y detalle de venta
**Épica:** Punto de venta y cobros · **Prioridad:** Alta

**Como** Sales Operator, **quiero** consultar el historial de ventas autorizado, **para** revisar operaciones y sus ajustes anteriores.

**Criterios de aceptación**

CA-01 — Filtrar ventas y consultar sus correcciones

Dado que hay ventas y correcciones en distintas fechas y sucursales y la persona solo puede consultar parte de ellas,

Cuando la persona filtra el historial y abre una venta autorizada,

Entonces la lista respeta los filtros y sus permisos. El detalle muestra quién registró la venta, su importe, las referencias que existen y las correcciones vinculadas.

CA-02 — Bloquear un detalle de venta ajeno

Dado que la venta está fuera del ámbito de la persona,

Cuando intenta abrir su detalle,

Entonces el sistema deniega el acceso.

CA-03 — Consultar una venta sin modificarla

Dado que la persona tiene permiso para consultar la venta,

Cuando abre el detalle,

Entonces la consulta no cambia sus datos ni su estado.

**Bloqueada por:** HU-POS-03
**Relacionada con:** HU-DEV-01, HU-DEV-06

#### HU-POS-12 · Supervisor registra una venta en una caja asignada
**Épica:** Punto de venta y cobros · **Prioridad:** Media

**Como** Cash Supervisor, **quiero** registrar una venta con mi propia identidad en una caja de mi ámbito, **para** atender una operación sin perder la trazabilidad.

**Criterios de aceptación**

CA-01 — Registrar una venta a nombre del Supervisor

Dado que el Supervisor tiene una caja asignada en su sucursal y el turno está habilitado,

Cuando confirma una venta válida,

Entonces el sistema verifica las existencias, el importe, el pago y las autorizaciones de excepción. Registra la venta a nombre del Supervisor y con su función.

CA-02 — Impedir una venta en una caja ajena o en un turno inactivo

Dado que la caja no está asignada al Supervisor o el turno no está habilitado,

Cuando intenta completar la venta,

Entonces el sistema indica qué caja o turno no está habilitado y no registra una venta ni un movimiento.

CA-03 — Impedir una venta con una excepción sin autorizar

Dado que la venta requiere una excepción y el Supervisor no cuenta con la autorización,

Cuando intenta completarla,

Entonces el sistema indica que falta autorización y no registra una venta ni un movimiento.

**Bloqueada por:** HU-POS-03
**Relacionada con:** HU-CAJ-07, HU-CAJ-08

#### HU-POS-13 · Sales Operator consulta productos y precios sin iniciar venta
**Épica:** Punto de venta y cobros · **Prioridad:** Media

**Como** Sales Operator, **quiero** consultar productos y precios sin confirmar una venta, **para** informar al cliente sin mover inventario.

**Criterios de aceptación**

CA-01 — Consultar precio y existencias sin abrir una venta

Dado que el Sales Operator puede consultar productos de su sucursal,

Cuando busca un artículo por código o nombre sin abrir una venta,

Entonces el sistema muestra la disponibilidad y el precio que el Sales Operator puede consultar en su local. No muestra costos fuera de su permiso ni cambia el carrito o las existencias.

CA-02 — Buscar un producto que no está en el catálogo del Sales Operator

Dado que el producto no está en el catálogo que el Sales Operator tiene autorizado,

Cuando el Sales Operator realiza la búsqueda,

Entonces el sistema informa que no encontró coincidencias y no crea un producto.

**Bloqueada por:** HU-INV-01
**Relacionada con:** HU-POS-02, HU-POS-14

#### HU-POS-14 · Sales Operator consulta ventas propias autorizadas
**Épica:** Punto de venta y cobros · **Prioridad:** Media

**Como** Sales Operator, **quiero** ver mis propias ventas autorizadas, **para** dar seguimiento a mis operaciones sin acceder a otras personas.

**Criterios de aceptación**

CA-01 — Consultar el historial de ventas propias

Dado que el Sales Operator tiene ventas propias y existen ventas de otras personas fuera de su alcance,

Cuando consulta su historial,

Entonces el sistema muestra solo los registros que tiene autorizados. Permite distinguir el estado de la venta, el pago y el documento.

CA-02 — Intentar consultar una venta ajena

Dado que el Sales Operator carece de acceso a una venta de otra persona,

Cuando intenta abrir su detalle,

Entonces el sistema deniega el acceso y no muestra el registro ajeno.

CA-03 — Impedir una devolución con permiso de consulta

Dado que el Sales Operator solo tiene permiso para consultar sus ventas,

Cuando intenta devolver o corregir una de ellas,

Entonces el sistema deniega la modificación y conserva el estado de la operación.

**Bloqueada por:** HU-POS-11
**Relacionada con:** HU-POS-13

#### HU-POS-15 · Documento de venta pendiente y seguimiento
**Épica:** Punto de venta y cobros · **Prioridad:** Media · **Decisión abierta:** sí

**Como** Sales Operator, **quiero** consultar y dar seguimiento a documentos de venta pendientes, **para** informar su estado y resolver incidencias sin repetir el cobro.

**Criterios de aceptación**

CA-01 — Dar seguimiento a un documento pendiente

Dado que la venta está registrada y aún falta confirmar la emisión del documento,

Cuando el Sales Operator consulta el documento,

Entonces el sistema muestra el seguimiento vinculado a la venta. No muestra un folio oficial antes de la confirmación ni repite el cobro.

CA-02 — Mostrar el documento emitido

Dado que el emisor confirma la emisión del documento,

Cuando el sistema recibe la confirmación,

Entonces el documento figura como emitido con una referencia vinculada a la venta.

CA-03 — Recibir de nuevo la confirmación de emisión

Dado que ese documento ya figura como emitido para la venta,

Cuando el emisor reenvía la misma respuesta,

Entonces el sistema conserva una sola referencia del documento para esa venta.

**Bloqueada por:** HU-POS-10, HU-CFG-02
**Relacionada con:** —

### Devoluciones y anulaciones

Que una venta pueda corregirse con autorización, reintegro y efecto exacto sobre stock, caja y reportes.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-DEV-01 | Solicitud de devolución de venta existente | Alta | No |
| HU-DEV-02 | Aprobar, rechazar o escalar devolución | Alta | Sí |
| HU-DEV-03 | Devolución total | Alta | No |
| HU-DEV-04 | Devolución parcial | Alta | No |
| HU-DEV-05 | Anulación diferenciada de devolución | Alta | Sí |
| HU-DEV-06 | Supervisor verifica venta original y reintegro | Media | No |
| HU-DEV-07 | Resolver autorización de anulación | Media | Sí |

#### HU-DEV-01 · Solicitud de devolución de venta existente
**Épica:** Devoluciones y anulaciones · **Prioridad:** Alta

**Como** Sales Operator, **quiero** solicitar devolución sobre una venta existente, **para** iniciar un reintegro verificable.

**Criterios de aceptación**

CA-01 — Solicitar una devolución sin ejecutarla

Dado que el Sales Operator tiene acceso a una venta original que puede identificarse,

Cuando indica las líneas o unidades que quiere devolver y envía la solicitud con un motivo,

Entonces la solicitud queda pendiente, vinculada a la venta y dirigida a una persona autorizada. El dinero y las existencias no cambian.

CA-02 — Rechazar una solicitud sin una venta válida o por exceso de unidades

Dado que no hay una venta original válida o la cantidad solicitada supera las unidades que se pueden devolver,

Cuando el Sales Operator envía la solicitud,

Entonces el sistema indica qué debe corregir y no registra un reintegro.

**Bloqueada por:** HU-POS-03
**Relacionada con:** HU-POS-11

#### HU-DEV-02 · Aprobar, rechazar o escalar devolución
**Épica:** Devoluciones y anulaciones · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Cash Supervisor, **quiero** revisar solicitudes de devolución y decidir las que están dentro de mis facultades, **para** controlar los reintegros y escalar las excepciones.

**Criterios de aceptación**

CA-01 — Aprobar una devolución dentro del ámbito asignado

Dado que la solicitud identifica la venta, las unidades y el importe, y el Supervisor está autorizado a resolverla,

Cuando el Supervisor la aprueba e indica el motivo,

Entonces el sistema registra quién aprobó, cuándo y con qué motivo. La aprobación solo permite ejecutar esa devolución una vez. La caja, las existencias y la venta no cambian hasta la ejecución.

CA-02 — Registrar el rechazo de una devolución

Dado que el Supervisor tiene permiso para resolver la solicitud,

Cuando la rechaza e indica el motivo,

Entonces el sistema registra el rechazo y mantiene la venta, el efectivo y las existencias.

CA-03 — Derivar una devolución a otra persona autorizada

Dado que la solicitud supera las facultades del Supervisor y la política permite derivarla,

Cuando el Supervisor deriva la solicitud,

Entonces la persona autorizada recibe la solicitud con su historial. Derivarla no la aprueba ni ejecuta la devolución.

CA-04 — Rechazar una aprobación fuera de la caja asignada

Dado que la solicitud pertenece a una caja fuera del alcance del Supervisor,

Cuando intenta aprobarla,

Entonces el sistema rechaza la aprobación y la solicitud conserva su estado anterior.

**Bloqueada por:** HU-DEV-01, HU-AUT-02
**Relacionada con:** HU-AUT-04, HU-DEV-06

#### HU-DEV-03 · Devolución total
**Épica:** Devoluciones y anulaciones · **Prioridad:** Alta

**Como** Sales Operator autorizado, **quiero** registrar una devolución total aprobada, **para** reintegrar lo pagado y tratar correctamente las unidades devueltas.

**Criterios de aceptación**

CA-01 — Registrar una devolución total con una unidad no apta

Dado que la venta de dos unidades fue pagada, la devolución total está autorizada y solo una unidad se puede volver a vender,

Cuando la persona autorizada confirma la devolución,

Entonces el sistema registra un ajuste por el importe efectivamente cobrado. Solo vuelve al inventario vendible la unidad apta. El reporte neto refleja la corrección y el historial conserva la venta original.

CA-02 — Consultar la corrección del documento original

Dado que la devolución requiere una corrección del documento de venta,

Cuando la persona consulta el detalle de la devolución,

Entonces puede ver el vínculo con el documento original. La emisión figura confirmada solo si hay evidencia del emisor.

**Bloqueada por:** HU-DEV-02
**Relacionada con:** HU-DEV-05

#### HU-DEV-04 · Devolución parcial
**Épica:** Devoluciones y anulaciones · **Prioridad:** Alta

**Como** Sales Operator, **quiero** registrar una devolución parcial, **para** reembolsar solo las unidades aceptadas.

**Criterios de aceptación**

CA-01 — Devolver una unidad de una venta de dos

Dado que se vendieron dos unidades a $1.000 netos cada una y hay autorización para devolver una,

Cuando la persona autorizada confirma la devolución parcial,

Entonces el sistema registra el ajuste de $1.000 y conserva el medio y el estado del reintegro. Queda una unidad que se puede devolver. La unidad devuelta solo vuelve al inventario vendible si está apta.

CA-02 — Rechazar una devolución superior a la cantidad restante

Dado que solo queda una unidad que se puede devolver,

Cuando la persona intenta devolver dos,

Entonces el sistema rechaza la cantidad que supera lo disponible para devolución.

CA-03 — Reenviar una devolución parcial ya confirmada

Dado que la devolución parcial ya fue confirmada,

Cuando la persona reenvía la confirmación,

Entonces el sistema no vuelve a registrar el reintegro ni la reposición.

**Bloqueada por:** HU-DEV-02
**Relacionada con:** —

#### HU-DEV-05 · Anulación diferenciada de devolución
**Épica:** Devoluciones y anulaciones · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Cash Supervisor, **quiero** anular una venta conforme a su estado y política, **para** diferenciar anulación de devolución.

**Criterios de aceptación**

CA-01 — Registrar la anulación vinculada a la venta

Dado que la venta está identificada y sus estados de pago y documento permiten anularla. El Supervisor cuenta con las autorizaciones exigidas,

Cuando el Supervisor confirma la anulación,

Entonces el sistema la vincula a la venta y registra el motivo, quién la confirmó y cuándo. Conserva la venta original y su historial. La registra como anulación, no como devolución.

CA-02 — Mostrar los efectos de una anulación

Dado que la anulación está aprobada y, según la política acordada, afecta el dinero, las existencias o los documentos,

Cuando la persona autorizada la ejecuta,

Entonces el sistema guarda un registro de anulación y muestra el estado y la referencia de cada efecto. Un reintegro o una corrección documental solo figuran confirmados si existe evidencia.

CA-03 — Reenviar una anulación ya ejecutada

Dado que el sistema ya registró la anulación y sus efectos sobre el dinero, las existencias o los documentos,

Cuando la persona reenvía la confirmación,

Entonces se conserva una sola anulación con los estados y referencias de sus efectos. No se duplican los movimientos ni se confirma un reintegro o una corrección documental sin evidencia.

CA-04 — Bloquear una anulación sin autorización vigente

Dado que la política exige autorización para anular esa venta y no hay aprobación vigente,

Cuando el Supervisor intenta anularla,

Entonces el sistema rechaza la anulación. La venta, el pago, el documento y los movimientos de caja e inventario quedan intactos.

CA-05 — Explicar por qué una venta no se puede anular

Dado que la venta está fuera del plazo o de las condiciones de anulación aprobadas,

Cuando el Supervisor intenta anularla,

Entonces el sistema explica qué condición lo impide, conserva la venta y no la convierte en una devolución.

**Bloqueada por:** HU-POS-10
**Relacionada con:** HU-DEV-03, HU-DEV-07

#### HU-DEV-06 · Supervisor verifica venta original y reintegro
**Épica:** Devoluciones y anulaciones · **Prioridad:** Media

**Como** Cash Supervisor, **quiero** verificar la venta original y el reintegro, **para** evitar que una devolución exceda lo cobrado.

**Criterios de aceptación**

CA-01 — Revisar el cobro original y el importe reintegrable

Dado que se solicitó un reintegro para una venta identificada de una caja asignada al Supervisor,

Cuando el Supervisor revisa la operación,

Entonces puede ver el medio de pago original, cuánto se cobró, cuánto ya se reintegró, cuánto todavía puede reintegrarse y los efectos permitidos sobre las existencias.

CA-02 — Rechazar un reintegro superior al saldo disponible

Dado que el importe solicitado supera lo que todavía puede reintegrarse,

Cuando el Supervisor intenta confirmarlo,

Entonces el sistema rechaza el exceso y mantiene fuera del inventario vendible las unidades no aptas.

CA-03 — Impedir que se confirme de nuevo un reintegro

Dado que la operación autorizada ya fue ejecutada,

Cuando el Supervisor intenta confirmarla otra vez,

Entonces el sistema rechaza la repetición y mantiene fuera del inventario vendible las unidades no aptas.

**Bloqueada por:** HU-DEV-01
**Relacionada con:** HU-DEV-02, HU-DEV-03, HU-DEV-04, HU-POS-11

#### HU-DEV-07 · Resolver autorización de anulación
**Épica:** Devoluciones y anulaciones · **Prioridad:** Media · **Decisión abierta:** sí

**Como** Cash Supervisor, **quiero** revisar la venta y el motivo de una anulación solicitada, **para** aprobarla o rechazarla dentro de mis facultades sin confundirla con una devolución.

**Criterios de aceptación**

CA-01 — Autorizar la anulación de una venta concreta

Dado que hay una solicitud vigente y la persona responsable tiene permiso para resolverla en ese ámbito,

Cuando aprueba la solicitud,

Entonces la autorización queda vinculada a esa venta y esa anulación. El sistema registra quién aprobó, cuándo y con qué motivo, sin ejecutar aún la corrección.

CA-02 — Registrar el rechazo de una solicitud de anulación

Dado que la persona responsable tiene permiso para resolver la solicitud,

Cuando la rechaza e indica el motivo,

Entonces la solicitud y su historial muestran el rechazo. La venta, la caja y las existencias quedan intactas.

CA-03 — Denegar una decisión fuera de las facultades del Supervisor

Dado que la solicitud supera las facultades del Supervisor,

Cuando intenta resolverla,

Entonces el sistema deniega la decisión y permite derivar el caso si la política lo contempla. La venta no cambia.

**Bloqueada por:** HU-POS-10, HU-AUT-02
**Relacionada con:** HU-AUT-04, HU-DEV-05

### Caja y turnos

Que la caja de cada sucursal cuadre, conserve sus turnos y resuelva diferencias e incidencias.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-CAJ-01 | Apertura de caja con fondo inicial | Alta | Sí |
| HU-CAJ-02 | Registrar ingreso o retiro de efectivo | Alta | No |
| HU-CAJ-03 | Clasificar gasto operativo y retiro personal | Alta | No |
| HU-CAJ-04 | Cierre de turno sin descuadre | Alta | Sí |
| HU-CAJ-05 | Cierre con diferencia de caja | Alta | Sí |
| HU-CAJ-06 | Consultar historial de múltiples turnos | Alta | No |
| HU-CAJ-07 | Supervisor gestiona múltiples cajas asignadas | Media | No |
| HU-CAJ-08 | Supervisor gestiona incidencia de pago rechazado o incierto | Media | Sí |
| HU-CAJ-09 | Entrega de turno con incidencias pendientes | Media | Sí |
| HU-CAJ-10 | Sales Operator realiza arqueo y solicita cierre supervisor | Alta | Sí |
| HU-CAJ-11 | Resolver una solicitud de cierre de turno | Media | Sí |

#### HU-CAJ-01 · Apertura de caja con fondo inicial
**Épica:** Caja y turnos · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Sales Operator autorizado, **quiero** abrir mi caja con un fondo inicial, **para** comenzar un turno con saldo identificable.

**Criterios de aceptación**

CA-01 — Abrir una caja con fondo inicial

Dado que la caja está cerrada y el Sales Operator tiene la asignación y la autorización de apertura exigidas,

Cuando confirma la apertura con un fondo de $20.000,

Entonces el sistema identifica el nuevo turno, la sucursal, la caja, la persona responsable, la hora y el fondo. El Punto de Venta queda habilitado para ese turno.

CA-02 — Evitar dos aperturas simultáneas en la misma caja

Dado que hay dos solicitudes incompatibles para abrir turnos en una misma caja,

Cuando se confirman ambas solicitudes,

Entonces solo una crea un turno. La otra recibe el aviso de que la caja ya está abierta.

**Bloqueada por:** HU-ORG-08
**Relacionada con:** —

#### HU-CAJ-02 · Registrar ingreso o retiro de efectivo
**Épica:** Caja y turnos · **Prioridad:** Alta

**Como** Sales Operator, **quiero** registrar ingresos y retiros de efectivo, **para** mantener correcto el saldo esperado del turno.

**Criterios de aceptación**

CA-01 — Registrar un ingreso de efectivo

Dado que el turno tiene un efectivo esperado de $20.000 y el operador puede registrar ingresos en esa caja,

Cuando registra un ingreso de $5.000 con el motivo exigido,

Entonces el efectivo esperado sube a $25.000. El historial registra el ingreso, la persona responsable y la caja, separado de las ventas.

CA-02 — Registrar un retiro de efectivo

Dado que el turno tenía $20.000 esperados y ya se registró un ingreso autorizado de $5.000,

Cuando el operador autorizado registra un retiro de $3.000 con el motivo exigido,

Entonces el efectivo esperado queda en $22.000. El historial conserva el ingreso y el retiro, sus responsables y su caja, separados de las ventas.

CA-03 — Rechazar un importe negativo o un movimiento sin motivo obligatorio

Dado que el importe del movimiento es negativo o falta un motivo exigido,

Cuando el operador intenta confirmarlo,

Entonces el sistema rechaza el registro y conserva los saldos de caja.

CA-04 — Bloquear un movimiento en otra caja

Dado que el operador intenta registrar un movimiento en una caja que no le corresponde,

Cuando confirma el movimiento,

Entonces el sistema lo rechaza sin cambiar los saldos.

**Bloqueada por:** HU-CAJ-01
**Relacionada con:** HU-CAJ-03, HU-POS-03

#### HU-CAJ-03 · Clasificar gasto operativo y retiro personal
**Épica:** Caja y turnos · **Prioridad:** Alta

**Como** Organization Owner, **quiero** separar gastos operativos de retiros del Organization Owner, **para** presentar resultados financieros sin clasificaciones erróneas.

**Criterios de aceptación**

CA-01 — Consultar por separado un gasto y un retiro personal

Dado que se registró un gasto operativo de $2.000 y un retiro personal de $2.000 en la misma caja,

Cuando la persona consulta el efectivo y los egresos,

Entonces el efectivo disminuye en $4.000. Solo los $2.000 del gasto operativo reducen el resultado operativo. El retiro personal se muestra por separado.

CA-02 — Vincular un gasto con su compra de inventario

Dado que un gasto corresponde a una compra de inventario,

Cuando la persona registra el gasto con la referencia de esa compra,

Entonces el sistema permite consultar el vínculo sin generar otra venta ni duplicar el egreso.

**Bloqueada por:** HU-CAJ-01
**Relacionada con:** HU-CAJ-02, HU-REP-01

#### HU-CAJ-04 · Cierre de turno sin descuadre
**Épica:** Caja y turnos · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Sales Operator, **quiero** cerrar un turno sin descuadre, **para** dejar constancia de los importes contados y esperados.

**Criterios de aceptación**

CA-01 — Cerrar un turno con diferencia cero

Dado que el efectivo contado coincide con el esperado y se cumplen las autorizaciones de cierre,

Cuando la persona responsable confirma el arqueo,

Entonces el turno queda cerrado con ambos importes y diferencia cero. El historial conserva sus movimientos.

CA-02 — Abrir otro turno después de un cierre

Dado que el turno anterior de la caja se cerró con arqueo,

Cuando la persona autorizada abre un turno nuevo en la misma caja,

Entonces el sistema registra los movimientos, el fondo y la fecha del nuevo turno por separado de los del turno cerrado.

CA-03 — Bloquear el cierre si falta el arqueo

Dado que el arqueo es obligatorio y aún no está registrado,

Cuando la persona responsable intenta cerrar el turno,

Entonces el sistema rechaza el cierre y mantiene el turno abierto.

**Bloqueada por:** HU-CAJ-01
**Relacionada con:** HU-CAJ-05, HU-CAJ-10, HU-CAJ-11, HU-POS-01, HU-POS-03

#### HU-CAJ-05 · Cierre con diferencia de caja
**Épica:** Caja y turnos · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Sales Operator, **quiero** registrar y gestionar un descuadre, **para** explicar diferencias sin alterar el historial.

**Criterios de aceptación**

CA-01 — Registrar un faltante de caja

Dado que el turno tiene $30.000 esperados y el Sales Operator cuenta $28.000,

Cuando guarda el arqueo,

Entonces el sistema registra un faltante de $2.000 y lo vincula al Sales Operator y al turno. El faltante se ve al revisar el arqueo y en el cierre con observaciones, si se autoriza.

CA-02 — Conservar el descuadre ante una corrección de movimientos

Dado que el descuadre del turno ya está registrado,

Cuando la persona intenta cuadrar la caja sobrescribiendo movimientos,

Entonces el historial conserva el cálculo original y la evidencia del descuadre.

CA-03 — Conservar el descuadre al abrir otro turno

Dado que el turno anterior tiene un descuadre registrado,

Cuando la persona autorizada abre el turno siguiente,

Entonces el historial del turno anterior conserva el cálculo original y la evidencia del descuadre.

**Bloqueada por:** HU-CAJ-01
**Relacionada con:** HU-AUT-01, HU-CAJ-04, HU-CAJ-10, HU-CAJ-11

#### HU-CAJ-06 · Consultar historial de múltiples turnos
**Épica:** Caja y turnos · **Prioridad:** Alta

**Como** Cash Supervisor, **quiero** consultar el historial de turnos, **para** revisar movimientos de jornadas anteriores.

**Criterios de aceptación**

CA-01 — Filtrar los registros de un solo turno

Dado que la caja tiene dos turnos anteriores con movimientos distintos,

Cuando la persona elige uno de los turnos en el filtro,

Entonces el sistema muestra solo los movimientos de ese turno, su caja, su sucursal y su efectivo esperado.

CA-02 — Cambiar el filtro a otro turno

Dado que la persona está consultando el primero de dos turnos de la misma caja,

Cuando cambia el filtro al segundo turno,

Entonces el sistema muestra únicamente los movimientos, la caja, la sucursal y el efectivo esperado del segundo turno.

CA-03 — Consultar turnos anteriores después de una apertura

Dado que se abrió un turno nuevo,

Cuando la persona vuelve al historial de la caja,

Entonces el sistema conserva los turnos anteriores y sus movimientos.

CA-04 — Excluir movimientos de una caja ajena

Dado que la persona carece de permiso para una caja,

Cuando intenta consultar su historial,

Entonces el sistema no muestra los movimientos de esa caja.

**Bloqueada por:** HU-CAJ-01
**Relacionada con:** HU-CAJ-04, HU-CAJ-05, HU-REP-01

#### HU-CAJ-07 · Supervisor gestiona múltiples cajas asignadas
**Épica:** Caja y turnos · **Prioridad:** Media

**Como** Cash Supervisor, **quiero** supervisar varias cajas asignadas, **para** resolver incidencias sin mezclar turnos.

**Criterios de aceptación**

CA-01 — Consultar las cajas asignadas al Supervisor

Dado que el Supervisor tiene dos cajas asignadas y hay una tercera fuera de sus permisos,

Cuando consulta los turnos y movimientos de la sucursal,

Entonces el sistema muestra por separado los turnos y movimientos de las dos cajas permitidas y bloquea el acceso a la tercera.

CA-02 — Identificar al Supervisor en la bitácora

Dado que el Supervisor realizó una acción autorizada en una de sus cajas,

Cuando consulta la bitácora,

Entonces el registro muestra quién ejecutó la acción, en qué caja y en qué turno.

**Bloqueada por:** HU-CAJ-01
**Relacionada con:** HU-CAJ-09, HU-USR-08

#### HU-CAJ-08 · Supervisor gestiona incidencia de pago rechazado o incierto
**Épica:** Caja y turnos · **Prioridad:** Media · **Decisión abierta:** sí

**Como** Cash Supervisor, **quiero** gestionar un cobro rechazado o incierto, **para** evitar duplicar ingresos durante la conciliación.

**Criterios de aceptación**

CA-01 — Consultar una incidencia de pago de una caja asignada

Dado que hay un pago rechazado o de resultado incierto en una caja asignada al Supervisor,

Cuando el Supervisor abre la incidencia,

Entonces puede ver la caja, la venta o el intento, la fecha, quién participó, la referencia y el estado verificado.

CA-02 — Mantener abierta una incidencia sin evidencia

Dado que el resultado del pago todavía es incierto,

Cuando el Supervisor intenta cerrar la incidencia sin evidencia del resultado,

Entonces la incidencia sigue pendiente y la venta no figura como cobrada por el solo paso del tiempo.

CA-03 — Registrar el resultado comprobado de un pago

Dado que el Supervisor recibió la confirmación del medio de pago o evidencia del rechazo,

Cuando concilia la operación,

Entonces el sistema guarda el resultado del pago y la evidencia que lo respalda.

CA-04 — Evitar un cobro duplicado al recibir otra respuesta

Dado que el resultado del intento de pago ya se registró,

Cuando llega la misma respuesta nuevamente,

Entonces el sistema conserva el registro previo sin duplicar el cobro.

**Bloqueada por:** HU-POS-04
**Relacionada con:** HU-AUT-06, HU-POS-12

#### HU-CAJ-09 · Entrega de turno con incidencias pendientes
**Épica:** Caja y turnos · **Prioridad:** Media · **Decisión abierta:** sí

**Como** Cash Supervisor, **quiero** entregar el turno con incidencias registradas, **para** permitir continuidad y seguimiento del siguiente responsable.

**Criterios de aceptación**

CA-01 — Entregar un turno con dos incidencias pendientes

Dado que el turno tiene una diferencia de caja y una incidencia de pago pendientes, y la política permite el traspaso,

Cuando las personas responsables confirman la entrega,

Entonces la persona que recibe puede revisar ambos pendientes. El historial identifica a quien entrega y a quien recibe. Los movimientos anteriores conservan su autor.

CA-02 — Consultar pendientes después de una entrega sin cierre

Dado que la política vigente distingue ese traspaso del cierre del turno,

Cuando la persona que recibe consulta las incidencias,

Entonces las incidencias continúan abiertas y el turno no figura cerrado solo por la entrega.

**Bloqueada por:** HU-CAJ-08
**Relacionada con:** HU-CAJ-04, HU-CAJ-07, HU-CAJ-10, HU-CAJ-11

#### HU-CAJ-10 · Sales Operator realiza arqueo y solicita cierre supervisor
**Épica:** Caja y turnos · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Sales Operator, **quiero** realizar el arqueo y solicitar cierre al supervisor, **para** cerrar la jornada con control de diferencias.

**Criterios de aceptación**

CA-01 — Registrar el arqueo y solicitar el cierre

Dado que el Sales Operator contó el efectivo y la política exige autorización del Supervisor,

Cuando registra el arqueo y envía la solicitud de cierre,

Entonces el turno sigue abierto. La solicitud queda pendiente e identifica al Sales Operator, la caja, el turno, los importes esperado y contado, y la diferencia.

CA-02 — Consultar un faltante registrado por el Sales Operator

Dado que el arqueo enviado muestra un faltante,

Cuando el Supervisor consulta la solicitud,

Entonces puede ver el faltante sin cambiar el conteo ni atribuirlo a su propio nombre.

**Bloqueada por:** HU-CAJ-01
**Relacionada con:** HU-AUT-01, HU-CAJ-04, HU-CAJ-05, HU-CAJ-09, HU-CAJ-11

#### HU-CAJ-11 · Resolver una solicitud de cierre de turno
**Épica:** Caja y turnos · **Prioridad:** Media · **Decisión abierta:** sí

**Como** Cash Supervisor, **quiero** aprobar o rechazar el arqueo presentado por un Sales Operator, **para** cerrar el turno solo con una decisión atribuible.

**Criterios de aceptación**

CA-01 — Aprobar el cierre de una caja asignada

Dado que hay una solicitud con un arqueo válido de una caja asignada al Supervisor,

Cuando el Supervisor aprueba la solicitud de cierre,

Entonces el sistema cierra el turno y el historial distingue al Sales Operator que hizo el conteo del Supervisor que aprobó.

CA-02 — Registrar un rechazo y mantener el turno abierto

Dado que el Supervisor puede resolver la solicitud de cierre presentada,

Cuando la rechaza e indica el motivo,

Entonces el sistema conserva el arqueo y el motivo del rechazo. El turno sigue abierto.

CA-03 — Impedir una decisión sobre una caja no asignada

Dado que la solicitud de cierre pertenece a una caja que no está asignada al Supervisor,

Cuando el Supervisor intenta resolverla,

Entonces el sistema deniega la acción y conserva la solicitud en su estado anterior.

**Bloqueada por:** HU-CAJ-10
**Relacionada con:** HU-CAJ-04, HU-CAJ-05, HU-CAJ-09

### Clientes y fiados

Que el cliente tenga una cuenta confiable de su deuda, con cargos, abonos y seguimiento.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-FIA-01 | Crear y consultar ficha de cliente | Alta | No |
| HU-FIA-02 | Registrar cargo por venta a fiado | Alta | No |
| HU-FIA-03 | Registrar abono parcial | Alta | Sí |
| HU-FIA-04 | Liquidar saldo y conservar historial | Alta | No |
| HU-FIA-05 | Límite de fiado y aprobación extraordinaria | Media | Sí |
| HU-FIA-06 | Seguimiento de deuda y antigüedad | Media | Sí |

#### HU-FIA-01 · Crear y consultar ficha de cliente
**Épica:** Clientes y fiados · **Prioridad:** Alta

**Como** Sales Operator, **quiero** crear y consultar fichas de clientes, **para** asociar cada deuda a una persona correcta.

**Criterios de aceptación**

CA-01 — Registrar una ficha de cliente

Dado que la persona tiene permiso vigente para crear fichas de clientes,

Cuando registra los datos requeridos,

Entonces el sistema guarda la ficha en el ámbito autorizado y solo pide datos necesarios para registrar al cliente.

CA-02 — Consultar el saldo y su origen

Dado que la ficha del cliente está guardada dentro del ámbito autorizado,

Cuando la persona abre la ficha,

Entonces la ficha muestra el saldo del cliente y la información que explica su origen.

CA-03 — Bloquear la consulta de un cliente fuera del ámbito

Dado que la persona carece de acceso a la ficha del cliente,

Cuando intenta consultar sus datos personales,

Entonces el sistema deniega la consulta y no muestra datos de otros negocios.

CA-04 — Impedir un mensaje externo sin autorización

Dado que el contacto externo con el cliente no está autorizado,

Cuando la persona intenta enviarle un mensaje,

Entonces el sistema deniega el envío y no expone datos de otros negocios.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** —

#### HU-FIA-02 · Registrar cargo por venta a fiado
**Épica:** Clientes y fiados · **Prioridad:** Alta

**Como** Sales Operator, **quiero** que una venta a fiado genere un cargo en la cuenta del cliente, **para** conocer la deuda pendiente sin registrarla como efectivo cobrado.

**Criterios de aceptación**

CA-01 — Registrar un cargo junto con la venta a fiado

Dado que la venta a crédito es válida y está vinculada a un cliente autorizado,

Cuando el Sales Operator confirma la venta,

Entonces la cuenta del cliente muestra un solo cargo con importe, venta, fecha y Sales Operator. El saldo de la deuda aumenta y el efectivo de caja no cambia.

CA-02 — Impedir que se complete un fiado sin cargo o sin autorización

Dado que el cargo no se puede registrar o el cliente no tiene autorización vigente,

Cuando el Sales Operator intenta confirmar la venta a fiado,

Entonces la venta no figura como completada. No se registra una deuda sin su venta ni se suma efectivo a la caja.

**Bloqueada por:** HU-FIA-01
**Relacionada con:** HU-FIA-05, HU-POS-07

#### HU-FIA-03 · Registrar abono parcial
**Épica:** Clientes y fiados · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Sales Operator, **quiero** registrar abonos parciales a una deuda, **para** reducir el saldo y registrar el cobro una sola vez.

**Criterios de aceptación**

CA-01 — Registrar un abono parcial en efectivo

Dado que el cliente debe $10.000 y el turno del Sales Operator está habilitado,

Cuando el Sales Operator confirma un abono de $4.000 en efectivo,

Entonces la deuda baja a $6.000. La caja y los reportes muestran el cobro de $4.000 sin registrar una venta nueva.

CA-02 — Reenviar un abono parcial ya confirmado

Dado que el abono de $4.000 ya redujo la deuda de $10.000 a $6.000,

Cuando el Sales Operator reenvía la confirmación,

Entonces la deuda sigue en $6.000. La caja y los reportes mantienen un solo cobro de $4.000 y no se registra otra venta.

CA-03 — Rechazar un abono inválido o de otro cliente

Dado que el importe es negativo, supera el saldo permitido o corresponde a otro cliente,

Cuando el Sales Operator intenta confirmar el abono,

Entonces el sistema rechaza el abono y conserva el saldo de la deuda, su historial y el efectivo de caja.

**Bloqueada por:** HU-FIA-02, HU-CAJ-01
**Relacionada con:** —

#### HU-FIA-04 · Liquidar saldo y conservar historial
**Épica:** Clientes y fiados · **Prioridad:** Alta

**Como** Sales Operator, **quiero** liquidar una deuda y consultar su historial, **para** mostrar saldo cero conservando los movimientos.

**Criterios de aceptación**

CA-01 — Mostrar una deuda saldada con su historial

Dado que el cliente debía $6.000 y se confirmó un abono válido de $6.000,

Cuando la persona autorizada consulta la cuenta,

Entonces la cuenta figura saldada y muestra saldo cero. El registro que respalda el abono y los cargos anteriores siguen disponibles para consulta.

CA-02 — Evitar un cargo o cobro repetido sobre una deuda saldada

Dado que la deuda ya quedó saldada,

Cuando el Sales Operator reenvía el mismo abono o intenta cobrar otra vez esa deuda,

Entonces el sistema no registra un cargo nuevo ni un cobro duplicado. El saldo permanece en cero.

**Bloqueada por:** HU-FIA-03
**Relacionada con:** HU-FIA-06

#### HU-FIA-05 · Límite de fiado y aprobación extraordinaria
**Épica:** Clientes y fiados · **Prioridad:** Media · **Decisión abierta:** sí

**Como** Sales Operator, **quiero** solicitar autorización para exceder un límite de fiado, **para** ofrecer una excepción controlada al cliente.

**Criterios de aceptación**

CA-01 — Bloquear el fiado que supera el crédito disponible

Dado que el importe de la compra supera el crédito disponible del cliente,

Cuando el Sales Operator intenta confirmarla a fiado,

Entonces el sistema bloquea la venta a crédito y permite solicitar una excepción indicando el cliente, la operación, la sucursal y el importe.

CA-02 — Aplicar una aprobación extraordinaria a una sola compra

Dado que la persona responsable concedió una excepción vigente para un cliente, una compra y un importe concretos,

Cuando el Sales Operator confirma esa compra,

Entonces la venta consume la aprobación una vez. La aprobación no se puede usar en otra compra.

CA-03 — Bloquear un fiado cuya excepción fue rechazada

Dado que la persona responsable rechazó la excepción,

Cuando el Sales Operator intenta confirmar la compra a fiado,

Entonces la venta no se confirma a crédito y la deuda del cliente no cambia.

**Bloqueada por:** HU-FIA-01, HU-AUT-05
**Relacionada con:** HU-FIA-02, HU-POS-07

#### HU-FIA-06 · Seguimiento de deuda y antigüedad
**Épica:** Clientes y fiados · **Prioridad:** Media · **Decisión abierta:** sí

**Como** Branch Admin, **quiero** consultar la antigüedad de las deudas, **para** priorizar el seguimiento de clientes pendientes.

**Criterios de aceptación**

CA-01 — Consultar la deuda y su antigüedad

Dado que hay cargos y abonos registrados en fechas distintas,

Cuando la persona responsable consulta la deuda y su antigüedad para un período autorizado,

Entonces el total coincide con la suma de los saldos de los clientes. La antigüedad se calcula con las fechas registradas y la regla acordada.

CA-02 — Excluir clientes fuera del ámbito

Dado que hay clientes de otros ámbitos en los datos del sistema,

Cuando la persona responsable filtra el reporte,

Entonces el reporte excluye la información de los clientes que no puede consultar.

CA-03 — Impedir el contacto sin autorización

Dado que la persona carece de autorización para contactar al cliente,

Cuando intenta comunicarse con ese cliente,

Entonces el sistema mantiene la restricción y no habilita la comunicación sin autorización.

**Bloqueada por:** HU-FIA-02
**Relacionada con:** HU-FIA-04, HU-REP-01

### Reportes y estadísticas

Que los responsables consulten resultados confiables por sucursal, marca u organización, filtrados por fecha.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-REP-01 | Reportes por sucursal y rango de fechas | Alta | No |
| HU-REP-02 | Resumen consolidado por marca | Alta | Sí |
| HU-REP-03 | Resumen consolidado por organización | Alta | Sí |
| HU-REP-04 | Cálculo de margen estimado y movimientos | Media | Sí |
| HU-REP-05 | Exportación de reportes autorizados | Media | No |
| HU-REP-06 | Comparar ventas y cobros por período sin doble contabilización | Media | No |

#### HU-REP-01 · Reportes por sucursal y rango de fechas
**Épica:** Reportes y estadísticas · **Prioridad:** Alta

**Como** Branch Admin, **quiero** filtrar reportes por sucursal y período, **para** analizar ventas y cobros del intervalo correcto.

**Criterios de aceptación**

CA-01 — Cambiar el período de un reporte de sucursal

Dado que la sucursal tiene ventas, abonos y devoluciones con sus fechas registradas,

Cuando la persona responsable cambia el período del reporte,

Entonces el sistema recalcula las ventas netas, los cobros y las devoluciones con las fechas de los eventos correspondientes. Un abono suma un cobro, no una venta.

CA-02 — Consultar un período sin ventas

Dado que la sucursal no tiene ventas en el período seleccionado,

Cuando la persona responsable abre el reporte,

Entonces el total de ventas muestra $0 y la vista indica que no hay ventas para la sucursal y el período seleccionados.

**Bloqueada por:** HU-POS-03
**Relacionada con:** HU-CAJ-03, HU-CAJ-04, HU-CAJ-06, HU-FIA-06, HU-INV-14

#### HU-REP-02 · Resumen consolidado por marca
**Épica:** Reportes y estadísticas · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** responsable autorizado de una marca, **quiero** consultar los resultados consolidados de sus sucursales autorizadas, **para** comparar el desempeño de los locales de mi ámbito.

**Criterios de aceptación**

CA-01 — Consultar el consolidado de una marca autorizada

Dado que el Brand Admin está asignado a la marca A y existe otra marca B,

Cuando consulta el consolidado de la marca A,

Entonces el total coincide con el desglose de las sucursales autorizadas. El reporte indica si quedaron sucursales fuera por los permisos y no muestra datos de la marca B.

CA-02 — Denegar un consolidado sin permiso de marca

Dado que el Branch Admin solo puede consultar su reporte de sucursal y carece del permiso limitado para el consolidado,

Cuando solicita el reporte de marca,

Entonces el sistema deniega el consolidado y mantiene disponible el reporte de su sucursal.

**Bloqueada por:** HU-REP-01
**Relacionada con:** HU-CAL-02, HU-ORG-06, HU-REP-05

#### HU-REP-03 · Resumen consolidado por organización
**Épica:** Reportes y estadísticas · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Organization Owner, **quiero** consultar los resultados de mi organización y de sus marcas, **para** entender el desempeño conjunto de mis negocios.

**Criterios de aceptación**

CA-01 — Consultar los totales de una organización

Dado que el Organization Owner tiene acceso a una organización con varias marcas,

Cuando abre el reporte consolidado de la organización,

Entonces el reporte desglosa los totales por marca autorizada y distingue ventas, cobros, deuda, gastos y margen estimado.

CA-02 — Abrir el detalle de una marca autorizada

Dado que el Organization Owner está consultando el consolidado de su organización,

Cuando abre una de sus marcas autorizadas,

Entonces el detalle muestra las cifras de esa marca y distingue sus ventas, cobros, deuda, gastos y margen estimado.

CA-03 — Impedir la consulta de un consolidado fuera del ámbito

Dado que el Brand Admin solo tiene acceso a su marca, o la organización solicitada está fuera del ámbito de la persona,

Cuando la persona solicita el consolidado de esa organización,

Entonces el sistema deniega el acceso y no muestra cifras consolidadas de ese ámbito.

**Bloqueada por:** HU-REP-01
**Relacionada con:** HU-ORG-06, HU-REP-02

#### HU-REP-04 · Cálculo de margen estimado y movimientos
**Épica:** Reportes y estadísticas · **Prioridad:** Media · **Decisión abierta:** sí

**Como** Organization Owner, **quiero** consultar márgenes estimados y movimientos, **para** distinguir ventas, costos y retiros.

**Criterios de aceptación**

CA-01 — Mostrar los valores que componen el margen

Dado que el ámbito y el período seleccionados tienen estos movimientos registrados:

- Ventas y costos de los productos vendidos.
- Gastos operativos y retiros personales.

Cuando el Organization Owner consulta el reporte,

Entonces el reporte identifica los valores que se usaron para calcular el margen con la fórmula acordada. Los gastos operativos y los retiros personales se muestran por separado. Los retiros no se incluyen en el margen ni en los gastos operativos.

CA-02 — Advertir si faltan costos para calcular el margen

Dado que uno o más productos vendidos no tienen un costo disponible para el cálculo,

Cuando el Organization Owner consulta el reporte,

Entonces el sistema identifica los productos o líneas sin costo y explica qué parte del resultado se ve afectada. El monto se muestra como una estimación incompleta.

**Bloqueada por:** HU-REP-01
**Relacionada con:** HU-CAJ-03, HU-INV-03, HU-REP-06

#### HU-REP-05 · Exportación de reportes autorizados
**Épica:** Reportes y estadísticas · **Prioridad:** Media

**Como** Organization Owner, **quiero** exportar reportes de mi ámbito, **para** compartir información sin exponer otros negocios.

**Criterios de aceptación**

CA-01 — Exportar los datos autorizados del reporte filtrado

Dado que el Organization Owner filtró el reporte por sucursal y período y tiene permiso para exportarlo,

Cuando descarga el archivo,

Entonces el archivo contiene las filas autorizadas y los valores del filtro. Las fechas y la moneda coinciden con las del reporte.

CA-02 — Bloquear la descarga de otra organización

Dado que la descarga solicitada incluye expresamente una organización ajena,

Cuando la persona intenta exportar,

Entonces el sistema deniega la descarga y no entrega un archivo con datos de esa organización.

CA-03 — Exportar totales sin datos personales

Dado que la persona puede exportar los totales, pero carece de permiso para exportar datos personales de clientes,

Cuando descarga el reporte autorizado,

Entonces el archivo incluye los totales permitidos y omite los datos personales.

**Bloqueada por:** HU-REP-01
**Relacionada con:** HU-REP-02

#### HU-REP-06 · Comparar ventas y cobros por período sin doble contabilización
**Épica:** Reportes y estadísticas · **Prioridad:** Media

**Como** Organization Owner, **quiero** comparar ventas y cobros por período, **para** evitar duplicar abonos y devoluciones en los indicadores.

**Criterios de aceptación**

CA-01 — Distinguir ventas, cobros y deuda del período

Dado que en el período se registraron tres operaciones:

- Una venta en efectivo de $10.000.
- Una venta a fiado de $5.000.
- Un abono de $2.000.

Cuando la persona autorizada consulta el reporte,

Entonces el reporte muestra $15.000 en ventas, $12.000 en cobros y $3.000 de deuda pendiente. El abono cuenta solo como cobro.

CA-02 — Mostrar un abono en el período en que se recibió

Dado que las ventas ocurrieron en un período y el abono en el período siguiente,

Cuando la persona autorizada compara los dos períodos,

Entonces las ventas permanecen en las fechas en que se hicieron. El abono aparece como cobro en el período en que se recibió.

**Bloqueada por:** HU-REP-01, HU-FIA-03
**Relacionada con:** HU-REP-04

### Calendario y actividades

Que las tareas y recordatorios del negocio tengan responsable y fecha visibles en el ámbito autorizado.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-CAL-01 | Crear recordatorio de entrega o actividad | Media | No |
| HU-CAL-02 | Vista consolidada de actividades de marca | Baja | No |
| HU-CAL-03 | Consultar y marcar actividad de calendario de sucursal | Media | No |

#### HU-CAL-01 · Crear recordatorio de entrega o actividad
**Épica:** Calendario y actividades · **Prioridad:** Media

**Como** Branch Admin, **quiero** crear recordatorios y actividades de la sucursal, **para** organizar entregas y tareas próximas.

**Criterios de aceptación**

CA-01 — Crear un recordatorio vinculado a una orden

Dado que la persona tiene permiso de edición y la entrega corresponde a una orden existente,

Cuando crea el recordatorio,

Entonces el calendario muestra la actividad en su sucursal, con fecha y un enlace a la orden. La orden no queda marcada como recibida.

CA-02 — Guardar una actividad general sin orden

Dado que la persona tiene permiso para crear una actividad general en la sucursal,

Cuando la guarda sin asociar una orden,

Entonces el sistema permite registrar la actividad sin vincularla a una orden.

CA-03 — Rechazar una actividad en un ámbito ajeno

Dado que la actividad pertenece a una sucursal fuera de los permisos de la persona,

Cuando intenta guardarla,

Entonces el sistema rechaza la creación en esa sucursal.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** HU-COM-03

#### HU-CAL-02 · Vista consolidada de actividades de marca
**Épica:** Calendario y actividades · **Prioridad:** Baja

**Como** Brand Admin, **quiero** ver un calendario consolidado de la marca, **para** coordinar actividades de varias sucursales.

**Criterios de aceptación**

CA-01 — Consultar el calendario de las sucursales autorizadas

Dado que el Brand Admin puede consultar dos locales de una marca y hay un tercero fuera de su alcance,

Cuando abre la agenda consolidada y filtra por fecha,

Entonces cada actividad autorizada aparece una sola vez, con su sucursal y responsable. La agenda excluye las actividades del tercer local.

CA-02 — Bloquear la edición de un evento desde el consolidado

Dado que el Brand Admin puede ver un evento, pero no tiene permiso para editarlo,

Cuando intenta modificarlo desde el calendario consolidado,

Entonces el sistema deniega el cambio y el evento mantiene su estado anterior.

**Bloqueada por:** HU-CAL-01
**Relacionada con:** HU-REP-02

#### HU-CAL-03 · Consultar y marcar actividad de calendario de sucursal
**Épica:** Calendario y actividades · **Prioridad:** Media

**Como** Branch Admin, **quiero** consultar y marcar el estado de mis actividades, **para** seguir compromisos sin cambiar los de otras sucursales.

**Criterios de aceptación**

CA-01 — Completar una actividad de la sucursal

Dado que el Administrador tiene permiso para cambiar una actividad de su sucursal,

Cuando marca la actividad como completada,

Entonces la actividad queda completada con el mismo ámbito y responsable. El cambio no registra una recepción de mercancía.

CA-02 — Impedir que un usuario de consulta complete una actividad

Dado que el Sales Operator o el Supervisor solo puede consultar la actividad,

Cuando intenta marcarla como completada,

Entonces el sistema deniega el cambio y conserva el estado anterior.

CA-03 — Bloquear cambios en actividades de otro ámbito

Dado que la actividad pertenece a un ámbito ajeno a la persona,

Cuando intenta marcarla como completada,

Entonces el sistema deniega el cambio y conserva el estado anterior.

**Bloqueada por:** HU-CAL-01
**Relacionada con:** HU-USR-07

### Autorizaciones

Que las excepciones comerciales se soliciten, decidan, escalen y consuman con trazabilidad.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-AUT-01 | Solicitar autorización vinculada a operación | Alta | No |
| HU-AUT-02 | Aprobar o rechazar una solicitud | Alta | No |
| HU-AUT-03 | Bandeja consolidada de autorizaciones | Media | Sí |
| HU-AUT-04 | Escalar solicitud al responsable siguiente dentro del alcance | Media | Sí |
| HU-AUT-05 | Autorizar descuento o fiado y consumir aprobación una sola vez | Alta | No |
| HU-AUT-06 | Resolver o escalar una incidencia operativa con cierre verificable | Media | Sí |
| HU-AUT-07 | Impedir uso de una autorización vencida | Media | Sí |

#### HU-AUT-01 · Solicitar autorización vinculada a operación
**Épica:** Autorizaciones · **Prioridad:** Alta

**Como** trabajador que necesita ejecutar una operación restringida, **quiero** enviar una solicitud vinculada a esa operación, **para** que el responsable pueda decidir sobre el caso concreto.

**Criterios de aceptación**

CA-01 — Vincular una solicitud con la operación que la originó

Dado que la operación requiere autorización y tiene referencia, ámbito e importe o cantidad,

Cuando la persona solicitante envía la petición,

Entonces la solicitud queda pendiente e identifica la operación, quién la pidió y qué ámbito cubre. La persona autorizada para resolverla puede abrir el detalle.

CA-02 — Bloquear una operación mientras falta la decisión

Dado que la solicitud de autorización sigue pendiente,

Cuando la persona intenta ejecutar el cambio comercial,

Entonces el sistema impide el cambio.

CA-03 — Impedir que una solicitud se use para otro tipo de operación

Dado que la solicitud corresponde a otro tipo de operación,

Cuando la persona intenta usarla para ejecutar el cambio,

Entonces el sistema bloquea el cambio y la solicitud no concede autorización para esa otra operación.

**Bloqueada por:** HU-ACC-08
**Relacionada con:** HU-AUT-07, HU-CAJ-05, HU-INV-06

#### HU-AUT-02 · Aprobar o rechazar una solicitud
**Épica:** Autorizaciones · **Prioridad:** Alta

**Como** responsable autorizado de una operación, **quiero** aprobar o rechazar solicitudes dentro de mi alcance, **para** que cada excepción tenga una decisión atribuible y vinculada a su operación.

**Criterios de aceptación**

CA-01 — Registrar una aprobación autorizada

Dado que la persona puede resolver ese tipo de solicitud en su ámbito,

Cuando la aprueba e indica el motivo,

Entonces la solicitud muestra la aprobación, quién la registró, en qué ámbito y cuándo.

CA-02 — Registrar un rechazo autorizado

Dado que la persona puede resolver ese tipo de solicitud en su ámbito,

Cuando la rechaza e indica el motivo,

Entonces la solicitud muestra el rechazo, quién lo registró, en qué ámbito y cuándo.

CA-03 — Impedir una aprobación fuera del ámbito o de la política

Dado que la solicitud está fuera del alcance de la persona o la política le impide aprobar su propia solicitud,

Cuando intenta aprobarla,

Entonces el sistema no genera la aprobación y la solicitud conserva su estado anterior.

CA-04 — Consultar los saldos después de decidir y antes de ejecutar

Dado que ya se registró una aprobación o un rechazo, pero la operación comercial aún no se ejecutó,

Cuando la persona consulta la operación y sus saldos,

Entonces la decisión por sí sola no cambia la caja, la deuda ni las existencias.

**Bloqueada por:** HU-AUT-01
**Relacionada con:** HU-AUT-07, HU-USR-09

#### HU-AUT-03 · Bandeja consolidada de autorizaciones
**Épica:** Autorizaciones · **Prioridad:** Media · **Decisión abierta:** sí

**Como** Organization Owner, **quiero** consultar una bandeja consolidada de solicitudes, **para** atender pendientes de todos mis ámbitos autorizados.

**Criterios de aceptación**

CA-01 — Filtrar las solicitudes de las sucursales autorizadas

Dado que la persona responsable puede consultar varias sucursales y hay solicitudes de otros ámbitos,

Cuando filtra la bandeja por tipo, estado y sucursal,

Entonces cada solicitud visible muestra de dónde viene, quién es responsable y su prioridad si corresponde. Las solicitudes ajenas quedan fuera del resultado.

CA-02 — Consultar una solicitud después de cambiar de sucursal

Dado que la persona cambió la sucursal en la que está trabajando o abrió la bandeja general,

Cuando intenta abrir una solicitud,

Entonces el sistema permite ver el detalle solo si la persona tiene permiso de consulta sobre la solicitud. Cambiar de sucursal no concede acceso adicional.

CA-03 — Resolver desde la bandeja con los permisos asignados

Dado que la persona está en la bandeja general o cambió de sucursal de trabajo,

Cuando intenta tomar una decisión sobre una solicitud,

Entonces el sistema exige autorización para resolver esa solicitud. El cambio de sucursal o de vista no concede esa facultad.

**Bloqueada por:** HU-AUT-01
**Relacionada con:** HU-AUT-02, HU-AUT-04, HU-ORG-06

#### HU-AUT-04 · Escalar solicitud al responsable siguiente dentro del alcance
**Épica:** Autorizaciones · **Prioridad:** Media · **Decisión abierta:** sí

**Como** responsable de una solicitud que supera mis facultades, **quiero** derivarla a quien puede resolverla, **para** que el solicitante reciba una decisión sin perder el historial.

**Criterios de aceptación**

CA-01 — Derivar una solicitud a quien puede resolverla

Dado que la solicitud supera las facultades de la persona responsable,

Cuando esa persona la deriva según la política vigente,

Entonces el siguiente responsable autorizado de la misma organización recibe la solicitud con el historial y el motivo. La persona solicitante puede ver que el caso fue derivado.

CA-02 — Rechazar una derivación fuera de los permisos

Dado que la persona elegida carece de autoridad para resolver la solicitud o pertenece a otra organización,

Cuando el responsable intenta derivársela,

Entonces el sistema rechaza el destinatario y conserva la asignación y la decisión anteriores.

**Bloqueada por:** HU-AUT-01
**Relacionada con:** HU-AUT-02, HU-AUT-03, HU-COM-04, HU-DEV-02

#### HU-AUT-05 · Autorizar descuento o fiado y consumir aprobación una sola vez
**Épica:** Autorizaciones · **Prioridad:** Alta

**Como** Sales Operator, **quiero** consumir una autorización para un descuento o fiado específico, **para** evitar reutilizar permisos entre operaciones.

**Criterios de aceptación**

CA-01 — Usar una aprobación en su venta original

Dado que hay una aprobación vigente que identifica el descuento o fiado, la venta, el importe y las condiciones,

Cuando el Sales Operator confirma esa venta,

Entonces el sistema registra una sola operación autorizada y un solo uso de la aprobación. Conserva quién la pidió y quién la aprobó.

CA-02 — Evitar usar la misma aprobación dos veces a la vez

Dado que una aprobación vigente cubre un descuento o fiado de una venta concreta,

Cuando se envían dos confirmaciones simultáneas para esa venta,

Entonces el sistema registra una sola operación autorizada y un solo uso de la aprobación. El registro identifica a quien solicitó la autorización y a quien la aprobó.

CA-03 — Bloquear una aprobación que ya no corresponde

Dado que cambiaron el carrito, el cliente, el importe o la venta, o la aprobación ya se utilizó,

Cuando el Sales Operator intenta usar la decisión anterior,

Entonces el sistema rechaza el uso de esa aprobación y exige una nueva evaluación según la política.

**Bloqueada por:** HU-AUT-07
**Relacionada con:** HU-FIA-05, HU-POS-06, HU-POS-07

#### HU-AUT-06 · Resolver o escalar una incidencia operativa con cierre verificable
**Épica:** Autorizaciones · **Prioridad:** Media · **Decisión abierta:** sí

**Como** Brand Admin, **quiero** resolver incidencias con evidencia de cierre, **para** asegurar seguimiento de cada excepción.

**Criterios de aceptación**

CA-01 — Resolver una incidencia con evidencia

Dado que una incidencia de marca está asignada a un gestor que puede resolverla,

Cuando el gestor registra la decisión y su evidencia,

Entonces la persona solicitante puede consultar el estado, el motivo, quién resolvió y el efecto de la decisión dentro de su ámbito.

CA-02 — Confirmar otra vez una resolución ya registrada

Dado que la decisión sobre la incidencia y sus efectos ya quedaron registrados,

Cuando el gestor reenvía la confirmación,

Entonces el sistema no duplica la decisión ni sus efectos.

CA-03 — Derivar una incidencia que excede las facultades del gestor

Dado que la incidencia está fuera de la competencia del gestor,

Cuando el gestor la deriva al responsable autorizado por la política,

Entonces el caso conserva el motivo original y el historial. La derivación no ejecuta la operación restringida.

**Bloqueada por:** HU-AUT-04
**Relacionada con:** HU-CAJ-08

#### HU-AUT-07 · Impedir uso de una autorización vencida
**Épica:** Autorizaciones · **Prioridad:** Media · **Decisión abierta:** sí

**Como** responsable de una operación, **quiero** comprobar la vigencia de su autorización al ejecutarla, **para** evitar aplicar decisiones caducadas.

**Criterios de aceptación**

CA-01 — Rechazar el uso de una aprobación vencida o revocada

Dado que la aprobación venció o fue revocada conforme a la política,

Cuando la persona intenta ejecutar la operación vinculada,

Entonces el sistema informa que la aprobación ya no está vigente. No la consume ni realiza el cambio comercial.

CA-02 — Bloquear el uso de una aprobación de otra sucursal

Dado que la aprobación pertenece a una sucursal distinta de la que la persona tiene abierta,

Cuando intenta aplicar esa aprobación,

Entonces el sistema rechaza el uso y conserva la aprobación en su sucursal original.

**Bloqueada por:** HU-AUT-02
**Relacionada con:** HU-AUT-01, HU-AUT-05, HU-DEV-05, HU-INV-18

### Configuración e integraciones

Que cada sucursal configure sus medios de pago y la modalidad de emisión tributaria de su contribuyente y pueda consultar el estado verificable de los servicios habilitados.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-CFG-01 | Configurar medios de pago por sucursal | Alta | Sí |
| HU-CFG-02 | Configurar documentos de venta por sucursal | Alta | Sí |

#### HU-CFG-01 · Configurar medios de pago por sucursal
**Épica:** Configuración e integraciones · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Organization Owner, **quiero** definir los medios de pago permitidos por sucursal, **para** que cada venta use opciones habilitadas para ese establecimiento.

**Criterios de aceptación**

CA-01 — Deshabilitar un medio de pago para un solo local

Dado que las sucursales A y B tienen configuraciones de pago independientes,

Cuando el Organization Owner deshabilita un medio de pago en la sucursal A,

Entonces el Punto de Venta de la sucursal A deja de ofrecer ese medio. Los medios de la sucursal B se mantienen.

CA-02 — Consultar un medio de pago no disponible

Dado que el medio de pago depende de un servicio externo que no está disponible,

Cuando el Sales Operator consulta los medios de pago,

Entonces el sistema indica que ese medio no está disponible.

CA-03 — Evitar que la selección de un medio no disponible confirme el cobro

Dado que el servicio externo del medio de pago no está disponible,

Cuando el Sales Operator intenta confirmar por ese medio,

Entonces el sistema indica su estado y no registra un cobro aprobado por el solo hecho de seleccionar el medio.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** HU-CFG-02, HU-ORG-09, HU-POS-04

#### HU-CFG-02 · Configurar documentos de venta por sucursal
**Épica:** Configuración e integraciones · **Prioridad:** Alta · **Decisión abierta:** sí

**Como** Organization Owner, **quiero** configurar el tratamiento de documentos de venta para cada sucursal y contribuyente, **para** identificar el documento esperado y conocer su estado.

**Criterios de aceptación**

CA-01 — Configurar los documentos de venta de una sucursal

Dado que la sucursal tiene un contribuyente vinculado,

Cuando el Organization Owner guarda los tipos de documento y la modalidad permitida,

Entonces la configuración queda asociada a esa sucursal y a su contribuyente. La vista permite consultar el estado del servicio de emisión por separado del pago.

CA-02 — Mostrar solo el estado confirmado por el emisor

Dado que el emisor no confirmó la conexión o la emisión,

Cuando la persona consulta el estado documental,

Entonces el sistema muestra el estado que se puede verificar. No inventa un folio ni cambia documentos anteriores.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** HU-CFG-01, HU-ORG-09

### Administración técnica y soporte

Que la blueprint se opere con cuentas, planes y soporte acotado, sin acceso comercial del Blueprint Admin.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-SUP-01 | Blueprint Admin administra planes y cuentas blueprint | Alta | No |
| HU-SUP-02 | Registrar y seguir incidencia de soporte | Alta | No |
| HU-SUP-03 | Acceso excepcional temporal de soporte | Media | Sí |
| HU-SUP-05 | Consultar métricas de disponibilidad y alertas técnicas | Media | No |
| HU-SUP-06 | Gestionar integración global o incidencia técnica | Media | No |
| HU-SUP-07 | Gestión administrativa de usuario global sin acceso comercial | Alta | No |
| HU-SUP-08 | Atender soporte por metadatos cuando no hay acceso excepcional | Media | No |

#### HU-SUP-01 · Administración autorizada de planes y cuentas del Blueprint
**Épica:** Administración técnica y soporte · **Prioridad:** Alta

**Como** Blueprint Owner o Blueprint Admin con delegación expresa, **quiero** administrar cuentas y planes de las organizaciones clientes, **para** mantener el servicio contratado sin intervenir en sus operaciones comerciales.

**Criterios de aceptación**

CA-01 — Cambiar el plan o estado de una cuenta de blueprint

Dado que el Blueprint Admin identificó la cuenta y su organización vinculada,

Cuando cambia el plan o el estado de esa cuenta,

Entonces solo cambia la cuenta elegida. La bitácora muestra el valor anterior, el nuevo, quién efectuó el cambio y cuándo.

CA-02 — Consultar las operaciones después de un cambio de plan

Dado que la organización tiene operaciones comerciales registradas y su plan cambió,

Cuando el Blueprint Admin consulta el estado de la cuenta,

Entonces las ventas, las existencias y la caja mantienen sus registros. El cambio de plan no se considera un cobro sin confirmación del servicio correspondiente.

**Bloqueada por:** —
**Relacionada con:** —

#### HU-SUP-02 · Registrar y seguir incidencia de soporte
**Épica:** Administración técnica y soporte · **Prioridad:** Alta

**Como** Blueprint Admin, **quiero** crear y seguir tickets de soporte, **para** atender incidencias de manera trazable.

**Criterios de aceptación**

CA-01 — Crear un ticket para una organización

Dado que hay una incidencia asociada a una organización,

Cuando la persona de soporte crea el ticket,

Entonces el sistema registra un identificador, quién lo creó, las fechas y el estado. El ticket no incluye datos de otros clientes.

CA-02 — Registrar la decisión de cierre de un ticket

Dado que hay un ticket abierto vinculado a una organización,

Cuando la persona de soporte registra la decisión de cierre y su motivo,

Entonces el historial registra quién resolvió el caso, cuándo, por qué y cómo cambió su estado, sin mostrar datos de otros clientes.

CA-03 — Reabrir expresamente un ticket con evidencia nueva

Dado que un ticket cerrado recibió nueva evidencia,

Cuando la persona de soporte decide reabrirlo,

Entonces el sistema solo cambia el estado a abierto cuando la persona confirma la reapertura.

CA-04 — Añadir una nota sin cambiar el estado de un ticket

Dado que hay un ticket abierto,

Cuando la persona de soporte añade una nota,

Entonces la nota queda en el ticket y su estado sigue abierto.

**Bloqueada por:** —
**Relacionada con:** HU-SUP-01, HU-SUP-06

#### HU-SUP-03 · Acceso excepcional temporal de soporte
**Épica:** Administración técnica y soporte · **Prioridad:** Media · **Decisión abierta:** sí

**Como** Blueprint Support Agent, **quiero** solicitar acceso excepcional temporal de soporte, **para** resolver problemas con consentimiento y límites.

**Criterios de aceptación**

CA-01 — Solicitar acceso excepcional sin habilitarlo

Dado que la incidencia justifica pedir acceso a información restringida,

Cuando el Blueprint Admin envía la solicitud,

Entonces la solicitud identifica la organización, el motivo, los recursos, las acciones y el período solicitado. El acceso sigue bloqueado mientras se decide.

CA-02 — Registrar una consulta autorizada de un recurso

Dado que el permiso está vigente y solo autoriza un recurso de la organización A,

Cuando la persona de soporte consulta ese recurso,

Entonces el sistema permite la consulta y la registra en la bitácora.

CA-03 — Bloquear accesos fuera del permiso excepcional

Dado que el permiso solo cubre un recurso de la organización A,

Cuando la persona de soporte intenta abrir datos de la organización B o usar el Punto de Venta,

Entonces el sistema deniega esas acciones.

CA-04 — Bloquear el acceso después del vencimiento o la revocación

Dado que el permiso excepcional venció o fue revocado,

Cuando la persona de soporte intenta acceder de nuevo, incluso con una sesión abierta,

Entonces el sistema bloquea el acceso y conserva la bitácora con la persona, la incidencia, el recurso, la acción, la fecha y el resultado.

**Bloqueada por:** HU-SUP-02
**Relacionada con:** HU-AUT-02, HU-SUP-08

#### HU-SUP-05 · Consultar métricas de disponibilidad y alertas técnicas
**Épica:** Administración técnica y soporte · **Prioridad:** Media

**Como** Blueprint Admin, **quiero** consultar indicadores técnicos y alertas del servicio, **para** detectar incidentes y priorizar su atención.

**Criterios de aceptación**

CA-01 — Consultar indicadores y alertas de la blueprint

Dado que hay mediciones de disponibilidad y alertas técnicas,

Cuando el Blueprint Admin abre el monitoreo,

Entonces cada indicador muestra de dónde viene el dato y cuándo se actualizó. Cada alerta muestra su estado y la fecha del último cambio.

CA-02 — Avisar que falta una medición

Dado que no hay un dato disponible para un indicador,

Cuando el Blueprint Admin consulta ese indicador,

Entonces el monitoreo informa que la medición no está disponible.

CA-03 — Bloquear datos comerciales desde el monitoreo

Dado que el permiso de monitoreo no cubre información comercial,

Cuando el Blueprint Admin intenta abrir ventas, clientes, saldos o fiados,

Entonces el sistema deniega el acceso a los datos fuera de su permiso.

**Bloqueada por:** —
**Relacionada con:** HU-SUP-01

#### HU-SUP-06 · Gestionar integración global o incidencia técnica
**Épica:** Administración técnica y soporte · **Prioridad:** Media

**Como** Blueprint Admin, **quiero** gestionar incidencias e integraciones globales, **para** mantener servicios comunes sin asumir funciones comerciales.

**Criterios de aceptación**

CA-01 — Registrar una falla de conexión de la blueprint

Dado que un servicio general presenta una falla de conexión,

Cuando el Blueprint Admin registra la incidencia,

Entonces la ficha muestra el servicio, el entorno, el estado, quién registró la falla y cuándo. No expone información secreta ni cambia pagos, impuestos o datos legales de los comercios.

CA-02 — Mostrar una conexión que no se pudo confirmar

Dado que no hay evidencia de que el servicio esté conectado,

Cuando el Blueprint Admin consulta el estado del servicio,

Entonces la blueprint muestra la indisponibilidad observada y no afirma que exista una conexión o certificación sin respaldo.

**Bloqueada por:** —
**Relacionada con:** HU-SUP-02, HU-SUP-05

#### HU-SUP-07 · Gestión administrativa de usuario global sin acceso comercial
**Épica:** Administración técnica y soporte · **Prioridad:** Alta

**Como** Blueprint Admin, **quiero** administrar cuentas globales sin asumir roles comerciales, **para** gestionar usuarios del servicio con separación de funciones.

**Criterios de aceptación**

CA-01 — Modificar una cuenta global y conservar su historial

Dado que la cuenta global tiene registros de auditoría,

Cuando el Blueprint Admin cambia el estado de la cuenta o le asigna un rol permitido,

Entonces la blueprint registra el cambio y conserva la bitácora de la persona afectada.

CA-02 — Impedir que una gestión de cuenta conceda acceso comercial

Dado que el operador terminó una gestión de cuenta global y carece de un permiso comercial independiente,

Cuando intenta vender, editar existencias o consultar transacciones de un cliente,

Entonces el sistema deniega el acceso comercial.

**Bloqueada por:** —
**Relacionada con:** HU-SUP-01, HU-USR-11

#### HU-SUP-08 · Atender soporte por metadatos cuando no hay acceso excepcional
**Épica:** Administración técnica y soporte · **Prioridad:** Media

**Como** Blueprint Admin, **quiero** consultar metadatos de soporte sin acceso excepcional, **para** diagnosticar incidencias respetando datos comerciales.

**Criterios de aceptación**

CA-01 — Diagnosticar un ticket con información técnica permitida

Dado que el ticket no tiene una autorización excepcional de acceso,

Cuando la persona de soporte revisa la incidencia y responde usando los datos técnicos que sí puede consultar,

Entonces el sistema vincula el diagnóstico al ticket con la persona y la fecha, sin abrir recursos comerciales.

CA-02 — Mantener la restricción al solicitar acceso o cambiar el estado

Dado que soporte solicitó ampliar el acceso o cambió el estado del ticket, pero no recibió permiso adicional,

Cuando la persona intenta abrir información restringida,

Entonces el sistema deniega el acceso e informa la restricción. Ni la solicitud ni el cambio de estado conceden permiso.

**Bloqueada por:** HU-SUP-02
**Relacionada con:** HU-SUP-03


## Decisiones de producto pendientes

Estas decisiones son insumos de planificación. Hay que resolver las políticas que condicionan los criterios del alcance que se vaya a seleccionar. Las historias conservan su prioridad y sus decisiones explícitas para el refinamiento.

### Decisiones transversales

| ID | Decisión | Historias afectadas | Qué debe quedar definido |
|---|---|---|---|
| DEC-T01 | Sesión y operaciones pendientes | `HU-ACC-04/05/09/10/11` | Vigencia y revocación de sesiones, auditoría de denegaciones y conservación de borradores al salir o cambiar de función. |
| DEC-T02 | Acceso limitado | `HU-ORG-04/11/12/13`, `HU-REP-02/03`, `HU-USR-03` | Para cada facultad limitada: entidad, acciones, autoridad que la concede y revoca, vigencia y alcance. La consulta y la escritura se prueban por separado. |
| DEC-T03 | Catálogo, compras y traslado | `HU-INV-03/10/12/18`, `HU-COM-04/06` | Fuente externa del catálogo, tratamiento de reservas, diferencias y pérdidas, responsable de cerrar pendientes y límites de escalamiento en compras. |
| DEC-T04 | Medios de pago e incidentes | `HU-POS-04/05`, `HU-CAJ-08`, `HU-CFG-01` | Evidencia válida de aprobación por medio, responsable de la conciliación y tratamiento de un pago parcial o incierto al cancelar o reintentar. |
| DEC-T05 | Apertura, arqueo y cierre | `HU-CAJ-01/04/05/09/10/11` | En qué condiciones se exige autorización, cómo se entrega un turno con incidencias y cómo se resuelven diferencias. |
| DEC-T06 | Fiados, descuentos y devoluciones | `HU-FIA-05`, `HU-POS-06/07`, `HU-AUT-05/07`, `HU-DEV-02/04/05/07` | Límites y aprobadores, vigencia de la decisión, elegibilidad para anulación o devolución y tratamiento del reintegro según el medio. |
| DEC-T07 | Documentos de venta | `HU-POS-10/15`, `HU-CFG-02`, `HU-DEV-03/05` | Modalidad de emisión por contribuyente, evidencia de emisión, seguimiento de fallos y correcciones aplicables. |
| DEC-T08 | Soporte excepcional | `HU-SUP-03/08` | Aprobador, acciones permitidas, duración máxima y revocación. |
| DEC-T09 | Identidad e integraciones de comunicación | HU-ACC-07/09, HU-USR-01 | Método de autenticación y verificación, canal de entrega y recuperación, manejo de indisponibilidad y elección de proveedor si corresponde. |

### Decisiones por historia

| Historia | Prioridad | Decisión pendiente |
|---|---|---|
| HU-ACC-04 | Alta | Eventos de denegación que se auditarán y datos que se conservarán. |
| HU-ACC-05 | Media | Guardado, recuperación o descarte de borradores y salida con pagos en curso. |
| HU-ACC-07 | Alta | Identificador, verificación y requisitos de alta de la cuenta. |
| HU-ACC-09 | Media | Medio de recuperación, vigencia de la solicitud y efecto sobre sesiones anteriores. |
| HU-ACC-10 | Media | Tratamiento de borradores, ventas y pagos en curso al cambiar la función. |
| HU-ACC-11 | Media | Vigencia y revocación de sesiones. |
| HU-ORG-08 | Alta | Baja definitiva de cajas y conservación de su historial. |
| HU-ORG-09 | Media | Precedencia entre parámetros de organización, marca y sucursal cuando se superponen. |
| HU-ORG-10 | Media | Cantidad de responsables simultáneos y tratamiento de la asignación anterior. |
| HU-ORG-11 | Baja | Autoridad, vigencia y alcance para delegar la creación de sucursales. |
| HU-ORG-12 | Baja | Parámetros editables y responsables de otorgar o revocar la facultad. |
| HU-ORG-13 | Baja | Autoridad, vigencia y alcance para delegar la creación de marcas. |
| HU-USR-01 | Alta | Canal, verificación y reenvío de la invitación. |
| HU-USR-07 | Media | Facultades para asignar y completar tareas operativas. |
| HU-USR-08 | Media | Regla de traspaso y conflictos de planificación. |
| HU-INV-03 | Alta | Fuente externa, cobertura de catálogo y tratamiento de resultados incompletos. |
| HU-INV-07 | Alta | Cuándo una merma exige autorización y cómo tratar cantidades insuficientes. |
| HU-INV-08 | Media | Selección de lote para salidas y umbrales de vencimiento. |
| HU-INV-10 | Alta | Reserva de unidades y alcance permitido de origen y destino. |
| HU-INV-12 | Alta | Quién puede resolver faltantes, pérdidas y daños en tránsito y qué movimiento genera. |
| HU-INV-14 | Media | Facultad limitada sobre reportes de sucursal y datos que quedan visibles para Inventario. |
| HU-INV-15 | Media | Registro y tratamiento de productos o cantidades discrepantes por línea y lote. |
| HU-COM-01 | Alta | Campos obligatorios, ámbito de la ficha, identificador o combinación para detectar coincidencias y tratamiento de una coincidencia. |
| HU-COM-04 | Media | Límites y responsables para aprobar o escalar una compra. |
| HU-COM-05 | Alta | Tratamiento de la documentación de recepción y criterios de conformidad. |
| HU-COM-06 | Alta | Resolución de unidades rechazadas, faltantes o pendientes de reposición. |
| HU-POS-02 | Alta | Fuente y momento de fijación del precio, tratamiento de cambios entre carrito y cobro y reglas de redondeo aplicables. Las excepciones de stock se resuelven en HU-POS-08. |
| HU-POS-04 | Alta | Confirmaciones del proveedor y tratamiento de intentos con resultado incierto. |
| HU-POS-05 | Alta | Verificación de transferencias y tratamiento de componentes ya recibidos al cancelar. |
| HU-POS-06 | Media | Límites de descuento y reenvío tras un cambio del carrito. |
| HU-POS-08 | Media | Si se admiten excepciones de stock y bajo qué condiciones. |
| HU-POS-09 | Alta | Cancelación y conciliación de una venta con un intento de cobro iniciado. |
| HU-POS-15 | Media | Modalidad de emisión, reintentos y estados documentales. |
| HU-DEV-02 | Alta | Autoridad, límites y escalamiento de devoluciones. |
| HU-DEV-05 | Alta | Matriz de elegibilidad por estado de venta, pago y documento: ventana, autoridad y cuándo exige HU-DEV-07. Para cada caso, definir si procede reversa o reintegro, qué movimientos de stock corresponden y cómo se tramita la corrección tributaria. |
| HU-DEV-07 | Media | Autoridad, vigencia y condiciones para autorizar anulaciones. |
| HU-CAJ-01 | Alta | Condiciones de apertura supervisada y turno habilitado. |
| HU-CAJ-04 | Alta | Casos en que un cierre sin diferencia exige aprobación del Supervisor. |
| HU-CAJ-05 | Alta | Quién resuelve el descuadre y en qué condiciones procede cerrar con observaciones. |
| HU-CAJ-08 | Media | Evidencia de rechazo o aprobación y responsable de la conciliación. |
| HU-CAJ-09 | Media | Cuándo se permite entregar un turno con incidencias y qué pendientes conserva. |
| HU-CAJ-10 | Alta | Cuándo exige autorización el cierre y cómo se gestionan descuadres. |
| HU-CAJ-11 | Media | Autoridad y condiciones para resolver el cierre supervisado, incluida la vigencia del arqueo si el turno cambia antes de resolver. |
| HU-FIA-03 | Alta | Ámbito, medios habilitados y validación del abono. |
| HU-FIA-05 | Media | Límites por cliente y alcance de aprobaciones extraordinarias. |
| HU-FIA-06 | Media | Criterio de antigüedad y condiciones de contacto con clientes. |
| HU-REP-02 | Alta | Facultad limitada de consolidación de marca para Administración de Sucursal. |
| HU-REP-03 | Alta | Facultad limitada de consolidación de organización para Administración General. |
| HU-REP-04 | Media | Fórmula de margen, costo de referencia y fecha de valoración, período de imputación de correcciones y tratamiento del resultado si faltan costos. |
| HU-AUT-03 | Media | Visibilidad y rol decisor por tipo de solicitud. |
| HU-AUT-04 | Media | Orden y responsables de escalamiento por tipo y alcance. |
| HU-AUT-06 | Media | Evidencia de cierre y autoridad para resolver o escalar. |
| HU-AUT-07 | Media | Inicio, duración y revocación de la autorización. |
| HU-CFG-01 | Alta | Medios y proveedores habilitados, y tratamiento de su indisponibilidad. |
| HU-CFG-02 | Alta | Modalidad de emisión, habilitación por contribuyente y gestión de correcciones. |
| HU-SUP-03 | Media | Aprobador, vigencia máxima, recursos y facultades de soporte, y revocación. |

## Requisitos no funcionales y reglas transversales

Las reglas respaldadas se comprueban en los incrementos que contienen el comportamiento correspondiente. Los objetivos propuestos quedan pendientes de una decisión de calidad y de un método de verificación.

| ID | Requisito | Estado | Criterio o decisión pendiente |
|---|---|---|---|
| NFR-01 | Aislamiento entre organizaciones | Regla de producto respaldada | Sin asignación o permiso para B, no se puede leer, editar ni exportar sus datos, ni desde la interfaz ni por acceso directo al servicio. Ver PRUEBA-TRV-06. |
| NFR-02 | Idempotencia en dinero y stock | Regla de producto respaldada | Reenviar la confirmación de la misma operación no duplica venta, cobro ni movimiento. Ver PRUEBA-TRV-01/02/05. |
| NFR-03 | Trazabilidad de excepciones | Regla de producto respaldada | La decisión y la ejecución quedan vinculadas a la operación, actor, fecha y motivo. Se conserva el cambio anterior y posterior cuando el flujo modifica un valor. Ver HU-INV-18, HU-AUT-02 y HU-SUP-03. |
| NFR-04 | Integridad de las operaciones | Regla de producto respaldada | Un rechazo no confirma ni duplica efectos locales de la operación. Si un servicio externo ya confirmó un efecto, se conserva su referencia y se muestra el estado pendiente de conciliación que corresponda. Ver HU-POS-05, HU-CAJ-08 y HU-FIA-02. |
| NFR-05 | Desempeño percibido | Objetivo propuesto, pendiente de validación | Evaluar las referencias de 300 ms por acción de POS y 2 s por filtro con 10.000 ventas como hipótesis de medición. Acordar acciones, percentil, volumen, concurrencia, dispositivo, red, entorno y si se incluye el tiempo de los proveedores. |
| NFR-06 | Accesibilidad | Objetivo propuesto, pendiente de validación | Operación por teclado en flujos principales y conformidad de accesibilidad. Acordar versión y nivel de WCAG, alcance y pruebas de verificación. |
| NFR-07 | Privacidad de datos personales | Regla de producto respaldada | Se solicitan los datos necesarios para la operación y solo se muestran a roles autorizados. Los fallos de ingreso y recuperación no revelan la existencia de cuentas. Ver HU-FIA-01 y HU-ACC-08/09. |
| NFR-08 | Sesión y revocación | Regla de producto respaldada | Tras revocar la asignación, el siguiente intento de acceso o acción con esa asignación se deniega, incluso con sesión abierta. Ver HU-USR-10 y HU-ACC-11. |
| NFR-09 | Operación móvil | Objetivo propuesto, pendiente de validación | Consulta y registro de turnos utilizables en móvil. Confirmar resoluciones y flujos de prueba. 390 px es una referencia de prueba del prototipo. |
| NFR-10 | Identificación del entorno y confirmación de efectos | Regla de producto respaldada | En entornos de evaluación, los datos y efectos ficticios se identifican como tales. En operación, un cobro o una emisión solo figura confirmado con la evidencia correspondiente. Ver HU-POS-04, HU-POS-15 y HU-CFG-02. |

### Regla transversal

#### REGLA-SUP-04 · Superadmin no puede operar POS de clientes

**Escenarios de verificación**

VER-01 — Bloquear el Punto de Venta para el Blueprint Admin

Dado que la sesión corresponde al Blueprint Admin de blueprint,

Cuando intenta acceder a POS o confirmar una venta de un comercio, incluso desde un enlace directo,

Entonces se deniega la operación y Administración de Blueprint sigue disponible.

VER-02 — Restringir el permiso excepcional de diagnóstico

Dado que existe un permiso excepcional de diagnóstico,

Cuando el Blueprint Admin intenta usarlo para vender o ajustar inventario,

Entonces se rechaza la acción y los saldos comerciales se conservan.
## Verificación del incremento

Las pruebas de integración comprueban que un mismo hecho queda consistente en todos los módulos. No son historias de usuario: se ejecutan sobre los Incrementos que habilitan las historias de los cortes correspondientes.

#### PRUEBA-TRV-01 · Venta afecta inventario y reportes sin duplicación

**Escenarios de verificación**

ESC-01 — Comprobar una venta confirmada sin duplicados

Dado que el local tiene 8 unidades y se confirma una venta en efectivo de 1 unidad a $1.000,

Cuando se consultan venta, caja, inventario y reporte después de reenviar la confirmación,

Entonces existe una venta por $1.000, un cobro en la caja, 7 unidades y una sola imputación de $1.000 en el reporte para esa sucursal y fecha.

ESC-02 — Comprobar el rechazo antes del cobro

Dado que se rechaza la operación antes del cobro,

Cuando se consultan los mismos registros,

Entonces no hay venta confirmada, cobro ni descuento de stock.

#### PRUEBA-TRV-02 · Compra y recepción impactan stock y pendientes

**Escenarios de verificación**

ESC-01 — Conciliar dos recepciones de una orden

Dado que la orden solicita 10 unidades y el stock inicial es conocido,

Cuando se reciben 6 y luego las 4 restantes,

Entonces el stock aumenta primero 6 y después 4, y la orden pasa de parcial a completa conservando las dos recepciones con actor y fecha.

ESC-02 — Mantener los pendientes tras un reenvío

Dado que todavía faltan unidades o se repite la primera confirmación,

Cuando se consulta la orden y el stock,

Entonces se conserva el pendiente real y la recepción no vuelve a sumar unidades.

#### PRUEBA-TRV-03 · Transferencia conserva unidades entre ubicaciones

**Escenarios de verificación**

ESC-01 — Conciliar las unidades de un traslado

Dado que origen despacha 5 unidades y destino recibe 4,

Cuando se comparan movimientos y saldos de origen, destino y tránsito,

Entonces origen registra una salida de 5, destino una entrada de 4 y 1 queda pendiente de resolución con la misma referencia.

ESC-02 — Revisar los saldos tras reenviar la recepción

Dado que se reenvía la recepción de 4,

Cuando se consultan los tres saldos,

Entonces se conservan los mismos movimientos y la unidad pendiente.

#### PRUEBA-TRV-04 · Fiado, abono y reportes distinguen ventas de cobros

**Escenarios de verificación**

ESC-01 — Distinguir la venta a fiado del abono

Dado que se confirma una venta a fiado por $10.000 y luego un abono en efectivo por $4.000,

Cuando se consultan el libro del cliente, el turno y los reportes,

Entonces la deuda queda en $6.000, el turno recibe $4.000, el reporte muestra $10.000 en ventas y $4.000 en cobros, sin registrar una segunda venta.

#### PRUEBA-TRV-05 · Devolución parcial conserva integridad de todos los módulos

**Escenarios de verificación**

ESC-01 — Cuadrar una devolución parcial

Dado que una venta de dos unidades a $1.000 queda registrada y en un día posterior se devuelve una unidad apta,

Cuando se revisan venta, reintegro, existencias y reporte,

Entonces la venta original y ambas unidades siguen en el historial, se reintegran $1.000 una vez, el stock vendible aumenta 1 y el ajuste se reporta en su fecha.

ESC-02 — Evitar repetir un reintegro

Dado que la confirmación de devolución ya fue procesada,

Cuando se reenvía,

Entonces no se agrega un segundo reintegro ni se devuelve otra unidad.

#### PRUEBA-TRV-06 · Separación de datos entre organizaciones

**Escenarios de verificación**

ESC-01 — Proteger los datos de otra organización

Dado que dos organizaciones tienen registros de venta, inventario y clientes y una persona solo está asignada a A,

Cuando intenta leer, editar o exportar datos de B usando sus identificadores,

Entonces el servicio deniega el acceso sin devolver datos personales o saldos, y los registros de ambas organizaciones conservan su estado.

#### PRUEBA-TRV-07 · Consistencia de filtros y estados vacíos

**Escenarios de verificación**

ESC-01 — Consultar períodos y sucursales con y sin datos

Dado que el período de A tiene datos, otro período de A no tiene ventas y B tiene otros importes,

Cuando se alternan los filtros de período y sucursal autorizada,

Entonces cada total y listado coincide con su filtro en fechas y CLP, el período vacío muestra $0 y conserva opciones para cambiar filtros.


## Definition of Ready y Definition of Done

### Definition of Ready

Una historia puede entrar a un Sprint cuando cumple todo lo siguiente:

- [ ] Tiene rol concreto, capacidad y beneficio.
- [ ] Sus criterios de aceptación están numerados, son verificables e incluyen su caso negativo.
- [ ] Sus bloqueos están terminados o se terminarán antes dentro del mismo Sprint.
- [ ] No tiene una decisión abierta pendiente.
- [ ] Los datos de prueba están definidos (montos en CLP, cantidades y contexto).
- [ ] Una persona ajena al equipo puede verificar cada criterio.

### Definition of Done

Un Incremento está terminado cuando cumple todo lo siguiente:

- [ ] Todos los criterios de aceptación de las historias seleccionadas se cumplen y se verifican.
- [ ] Las rutas negativas bloquean la operación sin cambios parciales.
- [ ] Los módulos relacionados (caja, stock, clientes, reportes) quedan consistentes.
- [ ] Se verifican las reglas transversales y los requisitos de calidad aplicables que el equipo y el Product Owner hayan acordado para el incremento. Los objetivos pendientes se refinan antes de usarlos para evaluar el incremento.
- [ ] Existe prueba automatizada o evidencia manual registrada.
- [ ] Los textos de interfaz están en español claro y el estado de las operaciones se comunica según la evidencia disponible. En entornos de evaluación se identifican los efectos ficticios.
- [ ] La historia no amplió permisos ni alcance sin una decisión explícita.

## Planificación para prototipado

Los **7 sprints propuestos de diseño** están descritos en [PLAN_COMPLETO_SPRINTS_BLUEPRINT.md](PLAN_COMPLETO_SPRINTS_BLUEPRINT.md). Cada sprint produce un conjunto de pantallas navegables, estados de interfaz y evidencia de revisión, no un incremento de software desplegado. Las historias restantes permanecen en el Product Backlog para implementación futura.

## Trazabilidad con diagramas macro

Se reemplaza la trazabilidad mediante viajes de usuario como entregable independiente. Los diagramas macro organizan las rutas de navegación y las historias especifican capacidades y criterios.

| Épica / ID | Diagrama(s) de referencia |
|---|---|
| HU-ACC | 00 — Acceso general |
| HU-ORG | 03 — Organización; 05 — Marca; 07 — Sucursal |
| HU-USR | 01, 03, 05, 07 — administración por alcance |
| HU-INV | 10 — Inventory Operator; 06 — gestión especializada de Marca |
| HU-COM | 11 — Purchasing Operator |
| HU-POS | 09 — Sales Operator |
| HU-DEV | 09 — Sales Operator; 12 — Cash Supervisor |
| HU-CAJ | 09 — Sales Operator; 12 — Cash Supervisor |
| HU-FIA | 09 — Sales Operator; 13 — Customer Service Operator (solo consulta) |
| HU-AUT | 01, 03, 05, 07, 12 — aprobación según permisos |
| HU-REP | 04, 05, 06, 07 — vistas por alcance |
| HU-CAL | 07, 08 — actividades locales |
| HU-CFG | 01, 03, 05, 07 — configuración según alcance |
| HU-SUP | 01, 02 — Blueprint |
| HU-BLP, HU-BRD, HU-BRH, HU-OPS | 01–13 — nuevas historias transversales y perfiles |

**Estado de diagramas:** `DiagramasAjustados.drawio` (14 páginas, aportado por el usuario el 22-12-2026) está disponible en la conversación, pero no se ha sincronizado aún con GitHub. El enlace anterior apunta al archivo histórico `diagramas/DiagramasActualizados.drawio` (8 páginas), que NO sustituye a la versión ajustada.

## Changelog

- **v4.0 — 22 de diciembre de 2026.** Normalización de roles para Blueprint → Organización → Marca → Sucursal, conservación de Brand Owner, perfiles operativos de almacenes, distinción explícita Figma/implementación, ocho historias complementarias, trazabilidad por 14 diagramas macro y plan de siete sprints visuales. Los criterios de aceptación técnicos originales permanecen como expectativas futuras.



- **v3.3 — 17 de diciembre de 2026.** Se renombran las prioridades Must/Should/Could a Alta/Media/Baja sin cambiar la asignación de ninguna historia ni el alcance del backlog.
- **v3.2 — 17 de diciembre de 2026.** Revisión de dependencias de las 125 historias, alcance de producción, criterios ambiguos y requisitos transversales. Se separan cajas y bodegas a partir de HU-ORG-08 y se conserva el viaje de origen en ambas. El backlog queda en 134 historias.
- **v3.1 — 17 de diciembre de 2026.** Reestructuración Scrum: Product Goal, personas, glosario, decisiones agrupadas, requisitos no funcionales, Definition of Ready y Done, cortes verticales y planificación sin estimación. Se retiraron las referencias a nodos y páginas de diagramas; cada historia declara bloqueos y relaciones mediante IDs; la trazabilidad con viajes quedó al final. Sin cambios de alcance ni de criterios de negocio.
- **v3.0 — 17 de diciembre de 2026.** 125 historias de producto en formato «Como, quiero, para», criterios «Dado, cuando, entonces», regla transversal y pruebas de integración.
- **v2.1 — 17 de diciembre de 2026.** Redacción orientada al producto completo.
- **v2.0 — 17 de diciembre de 2026.** Product Backlog refinado inicial desde los viajes de usuario.

## Fuentes

- Reporte de Almacenes (última versión PDF accesible en el contexto: v11; posteriores cambios informados por el usuario).
- Reglas de negocio del blueprint (PDF accesible; RN-USR-09 es una propuesta incorporada en conversación).
- [Diagramas ajustados](diagramas/DiagramasActualizados.drawio) (14 páginas recibidas el 22-12-2026).
- [Plan de sprints de prototipado](PLAN_COMPLETO_SPRINTS_BLUEPRINT.md).
- [Scrum Guide 2020](https://scrumguides.org/scrum-guide.html).

**Nota de revisión:** los criterios de aceptación existentes que mencionan sistemas reales siguen describiendo el comportamiento esperado del producto futuro y no son pruebas implementadas en Figma.
