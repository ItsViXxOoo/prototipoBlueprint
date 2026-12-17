# Historias de usuario — Blueprint de Almacenes

> **Product Backlog de producto · versión 3.2 · 17 de diciembre de 2026.**
> 126 historias planificadas. El backlog describe el producto completo de Blueprint de Almacenes y propone su orden de entrega.

## Contenido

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
- [Trazabilidad de viajes](#trazabilidad-de-viajes)
- [Changelog](#changelog)
- [Fuentes](#fuentes)

## Product Goal y alcance

**Product Goal.** Que un almacén de barrio en Chile pueda operar su negocio completo —ventas, caja, inventario, compras, clientes y reportes— desde un mismo lugar, con alcance por sucursal y trazabilidad de cada excepción, para que sus responsables decidan con datos confiables sin depender de planillas paralelas.

**Qué incluye.** Las 126 historias de las 14 épicas, la regla transversal del Superadministrador y las pruebas de integración. El producto contempla autenticación y gestión de identidades reales, cobros reales por los medios habilitados, emisión tributaria y seguimiento de sus documentos con la modalidad que corresponda al contribuyente, invitaciones y recuperación de acceso, y las integraciones de catálogo y otros servicios que se aprueben.

**Entrega por incrementos.** La elección de proveedores, la modalidad de integración con el SII, la habilitación por contribuyente, los canales de identidad y los criterios de conciliación se refinan antes de comprometer el incremento que los necesita. El prototipo documenta el avance de la demostración. El alcance de producción se define en este backlog.

**Fuera de esta versión.** Estimación, asignación de Sprints y responsables. El equipo dimensiona cada historia al seleccionarla para un Sprint.

## Personas y roles

| Rol | Objetivo principal | Ámbito típico |
|---|---|---|
| Propietario | Responder por el negocio completo y delegar acceso | Organización, marcas y sucursales |
| Administrador General | Operar y supervisar las marcas asignadas | Marcas asignadas y sus sucursales |
| Administrador de Sucursal | Coordinar la operación diaria de sus locales | Sucursales asignadas |
| Supervisor de Caja | Supervisar turnos, cajas, incidencias y autorizaciones | Cajas y sucursales asignadas |
| Cajero | Vender, cobrar y cerrar turno | Caja y turno habilitados |
| Encargado de Inventario | Mantener el stock confiable y abastecer | Bodegas y sucursales asignadas |
| Superadministrador | Operar la plataforma y dar soporte acotado | Plataforma; sin operación comercial |

## Glosario

| Término | Definición |
|---|---|
| Organización | Negocio propietario del conjunto de marcas y sucursales. |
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
- **Criterios de aceptación (CA):** numerados. Cada uno usa DADO (condición inicial), CUANDO (acción) y ENTONCES (resultado comprobable). Los casos de rechazo, límite y reintento usan el mismo formato.
- **Bloqueada por:** historia cuya capacidad debe estar disponible para completar esta. La capacidad puede entregarse primero dentro del mismo Sprint si el equipo puede completar ambas. **Relacionada con:** comparte datos, un flujo o una condición de política. Un guion indica que no hay historias en ese campo.
- **Decisión abierta:** la historia se planifica, pero no está lista para un Sprint mientras su política no se resuelva. Todas están agrupadas en [Decisiones de producto pendientes](#decisiones-de-producto-pendientes).
- **Prioridad:** Must (sin ella el producto no se puede operar), Should (completa la experiencia), Could (mejora acotada).
- **Sin estimar todavía:** el dimensionamiento se realiza al seleccionar historias para un Sprint.
- Los viajes de origen se identifican en la [trazabilidad de viajes](#trazabilidad-de-viajes); allí se puede seguir la referencia a diagramas y al informe.

## Orden del backlog

El orden es una propuesta basada en valor operativo, riesgo y dependencias. Los cortes orientan la conversación del equipo; no fijan Sprints.

| Orden | Resultado verificable | Valor | Riesgo si falta | Historias que abren el trabajo |
|---|---|---|---|---|
| 1 | Una persona autenticada entra al espacio de trabajo permitido y queda fuera del ámbito ajeno, incluso por acceso directo. | Base de confianza | No hay control de acceso | `HU-ACC-08` → `HU-ACC-01/02/03/04`, con `HU-USR-10` para verificar la revocación de una asignación existente. |
| 2 | Un Propietario registra el contribuyente y abre una sucursal con su identidad legal y catálogo inicial. | Operación habilitada | No existen locales para operar | `HU-ORG-04/03` → `HU-INV-01/03` y configuración de cajas en `HU-ORG-08`. |
| 3 | Un Cajero abre un turno, cobra una venta en efectivo y puede cuadrar el dinero con la venta y la salida de stock. | Primer ingreso real | No hay ventas ni caja | `HU-CAJ-01` → `HU-POS-01/02/03` → `HU-CAJ-04/05`, con `PRUEBA-TRV-01`. Si la política exige cierre supervisado, se incorpora HU-CAJ-10 → HU-CAJ-11 en este corte. |
| 4 | El comercio puede reponer existencias y rastrear recepciones, diferencias y ajustes. | Stock confiable | Quiebres y descuadres silenciosos | `HU-COM-03/04/05/06`, `HU-INV-05/06/18`, con HU-AUT-01 → HU-AUT-02 → HU-AUT-07 para el ajuste, y `HU-INV-10/11/12`, con `PRUEBA-TRV-02/03`. |
| 5 | La venta puede confirmarse por otros medios, acreditar deuda cuando corresponda y dar seguimiento al documento. | Cobertura de cobro | Ventas limitadas a efectivo | `HU-POS-04/05/07/10/15`, `HU-CAJ-08`, `HU-FIA-02/03` y `HU-CFG-01/02`, con `PRUEBA-TRV-04`. |
| 6 | Los responsables pueden resolver excepciones, corregir ventas, consultar resultados y dar soporte con alcance controlado. | Control y mejora | Excepciones sin trazabilidad | `HU-AUT-05`, `HU-CAJ-10/11`, `HU-DEV-02/03/04`, HU-DEV-05 con HU-DEV-07 si aplica autorización, `HU-REP-02/03` y `HU-SUP-03`, con `PRUEBA-TRV-05/06`. |

### Decisiones de alcance

- **POS del Supervisor.** El Supervisor puede registrar ventas en una de sus cajas asignadas con un turno habilitado; su identidad y función quedan registradas en la venta.
- **Edición de sucursales.** El Administrador General puede administrar las sucursales de las marcas asignadas. Administrar la marca como entidad y los datos tributarios requiere una facultad limitada.
- **Consulta y acceso limitado.** Cajero y Supervisor pueden consultar su calendario. Consolidar una marca como Administrador de Sucursal o una organización como Administrador General requiere una facultad definida y concedida.
- **Inicio por identidad.** Una persona autenticada elige entre las funciones y ámbitos que tiene asignados; su destino inicial depende de la combinación vigente.

## Catálogo de historias

Cada épica presenta su objetivo y una tabla de sus historias; a continuación se detalla cada tarjeta. Las prioridades son Must, Should y Could; las historias están sin estimar todavía.

### Acceso, identidad y contextos

Que cada persona entre con su identidad, elija una función y un ámbito autorizados y quede protegida frente a accesos indebidos.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-ACC-01 | Elegir función y ámbito al iniciar sesión | Must | No |
| HU-ACC-02 | Ingreso directo al módulo principal del rol | Must | No |
| HU-ACC-03 | Cambio de organización, marca o sucursal | Must | No |
| HU-ACC-04 | Acceso restringido a recursos fuera del ámbito | Must | Sí |
| HU-ACC-05 | Salida segura con operaciones pendientes | Should | Sí |
| HU-ACC-06 | Cuenta sin asignaciones, desactivada o suspendida | Must | No |
| HU-ACC-07 | Registro de cuenta del propietario | Must | Sí |
| HU-ACC-08 | Inicio de sesión por credenciales | Must | No |
| HU-ACC-09 | Recuperación de acceso | Should | Sí |
| HU-ACC-10 | Cambio de rol activo de una misma persona | Should | Sí |
| HU-ACC-11 | Reanudar una sesión vigente con permisos actuales | Should | Sí |

#### HU-ACC-01 · Elegir función y ámbito al iniciar sesión
**Épica:** Acceso, identidad y contextos · **Prioridad:** Must

**Como** persona autenticada con varias funciones o ámbitos asignados, **quiero** elegir con cuál empezar, **para** trabajar desde el inicio en el negocio y la función correctos.

**Criterios de aceptación**

- CA-01 — **DADO** que la persona inició sesión y tiene dos combinaciones vigentes de función y ámbito,\
  **CUANDO** elige una combinación de la lista,\
  **ENTONCES** el sistema muestra la función y el ámbito activos y abre el inicio correspondiente.
- CA-02 — **DADO** que una de las asignaciones se revoca después de cargar la lista,\
  **CUANDO** la persona intenta seleccionarla,\
  **ENTONCES** el sistema deniega esa selección y actualiza las opciones con las asignaciones vigentes.
- CA-03 — **DADO** que el único contexto posible ya está identificado,\
  **CUANDO** la persona termina de autenticarse,\
  **ENTONCES** el sistema abre su inicio sin pedir otra selección.

**Bloqueada por:** HU-ACC-08
**Relacionada con:** —

#### HU-ACC-02 · Ingreso directo al módulo principal del rol
**Épica:** Acceso, identidad y contextos · **Prioridad:** Must

**Como** persona con una función asignada, **quiero** llegar directamente a mi espacio de trabajo, **para** comenzar mis tareas sin recorrer niveles organizacionales innecesarios.

**Criterios de aceptación**

- CA-01 — **DADO** que cada persona autenticada tiene una única función y ámbito aplicables,\
  **CUANDO** abre su espacio de trabajo,\
  **ENTONCES** Cajero abre POS, Supervisor abre Caja y Turnos, Inventario abre Productos e Inventario, Administrador de Sucursal abre su resumen, Administrador General abre el de marca, Propietario abre el de organización y Superadministrador abre Administración de Plataforma.
- CA-02 — **DADO** que una persona de operación carece de un ámbito vigente,\
  **CUANDO** intenta entrar,\
  **ENTONCES** se indica la restricción y no se cargan datos comerciales.

**Bloqueada por:** HU-ACC-08
**Relacionada con:** HU-ACC-01, HU-ACC-03

#### HU-ACC-03 · Cambio de organización, marca o sucursal
**Épica:** Acceso, identidad y contextos · **Prioridad:** Must

**Como** persona con varios establecimientos asignados, **quiero** cambiar entre establecimientos autorizados, **para** trabajar con los datos del negocio correcto.

**Criterios de aceptación**

- CA-01 — **DADO** que Inventario tiene acceso a A y B y un mismo producto tiene 8 unidades en A y 20 en B,\
  **CUANDO** cambia de A a B y vuelve a A,\
  **ENTONCES** cada vista identifica su sucursal y muestra primero 20 y después 8 sin mezclar saldos o permisos.
- CA-02 — **DADO** que la persona tiene una venta o formulario pendiente en A,\
  **CUANDO** intenta cambiar a B y cancela la advertencia,\
  **ENTONCES** conserva A y los datos sin guardar.
- CA-03 — **DADO** que C no pertenece al ámbito permitido,\
  **CUANDO** la persona intenta seleccionarla directamente,\
  **ENTONCES** la operación se rechaza y el contexto autorizado anterior se conserva.

**Bloqueada por:** HU-ACC-08
**Relacionada con:** HU-ACC-01, HU-ACC-02, HU-ACC-04, HU-ACC-05, HU-ACC-10, HU-ORG-06

#### HU-ACC-04 · Acceso restringido a recursos fuera del ámbito
**Épica:** Acceso, identidad y contextos · **Prioridad:** Must · **Decisión abierta:** sí

**Como** persona con una asignación vigente, **quiero** recibir una restricción clara cuando no tengo acceso, **para** proteger la información y regresar a una pantalla permitida.

**Criterios de aceptación**

- CA-01 — **DADO** que una persona no tiene acceso a una entidad,\
  **CUANDO** solicita sus datos o una modificación por enlace directo o por el servicio,\
  **ENTONCES** la operación se deniega sin devolver datos ni modificar registros y la interfaz permite volver a un destino autorizado.
- CA-02 — **DADO** que la persona solo puede consultar un módulo,\
  **CUANDO** intenta editar un registro,\
  **ENTONCES** se deniega la escritura y el registro conserva su versión.
- CA-03 — **DADO** que la política de auditoría exige registrar accesos denegados,\
  **CUANDO** se rechaza un acceso,\
  **ENTONCES** la bitácora muestra persona, recurso solicitado, fecha y resultado.

**Bloqueada por:** HU-ACC-08
**Relacionada con:** HU-ACC-03, HU-USR-06

#### HU-ACC-05 · Salida segura con operaciones pendientes
**Épica:** Acceso, identidad y contextos · **Prioridad:** Should · **Decisión abierta:** sí

**Como** persona que tiene una tarea abierta, **quiero** recibir una advertencia antes de abandonarla, **para** evitar perder cambios sin decidirlo.

**Criterios de aceptación**

- CA-01 — **DADO** que hay cambios sin guardar,\
  **CUANDO** la persona inicia la salida y luego cancela,\
  **ENTONCES** se conserva la sesión, el ámbito y lo que escribió.
- CA-02 — **DADO** que hay una operación incompleta y existe una política vigente de borradores,\
  **CUANDO** la persona confirma la salida tras leer el efecto indicado,\
  **ENTONCES** la sesión deja de dar acceso y la tarea se conserva o descarta según esa política sin marcarla como completada.

**Bloqueada por:** HU-ACC-08
**Relacionada con:** HU-ACC-01, HU-ACC-03, HU-ACC-10, HU-POS-09

#### HU-ACC-06 · Cuenta sin asignaciones, desactivada o suspendida
**Épica:** Acceso, identidad y contextos · **Prioridad:** Must

**Como** persona cuya cuenta o asignación no permite entrar, **quiero** conocer el motivo, **para** obtener una vía segura de recuperar el acceso.

**Criterios de aceptación**

- CA-01 — **DADO** que la persona verificó su identidad pero no tiene asignaciones activas,\
  **CUANDO** intenta entrar,\
  **ENTONCES** se informa que necesita una asignación y no se cargan datos comerciales.
- CA-02 — **DADO** que la persona está desactivada o su organización está suspendida,\
  **CUANDO** intenta operar en el ámbito afectado, incluso desde una sesión abierta,\
  **ENTONCES** se deniega la operación y se comunica la causa aplicable sin exponer datos de otros negocios.
- CA-03 — **DADO** que una autoridad competente reactiva la persona u organización,\
  **CUANDO** la persona intenta ingresar de nuevo,\
  **ENTONCES** solo accede a asignaciones aún vigentes y se conservan las operaciones históricas.

**Bloqueada por:** HU-ACC-08
**Relacionada con:** HU-ACC-11, HU-USR-10, HU-USR-11

#### HU-ACC-07 · Registro de cuenta del propietario
**Épica:** Acceso, identidad y contextos · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Propietario, **quiero** registrar y verificar mi cuenta, **para** identificarme y continuar a la configuración inicial del almacén.

**Criterios de aceptación**

- CA-01 — **DADO** que el Propietario usa un identificador nuevo y cumple la verificación exigida,\
  **CUANDO** completa el registro,\
  **ENTONCES** puede ingresar con su propia cuenta y continuar a la configuración inicial, sin adquirir acceso a negocios existentes.
- CA-02 — **DADO** que el identificador no puede usarse para otra cuenta,\
  **CUANDO** envía el registro,\
  **ENTONCES** no se crea una cuenta duplicada y el mensaje orienta a ingreso o recuperación sin divulgar información sensible.
- CA-03 — **DADO** que la verificación está pendiente,\
  **CUANDO** intenta comenzar la administración comercial,\
  **ENTONCES** la cuenta queda pendiente y no obtiene acceso operativo.

**Bloqueada por:** —
**Relacionada con:** HU-ACC-08, HU-ACC-09, HU-ORG-01, HU-USR-01

#### HU-ACC-08 · Inicio de sesión por credenciales
**Épica:** Acceso, identidad y contextos · **Prioridad:** Must

**Como** persona con una cuenta en la plataforma, **quiero** iniciar sesión con mis credenciales, **para** identificarme y acceder a mis asignaciones vigentes.

**Criterios de aceptación**

- CA-01 — **DADO** que la cuenta está activa y las credenciales son válidas,\
  **CUANDO** la persona inicia sesión,\
  **ENTONCES** la sesión se vincula a su identidad y se cargan solo funciones y ámbitos vigentes.
- CA-02 — **DADO** que se prueba un identificador desconocido y otro existente con contraseña incorrecta,\
  **CUANDO** se pide iniciar sesión en cada caso,\
  **ENTONCES** ambos intentos quedan sin sesión y reciben un error que no revela cuál cuenta existe ni devuelve la contraseña.
- CA-03 — **DADO** que dos personas tienen el mismo rol en diferentes sucursales,\
  **CUANDO** inician sesión por separado,\
  **ENTONCES** cada una obtiene solo sus asignaciones.

**Bloqueada por:** —
**Relacionada con:** HU-ACC-07

#### HU-ACC-09 · Recuperación de acceso
**Épica:** Acceso, identidad y contextos · **Prioridad:** Should · **Decisión abierta:** sí

**Como** persona que olvidó su contraseña, **quiero** recuperar el acceso a mi cuenta, **para** volver a usar la plataforma.

**Criterios de aceptación**

- CA-01 — **DADO** que la persona completa el mecanismo de recuperación válido dentro de su vigencia,\
  **CUANDO** establece una nueva credencial,\
  **ENTONCES** puede entrar con la nueva y la anterior deja de autenticar.
- CA-02 — **DADO** que el enlace ya se usó o expiró,\
  **CUANDO** intenta restablecer la contraseña con él,\
  **ENTONCES** se conserva la credencial actual y se ofrece iniciar otra recuperación.
- CA-03 — **DADO** que una cuenta tiene sesiones abiertas y una política definida para recuperación,\
  **CUANDO** se completa el restablecimiento,\
  **ENTONCES** cada sesión previa se conserva o invalida según esa política, sin revelar la existencia de cuentas a terceros al solicitar recuperación.

**Bloqueada por:** HU-ACC-08
**Relacionada con:** HU-ACC-07

#### HU-ACC-10 · Cambio de rol activo de una misma persona
**Épica:** Acceso, identidad y contextos · **Prioridad:** Should · **Decisión abierta:** sí

**Como** persona con varias funciones y contextos asignados, **quiero** elegir con cuál trabajar, **para** usar un único conjunto de permisos vigente.

**Criterios de aceptación**

- CA-01 — **DADO** que una persona tiene Cajero en A e Inventario en B,\
  **CUANDO** cambia de Cajero a Inventario,\
  **ENTONCES** queda activa B con funciones de Inventario y POS de A se deniega, incluso por enlace directo.
- CA-02 — **DADO** que la función actual tiene un carrito pendiente,\
  **CUANDO** la persona inicia el cambio y cancela la advertencia,\
  **ENTONCES** el carrito y la función anterior se conservan.
- CA-03 — **DADO** que el rol solicitado no pertenece a la persona,\
  **CUANDO** intenta activarlo,\
  **ENTONCES** el sistema rechaza la selección y mantiene el contexto autorizado.

**Bloqueada por:** HU-ACC-08, HU-USR-05
**Relacionada con:** HU-ACC-01, HU-ACC-03, HU-ACC-05, HU-ACC-11

#### HU-ACC-11 · Reanudar una sesión vigente con permisos actuales
**Épica:** Acceso, identidad y contextos · **Prioridad:** Should · **Decisión abierta:** sí

**Como** persona con una sesión vigente, **quiero** reanudar mi trabajo con mis asignaciones actuales, **para** continuar desde un ámbito autorizado.

**Criterios de aceptación**

- CA-01 — **DADO** que la sesión sigue vigente y la asignación permanece activa,\
  **CUANDO** la persona vuelve a la plataforma,\
  **ENTONCES** se revalida cuenta y ámbito y puede continuar sin volver a presentar credenciales.
- CA-02 — **DADO** que la asignación anterior se revocó o ya no hay una sesión vigente,\
  **CUANDO** la persona intenta retomar su trabajo,\
  **ENTONCES** el sistema deniega el contexto anterior y ofrece ingreso u otro ámbito vigente según corresponda.

**Bloqueada por:** HU-ACC-08
**Relacionada con:** HU-ACC-06, HU-ACC-10

### Organización, marcas y sucursales

Que el Propietario y los administradores modelen el negocio en organización, marcas y sucursales con sus datos legales.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-ORG-01 | Registro inicial de almacén único y configuración mínima | Must | No |
| HU-ORG-02 | Crear marca comercial | Must | No |
| HU-ORG-03 | Crear sucursal y asociar contribuyente | Must | No |
| HU-ORG-04 | Registrar y editar Empresa/Contribuyente | Must | No |
| HU-ORG-05 | Editar y consultar marca o sucursal | Must | No |
| HU-ORG-06 | Cambiar entre vistas consolidadas y operativas | Should | No |
| HU-ORG-07 | Suspender o reactivar organización desde plataforma | Should | No |
| HU-ORG-08 | Configurar cajas de una sucursal | Must | Sí |
| HU-ORG-09 | Configurar políticas comerciales por marca o sucursal | Should | Sí |
| HU-ORG-10 | Revisar y cambiar responsable de sucursal | Should | Sí |
| HU-ORG-11 | Administración delegada: crear sucursal con permiso excepcional | Could | Sí |
| HU-ORG-12 | Configuración comercial delegada del Administrador General | Could | Sí |
| HU-ORG-13 | Crear una marca mediante delegación específica | Could | Sí |
| HU-ORG-14 | Configurar bodegas de una sucursal | Must | No |

#### HU-ORG-01 · Registro inicial de almacén único y configuración mínima
**Épica:** Organización, marcas y sucursales · **Prioridad:** Must

**Como** Propietario, **quiero** configurar mi primer almacén en un flujo simple, **para** empezar a operar sin administrar jerarquías innecesarias.

**Criterios de aceptación**

- CA-01 — **DADO** que el Propietario está autenticado y tiene los datos comerciales, dirección y contribuyente requeridos,\
  **CUANDO** confirma la configuración inicial,\
  **ENTONCES** quedan vinculados una organización, una marca y su primera sucursal, y se abre un destino autorizado sin selecciones redundantes.
- CA-02 — **DADO** que falta un dato obligatorio o el vínculo legal no es válido,\
  **CUANDO** confirma la configuración,\
  **ENTONCES** se señala el dato a corregir y no se crean entidades parciales ni se emiten documentos durante el alta.

**Bloqueada por:** HU-ACC-08
**Relacionada con:** HU-ACC-07, HU-ORG-02, HU-ORG-03, HU-ORG-04

#### HU-ORG-02 · Crear marca comercial
**Épica:** Organización, marcas y sucursales · **Prioridad:** Must

**Como** Propietario, **quiero** crear una marca comercial dentro de mi organización, **para** administrar distintas marcas sin mezclar sus datos.

**Criterios de aceptación**

- CA-01 — **DADO** que el Propietario tiene facultad en A,\
  **CUANDO** crea una marca comercial en esa organización,\
  **ENTONCES** la marca aparece en A, con identidad comercial propia, sin crear contribuyente ni asignarla automáticamente a Administradores Generales.
- CA-02 — **DADO** que la organización elegida está fuera del alcance del Propietario,\
  **CUANDO** intenta crear la marca,\
  **ENTONCES** se deniega el alta y las marcas existentes quedan intactas.
- CA-03 — **DADO** que se creó la marca y se perdió la respuesta del guardado,\
  **CUANDO** se reenvía la misma confirmación,\
  **ENTONCES** se obtiene la referencia original y no se duplica la marca.

**Bloqueada por:** —
**Relacionada con:** HU-ORG-01, HU-ORG-07

#### HU-ORG-03 · Crear sucursal y asociar contribuyente
**Épica:** Organización, marcas y sucursales · **Prioridad:** Must

**Como** Propietario, **quiero** crear una sucursal y asociar su contribuyente, **para** operar un nuevo local con responsabilidad legal identificada.

**Criterios de aceptación**

- CA-01 — **DADO** que la marca y el contribuyente pertenecen a A,\
  **CUANDO** el Propietario registra una sucursal,\
  **ENTONCES** la ficha identifica su marca, dirección e identidad legal registrada, y el local inicia sin existencias ni turnos heredados.
- CA-02 — **DADO** que el contribuyente pertenece a B,\
  **CUANDO** se envía el alta para A,\
  **ENTONCES** el sistema rechaza el vínculo y no crea una sucursal parcial.
- CA-03 — **DADO** que una persona solo tiene acceso a otro local,\
  **CUANDO** se crea la nueva sucursal,\
  **ENTONCES** su asignación conserva el ámbito original.

**Bloqueada por:** HU-ORG-02, HU-ORG-04
**Relacionada con:** —

#### HU-ORG-04 · Registrar y editar Empresa/Contribuyente
**Épica:** Organización, marcas y sucursales · **Prioridad:** Must

**Como** Propietario, **quiero** registrar y editar los datos de un contribuyente, **para** separar la identidad legal del nombre comercial.

**Criterios de aceptación**

- CA-01 — **DADO** que el Propietario administra A,\
  **CUANDO** registra un contribuyente válido y lo vincula a una sucursal de A,\
  **ENTONCES** la ficha legal y el local muestran el RUT y la razón social registrados sin crear otro nivel comercial.
- CA-02 — **DADO** que el RUT tiene formato inválido o la razón social está vacía,\
  **CUANDO** se intenta guardar,\
  **ENTONCES** se indica el campo y se conserva el registro anterior.
- CA-03 — **DADO** que el Administrador de Sucursal solo tiene consulta o el Administrador General carece de facultad legal vigente,\
  **CUANDO** intenta editar la ficha,\
  **ENTONCES** se rechaza el cambio y los documentos históricos conservan sus datos originales.

**Bloqueada por:** —
**Relacionada con:** HU-ORG-01

#### HU-ORG-05 · Editar y consultar marca o sucursal
**Épica:** Organización, marcas y sucursales · **Prioridad:** Must

**Como** Propietario o Administrador General, **quiero** actualizar los datos de las marcas o sucursales que puedo administrar, **para** mantener la información comercial de mi ámbito al día.

**Criterios de aceptación**

- CA-01 — **DADO** que el Propietario administra una marca o el Administrador General administra una sucursal de su ámbito,\
  **CUANDO** guarda un cambio permitido,\
  **ENTONCES** se actualiza solo la entidad elegida y la bitácora registra persona, fecha y cambio.
- CA-02 — **DADO** que el Propietario renombra A y existe otra marca B,\
  **CUANDO** consulta la estructura,\
  **ENTONCES** A conserva sus sucursales bajo el nuevo nombre y B mantiene los suyos.
- CA-03 — **DADO** que un Administrador General sin facultad de edición de marca o un Administrador de Sucursal fuera de su ámbito intenta guardar,\
  **CUANDO** se procesa la edición,\
  **ENTONCES** se rechaza la modificación, incluso para titularidad desde la edición común.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** HU-ORG-09, HU-ORG-12

#### HU-ORG-06 · Cambiar entre vistas consolidadas y operativas
**Épica:** Organización, marcas y sucursales · **Prioridad:** Should

**Como** Propietario, **quiero** consultar indicadores de organización, marca o sucursal, **para** distinguir el consolidado de la operación de cada local.

**Criterios de aceptación**

- CA-01 — **DADO** que el Propietario tiene dos marcas y selecciona un período,\
  **CUANDO** navega de organización a marca, luego a sucursal y vuelve,\
  **ENTONCES** cada vista identifica su ámbito, muestra solo el agregado correspondiente y conserva el período si la vista lo admite.
- CA-02 — **DADO** que otra organización registra ventas en el mismo período,\
  **CUANDO** se consulta el total consolidado,\
  **ENTONCES** sus datos no aparecen y los indicadores locales se distinguen de los consolidados.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** HU-ACC-03, HU-REP-02, HU-REP-03

#### HU-ORG-07 · Suspender o reactivar organización desde plataforma
**Épica:** Organización, marcas y sucursales · **Prioridad:** Should

**Como** superadministrador, **quiero** suspender o reactivar una organización vinculada a una cuenta, **para** administrar el servicio sin borrar sus movimientos.

**Criterios de aceptación**

- CA-01 — **DADO** que la cuenta SaaS está vinculada inequívocamente a A,\
  **CUANDO** el Superadministrador confirma la suspensión,\
  **ENTONCES** queda auditado el cambio y las sesiones nuevas y abiertas quedan impedidas de operar en A sin afectar otras organizaciones ni borrar su historial.
- CA-02 — **DADO** que la cuenta está suspendida,\
  **CUANDO** un Superadministrador autorizado confirma la reactivación,\
  **ENTONCES** se recupera el acceso que permitan las asignaciones vigentes y se conservan ventas, stock y turnos.
- CA-03 — **DADO** que el vínculo entre cuenta y organización es ambiguo,\
  **CUANDO** se intenta confirmar la suspensión,\
  **ENTONCES** el sistema requiere identificar el objetivo y no cambia estados.

**Bloqueada por:** —
**Relacionada con:** HU-ACC-06, HU-ORG-02, HU-SUP-01

#### HU-ORG-08 · Configurar cajas de una sucursal
**Épica:** Organización, marcas y sucursales · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Propietario, **quiero** configurar las cajas de mi sucursal, **para** identificar dónde opera el personal y consultar por separado sus turnos y movimientos.

**Criterios de aceptación**

- CA-01 — **DADO** que una sucursal está habilitada,\
  **CUANDO** el Propietario autorizado registra dos cajas,\
  **ENTONCES** cada caja queda identificada y permite consultar por separado sus turnos, asignaciones y movimientos.
- CA-02 — **DADO** que una caja tiene un turno abierto,\
  **CUANDO** el Propietario solicita desactivarla,\
  **ENTONCES** se rechaza la baja y se conservan la caja, el turno y los movimientos.
- CA-03 — **DADO** que una persona carece de acceso a una caja,\
  **CUANDO** intenta usarla por acceso directo,\
  **ENTONCES** se rechaza el acceso.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** HU-CAJ-01, HU-ORG-14

#### HU-ORG-09 · Configurar políticas comerciales por marca o sucursal
**Épica:** Organización, marcas y sucursales · **Prioridad:** Should · **Decisión abierta:** sí

**Como** Propietario, **quiero** definir políticas comerciales con un ámbito explícito de marca o sucursal, **para** que cada operación aplique la regla vigente de su establecimiento.

**Criterios de aceptación**

- CA-01 — **DADO** que hay un parámetro nuevo para la marca A y operaciones históricas bajo el anterior,\
  **CUANDO** el Propietario guarda el cambio y se registra una nueva operación,\
  **ENTONCES** A aplica el valor vigente a la nueva operación, B conserva su política y el historial mantiene los valores originales.
- CA-02 — **DADO** que un Administrador General puede editar un parámetro comercial concreto,\
  **CUANDO** intenta cambiar otro parámetro o aprobar una excepción sin autorización,\
  **ENTONCES** se deniega esa acción ajena a la facultad concedida.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** HU-ORG-05

#### HU-ORG-10 · Revisar y cambiar responsable de sucursal
**Épica:** Organización, marcas y sucursales · **Prioridad:** Should · **Decisión abierta:** sí

**Como** Propietario, **quiero** cambiar el administrador responsable de un local, **para** mantener una responsabilidad operativa clara.

**Criterios de aceptación**

- CA-01 — **DADO** que el Propietario puede reasignar la responsabilidad de A y la persona candidata es elegible,\
  **CUANDO** confirma el cambio,\
  **ENTONCES** A muestra la nueva responsabilidad, se auditan titular anterior y nuevo y se respeta la regla de responsables vigente.
- CA-02 — **DADO** que el cambio retira la asignación previa de A,\
  **CUANDO** la persona anterior vuelve a operar,\
  **ENTONCES** el acceso retirado se bloquea y sus otras asignaciones e historial se conservan.

**Bloqueada por:** HU-USR-03
**Relacionada con:** HU-USR-04, HU-USR-09

#### HU-ORG-11 · Administración delegada: crear sucursal con permiso excepcional
**Épica:** Organización, marcas y sucursales · **Prioridad:** Could · **Decisión abierta:** sí

**Como** Administrador General, **quiero** solicitar crear una sucursal usando delegación autorizada, **para** ampliar la operación de la marca sin exceder mis facultades.

**Criterios de aceptación**

- CA-01 — **DADO** que el Administrador General tiene delegación vigente sobre A y el contribuyente pertenece a su organización,\
  **CUANDO** registra una sucursal dentro de ese alcance,\
  **ENTONCES** el local queda vinculado a A y se registra la delegación aplicada.
- CA-02 — **DADO** que la delegación está vencida, revocada o es para otra acción o ámbito,\
  **CUANDO** se intenta crear la sucursal,\
  **ENTONCES** se deniega el alta sin crear entidades.
- CA-03 — **DADO** que el Propietario concede o revoca la delegación,\
  **CUANDO** se consulta su historial,\
  **ENTONCES** figuran otorgante, beneficiario, acción, ámbito y vigencia, y el rol base conserva sus facultades.

**Bloqueada por:** HU-ORG-03, HU-USR-02
**Relacionada con:** HU-ORG-12, HU-ORG-13, HU-USR-06

#### HU-ORG-12 · Configuración comercial delegada del Administrador General
**Épica:** Organización, marcas y sucursales · **Prioridad:** Could · **Decisión abierta:** sí

**Como** Administrador General, **quiero** modificar parámetros comerciales delegados, **para** atender necesidades de la marca sin asumir permisos de propietario.

**Criterios de aceptación**

- CA-01 — **DADO** que el Administrador General tiene una delegación comercial vigente para un parámetro de A,\
  **CUANDO** guarda ese parámetro,\
  **ENTONCES** el valor cambia solo en el ámbito concedido y el historial identifica la delegación.
- CA-02 — **DADO** que la delegación se revocó o el cambio afecta titularidad, RUT u otro parámetro fuera de alcance,\
  **CUANDO** intenta guardar,\
  **ENTONCES** se rechaza la edición y se conservan los datos previos.

**Bloqueada por:** HU-ORG-09, HU-USR-02
**Relacionada con:** HU-ORG-05, HU-ORG-11, HU-ORG-13, HU-USR-06

#### HU-ORG-13 · Crear una marca mediante delegación específica
**Épica:** Organización, marcas y sucursales · **Prioridad:** Could · **Decisión abierta:** sí

**Como** Administrador General, **quiero** crear una marca cuando el Propietario me delegue expresamente esa acción, **para** organizar negocios bajo la organización autorizada.

**Criterios de aceptación**

- CA-01 — **DADO** que el Propietario delegó expresamente la creación de marca en A y la facultad sigue vigente,\
  **CUANDO** el Administrador General guarda una marca en A,\
  **ENTONCES** la marca queda en A y la bitácora identifica la facultad utilizada.
- CA-02 — **DADO** que falta la delegación, venció, corresponde a otra organización o solo permite consultar,\
  **CUANDO** intenta crear la marca,\
  **ENTONCES** se deniega el alta sin crear entidades ni ampliar permisos legales.

**Bloqueada por:** HU-USR-02
**Relacionada con:** HU-ORG-11, HU-ORG-12, HU-USR-06

#### HU-ORG-14 · Configurar bodegas de una sucursal
**Épica:** Organización, marcas y sucursales · **Prioridad:** Must

**Como** Propietario, **quiero** configurar las bodegas de mi sucursal, **para** identificar las ubicaciones donde el personal controla existencias.

**Criterios de aceptación**

- CA-01 — **DADO** que una sucursal está habilitada,\
  **CUANDO** el Propietario autorizado registra una bodega,\
  **ENTONCES** el sistema la vincula a la sucursal mediante un identificador propio y permite distinguir sus asignaciones y movimientos de los de otras ubicaciones.
- CA-02 — **DADO** que una persona carece de acceso a una bodega,\
  **CUANDO** intenta usarla por acceso directo,\
  **ENTONCES** se rechaza el acceso y se conservan las existencias.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** HU-INV-16, HU-ORG-08, HU-USR-03

### Equipo, roles y asignaciones

Que cada persona reciba solo las asignaciones y tareas que le corresponden, con delegación y revocación controladas.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-USR-01 | Registrar e invitar a un trabajador | Must | Sí |
| HU-USR-02 | Asignar Administrador General por persona y marca | Must | No |
| HU-USR-03 | Asignar Admin. de Sucursal y colaboradores a locales | Must | No |
| HU-USR-04 | Editar una asignación individual | Must | No |
| HU-USR-05 | Usuario con dos funciones operativas | Should | No |
| HU-USR-06 | Proteger las asignaciones frente a concesiones indebidas | Must | No |
| HU-USR-07 | Asignar tareas y seguimiento del personal de sucursal | Should | Sí |
| HU-USR-08 | Consultar y coordinar turnos operativos del equipo | Should | Sí |
| HU-USR-09 | Consultar historial de acciones y delegaciones | Should | No |
| HU-USR-10 | Revocar una asignación concreta | Must | No |
| HU-USR-11 | Desactivar una persona sin borrar su historial | Should | No |

#### HU-USR-01 · Registrar e invitar a un trabajador
**Épica:** Equipo, roles y asignaciones · **Prioridad:** Must · **Decisión abierta:** sí

**Como** gestor autorizado, **quiero** registrar e invitar a un trabajador con una asignación inicial, **para** incorporarlo al equipo con el acceso que necesita.

**Criterios de aceptación**

- CA-01 — **DADO** que el gestor tiene facultad de incorporación y selecciona un rol y ámbito permitidos,\
  **CUANDO** registra al trabajador y envía una invitación,\
  **ENTONCES** se vincula una sola identidad a la asignación elegida y se distingue la invitación pendiente de la cuenta habilitada.
- CA-02 — **DADO** que el canal de invitación devuelve un fallo,\
  **CUANDO** el gestor consulta el estado o vuelve a enviar,\
  **ENTONCES** se muestra el fallo y el reenvío no crea otro trabajador ni más permisos.
- CA-03 — **DADO** que se intenta conceder un rol superior o un ámbito ajeno,\
  **CUANDO** se guarda la ficha con esa asignación,\
  **ENTONCES** el sistema rechaza la concesión.

**Bloqueada por:** HU-ACC-08
**Relacionada con:** HU-ACC-07, HU-USR-02, HU-USR-03

#### HU-USR-02 · Asignar Administrador General por persona y marca
**Épica:** Equipo, roles y asignaciones · **Prioridad:** Must

**Como** Propietario, **quiero** asignar administradores generales a marcas concretas, **para** separar las responsabilidades entre gestores.

**Criterios de aceptación**

- CA-01 — **DADO** que A y B son marcas del Propietario,\
  **CUANDO** asigna un Administrador General a A y otro a B,\
  **ENTONCES** cada persona administra las entidades permitidas de su marca sin acceso a la otra.
- CA-02 — **DADO** que se crea C o se retira la asignación de A,\
  **CUANDO** las personas consultan sus contextos activos,\
  **ENTONCES** C requiere asignación explícita y la revocación de A no afecta B.
- CA-03 — **DADO** que un Administrador General quiere asignar el mismo rol a otra persona,\
  **CUANDO** envía la solicitud,\
  **ENTONCES** se deniega y se conservan las asignaciones.

**Bloqueada por:** HU-ORG-02
**Relacionada con:** HU-ORG-13, HU-USR-01, HU-USR-03, HU-USR-06

#### HU-USR-03 · Asignar Admin. de Sucursal y colaboradores a locales
**Épica:** Equipo, roles y asignaciones · **Prioridad:** Must

**Como** Propietario, **quiero** asignar trabajadores y responsables a sucursales específicas, **para** evitar que un cargo conceda acceso a locales ajenos.

**Criterios de aceptación**

- CA-01 — **DADO** que un gestor autorizado asigna a un Cajero a la sucursal A, caja y turno permitidos,\
  **CUANDO** la persona entra y consulta sus recursos,\
  **ENTONCES** ve los de A vinculados a su asignación y se bloquean otros recursos del mismo local o de otra marca.
- CA-02 — **DADO** que un encargado está asignado a una bodega concreta,\
  **CUANDO** intenta registrar un movimiento en otra bodega,\
  **ENTONCES** se rechaza el movimiento y sus existencias se mantienen.

**Bloqueada por:** HU-ORG-08, HU-ORG-14
**Relacionada con:** HU-CAJ-01, HU-USR-01, HU-USR-02, HU-USR-06

#### HU-USR-04 · Editar una asignación individual
**Épica:** Equipo, roles y asignaciones · **Prioridad:** Must

**Como** Propietario o gestor autorizado, **quiero** editar el rol o alcance de una asignación concreta, **para** corregir el acceso sin alterar otras funciones de la persona.

**Criterios de aceptación**

- CA-01 — **DADO** que la persona tiene dos asignaciones y el gestor solo controla una,\
  **CUANDO** edita el rol o ámbito permitido de esa asignación,\
  **ENTONCES** solo cambia ese registro, la sesión aplica el nuevo alcance y el historial conserva el anterior.
- CA-02 — **DADO** que el nuevo alcance está fuera de su facultad,\
  **CUANDO** intenta guardar,\
  **ENTONCES** se rechaza la edición y no cambian las otras asignaciones.

**Bloqueada por:** —
**Relacionada con:** HU-ORG-10, HU-USR-02, HU-USR-03, HU-USR-06, HU-USR-11

#### HU-USR-05 · Usuario con dos funciones operativas
**Épica:** Equipo, roles y asignaciones · **Prioridad:** Should

**Como** Propietario, **quiero** asignar más de una función a una persona, **para** evitar duplicar identidades y mantener separados los permisos.

**Criterios de aceptación**

- CA-01 — **DADO** que un trabajador tiene una identidad registrada,\
  **CUANDO** el Propietario le asigna Cajero en A e Inventario en B,\
  **ENTONCES** se crean dos asignaciones vinculadas a la misma identidad, cada una con su ámbito.
- CA-02 — **DADO** que el trabajador elige una de sus funciones,\
  **CUANDO** intenta ejecutar una acción exclusiva de la otra,\
  **ENTONCES** se deniega la acción y siguen visibles su identidad, su función activa y el ámbito asociado.

**Bloqueada por:** HU-USR-03
**Relacionada con:** —

#### HU-USR-06 · Proteger las asignaciones frente a concesiones indebidas
**Épica:** Equipo, roles y asignaciones · **Prioridad:** Must

**Como** responsable de administrar el equipo, **quiero** que los cambios de acceso respeten la autoridad de quien los solicita, **para** proteger los negocios de concesiones indebidas.

**Criterios de aceptación**

- CA-01 — **DADO** que el gestor puede administrar roles inferiores en A,\
  **CUANDO** intenta ampliarse permisos o conceder acceso a B,\
  **ENTONCES** el sistema deniega la operación y conserva asignaciones y delegaciones previas.
- CA-02 — **DADO** que el gestor intenta realizar el mismo cambio fuera de la interfaz,\
  **CUANDO** la solicitud llega al servicio,\
  **ENTONCES** se aplica la misma validación de actor, acción y ámbito.

**Bloqueada por:** —
**Relacionada con:** HU-ACC-04, HU-USR-02, HU-USR-03, HU-USR-04, HU-USR-05

#### HU-USR-07 · Asignar tareas y seguimiento del personal de sucursal
**Épica:** Equipo, roles y asignaciones · **Prioridad:** Should · **Decisión abierta:** sí

**Como** Administrador de Sucursal, **quiero** asignar tareas al personal de mi sucursal, **para** coordinar responsabilidades y seguir su avance.

**Criterios de aceptación**

- CA-01 — **DADO** que el Administrador de Sucursal coordina a una persona de su local,\
  **CUANDO** le asigna una tarea con vencimiento,\
  **ENTONCES** la ficha registra quién asignó, responsable, sucursal, fecha de creación y fecha objetivo, y queda pendiente.
- CA-02 — **DADO** que la tarea está pendiente,\
  **CUANDO** una persona autorizada confirma su finalización,\
  **ENTONCES** se registra quién y cuándo la completó, mientras que consultar la ficha conserva su estado.
- CA-03 — **DADO** que el trabajador pertenece a un negocio fuera del ámbito,\
  **CUANDO** se intenta asignar la tarea,\
  **ENTONCES** se rechaza la asignación.

**Bloqueada por:** HU-USR-03
**Relacionada con:** HU-CAL-03, HU-USR-08

#### HU-USR-08 · Consultar y coordinar turnos operativos del equipo
**Épica:** Equipo, roles y asignaciones · **Prioridad:** Should · **Decisión abierta:** sí

**Como** Administrador de Sucursal, **quiero** coordinar turnos de trabajadores y cajas, **para** saber quién está a cargo durante cada jornada.

**Criterios de aceptación**

- CA-01 — **DADO** que una caja tiene una asignación planificada para un período,\
  **CUANDO** el Administrador intenta coordinar otra incompatible en el mismo intervalo,\
  **ENTONCES** el sistema identifica el conflicto y conserva la primera asignación.
- CA-02 — **DADO** que hay un turno abierto y se requiere cambiar el responsable,\
  **CUANDO** el administrador tramita el cambio,\
  **ENTONCES** se exige un cierre o traspaso conforme a la política y se guarda fecha, actor y responsables sin perder el historial.
- CA-03 — **DADO** que la persona no tiene facultad para operar la caja,\
  **CUANDO** se intenta asignar el turno,\
  **ENTONCES** se deniega sin modificar la planificación.

**Bloqueada por:** HU-USR-03
**Relacionada con:** HU-CAJ-07, HU-USR-07

#### HU-USR-09 · Consultar historial de acciones y delegaciones
**Épica:** Equipo, roles y asignaciones · **Prioridad:** Should

**Como** Propietario, **quiero** consultar los cambios de asignaciones y delegaciones, **para** identificar responsables y antecedentes de acceso.

**Criterios de aceptación**

- CA-01 — **DADO** que una facultad fue concedida y después revocada,\
  **CUANDO** el Propietario consulta la bitácora,\
  **ENTONCES** puede identificar ambos eventos con persona, fecha, acción y ámbito.
- CA-02 — **DADO** que hay eventos de dos organizaciones y el usuario solo administra una,\
  **CUANDO** filtra por actor, período o tipo,\
  **ENTONCES** los resultados siguen dentro de su ámbito y la ficha de usuario no permite borrar los eventos.

**Bloqueada por:** —
**Relacionada con:** HU-AUT-02, HU-ORG-10, HU-USR-04, HU-USR-10, HU-USR-11

#### HU-USR-10 · Revocar una asignación concreta
**Épica:** Equipo, roles y asignaciones · **Prioridad:** Must

**Como** Propietario o gestor autorizado, **quiero** revocar una asignación específica, **para** retirar ese acceso sin afectar las otras funciones de la persona.

**Criterios de aceptación**

- CA-01 — **DADO** que un trabajador tiene asignaciones en A y B y el gestor controla A,\
  **CUANDO** revoca A,\
  **ENTONCES** el siguiente acceso a A se deniega aunque exista una sesión abierta y B sigue operativa.
- CA-02 — **DADO** que la revocación ya está registrada,\
  **CUANDO** se reenvía la misma confirmación,\
  **ENTONCES** el historial mantiene una sola revocación y las demás asignaciones conservan su estado.

**Bloqueada por:** —
**Relacionada con:** HU-ACC-06, HU-USR-02, HU-USR-03, HU-USR-04

#### HU-USR-11 · Desactivar una persona sin borrar su historial
**Épica:** Equipo, roles y asignaciones · **Prioridad:** Should

**Como** Propietario o gestor con facultad expresa, **quiero** desactivar a una persona, **para** bloquear todas sus funciones conservando las operaciones históricas.

**Criterios de aceptación**

- CA-01 — **DADO** que el gestor tiene autoridad para desactivar a una persona en todos sus ámbitos,\
  **CUANDO** confirma la desactivación,\
  **ENTONCES** se bloquean las sesiones y acciones de todas sus funciones y se conservan ventas, turnos y cambios históricos.
- CA-02 — **DADO** que el gestor solo administra una asignación local,\
  **CUANDO** intenta desactivar toda la cuenta,\
  **ENTONCES** se rechaza la operación y todas las asignaciones mantienen su estado.

**Bloqueada por:** —
**Relacionada con:** HU-ACC-06, HU-SUP-07, HU-USR-04, HU-USR-09, HU-USR-10

### Catálogo, inventario y traslados

Que el stock sea confiable por sucursal, con trazabilidad de conteos, lotes, ajustes y transferencias.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-INV-01 | Consultar inventario de sucursal | Must | No |
| HU-INV-02 | Buscar producto por código de barras local | Must | No |
| HU-INV-03 | Registro asistido de producto nuevo | Must | Sí |
| HU-INV-04 | Incorporar producto existente a otra sucursal | Must | No |
| HU-INV-05 | Conteo físico sin diferencia | Must | No |
| HU-INV-06 | Registrar diferencia y solicitar ajuste | Must | No |
| HU-INV-07 | Registrar merma por daño o pérdida | Must | Sí |
| HU-INV-08 | Registro y consulta de lote y vencimiento | Should | Sí |
| HU-INV-09 | Alertas de stock bajo y vencimiento | Should | No |
| HU-INV-10 | Solicitar transferencia entre sucursales | Must | Sí |
| HU-INV-11 | Despachar transferencia y mantener en tránsito | Must | No |
| HU-INV-12 | Recibir transferencia parcial y conciliar diferencias | Must | Sí |
| HU-INV-13 | Devolución de mercadería al proveedor | Should | No |
| HU-INV-14 | Encargado consulta indicadores logísticos de su ámbito | Should | Sí |
| HU-INV-15 | Recepción con discrepancias ligada a orden y lote | Should | Sí |
| HU-INV-16 | Conteo y ajuste por ubicación autorizada | Should | No |
| HU-INV-17 | Producto ya registrado: abrir ficha y recepcionar unidades | Should | No |
| HU-INV-18 | Ejecutar un ajuste de inventario aprobado | Should | No |

#### HU-INV-01 · Consultar inventario de sucursal
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Must

**Como** Encargado de Inventario, **quiero** consultar las existencias de una sucursal, **para** conocer el stock realmente disponible en ese local.

**Criterios de aceptación**

- CA-01 — **DADO** que un artículo tiene 12 unidades físicas, 3 comprometidas en A y 20 físicas en B,\
  **CUANDO** se consulta el inventario de A,\
  **ENTONCES** la ficha identifica A y muestra 12 físicas, 3 comprometidas y 9 disponibles.
- CA-02 — **DADO** que el filtro no coincide con artículos de A,\
  **CUANDO** se aplica la búsqueda,\
  **ENTONCES** se muestra un resultado vacío y el ámbito sigue siendo A.
- CA-03 — **DADO** que la persona tiene solo consulta,\
  **CUANDO** intenta cambiar existencias desde cualquier entrada,\
  **ENTONCES** se rechaza el ajuste y se conservan los saldos y movimientos.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** HU-POS-08

#### HU-INV-02 · Buscar producto por código de barras local
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Must

**Como** Encargado de Inventario, **quiero** identificar un producto por código o nombre, **para** consultar su ficha y decidir si debo incorporarlo a mi sucursal.

**Criterios de aceptación**

- CA-01 — **DADO** que el catálogo contiene el producto y su código, pero la sucursal activa no tiene unidades,\
  **CUANDO** se busca por código leído o ingresado manualmente,\
  **ENTONCES** se abre la ficha existente con disponibilidad local de cero, sin crear otra ficha ni inferir precio del código.
- CA-02 — **DADO** que el código no coincide con ninguna ficha autorizada,\
  **CUANDO** la persona realiza la búsqueda,\
  **ENTONCES** se informa que no hay coincidencias y puede buscar también por texto sin hardware adicional.

**Bloqueada por:** —
**Relacionada con:** HU-INV-01

#### HU-INV-03 · Registro asistido de producto nuevo
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Encargado de Inventario autorizado, **quiero** registrar un producto nuevo con datos verificables, **para** incorporarlo al catálogo sin duplicarlo ni alterar precios fuera de mis facultades.

**Criterios de aceptación**

- CA-01 — **DADO** que un Encargado tiene facultad de alta y el código no existe en el catálogo aplicable,\
  **CUANDO** consulta una fuente configurada,\
  **ENTONCES** sus datos aparecen como sugerencias identificadas y editables antes de guardar.
- CA-02 — **DADO** que la fuente no responde, no identifica el artículo o el producto no tiene código,\
  **CUANDO** el Encargado completa los datos manualmente,\
  **ENTONCES** puede registrar una sola ficha dentro de su facultad y el precio solo se guarda con permiso de edición.
- CA-03 — **DADO** que otro usuario ya registró el mismo identificador,\
  **CUANDO** se confirma el alta,\
  **ENTONCES** se recupera o informa la ficha existente sin duplicación.

**Bloqueada por:** —
**Relacionada con:** HU-INV-02

#### HU-INV-04 · Incorporar producto existente a otra sucursal
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Must

**Como** Encargado de Inventario autorizado, **quiero** habilitar en mi sucursal una ficha existente del catálogo, **para** operar con el mismo producto y su stock local.

**Criterios de aceptación**

- CA-01 — **DADO** que el producto existe en el catálogo de la marca pero aún no está habilitado en B,\
  **CUANDO** el responsable incorpora esa ficha a B,\
  **ENTONCES** se conserva la identidad del producto, el saldo de B comienza en cero y A conserva sus existencias.
- CA-02 — **DADO** que B ya tiene asociada la ficha,\
  **CUANDO** se repite la incorporación,\
  **ENTONCES** no se crea otra ficha ni un movimiento de stock.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** HU-INV-01, HU-INV-03, HU-INV-17

#### HU-INV-05 · Conteo físico sin diferencia
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Must

**Como** Encargado de Inventario, **quiero** registrar un conteo físico que coincide con el sistema, **para** dejar evidencia de la revisión sin ajustar existencias.

**Criterios de aceptación**

- CA-01 — **DADO** que la ubicación registra 8 unidades y el encargado cuenta 8,\
  **CUANDO** confirma el conteo,\
  **ENTONCES** queda historial de conteo con actor, fecha, producto y ubicación y se conservan las 8 unidades sin movimiento de ajuste.
- CA-02 — **DADO** que otra bodega contiene el mismo producto,\
  **CUANDO** se consulta su kardex después del conteo,\
  **ENTONCES** no aparecen ajustes o conteos atribuidos a esa bodega.

**Bloqueada por:** HU-INV-01
**Relacionada con:** HU-INV-06

#### HU-INV-06 · Registrar diferencia y solicitar ajuste
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Must

**Como** Encargado de Inventario, **quiero** registrar una diferencia de conteo y solicitar su ajuste, **para** que un responsable la evalúe antes de cambiar existencias.

**Criterios de aceptación**

- CA-01 — **DADO** que el stock registrado es 8 y el conteo físico da 6,\
  **CUANDO** el Encargado solicita el ajuste,\
  **ENTONCES** se guarda producto, ubicación, saldo de referencia, conteo, motivo y persona y el stock registrado sigue en 8.
- CA-02 — **DADO** que la solicitud fue rechazada,\
  **CUANDO** se consulta su estado y el historial del producto,\
  **ENTONCES** se muestra la decisión y no se registra salida ni cambio de saldo.

**Bloqueada por:** HU-INV-01, HU-AUT-01
**Relacionada con:** HU-AUT-02, HU-INV-05, HU-INV-07, HU-INV-16

#### HU-INV-07 · Registrar merma por daño o pérdida
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Encargado de Inventario, **quiero** registrar mermas de productos, **para** explicar pérdidas sin contabilizarlas como ventas.

**Criterios de aceptación**

- CA-01 — **DADO** que hay unidades dañadas o perdidas y la persona tiene la facultad y aprobación aplicables,\
  **CUANDO** confirma la merma,\
  **ENTONCES** se registra motivo, tipo, cantidad, responsable y ubicación y se descuentan las unidades sin registrar venta ni cobro.
- CA-02 — **DADO** que la cantidad excede lo permitido por la política o ya se procesó la misma merma,\
  **CUANDO** se intenta confirmar,\
  **ENTONCES** se impide la salida no autorizada o duplicada y se conserva el saldo válido.

**Bloqueada por:** HU-INV-01
**Relacionada con:** HU-AUT-01, HU-AUT-07, HU-INV-06, HU-INV-18

#### HU-INV-08 · Registro y consulta de lote y vencimiento
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Should · **Decisión abierta:** sí

**Como** Encargado de Inventario, **quiero** registrar existencias por lote y vencimiento, **para** rastrear unidades y detectar productos vencidos.

**Criterios de aceptación**

- CA-01 — **DADO** que un producto tiene dos lotes con vencimientos distintos y unidades sin lote,\
  **CUANDO** se consulta la ficha,\
  **ENTONCES** se ven cantidades y fechas por lote y el total coincide con la suma de las cantidades registradas.
- CA-02 — **DADO** que un lote venció y otro vence fuera del umbral vigente,\
  **CUANDO** se consultan alertas en la fecha actual,\
  **ENTONCES** el primero se identifica como vencido y el segundo queda fuera de la alerta de próximos vencimientos.
- CA-03 — **DADO** que hay una regla de salida por lote vigente,\
  **CUANDO** se confirma una salida,\
  **ENTONCES** se identifica el lote afectado y solo se descuentan de él las unidades confirmadas una vez.

**Bloqueada por:** HU-INV-01
**Relacionada con:** HU-INV-03

#### HU-INV-09 · Alertas de stock bajo y vencimiento
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Should

**Como** Encargado de Inventario, **quiero** recibir alertas de mínimos y vencimientos, **para** reponer y revisar productos a tiempo.

**Criterios de aceptación**

- CA-01 — **DADO** que el producto tiene stock 4 frente a mínimo 12 y existe un lote próximo a vencer según el umbral vigente,\
  **CUANDO** se consultan las alertas,\
  **ENTONCES** cada alerta identifica causa, producto y sucursal, y presenta cantidades o fecha aplicable.
- CA-02 — **DADO** que la alerta pertenece a B y el usuario tiene acceso a esa sucursal,\
  **CUANDO** abre el detalle desde A,\
  **ENTONCES** se identifica el cambio de contexto y se muestra la ficha de B, sin incluir alertas de ámbitos ajenos.

**Bloqueada por:** HU-INV-08
**Relacionada con:** —

#### HU-INV-10 · Solicitar transferencia entre sucursales
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Encargado de Inventario, **quiero** solicitar una transferencia entre sucursales, **para** reubicar existencias sin alterar saldos prematuramente.

**Criterios de aceptación**

- CA-01 — **DADO** que origen y destino son ubicaciones autorizadas, distintas, y hay cantidad suficiente,\
  **CUANDO** el Encargado solicita un traslado,\
  **ENTONCES** se guarda una solicitud pendiente con sucursales, responsables y unidades sin descontar existencias físicas.
- CA-02 — **DADO** que falta disponibilidad o la persona no está habilitada para el destino,\
  **CUANDO** intenta solicitar el traslado,\
  **ENTONCES** se informa la restricción y no se genera despacho ni movimiento.

**Bloqueada por:** HU-INV-01
**Relacionada con:** HU-INV-12

#### HU-INV-11 · Despachar transferencia y mantener en tránsito
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Must

**Como** Encargado de Inventario, **quiero** confirmar el despacho de una transferencia, **para** identificar las unidades que están en tránsito.

**Criterios de aceptación**

- CA-01 — **DADO** que el origen registra 15 unidades y el traslado de 10 está aprobado,\
  **CUANDO** se confirma su despacho,\
  **ENTONCES** origen queda con 5, el traslado registra 10 en tránsito y el destino conserva su stock físico.
- CA-02 — **DADO** que el despacho ya está confirmado o su autorización dejó de ser válida,\
  **CUANDO** se intenta confirmar el mismo movimiento,\
  **ENTONCES** no se crea un segundo despacho ni se incrementa el stock de destino.

**Bloqueada por:** HU-INV-10
**Relacionada con:** —

#### HU-INV-12 · Recibir transferencia parcial y conciliar diferencias
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Encargado de Inventario del local de destino, **quiero** recibir parcialmente una transferencia, **para** registrar solo lo recibido y mantener pendientes las diferencias.

**Criterios de aceptación**

- CA-01 — **DADO** que hay 10 unidades despachadas y el responsable de destino recibe 6,\
  **CUANDO** confirma la recepción parcial,\
  **ENTONCES** destino suma 6, el traslado conserva 4 pendientes con motivo y responsable y no se modifica de nuevo el saldo de origen.
- CA-02 — **DADO** que aún faltan 4 unidades sin resolución,\
  **CUANDO** se intenta registrar una recepción completa o repetir la primera recepción,\
  **ENTONCES** no se cierra como completa ni se vuelve a sumar 6.
- CA-03 — **DADO** que las 4 restantes llegan al destino,\
  **CUANDO** el responsable confirma la segunda recepción,\
  **ENTONCES** el traslado registra un único despacho de 10 y dos recepciones de 6 y 4, y el pendiente queda en cero.

**Bloqueada por:** HU-INV-11
**Relacionada con:** HU-INV-10

#### HU-INV-13 · Devolución de mercadería al proveedor
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Should

**Como** Encargado de Inventario, **quiero** devolver mercadería a un proveedor, **para** ajustar existencias conservando el motivo y la referencia de compra.

**Criterios de aceptación**

- CA-01 — **DADO** que existe una recepción vinculada a un proveedor y hay unidades disponibles en el lote,\
  **CUANDO** se solicita y después se confirma la salida física autorizada,\
  **ENTONCES** el stock disminuye una vez al despachar y la salida queda vinculada al proveedor, recepción y lote.
- CA-02 — **DADO** que se intenta devolver más unidades que las disponibles o registrar un crédito sin confirmación,\
  **CUANDO** se procesa la solicitud,\
  **ENTONCES** no se registra la cantidad excedente ni se confirma un crédito no acreditado.

**Bloqueada por:** HU-INV-01
**Relacionada con:** HU-COM-05, HU-COM-06

#### HU-INV-14 · Encargado consulta indicadores logísticos de su ámbito
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Should · **Decisión abierta:** sí

**Como** Encargado de Inventario autorizado a consultar indicadores, **quiero** ver existencias, vencimientos y movimientos de mi ámbito, **para** identificar necesidades de reposición y diferencias.

**Criterios de aceptación**

- CA-01 — **DADO** que la persona tiene concedida la facultad limitada de consultar indicadores logísticos de A y existen movimientos y vencimientos,\
  **CUANDO** consulta indicadores logísticos de A,\
  **ENTONCES** los indicadores usan los datos vigentes de A y puede abrir el movimiento autorizado que explica una diferencia.
- CA-02 — **DADO** que el informe incluye columnas comerciales fuera de su permiso u otra sucursal,\
  **CUANDO** intenta consultarlas por acceso directo,\
  **ENTONCES** se deniega ese alcance y no se muestran costos, márgenes ni datos ajenos.

**Bloqueada por:** HU-INV-01
**Relacionada con:** HU-REP-01

#### HU-INV-15 · Recepción con discrepancias ligada a orden y lote
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Should · **Decisión abierta:** sí

**Como** Encargado de Inventario, **quiero** registrar discrepancias y lotes durante una recepción, **para** aceptar existencias reales y dejar evidencia de diferencias.

**Criterios de aceptación**

- CA-01 — **DADO** que una línea de orden pide 10 unidades y llegan 6 aptas con lote identificado,\
  **CUANDO** se confirma la primera recepción,\
  **ENTONCES** el stock del lote aumenta 6, quedan 4 pendientes y el registro conserva línea, proveedor, fecha, lote y responsable.
- CA-02 — **DADO** que llegan las 4 restantes,\
  **CUANDO** se confirma esa nueva recepción,\
  **ENTONCES** se cierra el pendiente con dos recepciones asociadas sin duplicar las primeras 6.
- CA-03 — **DADO** que la recepción aún es borrador,\
  **CUANDO** se cancela,\
  **ENTONCES** no cambian stock ni cantidades recibidas de la orden.

**Bloqueada por:** HU-COM-06, HU-INV-08
**Relacionada con:** HU-COM-05

#### HU-INV-16 · Conteo y ajuste por ubicación autorizada
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Should

**Como** Encargado de Inventario, **quiero** contar y ajustar stock de ubicaciones asignadas, **para** mantener existencias precisas por bodega.

**Criterios de aceptación**

- CA-01 — **DADO** que el mismo producto está en dos bodegas y existe aprobación para ajustar solo la primera,\
  **CUANDO** se confirma el ajuste,\
  **ENTONCES** la primera conserva un movimiento con saldos, motivo y actor y la segunda permanece igual.
- CA-02 — **DADO** que se reutiliza la aprobación para otro producto o bodega, o el ajuste infringe la política de saldo negativo,\
  **CUANDO** se intenta confirmar,\
  **ENTONCES** se deniega sin consumir una aprobación ajena ni mover inventario.

**Bloqueada por:** HU-INV-18, HU-ORG-14
**Relacionada con:** HU-INV-05, HU-INV-06

#### HU-INV-17 · Producto ya registrado: abrir ficha y recepcionar unidades
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Should

**Como** Encargado de Inventario / bodega, **quiero** abrir una ficha existente y registrar su recepción, **para** evitar productos duplicados al ingresar mercadería.

**Criterios de aceptación**

- CA-01 — **DADO** que el código corresponde a una ficha existente, el local tiene 8 unidades y la orden tiene 24 pendientes,\
  **CUANDO** el Encargado abre la ficha y recibe 5 contra la orden,\
  **ENTONCES** el local queda con 13 y la orden conserva 19 pendientes, sin crear otro producto ni variar sus precios o costos por la recepción.
- CA-02 — **DADO** que se abre la ficha o se crea una propuesta de pedido sin confirmación de recepción,\
  **CUANDO** se consulta el inventario,\
  **ENTONCES** las 8 unidades originales y las existencias de otros locales se conservan.

**Bloqueada por:** HU-INV-02, HU-COM-06
**Relacionada con:** HU-COM-05, HU-INV-03, HU-INV-04

#### HU-INV-18 · Ejecutar un ajuste de inventario aprobado
**Épica:** Catálogo, inventario y traslados · **Prioridad:** Should

**Como** Encargado de Inventario autorizado, **quiero** aplicar una aprobación al conteo que la originó, **para** corregir existencias una sola vez.

**Criterios de aceptación**

- CA-01 — **DADO** que el saldo es 8 y existe aprobación vigente para dejar 6 del producto y ubicación indicados,\
  **CUANDO** el Encargado aplica el ajuste y luego reenvía esa confirmación,\
  **ENTONCES** el saldo termina en 6 y hay un único movimiento con saldos, motivo y responsables.
- CA-02 — **DADO** que la autorización es para otro producto, ubicación o cantidad,\
  **CUANDO** se intenta utilizarla,\
  **ENTONCES** el saldo permanece en 8 y no se consume la aprobación.

**Bloqueada por:** HU-INV-06, HU-AUT-07
**Relacionada con:** HU-AUT-02, HU-INV-07

### Proveedores, compras y recepción

Que el comercio reponga existencias con órdenes, autorizaciones y recepciones trazables.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-COM-01 | Crear y editar proveedor | Must | Sí |
| HU-COM-02 | Generar propuesta de reposición desde mínimos | Should | No |
| HU-COM-03 | Crear orden de compra manual | Must | No |
| HU-COM-04 | Autorizar, rechazar o escalar compra | Should | Sí |
| HU-COM-05 | Registrar recepción completa | Must | Sí |
| HU-COM-06 | Registrar recepción parcial y diferencias | Must | Sí |
| HU-COM-07 | Seguimiento de orden y entrega atrasada | Should | No |
| HU-COM-08 | Repetir pedido anterior sin duplicar stock | Should | No |

#### HU-COM-01 · Crear y editar proveedor
**Épica:** Proveedores, compras y recepción · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Administrador de Sucursal, **quiero** registrar y mantener proveedores, **para** organizar las compras conservando su historial.

**Criterios de aceptación**

- CA-01 — **DADO** que el Administrador de Sucursal tiene facultad sobre el ámbito y completa la ficha con los datos requeridos,\
  **CUANDO** guarda un proveedor nuevo,\
  **ENTONCES** la ficha obtiene un identificador y el proveedor activo queda disponible en nuevas órdenes autorizadas.
- CA-02 — **DADO** que hay un proveedor activo con órdenes vinculadas,\
  **CUANDO** un Administrador autorizado corrige un dato permitido de su ficha,\
  **ENTONCES** se actualiza la ficha con el mismo identificador y sus órdenes conservan su vínculo.
- CA-03 — **DADO** que los datos coinciden con una ficha existente según la regla de identificación acordada,\
  **CUANDO** el Administrador intenta registrar otra ficha,\
  **ENTONCES** el sistema señala la coincidencia antes de confirmar el alta y aplica la regla acordada para permitir o impedir el guardado.
- CA-04 — **DADO** que hay órdenes vinculadas al proveedor,\
  **CUANDO** un Administrador autorizado desactiva su ficha,\
  **ENTONCES** el proveedor deja de ofrecerse en nuevas órdenes del ámbito afectado y las órdenes existentes conservan su vínculo y su historial.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** HU-COM-03, HU-COM-08

#### HU-COM-02 · Generar propuesta de reposición desde mínimos
**Épica:** Proveedores, compras y recepción · **Prioridad:** Should

**Como** Encargado de Inventario, **quiero** obtener una propuesta de reposición por mínimos, **para** pedir solo las unidades que realmente faltan.

**Criterios de aceptación**

- CA-01 — **DADO** que hay existencias por debajo del mínimo y parte de la reposición ya está encargada,\
  **CUANDO** se genera la propuesta,\
  **ENTONCES** la cantidad sugerida considera lo pendiente y puede revisarse antes de enviarse, sin emitir una orden al proveedor.
- CA-02 — **DADO** que la necesidad ya está cubierta o se repite la misma confirmación de propuesta,\
  **CUANDO** se solicita otra vez,\
  **ENTONCES** no se sugieren cantidades negativas ni se duplica una orden.

**Bloqueada por:** HU-INV-01, HU-COM-03
**Relacionada con:** HU-INV-09

#### HU-COM-03 · Crear orden de compra manual
**Épica:** Proveedores, compras y recepción · **Prioridad:** Must

**Como** Encargado de Inventario autorizado, **quiero** crear una orden de compra manual, **para** formalizar las cantidades y costos esperados.

**Criterios de aceptación**

- CA-01 — **DADO** que un gestor de compras tiene alcance sobre la sucursal y sus productos,\
  **CUANDO** prepara una orden manual,\
  **ENTONCES** cada línea conserva producto, cantidad y costo previsto y puede editarse antes de la aprobación.
- CA-02 — **DADO** que se guarda una orden válida,\
  **CUANDO** se consultan inventario y caja,\
  **ENTONCES** la orden está disponible para seguimiento y los saldos de inventario y caja permanecen iguales.
- CA-03 — **DADO** que se intenta incluir un producto fuera del ámbito autorizado,\
  **CUANDO** se confirma la orden,\
  **ENTONCES** se rechaza la línea y se informa qué debe corregirse.

**Bloqueada por:** HU-COM-01
**Relacionada con:** HU-CAL-01, HU-COM-02

#### HU-COM-04 · Autorizar, rechazar o escalar compra
**Épica:** Proveedores, compras y recepción · **Prioridad:** Should · **Decisión abierta:** sí

**Como** Administrador de Sucursal, **quiero** decidir sobre compras dentro de mis facultades y escalar las restantes, **para** controlar el abastecimiento sin exceder mi alcance.

**Criterios de aceptación**

- CA-01 — **DADO** que una solicitud pendiente está dentro de las facultades del responsable en A,\
  **CUANDO** se aprueba y se repite la confirmación,\
  **ENTONCES** se emite una sola orden vinculada a la solicitud, con registro de decisor y fecha.
- CA-02 — **DADO** que la solicitud está dentro del alcance del responsable,\
  **CUANDO** la rechaza con motivo,\
  **ENTONCES** se conserva la solicitud con cantidades y proveedor originales y no se emite orden.
- CA-03 — **DADO** que la solicitud excede la facultad asignada,\
  **CUANDO** se escala según la política vigente,\
  **ENTONCES** se asigna al responsable competente, se conserva el historial y no se emite orden durante el escalamiento.

**Bloqueada por:** HU-COM-03, HU-AUT-02
**Relacionada con:** HU-AUT-04

#### HU-COM-05 · Registrar recepción completa
**Épica:** Proveedores, compras y recepción · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Encargado de Inventario, **quiero** registrar la recepción de una compra, **para** incorporar a inventario solamente la mercadería recibida.

**Criterios de aceptación**

- CA-01 — **DADO** que un encargado autorizado recibe completas y conformes las líneas de una orden,\
  **CUANDO** confirma la recepción,\
  **ENTONCES** el stock del local aumenta por lo recibido y se registra fecha, responsable y proveedor, con cantidad pendiente cero.
- CA-02 — **DADO** que la recepción ya está aplicada,\
  **CUANDO** se reenvía la misma confirmación,\
  **ENTONCES** el saldo y la orden mantienen un solo movimiento de entrada.

**Bloqueada por:** HU-COM-03
**Relacionada con:** HU-COM-04, HU-COM-06, HU-INV-17

#### HU-COM-06 · Registrar recepción parcial y diferencias
**Épica:** Proveedores, compras y recepción · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Encargado de Inventario, **quiero** registrar recepciones parciales y diferencias, **para** mantener pendientes verificables para el proveedor.

**Criterios de aceptación**

- CA-01 — **DADO** que la orden pide 10 y llegan 6 aptas, 2 dañadas y faltan 2,\
  **CUANDO** se confirma la recepción parcial,\
  **ENTONCES** el stock vendible aumenta 6 y la orden muestra 4 pendientes de resolver, con daño y faltante vinculados a línea, proveedor e incidencia.
- CA-02 — **DADO** que existen pendientes sin resolver o la recepción ya fue aplicada,\
  **CUANDO** se intenta marcar la orden como completa o confirmar otra vez la misma entrega,\
  **ENTONCES** la orden conserva el pendiente y no se duplica el ingreso.

**Bloqueada por:** HU-COM-03
**Relacionada con:** HU-COM-04, HU-COM-05, HU-INV-13, HU-INV-15, HU-INV-17

#### HU-COM-07 · Seguimiento de orden y entrega atrasada
**Épica:** Proveedores, compras y recepción · **Prioridad:** Should

**Como** Administrador de Sucursal, **quiero** consultar órdenes de compra atrasadas, **para** hacer seguimiento a las entregas pendientes.

**Criterios de aceptación**

- CA-01 — **DADO** que una orden tiene unidades pendientes y su fecha prometida es anterior a la fecha de consulta,\
  **CUANDO** el administrador revisa sus compras,\
  **ENTONCES** la orden se muestra como atrasada sin marcarla recibida.
- CA-02 — **DADO** que un responsable autorizado reprograma la entrega,\
  **CUANDO** se consulta el historial,\
  **ENTONCES** se ve la nueva fecha y se conserva la anterior junto con el actor y la fecha de cambio.

**Bloqueada por:** HU-COM-03
**Relacionada con:** HU-COM-08

#### HU-COM-08 · Repetir pedido anterior sin duplicar stock
**Épica:** Proveedores, compras y recepción · **Prioridad:** Should

**Como** Administrador de Sucursal, **quiero** repetir una orden anterior como nueva propuesta, **para** agilizar un pedido sin alterar su historial.

**Criterios de aceptación**

- CA-01 — **DADO** que existe una orden histórica y el usuario puede comprar al proveedor vigente,\
  **CUANDO** la usa como base de una nueva,\
  **ENTONCES** se crea un borrador editable sin cambiar la histórica, copiar su estado de recepción ni sumar inventario.
- CA-02 — **DADO** que un producto está inactivo o el proveedor ya no puede elegirse,\
  **CUANDO** se intenta continuar con el nuevo pedido,\
  **ENTONCES** se identifica qué debe corregirse y se impide emitirlo con datos no autorizados.

**Bloqueada por:** HU-COM-03
**Relacionada con:** HU-COM-05, HU-COM-07

### Punto de venta y cobros

Que el Cajero y el Supervisor registren ventas correctas, cobren por cualquier medio y conserven venta, pago y documento separados.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-POS-01 | Iniciar venta en caja autorizada | Must | No |
| HU-POS-02 | Añadir productos y validar stock/precio | Must | Sí |
| HU-POS-03 | Venta en efectivo y cálculo de vuelto | Must | No |
| HU-POS-04 | Pago con tarjeta aprobado o rechazado | Must | Sí |
| HU-POS-05 | Pago mixto o transferencia | Must | Sí |
| HU-POS-06 | Descuento autorizado vinculado al carrito | Should | Sí |
| HU-POS-07 | Venta a fiado con autorización | Should | No |
| HU-POS-08 | Venta con producto sin stock | Should | Sí |
| HU-POS-09 | Cancelar venta pendiente o abandonar carrito | Must | Sí |
| HU-POS-10 | Estados independientes de venta, cobro y documento | Must | No |
| HU-POS-11 | Consulta de historial y detalle de venta | Must | No |
| HU-POS-12 | Supervisor registra una venta en una caja asignada | Should | No |
| HU-POS-13 | Cajero consulta productos y precios sin iniciar venta | Should | No |
| HU-POS-14 | Cajero consulta ventas propias autorizadas | Should | No |
| HU-POS-15 | Documento de venta pendiente y seguimiento | Should | Sí |

#### HU-POS-01 · Iniciar venta en caja autorizada
**Épica:** Punto de venta y cobros · **Prioridad:** Must

**Como** Cajero, **quiero** abrir el punto de venta de mi caja autorizada, **para** atender clientes desde el turno correcto.

**Criterios de aceptación**

- CA-01 — **DADO** que el Cajero tiene sucursal, terminal y turno autorizados con caja abierta,\
  **CUANDO** abre POS,\
  **ENTONCES** se muestran los datos de la operación y puede preparar una venta en ese ámbito.
- CA-02 — **DADO** que la caja requerida está cerrada, el turno no está habilitado o la caja es ajena,\
  **CUANDO** intenta confirmar la venta,\
  **ENTONCES** el sistema explica el requisito y no registra operación.

**Bloqueada por:** HU-CAJ-01
**Relacionada con:** HU-CAJ-04

#### HU-POS-02 · Añadir productos y validar stock/precio
**Épica:** Punto de venta y cobros · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Cajero, **quiero** buscar productos y modificar cantidades en el carrito, **para** preparar una venta con precio y stock correctos.

**Criterios de aceptación**

- CA-01 — **DADO** que el precio final unitario es $1.500 en A y $1.700 en B, y A tiene al menos tres unidades disponibles,\
  **CUANDO** el Cajero de A busca el artículo por nombre o código, añade dos unidades y cambia la cantidad a tres,\
  **ENTONCES** el carrito muestra el precio de A y cambia el total de $3.000 a $4.500, sin registrar salida de inventario.
- CA-02 — **DADO** que un descuento autorizado o un tratamiento tributario vigente afecta la venta,\
  **CUANDO** el Cajero cambia la cantidad,\
  **ENTONCES** el carrito recalcula los importes de línea y el total con las reglas aplicables y presenta el nuevo importe antes de cobrar.
- CA-03 — **DADO** que la cantidad solicitada supera la disponibilidad de la sucursal,\
  **CUANDO** el Cajero valida el carrito,\
  **ENTONCES** el sistema identifica el artículo y la cantidad disponible y permite corregir el carrito. HU-POS-08 describe el caso de excepción de stock.
- CA-04 — **DADO** que el Cajero carece de permiso para modificar precios,\
  **CUANDO** intenta sobrescribir el precio de una línea,\
  **ENTONCES** el sistema rechaza el cambio y conserva el precio autorizado.
- CA-05 — **DADO** que el precio mostrado difiere del que resulta de la política vigente para esa operación,\
  **CUANDO** el Cajero intenta confirmar el cobro,\
  **ENTONCES** el sistema presenta el importe aplicable para revisión y evita cobrar el importe desactualizado sin confirmación.

**Bloqueada por:** HU-POS-01, HU-INV-01
**Relacionada con:** HU-POS-13

#### HU-POS-03 · Venta en efectivo y cálculo de vuelto
**Épica:** Punto de venta y cobros · **Prioridad:** Must

**Como** Cajero, **quiero** cobrar una venta en efectivo y calcular vuelto, **para** registrar venta, efectivo y descuento de stock una sola vez.

**Criterios de aceptación**

- CA-01 — **DADO** que el total es $1.300 y el turno está habilitado,\
  **CUANDO** el Cajero confirma $2.000 recibidos en efectivo,\
  **ENTONCES** se muestra vuelto de $700, el turno suma $1.300 y la venta y la salida de stock se registran una sola vez.
- CA-02 — **DADO** que se intenta un pago íntegro de $1.300 con solo $1.200,\
  **CUANDO** el Cajero confirma,\
  **ENTONCES** se informa el faltante de $100 y no se registra cobro, venta ni salida.
- CA-03 — **DADO** que el cobro fue confirmado pero se perdió la respuesta,\
  **CUANDO** se reenvía la misma operación,\
  **ENTONCES** se recupera la misma referencia sin duplicar cobro ni movimiento.

**Bloqueada por:** HU-POS-02
**Relacionada con:** HU-CAJ-02, HU-POS-04

#### HU-POS-04 · Pago con tarjeta aprobado o rechazado
**Épica:** Punto de venta y cobros · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Cajero, **quiero** registrar el resultado de un pago con tarjeta, **para** evitar declarar cobrada una transacción rechazada.

**Criterios de aceptación**

- CA-01 — **DADO** que la operación con tarjeta tiene un rechazo definitivo,\
  **CUANDO** se registra la respuesta,\
  **ENTONCES** el intento queda rechazado, el carrito sigue disponible y no se registra venta pagada, salida de stock ni ingreso de efectivo.
- CA-02 — **DADO** que el medio confirma el importe con una referencia única,\
  **CUANDO** se procesa esa respuesta incluso si vuelve a llegar,\
  **ENTONCES** la venta queda vinculada una vez al cobro y la caja de efectivo conserva su saldo.
- CA-03 — **DADO** que el medio aún no confirma el resultado,\
  **CUANDO** el Cajero consulta la operación,\
  **ENTONCES** el cobro figura pendiente hasta su conciliación.

**Bloqueada por:** HU-POS-02
**Relacionada con:** HU-CAJ-08, HU-CFG-01, HU-POS-03

#### HU-POS-05 · Pago mixto o transferencia
**Épica:** Punto de venta y cobros · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Cajero, **quiero** combinar medios de pago en una venta, **para** cuadrar cada cobro sin confundirlo con efectivo.

**Criterios de aceptación**

- CA-01 — **DADO** que una venta por $10.000 contempla $4.000 netos en efectivo y $6.000 por transferencia habilitada,\
  **CUANDO** ambos componentes se confirman con evidencia aplicable,\
  **ENTONCES** la venta queda pagada con desglose de ambos importes y el efectivo del turno suma solo $4.000.
- CA-02 — **DADO** que la transferencia aún no se verificó o la suma no cubre el total,\
  **CUANDO** se intenta cerrar la operación como pagada,\
  **ENTONCES** se conservan los estados e importes realmente registrados y no se declara pagada la venta.

**Bloqueada por:** HU-POS-03
**Relacionada con:** HU-POS-04, HU-POS-10

#### HU-POS-06 · Descuento autorizado vinculado al carrito
**Épica:** Punto de venta y cobros · **Prioridad:** Should · **Decisión abierta:** sí

**Como** Cajero, **quiero** solicitar y aplicar un descuento autorizado, **para** ofrecer excepciones sin exceder los límites de mi caja.

**Criterios de aceptación**

- CA-01 — **DADO** que el descuento requiere autorización según la política,\
  **CUANDO** el Cajero lo solicita sobre un carrito identificado,\
  **ENTONCES** el responsable autorizado puede revisar alcance, carrito y descuento y el total anterior se conserva hasta la aprobación.
- CA-02 — **DADO** que se aprueba un descuento vigente para ese carrito y se confirma la venta sin cambios,\
  **CUANDO** se aplica el descuento,\
  **ENTONCES** se registra una única aplicación y su aprobador.
- CA-03 — **DADO** que se rechaza, vence o cambian productos, cantidades o total aprobado,\
  **CUANDO** se intenta usar la decisión anterior,\
  **ENTONCES** se impide aplicarla y se requiere una nueva validación.

**Bloqueada por:** HU-POS-02
**Relacionada con:** HU-AUT-05, HU-POS-07

#### HU-POS-07 · Venta a fiado con autorización
**Épica:** Punto de venta y cobros · **Prioridad:** Should

**Como** Cajero, **quiero** vender a fiado a un cliente autorizado, **para** registrar deuda sin confundirla con dinero cobrado.

**Criterios de aceptación**

- CA-01 — **DADO** que el cliente tiene $3.000 de deuda, límite de $10.000 y una venta elegible de $5.000,\
  **CUANDO** el Cajero confirma el fiado conforme a la política,\
  **ENTONCES** se registra una venta a crédito y un cargo del cliente, que queda debiendo $8.000 sin ingreso de efectivo.
- CA-02 — **DADO** que el cliente no está identificado, supera el límite autorizado o se reutiliza una aprobación de otra venta,\
  **CUANDO** se intenta cobrar a fiado,\
  **ENTONCES** no se registra la venta a crédito ni se modifica la deuda.

**Bloqueada por:** HU-POS-02, HU-FIA-01
**Relacionada con:** HU-AUT-05, HU-FIA-02, HU-FIA-05, HU-POS-06

#### HU-POS-08 · Venta con producto sin stock
**Épica:** Punto de venta y cobros · **Prioridad:** Should · **Decisión abierta:** sí

**Como** Cajero, **quiero** corregir un carrito con stock insuficiente, **para** evitar ventas de unidades inexistentes.

**Criterios de aceptación**

- CA-01 — **DADO** que el carrito pide 3 unidades y quedan 2 disponibles en la sucursal,\
  **CUANDO** se intenta confirmar sin una excepción aplicable,\
  **ENTONCES** se identifica el producto y la disponibilidad real y se conserva el carrito para corregirlo sin generar cobro ni stock negativo.
- CA-02 — **DADO** que dos carritos compiten por la última unidad,\
  **CUANDO** se confirman sin una excepción autorizada,\
  **ENTONCES** solo uno puede descontar la unidad y el otro recibe un resultado de disponibilidad insuficiente.

**Bloqueada por:** HU-POS-02
**Relacionada con:** HU-INV-01, HU-POS-09

#### HU-POS-09 · Cancelar venta pendiente o abandonar carrito
**Épica:** Punto de venta y cobros · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Cajero, **quiero** cancelar una venta aún no confirmada, **para** dejar sin efecto su preparación sin registrar movimientos comerciales.

**Criterios de aceptación**

- CA-01 — **DADO** que hay un carrito sin cobros ni venta confirmada,\
  **CUANDO** el Cajero solicita cancelarlo y confirma después de la advertencia,\
  **ENTONCES** se descarta el carrito, puede iniciar otro y no se registran venta, anulación, documento ni deuda.
- CA-02 — **DADO** que la persona cancela la advertencia o existe un pago ya iniciado,\
  **CUANDO** intenta abandonar la operación,\
  **ENTONCES** se conserva el carrito al cancelar la advertencia y un pago iniciado se tramita según su estado antes de declarar descartada la operación.

**Bloqueada por:** HU-POS-02
**Relacionada con:** HU-ACC-05, HU-POS-08

#### HU-POS-10 · Estados independientes de venta, cobro y documento
**Épica:** Punto de venta y cobros · **Prioridad:** Must

**Como** Cajero, **quiero** distinguir el estado de la venta, del pago y del documento, **para** saber qué acción corresponde ante una incidencia sin duplicar cobros.

**Criterios de aceptación**

- CA-01 — **DADO** que el pago está confirmado pero la emisión documental falla,\
  **CUANDO** se consulta la venta,\
  **ENTONCES** se muestran por separado la venta, el cobro confirmado y el estado documental con acción de seguimiento, manteniendo un solo cobro.
- CA-02 — **DADO** que el pago está rechazado o el documento sigue pendiente,\
  **CUANDO** se consulta el estado correspondiente,\
  **ENTONCES** no se muestra la venta como pagada por el rechazo ni se declara emitido un documento sin evidencia, y se identifica al contribuyente de la sucursal.

**Bloqueada por:** HU-POS-03
**Relacionada con:** HU-POS-05

#### HU-POS-11 · Consulta de historial y detalle de venta
**Épica:** Punto de venta y cobros · **Prioridad:** Must

**Como** Cajero, **quiero** consultar el historial de ventas autorizado, **para** revisar operaciones y sus ajustes anteriores.

**Criterios de aceptación**

- CA-01 — **DADO** que hay ventas y correcciones en distintas sucursales y fechas,\
  **CUANDO** un usuario con alcance acotado filtra el historial,\
  **ENTONCES** los resultados coinciden con los filtros autorizados y el detalle muestra actor, importe, referencias reales y correcciones vinculadas.
- CA-02 — **DADO** que se intenta abrir una venta ajena o se navega un detalle permitido,\
  **CUANDO** se procesa la consulta,\
  **ENTONCES** se bloquea el acceso ajeno y consultar no modifica la venta.

**Bloqueada por:** HU-POS-03
**Relacionada con:** HU-DEV-01, HU-DEV-06

#### HU-POS-12 · Supervisor registra una venta en una caja asignada
**Épica:** Punto de venta y cobros · **Prioridad:** Should

**Como** Supervisor de Caja, **quiero** registrar una venta con mi propia identidad en una caja de mi ámbito, **para** atender una operación sin perder la trazabilidad.

**Criterios de aceptación**

- CA-01 — **DADO** que un Supervisor tiene asignada una caja de su sucursal y el turno está habilitado,\
  **CUANDO** confirma una venta válida,\
  **ENTONCES** la operación se registra a su nombre y con su función, aplicando las validaciones de stock, importe, pago y excepciones.
- CA-02 — **DADO** que la caja es ajena, el turno no está habilitado o falta autorización para una excepción,\
  **CUANDO** intenta completar la operación,\
  **ENTONCES** se deniega la acción sin venta ni movimiento.

**Bloqueada por:** HU-POS-03
**Relacionada con:** HU-CAJ-07, HU-CAJ-08

#### HU-POS-13 · Cajero consulta productos y precios sin iniciar venta
**Épica:** Punto de venta y cobros · **Prioridad:** Should

**Como** Cajero, **quiero** consultar productos y precios sin confirmar una venta, **para** informar al cliente sin mover inventario.

**Criterios de aceptación**

- CA-01 — **DADO** que un Cajero puede consultar artículos del local,\
  **CUANDO** busca un código o nombre sin abrir una venta,\
  **ENTONCES** ve la disponibilidad y el precio permitidos de su sucursal, sin costos fuera de su permiso ni modificación de carrito o stock.
- CA-02 — **DADO** que el producto no existe en el catálogo autorizado,\
  **CUANDO** realiza la búsqueda,\
  **ENTONCES** se informa que no hay coincidencia y no se crea un artículo.

**Bloqueada por:** HU-INV-01
**Relacionada con:** HU-POS-02, HU-POS-14

#### HU-POS-14 · Cajero consulta ventas propias autorizadas
**Épica:** Punto de venta y cobros · **Prioridad:** Should

**Como** Cajero, **quiero** ver mis propias ventas autorizadas, **para** dar seguimiento a mis operaciones sin acceder a otras personas.

**Criterios de aceptación**

- CA-01 — **DADO** que el Cajero tiene ventas propias y hay ventas de terceros fuera de su alcance,\
  **CUANDO** consulta su historial o intenta abrir un detalle ajeno,\
  **ENTONCES** solo obtiene los registros autorizados y puede distinguir venta, pago y documento.
- CA-02 — **DADO** que su permiso es de consulta,\
  **CUANDO** intenta devolver o corregir una de sus ventas,\
  **ENTONCES** la modificación se deniega y se conservan los estados previos.

**Bloqueada por:** HU-POS-11
**Relacionada con:** HU-POS-13

#### HU-POS-15 · Documento de venta pendiente y seguimiento
**Épica:** Punto de venta y cobros · **Prioridad:** Should · **Decisión abierta:** sí

**Como** Cajero, **quiero** consultar y dar seguimiento a documentos de venta pendientes, **para** informar su estado y resolver incidencias sin repetir el cobro.

**Criterios de aceptación**

- CA-01 — **DADO** que la venta está registrada y el documento espera confirmación,\
  **CUANDO** el Cajero consulta su estado,\
  **ENTONCES** se muestra el seguimiento vinculado a esa venta sin presentar un folio oficial anticipado ni repetir el cobro.
- CA-02 — **DADO** que el emisor confirma y reenvía la respuesta de esa misma emisión,\
  **CUANDO** se procesa el resultado,\
  **ENTONCES** el documento se muestra emitido con una sola referencia asociada a la venta.

**Bloqueada por:** HU-POS-10, HU-CFG-02
**Relacionada con:** —

### Devoluciones y anulaciones

Que una venta pueda corregirse con autorización, reintegro y efecto exacto sobre stock, caja y reportes.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-DEV-01 | Solicitud de devolución de venta existente | Must | No |
| HU-DEV-02 | Aprobar, rechazar o escalar devolución | Must | Sí |
| HU-DEV-03 | Devolución total | Must | No |
| HU-DEV-04 | Devolución parcial | Must | No |
| HU-DEV-05 | Anulación diferenciada de devolución | Must | Sí |
| HU-DEV-06 | Supervisor verifica venta original y reintegro | Should | No |
| HU-DEV-07 | Resolver autorización de anulación | Should | Sí |

#### HU-DEV-01 · Solicitud de devolución de venta existente
**Épica:** Devoluciones y anulaciones · **Prioridad:** Must

**Como** Cajero, **quiero** solicitar devolución sobre una venta existente, **para** iniciar un reintegro verificable.

**Criterios de aceptación**

- CA-01 — **DADO** que existe una venta verificable en el ámbito del Cajero,\
  **CUANDO** solicita devolver líneas o unidades con un motivo,\
  **ENTONCES** la solicitud queda pendiente, vinculada a la venta y dirigida a un responsable autorizado, sin cambios de dinero ni stock.
- CA-02 — **DADO** que no existe una venta original válida o la cantidad supera lo devolvible,\
  **CUANDO** se intenta enviar la solicitud,\
  **ENTONCES** el sistema informa qué debe corregirse y no se registra un reintegro.

**Bloqueada por:** HU-POS-03
**Relacionada con:** HU-POS-11

#### HU-DEV-02 · Aprobar, rechazar o escalar devolución
**Épica:** Devoluciones y anulaciones · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Supervisor de Caja, **quiero** revisar solicitudes de devolución y decidir las que están dentro de mis facultades, **para** controlar los reintegros y escalar las excepciones.

**Criterios de aceptación**

- CA-01 — **DADO** que la solicitud identifica la venta, las unidades y el importe, y está dentro de las facultades del Supervisor,\
  **CUANDO** el Supervisor aprueba con motivo,\
  **ENTONCES** queda registrada una aprobación para esa devolución, vinculada al actor y la fecha y aplicable a una sola ejecución. Caja, stock y venta quedan intactos hasta ejecutar.
- CA-02 — **DADO** que la solicitud está dentro de las facultades del Supervisor,\
  **CUANDO** el Supervisor la rechaza con motivo,\
  **ENTONCES** queda registrado el rechazo y se conservan la venta, el efectivo y las existencias.
- CA-03 — **DADO** que la solicitud supera la facultad del Supervisor y la política permite escalarla,\
  **CUANDO** el Supervisor la deriva,\
  **ENTONCES** el responsable autorizado recibe la solicitud con su historial y la derivación no concede una aprobación ni ejecuta la devolución.
- CA-04 — **DADO** que la solicitud pertenece a otra caja fuera del alcance del Supervisor,\
  **CUANDO** intenta aprobarla,\
  **ENTONCES** se deniega el cambio y la solicitud conserva su estado.

**Bloqueada por:** HU-DEV-01, HU-AUT-02
**Relacionada con:** HU-AUT-04, HU-DEV-06

#### HU-DEV-03 · Devolución total
**Épica:** Devoluciones y anulaciones · **Prioridad:** Must

**Como** Cajero autorizado, **quiero** registrar una devolución total aprobada, **para** reintegrar lo pagado y tratar correctamente las unidades devueltas.

**Criterios de aceptación**

- CA-01 — **DADO** que una venta pagada de dos unidades se devuelve completa con permiso y solo una unidad está apta para vender,\
  **CUANDO** se confirma la devolución,\
  **ENTONCES** se registra un ajuste por el importe efectivamente cobrado, solo una unidad vuelve al stock vendible y el reporte neto refleja la corrección sin borrar la venta.
- CA-02 — **DADO** que corresponde corrección documental,\
  **CUANDO** se consulta la devolución,\
  **ENTONCES** se muestra el vínculo con el documento original y la emisión solo figura confirmada cuando existe evidencia del emisor.

**Bloqueada por:** HU-DEV-02
**Relacionada con:** HU-DEV-05

#### HU-DEV-04 · Devolución parcial
**Épica:** Devoluciones y anulaciones · **Prioridad:** Must

**Como** Cajero, **quiero** registrar una devolución parcial, **para** reembolsar solo las unidades aceptadas.

**Criterios de aceptación**

- CA-01 — **DADO** que se vendieron dos unidades a $1.000 netos cada una y hay autorización para devolver una,\
  **CUANDO** se confirma la devolución parcial,\
  **ENTONCES** se registra el ajuste por $1.000 y el reintegro conserva su medio y estado, queda una unidad devolvible y el stock vendible suma una solo si está apta.
- CA-02 — **DADO** que queda una unidad devolvible o ya se confirmó la misma devolución,\
  **CUANDO** se intenta devolver dos o se reenvía la confirmación,\
  **ENTONCES** el exceso se rechaza y ningún reenvío duplica el reintegro ni la reposición.

**Bloqueada por:** HU-DEV-02
**Relacionada con:** —

#### HU-DEV-05 · Anulación diferenciada de devolución
**Épica:** Devoluciones y anulaciones · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Supervisor de Caja, **quiero** anular una venta conforme a su estado y política, **para** diferenciar anulación de devolución.

**Criterios de aceptación**

- CA-01 — **DADO** que la venta identificada es elegible según sus estados de pago y documento y el Supervisor tiene las autorizaciones aplicables,\
  **CUANDO** confirma la anulación,\
  **ENTONCES** se registra una anulación vinculada a la venta, con motivo, actor y fecha. La venta original y su historial se conservan y el ajuste no se clasifica como devolución.
- CA-02 — **DADO** que la anulación aprobada tiene efectos sobre dinero, existencias o documentos según la política acordada,\
  **CUANDO** se ejecuta o se reenvía la misma confirmación,\
  **ENTONCES** se conserva un solo registro de anulación y se muestran los efectos aplicables con su estado y referencia, sin duplicar movimientos ni mostrar un reintegro o corrección documental como confirmado antes de contar con evidencia.
- CA-03 — **DADO** que la política exige autorización para esa anulación y falta una aprobación vigente para la venta,\
  **CUANDO** el Supervisor intenta anularla,\
  **ENTONCES** se rechaza la ejecución y se conservan los estados de la venta, el pago y el documento, así como los movimientos de caja y stock.
- CA-04 — **DADO** que la venta está fuera de la ventana o de las condiciones aprobadas,\
  **CUANDO** se intenta anular,\
  **ENTONCES** se informa la condición que impide la anulación, sin borrar la venta ni convertirla en una devolución.

**Bloqueada por:** HU-POS-10
**Relacionada con:** HU-DEV-03, HU-DEV-07

#### HU-DEV-06 · Supervisor verifica venta original y reintegro
**Épica:** Devoluciones y anulaciones · **Prioridad:** Should

**Como** Supervisor de Caja, **quiero** verificar la venta original y el reintegro, **para** evitar que una devolución exceda lo cobrado.

**Criterios de aceptación**

- CA-01 — **DADO** que se solicitó un reintegro para una venta identificada en la caja asignada,\
  **CUANDO** el Supervisor revisa la operación,\
  **ENTONCES** ve el medio original, lo cobrado, lo ya reintegrado y el saldo elegible, incluidos los efectos permitidos sobre stock.
- CA-02 — **DADO** que el importe excede el saldo elegible o la operación autorizada ya fue ejecutada,\
  **CUANDO** se intenta confirmar,\
  **ENTONCES** se rechaza el exceso o la repetición y una unidad no apta queda fuera del stock vendible.

**Bloqueada por:** HU-DEV-01
**Relacionada con:** HU-DEV-02, HU-DEV-03, HU-DEV-04, HU-POS-11

#### HU-DEV-07 · Resolver autorización de anulación
**Épica:** Devoluciones y anulaciones · **Prioridad:** Should · **Decisión abierta:** sí

**Como** Supervisor de Caja, **quiero** revisar la venta y el motivo de una anulación solicitada, **para** aprobarla o rechazarla dentro de mis facultades sin confundirla con una devolución.

**Criterios de aceptación**

- CA-01 — **DADO** que hay una solicitud de anulación vigente y el responsable tiene alcance y facultad,\
  **CUANDO** la aprueba,\
  **ENTONCES** queda una autorización para esa venta y anulación, con actor, fecha y motivo, sin ejecutar aún la corrección.
- CA-02 — **DADO** que el responsable competente rechaza la solicitud con motivo,\
  **CUANDO** se registra la decisión,\
  **ENTONCES** el estado de la solicitud y el historial reflejan el rechazo, sin afectar venta, caja o stock.
- CA-03 — **DADO** que la solicitud excede la facultad del Supervisor,\
  **CUANDO** intenta resolverla,\
  **ENTONCES** se deniega la decisión y el caso puede escalar según la política, sin modificar la venta.

**Bloqueada por:** HU-POS-10, HU-AUT-02
**Relacionada con:** HU-AUT-04, HU-DEV-05

### Caja y turnos

Que la caja de cada sucursal cuadre, conserve sus turnos y resuelva diferencias e incidencias.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-CAJ-01 | Apertura de caja con fondo inicial | Must | Sí |
| HU-CAJ-02 | Registrar ingreso o retiro de efectivo | Must | No |
| HU-CAJ-03 | Clasificar gasto operativo y retiro personal | Must | No |
| HU-CAJ-04 | Cierre de turno sin descuadre | Must | Sí |
| HU-CAJ-05 | Cierre con diferencia de caja | Must | Sí |
| HU-CAJ-06 | Consultar historial de múltiples turnos | Must | No |
| HU-CAJ-07 | Supervisor gestiona múltiples cajas asignadas | Should | No |
| HU-CAJ-08 | Supervisor gestiona incidencia de pago rechazado o incierto | Should | Sí |
| HU-CAJ-09 | Entrega de turno con incidencias pendientes | Should | Sí |
| HU-CAJ-10 | Cajero realiza arqueo y solicita cierre supervisor | Must | Sí |
| HU-CAJ-11 | Resolver una solicitud de cierre de turno | Should | Sí |

#### HU-CAJ-01 · Apertura de caja con fondo inicial
**Épica:** Caja y turnos · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Cajero autorizado, **quiero** abrir mi caja con un fondo inicial, **para** comenzar un turno con saldo identificable.

**Criterios de aceptación**

- CA-01 — **DADO** que la caja está cerrada y el Cajero tiene la asignación y autorización de apertura aplicables,\
  **CUANDO** confirma un fondo inicial de $20.000,\
  **ENTONCES** se identifica el nuevo turno, sucursal, caja, responsable, hora y fondo y POS puede operar en ese turno.
- CA-02 — **DADO** que dos confirmaciones intentan abrir turnos incompatibles en la misma caja,\
  **CUANDO** se procesan las solicitudes,\
  **ENTONCES** una sola crea turno y la otra informa que la caja ya está abierta.

**Bloqueada por:** HU-ORG-08
**Relacionada con:** —

#### HU-CAJ-02 · Registrar ingreso o retiro de efectivo
**Épica:** Caja y turnos · **Prioridad:** Must

**Como** Cajero, **quiero** registrar ingresos y retiros de efectivo, **para** mantener correcto el saldo esperado del turno.

**Criterios de aceptación**

- CA-01 — **DADO** que el turno tiene $20.000 esperados,\
  **CUANDO** el operador autorizado registra ingreso de $5.000 y retiro de $3.000 con los motivos exigidos,\
  **ENTONCES** el efectivo esperado queda en $22.000 y el historial conserva ambos movimientos, actores y caja, separados de ventas.
- CA-02 — **DADO** que el importe es negativo, falta un motivo obligatorio o se intenta registrar en otra caja,\
  **CUANDO** se confirma el movimiento,\
  **ENTONCES** se rechaza sin afectar los saldos.

**Bloqueada por:** HU-CAJ-01
**Relacionada con:** HU-CAJ-03, HU-POS-03

#### HU-CAJ-03 · Clasificar gasto operativo y retiro personal
**Épica:** Caja y turnos · **Prioridad:** Must

**Como** Propietario, **quiero** separar gastos operativos de retiros del propietario, **para** presentar resultados financieros sin clasificaciones erróneas.

**Criterios de aceptación**

- CA-01 — **DADO** que se registra un gasto operativo y un retiro personal por $2.000 cada uno desde la misma caja,\
  **CUANDO** se consultan efectivo y egresos,\
  **ENTONCES** el efectivo baja $4.000 y solo el gasto operativo reduce el resultado de ese tipo, clasificándose el retiro por separado.
- CA-02 — **DADO** que un gasto se relaciona con una compra de inventario,\
  **CUANDO** se registra con su referencia,\
  **ENTONCES** se puede consultar el vínculo sin generar otra venta ni duplicar el egreso.

**Bloqueada por:** HU-CAJ-01
**Relacionada con:** HU-CAJ-02, HU-REP-01

#### HU-CAJ-04 · Cierre de turno sin descuadre
**Épica:** Caja y turnos · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Cajero, **quiero** cerrar un turno sin descuadre, **para** dejar constancia de los importes contados y esperados.

**Criterios de aceptación**

- CA-01 — **DADO** que el efectivo esperado y contado coinciden y se cumplen las autorizaciones de cierre,\
  **CUANDO** la persona responsable confirma el arqueo,\
  **ENTONCES** se cierra el turno con saldo esperado, contado y diferencia cero, y se conservan sus movimientos.
- CA-02 — **DADO** que el turno anterior fue cerrado con arqueo,\
  **CUANDO** se abre un nuevo turno en la misma caja,\
  **ENTONCES** sus movimientos, fondo y fecha se registran por separado del turno cerrado.
- CA-03 — **DADO** que el arqueo es obligatorio y aún no existe,\
  **CUANDO** se intenta cerrar el turno,\
  **ENTONCES** se rechaza el cierre y el turno queda abierto.

**Bloqueada por:** HU-CAJ-01
**Relacionada con:** HU-CAJ-05, HU-CAJ-10, HU-CAJ-11, HU-POS-01, HU-POS-03

#### HU-CAJ-05 · Cierre con diferencia de caja
**Épica:** Caja y turnos · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Cajero, **quiero** registrar y gestionar un descuadre, **para** explicar diferencias sin alterar el historial.

**Criterios de aceptación**

- CA-01 — **DADO** que el turno registra $30.000 esperados y el Cajero cuenta $28.000,\
  **CUANDO** guarda el arqueo,\
  **ENTONCES** se registra un faltante de $2.000 con persona y turno, visible en la revisión y en el cierre con observaciones si se autoriza.
- CA-02 — **DADO** que existe un descuadre registrado,\
  **CUANDO** se intenta cuadrar sobrescribiendo movimientos o abrir un turno siguiente,\
  **ENTONCES** el historial conserva el cálculo original y la evidencia del descuadre.

**Bloqueada por:** HU-CAJ-01
**Relacionada con:** HU-AUT-01, HU-CAJ-04, HU-CAJ-10, HU-CAJ-11

#### HU-CAJ-06 · Consultar historial de múltiples turnos
**Épica:** Caja y turnos · **Prioridad:** Must

**Como** Supervisor de Caja, **quiero** consultar el historial de turnos, **para** revisar movimientos de jornadas anteriores.

**Criterios de aceptación**

- CA-01 — **DADO** que una caja tiene dos turnos históricos con movimientos distintos,\
  **CUANDO** el usuario filtra primero por uno y luego por el otro,\
  **ENTONCES** cada período muestra únicamente movimientos, caja, sucursal y efectivo esperado de ese turno.
- CA-02 — **DADO** que se abre un turno nuevo o se intenta consultar una caja ajena,\
  **CUANDO** se revisa el historial,\
  **ENTONCES** los turnos anteriores se conservan y los movimientos de ámbitos ajenos no aparecen.

**Bloqueada por:** HU-CAJ-01
**Relacionada con:** HU-CAJ-04, HU-CAJ-05, HU-REP-01

#### HU-CAJ-07 · Supervisor gestiona múltiples cajas asignadas
**Épica:** Caja y turnos · **Prioridad:** Should

**Como** Supervisor de Caja, **quiero** supervisar varias cajas asignadas, **para** resolver incidencias sin mezclar turnos.

**Criterios de aceptación**

- CA-01 — **DADO** que el Supervisor tiene dos cajas asignadas y la sucursal tiene una tercera fuera de su ámbito,\
  **CUANDO** consulta turnos y movimientos,\
  **ENTONCES** ve los resultados separados por las dos cajas permitidas y se bloquea el acceso a la tercera.
- CA-02 — **DADO** que el Supervisor ejecuta una acción autorizada en una de sus cajas,\
  **CUANDO** se consulta la bitácora,\
  **ENTONCES** la acción identifica a la persona supervisora, la caja y el turno correctos.

**Bloqueada por:** HU-CAJ-01
**Relacionada con:** HU-CAJ-09, HU-USR-08

#### HU-CAJ-08 · Supervisor gestiona incidencia de pago rechazado o incierto
**Épica:** Caja y turnos · **Prioridad:** Should · **Decisión abierta:** sí

**Como** Supervisor de Caja, **quiero** gestionar un cobro rechazado o incierto, **para** evitar duplicar ingresos durante la conciliación.

**Criterios de aceptación**

- CA-01 — **DADO** que hay un pago rechazado o incierto de una caja asignada,\
  **CUANDO** el Supervisor abre la incidencia,\
  **ENTONCES** ve caja, venta o intento, fecha, actor, referencia y estado verificado.
- CA-02 — **DADO** que el resultado sigue incierto,\
  **CUANDO** el Supervisor intenta cerrar sin evidencia,\
  **ENTONCES** la incidencia sigue pendiente y la venta no figura cobrada por el solo paso del tiempo.
- CA-03 — **DADO** que llega confirmación del medio de pago o evidencia de rechazo,\
  **CUANDO** el Supervisor concilia la operación,\
  **ENTONCES** se registra el resultado y su evidencia, y una respuesta repetida no duplica el cobro.

**Bloqueada por:** HU-POS-04
**Relacionada con:** HU-AUT-06, HU-POS-12

#### HU-CAJ-09 · Entrega de turno con incidencias pendientes
**Épica:** Caja y turnos · **Prioridad:** Should · **Decisión abierta:** sí

**Como** Supervisor de Caja, **quiero** entregar el turno con incidencias registradas, **para** permitir continuidad y seguimiento del siguiente responsable.

**Criterios de aceptación**

- CA-01 — **DADO** que el turno tiene una diferencia y una incidencia de pago pendientes y la política permite traspasarlo,\
  **CUANDO** los responsables confirman la entrega,\
  **ENTONCES** el receptor puede consultar los pendientes, el historial identifica quién entrega y recibe, y los movimientos previos conservan su autor.
- CA-02 — **DADO** que el traspaso no equivale al cierre según la política vigente,\
  **CUANDO** se consulta el estado de las incidencias,\
  **ENTONCES** siguen abiertas y no se presenta un cierre confirmado solo por la entrega.

**Bloqueada por:** HU-CAJ-08
**Relacionada con:** HU-CAJ-04, HU-CAJ-07, HU-CAJ-10, HU-CAJ-11

#### HU-CAJ-10 · Cajero realiza arqueo y solicita cierre supervisor
**Épica:** Caja y turnos · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Cajero, **quiero** realizar el arqueo y solicitar cierre al supervisor, **para** cerrar la jornada con control de diferencias.

**Criterios de aceptación**

- CA-01 — **DADO** que el Cajero cuenta el efectivo y la política exige autorización supervisora,\
  **CUANDO** registra el arqueo y solicita cierre,\
  **ENTONCES** el turno sigue abierto y la solicitud pendiente identifica Cajero, caja, turno, importe esperado, contado y diferencia.
- CA-02 — **DADO** que el arqueo presenta un faltante,\
  **CUANDO** el Supervisor consulta la solicitud,\
  **ENTONCES** puede ver el faltante sin que se cambie el conteo ni se atribuya al Supervisor.

**Bloqueada por:** HU-CAJ-01
**Relacionada con:** HU-AUT-01, HU-CAJ-04, HU-CAJ-05, HU-CAJ-09, HU-CAJ-11

#### HU-CAJ-11 · Resolver una solicitud de cierre de turno
**Épica:** Caja y turnos · **Prioridad:** Should · **Decisión abierta:** sí

**Como** Supervisor de Caja, **quiero** aprobar o rechazar el arqueo presentado por un Cajero, **para** cerrar el turno solo con una decisión atribuible.

**Criterios de aceptación**

- CA-01 — **DADO** que hay una solicitud de cierre con arqueo válido de una caja asignada,\
  **CUANDO** el Supervisor aprueba,\
  **ENTONCES** el turno se cierra y el historial distingue al Cajero que contó de la persona que aprobó.
- CA-02 — **DADO** que el Supervisor rechaza con motivo o la solicitud pertenece a otra caja,\
  **CUANDO** intenta resolverla,\
  **ENTONCES** el rechazo autorizado conserva el arqueo con su motivo y el turno abierto, y el intento fuera de alcance no cambia la solicitud.

**Bloqueada por:** HU-CAJ-10
**Relacionada con:** HU-CAJ-04, HU-CAJ-05, HU-CAJ-09

### Clientes y fiados

Que el cliente tenga una cuenta confiable de su deuda, con cargos, abonos y seguimiento.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-FIA-01 | Crear y consultar ficha de cliente | Must | No |
| HU-FIA-02 | Registrar cargo por venta a fiado | Must | No |
| HU-FIA-03 | Registrar abono parcial | Must | Sí |
| HU-FIA-04 | Liquidar saldo y conservar historial | Must | No |
| HU-FIA-05 | Límite de fiado y aprobación extraordinaria | Should | Sí |
| HU-FIA-06 | Seguimiento de deuda y antigüedad | Should | Sí |

#### HU-FIA-01 · Crear y consultar ficha de cliente
**Épica:** Clientes y fiados · **Prioridad:** Must

**Como** Cajero, **quiero** crear y consultar fichas de clientes, **para** asociar cada deuda a una persona correcta.

**Criterios de aceptación**

- CA-01 — **DADO** que la persona tiene facultad vigente para crear fichas de clientes,\
  **CUANDO** registra los datos requeridos y consulta la ficha,\
  **ENTONCES** la ficha se conserva en el ámbito aplicable y muestra el saldo con su origen, sin exigir datos ajenos al propósito.
- CA-02 — **DADO** que el usuario carece de acceso al cliente o el contacto externo no está autorizado,\
  **CUANDO** intenta consultar datos personales o enviar un mensaje,\
  **ENTONCES** se deniega la acción correspondiente y no se exponen datos de otros negocios.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** —

#### HU-FIA-02 · Registrar cargo por venta a fiado
**Épica:** Clientes y fiados · **Prioridad:** Must

**Como** Cajero, **quiero** que una venta a fiado genere un cargo en la cuenta del cliente, **para** conocer la deuda pendiente sin registrarla como efectivo cobrado.

**Criterios de aceptación**

- CA-01 — **DADO** que la venta a crédito es válida y está vinculada al cliente autorizado,\
  **CUANDO** se confirma la operación,\
  **ENTONCES** el libro del cliente muestra un único cargo con importe, venta, fecha y actor, el saldo aumenta y el efectivo se mantiene.
- CA-02 — **DADO** que no puede registrarse el cargo o el cliente no tiene autorización vigente,\
  **CUANDO** se intenta confirmar,\
  **ENTONCES** la venta a fiado no figura como completada y no se registra una deuda sin su venta ni un ingreso en efectivo.

**Bloqueada por:** HU-FIA-01
**Relacionada con:** HU-FIA-05, HU-POS-07

#### HU-FIA-03 · Registrar abono parcial
**Épica:** Clientes y fiados · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Cajero, **quiero** registrar abonos parciales a una deuda, **para** reducir el saldo y registrar el cobro una sola vez.

**Criterios de aceptación**

- CA-01 — **DADO** que el cliente debe $10.000 y el Cajero confirma un abono en efectivo por $4.000 en su turno,\
  **CUANDO** se procesa y luego se repite la misma confirmación,\
  **ENTONCES** el saldo queda en $6.000 y caja y reportes muestran un solo cobro de $4.000 sin otra venta.
- CA-02 — **DADO** que el importe es negativo, supera el saldo permitido o corresponde a otro cliente,\
  **CUANDO** se intenta confirmar,\
  **ENTONCES** se deniega y quedan intactos saldo, historial y caja.

**Bloqueada por:** HU-FIA-02, HU-CAJ-01
**Relacionada con:** —

#### HU-FIA-04 · Liquidar saldo y conservar historial
**Épica:** Clientes y fiados · **Prioridad:** Must

**Como** Cajero, **quiero** liquidar una deuda y consultar su historial, **para** mostrar saldo cero conservando los movimientos.

**Criterios de aceptación**

- CA-01 — **DADO** que la deuda vigente es $6.000 y se confirma un abono válido de $6.000,\
  **CUANDO** se consulta la cuenta,\
  **ENTONCES** figura saldada con saldo cero, comprobación del abono y cargos anteriores consultables.
- CA-02 — **DADO** que ya se liquidó el saldo,\
  **CUANDO** se reenvía el abono o se intenta pagar otra vez la misma deuda,\
  **ENTONCES** no hay un nuevo cargo, saldo negativo ni cobro duplicado.

**Bloqueada por:** HU-FIA-03
**Relacionada con:** HU-FIA-06

#### HU-FIA-05 · Límite de fiado y aprobación extraordinaria
**Épica:** Clientes y fiados · **Prioridad:** Should · **Decisión abierta:** sí

**Como** Cajero, **quiero** solicitar autorización para exceder un límite de fiado, **para** ofrecer una excepción controlada al cliente.

**Criterios de aceptación**

- CA-01 — **DADO** que el importe supera el crédito disponible,\
  **CUANDO** el Cajero intenta confirmar el fiado,\
  **ENTONCES** se bloquea la venta a crédito y puede solicitar una excepción por cliente, operación, sucursal e importe.
- CA-02 — **DADO** que el responsable otorga una excepción vigente que identifica cliente, compra e importe,\
  **CUANDO** el Cajero confirma la operación,\
  **ENTONCES** esa venta consume la aprobación una vez y ninguna otra compra puede usarla.
- CA-03 — **DADO** que el responsable rechaza la excepción,\
  **CUANDO** el Cajero intenta confirmar la venta a fiado,\
  **ENTONCES** la venta sigue sin confirmarse a crédito y la deuda no cambia.

**Bloqueada por:** HU-FIA-01, HU-AUT-05
**Relacionada con:** HU-FIA-02, HU-POS-07

#### HU-FIA-06 · Seguimiento de deuda y antigüedad
**Épica:** Clientes y fiados · **Prioridad:** Should · **Decisión abierta:** sí

**Como** Administrador de Sucursal, **quiero** consultar la antigüedad de las deudas, **para** priorizar el seguimiento de clientes pendientes.

**Criterios de aceptación**

- CA-01 — **DADO** que hay cargos y abonos registrados en fechas distintas,\
  **CUANDO** el responsable consulta deuda y antigüedad en un período permitido,\
  **ENTONCES** el total reconcilia con los saldos de los clientes y la antigüedad usa las fechas registradas y la regla acordada.
- CA-02 — **DADO** que existen clientes de ámbitos ajenos o el contacto no está permitido,\
  **CUANDO** se filtra el reporte o se intenta contactar,\
  **ENTONCES** los datos ajenos quedan fuera y cualquier comunicación queda sujeta a autorización.

**Bloqueada por:** HU-FIA-02
**Relacionada con:** HU-FIA-04, HU-REP-01

### Reportes y estadísticas

Que los responsables consulten resultados confiables por sucursal, marca u organización, filtrados por fecha.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-REP-01 | Reportes por sucursal y rango de fechas | Must | No |
| HU-REP-02 | Resumen consolidado por marca | Must | Sí |
| HU-REP-03 | Resumen consolidado por organización | Must | Sí |
| HU-REP-04 | Cálculo de margen estimado y movimientos | Should | Sí |
| HU-REP-05 | Exportación de reportes autorizados | Should | No |
| HU-REP-06 | Comparar ventas y cobros por período sin doble contabilización | Should | No |

#### HU-REP-01 · Reportes por sucursal y rango de fechas
**Épica:** Reportes y estadísticas · **Prioridad:** Must

**Como** Administrador de Sucursal, **quiero** filtrar reportes por sucursal y período, **para** analizar ventas y cobros del intervalo correcto.

**Criterios de aceptación**

- CA-01 — **DADO** que hay ventas, abonos y devoluciones fechados en una sucursal,\
  **CUANDO** el responsable cambia el filtro de período,\
  **ENTONCES** ventas netas, cobros y devoluciones se recalculan con la fecha del evento aplicable y un abono no suma una venta.
- CA-02 — **DADO** que el período seleccionado carece de ventas,\
  **CUANDO** se consulta el reporte,\
  **ENTONCES** el total es $0 y se muestra el estado vacío para ese ámbito.

**Bloqueada por:** HU-POS-03
**Relacionada con:** HU-CAJ-03, HU-CAJ-04, HU-CAJ-06, HU-FIA-06, HU-INV-14

#### HU-REP-02 · Resumen consolidado por marca
**Épica:** Reportes y estadísticas · **Prioridad:** Must · **Decisión abierta:** sí

**Como** responsable autorizado de una marca, **quiero** consultar los resultados consolidados de sus sucursales autorizadas, **para** comparar el desempeño de los locales de mi ámbito.

**Criterios de aceptación**

- CA-01 — **DADO** que el Administrador General tiene la marca A y existe otra marca B,\
  **CUANDO** consulta el consolidado de A,\
  **ENTONCES** el total coincide con el desglose de sucursales autorizadas y se indica cualquier exclusión por alcance sin exponer datos de B.
- CA-02 — **DADO** que el Administrador de Sucursal carece de la facultad limitada de consolidación,\
  **CUANDO** pide el reporte de marca,\
  **ENTONCES** se deniega el agregado y permanece disponible su reporte de sucursal.

**Bloqueada por:** HU-REP-01
**Relacionada con:** HU-CAL-02, HU-ORG-06, HU-REP-05

#### HU-REP-03 · Resumen consolidado por organización
**Épica:** Reportes y estadísticas · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Propietario, **quiero** consultar los resultados de mi organización y de sus marcas, **para** entender el desempeño conjunto de mis negocios.

**Criterios de aceptación**

- CA-01 — **DADO** que el Propietario tiene acceso a una organización con varias marcas,\
  **CUANDO** consulta el consolidado y abre una marca,\
  **ENTONCES** los totales se desglosan por marca autorizada y se distinguen ventas, cobros, deuda, gastos y margen estimado.
- CA-02 — **DADO** que un Administrador General solo tiene acceso a marca o el usuario pide otra organización,\
  **CUANDO** solicita el consolidado de organización,\
  **ENTONCES** se deniega el ámbito no autorizado sin exponer agregados ajenos.

**Bloqueada por:** HU-REP-01
**Relacionada con:** HU-ORG-06, HU-REP-02

#### HU-REP-04 · Cálculo de margen estimado y movimientos
**Épica:** Reportes y estadísticas · **Prioridad:** Should · **Decisión abierta:** sí

**Como** Propietario, **quiero** consultar márgenes estimados y movimientos, **para** distinguir ventas, costos y retiros.

**Criterios de aceptación**

- CA-01 — **DADO** que el ámbito y período seleccionados tienen ventas, costos de productos vendidos, gastos operativos y retiros personales registrados,\
  **CUANDO** el Propietario consulta el reporte,\
  **ENTONCES** el sistema identifica los importes usados para calcular el margen según la fórmula acordada y presenta los gastos operativos y los retiros personales por separado. Los retiros quedan fuera del cálculo de margen y de los gastos operativos.
- CA-02 — **DADO** que uno o más productos vendidos no tienen un costo disponible para el cálculo,\
  **CUANDO** el Propietario consulta el reporte,\
  **ENTONCES** el sistema identifica los productos o líneas sin costo y advierte qué parte del resultado queda afectada. El resultado se presenta como estimación y no como un valor completo.

**Bloqueada por:** HU-REP-01
**Relacionada con:** HU-CAJ-03, HU-INV-03, HU-REP-06

#### HU-REP-05 · Exportación de reportes autorizados
**Épica:** Reportes y estadísticas · **Prioridad:** Should

**Como** Propietario, **quiero** exportar reportes de mi ámbito, **para** compartir información sin exponer otros negocios.

**Criterios de aceptación**

- CA-01 — **DADO** que el Propietario filtra un reporte por sucursal y período y puede exportarlo,\
  **CUANDO** descarga el archivo,\
  **ENTONCES** contiene las filas y valores autorizados del filtro, con fechas y moneda coherentes.
- CA-02 — **DADO** que la descarga solicita expresamente una organización ajena,\
  **CUANDO** se intenta exportar,\
  **ENTONCES** el servidor la deniega sin entregar un archivo con datos de ese ámbito.
- CA-03 — **DADO** que el usuario puede exportar totales pero no datos personales del cliente,\
  **CUANDO** descarga el reporte autorizado,\
  **ENTONCES** el archivo conserva los totales permitidos y no contiene datos personales.

**Bloqueada por:** HU-REP-01
**Relacionada con:** HU-REP-02

#### HU-REP-06 · Comparar ventas y cobros por período sin doble contabilización
**Épica:** Reportes y estadísticas · **Prioridad:** Should

**Como** Propietario, **quiero** comparar ventas y cobros por período, **para** evitar duplicar abonos y devoluciones en los indicadores.

**Criterios de aceptación**

- CA-01 — **DADO** que en el período se registra una venta de $10.000 en efectivo, una de $5.000 a fiado y un abono de $2.000,\
  **CUANDO** se consulta el reporte,\
  **ENTONCES** ventas son $15.000, cobros $12.000 y deuda pendiente $3.000, con el abono contabilizado solo como cobro.
- CA-02 — **DADO** que el abono ocurre en el período siguiente,\
  **CUANDO** se consultan ambos períodos,\
  **ENTONCES** las ventas permanecen en su fecha y el abono figura como cobro en su propio período.

**Bloqueada por:** HU-REP-01, HU-FIA-03
**Relacionada con:** HU-REP-04

### Calendario y actividades

Que las tareas y recordatorios del negocio tengan responsable y fecha visibles en el ámbito autorizado.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-CAL-01 | Crear recordatorio de entrega o actividad | Should | No |
| HU-CAL-02 | Vista consolidada de actividades de marca | Could | No |
| HU-CAL-03 | Consultar y marcar actividad de calendario de sucursal | Should | No |

#### HU-CAL-01 · Crear recordatorio de entrega o actividad
**Épica:** Calendario y actividades · **Prioridad:** Should

**Como** Administrador de Sucursal, **quiero** crear recordatorios y actividades de la sucursal, **para** organizar entregas y tareas próximas.

**Criterios de aceptación**

- CA-01 — **DADO** que la persona tiene facultad de edición y una entrega corresponde a una orden existente,\
  **CUANDO** crea un recordatorio,\
  **ENTONCES** la actividad queda en su sucursal con fecha y referencia navegable a la orden sin marcarla recibida.
- CA-02 — **DADO** que la actividad es general o pertenece a otro ámbito,\
  **CUANDO** se intenta guardarla,\
  **ENTONCES** una actividad autorizada puede quedar sin orden y la creación en ámbito ajeno se rechaza.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** HU-COM-03

#### HU-CAL-02 · Vista consolidada de actividades de marca
**Épica:** Calendario y actividades · **Prioridad:** Could

**Como** Administrador General, **quiero** ver un calendario consolidado de la marca, **para** coordinar actividades de varias sucursales.

**Criterios de aceptación**

- CA-01 — **DADO** que el Administrador General tiene una marca con dos locales autorizados y otro fuera de alcance,\
  **CUANDO** consulta la agenda consolidada con un filtro de fecha,\
  **ENTONCES** se ven una sola vez las actividades correspondientes, con sucursal y responsable, sin datos del otro local.
- CA-02 — **DADO** que carece de facultad de edición sobre determinado evento,\
  **CUANDO** intenta modificarlo desde el consolidado,\
  **ENTONCES** se deniega el cambio y el evento conserva su estado.

**Bloqueada por:** HU-CAL-01
**Relacionada con:** HU-REP-02

#### HU-CAL-03 · Consultar y marcar actividad de calendario de sucursal
**Épica:** Calendario y actividades · **Prioridad:** Should

**Como** Administrador de Sucursal, **quiero** consultar y marcar el estado de mis actividades, **para** seguir compromisos sin cambiar los de otras sucursales.

**Criterios de aceptación**

- CA-01 — **DADO** que el Administrador tiene facultad sobre una actividad de su sucursal,\
  **CUANDO** registra su finalización,\
  **ENTONCES** se actualiza el estado y se preservan ámbito y responsable sin recepcionar mercadería.
- CA-02 — **DADO** que el Cajero o Supervisor solo tiene permiso de consulta, o una actividad pertenece a un ámbito ajeno,\
  **CUANDO** intenta marcarla como completada,\
  **ENTONCES** se deniega la modificación y se conserva el estado original.

**Bloqueada por:** HU-CAL-01
**Relacionada con:** HU-USR-07

### Autorizaciones

Que las excepciones comerciales se soliciten, decidan, escalen y consuman con trazabilidad.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-AUT-01 | Solicitar autorización vinculada a operación | Must | No |
| HU-AUT-02 | Aprobar o rechazar una solicitud | Must | No |
| HU-AUT-03 | Bandeja consolidada de autorizaciones | Should | Sí |
| HU-AUT-04 | Escalar solicitud al responsable siguiente dentro del alcance | Should | Sí |
| HU-AUT-05 | Autorizar descuento o fiado y consumir aprobación una sola vez | Must | No |
| HU-AUT-06 | Resolver o escalar una incidencia operativa con cierre verificable | Should | Sí |
| HU-AUT-07 | Impedir uso de una autorización vencida | Should | Sí |

#### HU-AUT-01 · Solicitar autorización vinculada a operación
**Épica:** Autorizaciones · **Prioridad:** Must

**Como** trabajador que necesita ejecutar una operación restringida, **quiero** enviar una solicitud vinculada a esa operación, **para** que el responsable pueda decidir sobre el caso concreto.

**Criterios de aceptación**

- CA-01 — **DADO** que una operación requiere autorización y tiene referencia, ámbito e importe o cantidad,\
  **CUANDO** el solicitante envía la petición,\
  **ENTONCES** queda pendiente, identifica operación, solicitante y alcance y permite al responsable autorizado abrir el detalle.
- CA-02 — **DADO** que la solicitud queda pendiente o se refiere a otro tipo de operación,\
  **CUANDO** se intenta usarla para ejecutar un cambio,\
  **ENTONCES** se bloquea el efecto comercial y no se amplía la autorización a otra operación.

**Bloqueada por:** HU-ACC-08
**Relacionada con:** HU-AUT-07, HU-CAJ-05, HU-INV-06

#### HU-AUT-02 · Aprobar o rechazar una solicitud
**Épica:** Autorizaciones · **Prioridad:** Must

**Como** responsable autorizado de una operación, **quiero** aprobar o rechazar solicitudes dentro de mi alcance, **para** que cada excepción tenga una decisión atribuible y vinculada a su operación.

**Criterios de aceptación**

- CA-01 — **DADO** que la persona puede resolver la solicitud conforme al tipo de operación y su ámbito,\
  **CUANDO** registra la aprobación o el rechazo con motivo,\
  **ENTONCES** el sistema conserva actor, ámbito, fecha y decisión vinculados a la solicitud.
- CA-02 — **DADO** que la solicitud está fuera de su ámbito o la política impide autoaprobarla,\
  **CUANDO** se intenta aprobar,\
  **ENTONCES** la solicitud conserva su estado y no se genera una aprobación.
- CA-03 — **DADO** que se registra una decisión de aprobación o rechazo,\
  **CUANDO** se consulta la operación comercial antes de ejecutarla,\
  **ENTONCES** la decisión por sí sola no cambia caja, deuda ni existencias.

**Bloqueada por:** HU-AUT-01
**Relacionada con:** HU-AUT-07, HU-USR-09

#### HU-AUT-03 · Bandeja consolidada de autorizaciones
**Épica:** Autorizaciones · **Prioridad:** Should · **Decisión abierta:** sí

**Como** Propietario, **quiero** consultar una bandeja consolidada de solicitudes, **para** atender pendientes de todos mis ámbitos autorizados.

**Criterios de aceptación**

- CA-01 — **DADO** que el responsable tiene varias sucursales autorizadas y hay solicitudes de otro ámbito,\
  **CUANDO** filtra la bandeja por tipo, estado y sucursal,\
  **ENTONCES** cada fila visible muestra origen, responsable y prioridad aplicable, y las solicitudes ajenas quedan fuera.
- CA-02 — **DADO** que el usuario cambia de sucursal operativa o intenta actuar desde el consolidado,\
  **CUANDO** abre o resuelve una solicitud,\
  **ENTONCES** la consulta y la decisión aplican sus respectivos alcances y el cambio de contexto no concede facultades.

**Bloqueada por:** HU-AUT-01
**Relacionada con:** HU-AUT-02, HU-AUT-04, HU-ORG-06

#### HU-AUT-04 · Escalar solicitud al responsable siguiente dentro del alcance
**Épica:** Autorizaciones · **Prioridad:** Should · **Decisión abierta:** sí

**Como** responsable de una solicitud que supera mis facultades, **quiero** derivarla a quien puede resolverla, **para** que el solicitante reciba una decisión sin perder el historial.

**Criterios de aceptación**

- CA-01 — **DADO** que una solicitud supera la facultad del responsable actual,\
  **CUANDO** este la escala conforme a la regla vigente,\
  **ENTONCES** el siguiente responsable autorizado de la organización recibe el caso con historial, motivo y estado escalado, visible para el solicitante.
- CA-02 — **DADO** que el destinatario no tiene autoridad o pertenece a otra organización,\
  **CUANDO** se intenta escalar,\
  **ENTONCES** se rechaza la selección y se conserva la asignación y decisión anteriores.

**Bloqueada por:** HU-AUT-01
**Relacionada con:** HU-AUT-02, HU-AUT-03, HU-COM-04, HU-DEV-02

#### HU-AUT-05 · Autorizar descuento o fiado y consumir aprobación una sola vez
**Épica:** Autorizaciones · **Prioridad:** Must

**Como** Cajero, **quiero** consumir una autorización para un descuento o fiado específico, **para** evitar reutilizar permisos entre operaciones.

**Criterios de aceptación**

- CA-01 — **DADO** que la aprobación vigente identifica un descuento o fiado de una venta con importe y condiciones concretos,\
  **CUANDO** se confirma esa venta, incluso con dos solicitudes simultáneas,\
  **ENTONCES** se registra una única operación autorizada y un único consumo con identidad de solicitante y aprobador.
- CA-02 — **DADO** que se cambian carrito, cliente, importe o venta, o la autorización ya se consumió,\
  **CUANDO** se intenta aplicar la decisión anterior,\
  **ENTONCES** se rechaza su uso y se requiere evaluación conforme a la política.

**Bloqueada por:** HU-AUT-07
**Relacionada con:** HU-FIA-05, HU-POS-06, HU-POS-07

#### HU-AUT-06 · Resolver o escalar una incidencia operativa con cierre verificable
**Épica:** Autorizaciones · **Prioridad:** Should · **Decisión abierta:** sí

**Como** Administrador General, **quiero** resolver incidencias con evidencia de cierre, **para** asegurar seguimiento de cada excepción.

**Criterios de aceptación**

- CA-01 — **DADO** que una incidencia de marca está asignada a un gestor con autoridad,\
  **CUANDO** registra decisión y evidencia,\
  **ENTONCES** el solicitante puede consultar estado, motivo, actor y efecto en su ámbito sin que se duplique el resultado al repetir la confirmación.
- CA-02 — **DADO** que la incidencia excede la competencia del gestor,\
  **CUANDO** la escala al responsable válido según la política,\
  **ENTONCES** se conserva el motivo original y el historial, y escalar no ejecuta la operación restringida.

**Bloqueada por:** HU-AUT-04
**Relacionada con:** HU-CAJ-08

#### HU-AUT-07 · Impedir uso de una autorización vencida
**Épica:** Autorizaciones · **Prioridad:** Should · **Decisión abierta:** sí

**Como** responsable de una operación, **quiero** comprobar la vigencia de su autorización al ejecutarla, **para** evitar aplicar decisiones caducadas.

**Criterios de aceptación**

- CA-01 — **DADO** que una aprobación venció o se revocó conforme a la política,\
  **CUANDO** la persona intenta ejecutar la operación vinculada,\
  **ENTONCES** se informa que carece de vigencia, sin consumo ni cambio comercial.
- CA-02 — **DADO** que la aprobación pertenece a otra sucursal,\
  **CUANDO** se intenta aplicarla desde el nuevo contexto,\
  **ENTONCES** se deniega y se conserva la autorización en su ámbito original.

**Bloqueada por:** HU-AUT-02
**Relacionada con:** HU-AUT-01, HU-AUT-05, HU-DEV-05, HU-INV-18

### Configuración e integraciones

Que cada sucursal configure sus medios de pago y la modalidad de emisión tributaria de su contribuyente y pueda consultar el estado verificable de los servicios habilitados.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-CFG-01 | Configurar medios de pago por sucursal | Must | Sí |
| HU-CFG-02 | Configurar documentos de venta por sucursal | Must | Sí |

#### HU-CFG-01 · Configurar medios de pago por sucursal
**Épica:** Configuración e integraciones · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Propietario, **quiero** definir los medios de pago permitidos por sucursal, **para** que cada venta use opciones habilitadas para ese establecimiento.

**Criterios de aceptación**

- CA-01 — **DADO** que los medios habilitados de A y B son independientes,\
  **CUANDO** el Propietario deshabilita uno en A,\
  **ENTONCES** POS de A lo deja de ofrecer y los medios de B se mantienen.
- CA-02 — **DADO** que un medio depende de un servicio externo y está indisponible,\
  **CUANDO** el Cajero consulta sus opciones o intenta confirmar por ese medio,\
  **ENTONCES** se indica su estado y seleccionar el medio no registra un cobro aprobado.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** HU-CFG-02, HU-ORG-09, HU-POS-04

#### HU-CFG-02 · Configurar documentos de venta por sucursal
**Épica:** Configuración e integraciones · **Prioridad:** Must · **Decisión abierta:** sí

**Como** Propietario, **quiero** configurar el tratamiento de documentos de venta para cada sucursal y contribuyente, **para** identificar el documento esperado y conocer su estado.

**Criterios de aceptación**

- CA-01 — **DADO** que la sucursal tiene un contribuyente vinculado,\
  **CUANDO** el Propietario guarda los tipos de documento y la modalidad permitida,\
  **ENTONCES** la configuración queda aplicada a ese vínculo y se puede consultar el estado del servicio separado del pago.
- CA-02 — **DADO** que el emisor no confirma la conexión o la emisión,\
  **CUANDO** se consulta el estado documental,\
  **ENTONCES** se muestra el resultado verificable sin inventar folios ni alterar documentos históricos.

**Bloqueada por:** HU-ORG-03
**Relacionada con:** HU-CFG-01, HU-ORG-09

### Administración técnica y soporte

Que la plataforma se opere con cuentas, planes y soporte acotado, sin acceso comercial del Superadministrador.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-SUP-01 | Superadministrador administra planes y cuentas SaaS | Must | No |
| HU-SUP-02 | Registrar y seguir incidencia de soporte | Must | No |
| HU-SUP-03 | Acceso excepcional temporal de soporte | Should | Sí |
| HU-SUP-05 | Consultar métricas de disponibilidad y alertas técnicas | Should | No |
| HU-SUP-06 | Gestionar integración global o incidencia técnica | Should | No |
| HU-SUP-07 | Gestión administrativa de usuario global sin acceso comercial | Must | No |
| HU-SUP-08 | Atender soporte por metadatos cuando no hay acceso excepcional | Should | No |

#### HU-SUP-01 · Superadministrador administra planes y cuentas SaaS
**Épica:** Administración técnica y soporte · **Prioridad:** Must

**Como** Superadministrador, **quiero** administrar cuentas y planes de las organizaciones clientes, **para** mantener el servicio contratado sin intervenir en sus operaciones comerciales.

**Criterios de aceptación**

- CA-01 — **DADO** que el Superadministrador identifica la cuenta SaaS y su organización vinculada,\
  **CUANDO** cambia el plan o estado de esa cuenta,\
  **ENTONCES** solo cambia la cuenta elegida y se auditan el valor anterior y nuevo, la persona y la fecha.
- CA-02 — **DADO** que hay operaciones comerciales registradas,\
  **CUANDO** se consulta su estado después de un cambio de plan,\
  **ENTONCES** ventas, inventario y caja se conservan, y el cambio no acredita un cobro sin confirmación del servicio correspondiente.

**Bloqueada por:** —
**Relacionada con:** —

#### HU-SUP-02 · Registrar y seguir incidencia de soporte
**Épica:** Administración técnica y soporte · **Prioridad:** Must

**Como** superadministrador, **quiero** crear y seguir tickets de soporte, **para** atender incidencias de manera trazable.

**Criterios de aceptación**

- CA-01 — **DADO** que hay una incidencia asociada a una organización,\
  **CUANDO** soporte crea el ticket y registra una decisión de cierre,\
  **ENTONCES** quedan identificador, persona, fechas, cambios de estado y motivo de resolución sin datos de otros clientes.
- CA-02 — **DADO** que un ticket cerrado recibe nueva evidencia o solo se añade una nota a uno abierto,\
  **CUANDO** se actualiza el ticket,\
  **ENTONCES** la reapertura requiere una acción explícita y la nota por sí sola no cambia el estado.

**Bloqueada por:** —
**Relacionada con:** HU-SUP-01, HU-SUP-06

#### HU-SUP-03 · Acceso excepcional temporal de soporte
**Épica:** Administración técnica y soporte · **Prioridad:** Should · **Decisión abierta:** sí

**Como** superadministrador, **quiero** solicitar acceso excepcional temporal de soporte, **para** resolver problemas con consentimiento y límites.

**Criterios de aceptación**

- CA-01 — **DADO** que la incidencia justifica acceso restringido,\
  **CUANDO** el Superadministrador solicita una autorización excepcional,\
  **ENTONCES** se guarda organización, motivo, recursos, acciones y período, y el acceso sigue denegado mientras esté pendiente.
- CA-02 — **DADO** que el permiso está vigente y solo autoriza un recurso de A,\
  **CUANDO** el agente consulta ese recurso y luego intenta abrir B u operar POS,\
  **ENTONCES** la consulta autorizada se audita y se deniegan las acciones fuera del alcance.
- CA-03 — **DADO** que el permiso expira o se revoca,\
  **CUANDO** el agente intenta acceder de nuevo, incluso con la sesión abierta,\
  **ENTONCES** se bloquea el acceso y se conserva la auditoría con actor, incidencia, objeto, acción, fecha y resultado.

**Bloqueada por:** HU-SUP-02
**Relacionada con:** HU-AUT-02, HU-SUP-08

#### HU-SUP-05 · Consultar métricas de disponibilidad y alertas técnicas
**Épica:** Administración técnica y soporte · **Prioridad:** Should

**Como** Superadministrador, **quiero** consultar indicadores técnicos y alertas del servicio, **para** detectar incidentes y priorizar su atención.

**Criterios de aceptación**

- CA-01 — **DADO** que hay métricas de disponibilidad y alertas técnicas,\
  **CUANDO** el Superadministrador consulta el monitoreo,\
  **ENTONCES** cada indicador identifica su fuente y actualización y cada alerta muestra estado y fecha de cambio.
- CA-02 — **DADO** que no hay medición disponible o la persona intenta abrir saldos comerciales desde monitoreo,\
  **CUANDO** consulta el resultado,\
  **ENTONCES** se informa la falta de medición y se deniega el acceso a ventas, clientes o fiados fuera del permiso.

**Bloqueada por:** —
**Relacionada con:** HU-SUP-01

#### HU-SUP-06 · Gestionar integración global o incidencia técnica
**Épica:** Administración técnica y soporte · **Prioridad:** Should

**Como** superadministrador, **quiero** gestionar incidencias e integraciones globales, **para** mantener servicios comunes sin asumir funciones comerciales.

**Criterios de aceptación**

- CA-01 — **DADO** que un servicio global presenta una falla de conexión,\
  **CUANDO** el Superadministrador registra la incidencia,\
  **ENTONCES** la ficha identifica servicio, entorno, estado, actor y fecha, sin exponer secretos ni modificar pagos, impuestos o datos legales de comercios.
- CA-02 — **DADO** que la conexión no está acreditada,\
  **CUANDO** se consulta el estado del servicio,\
  **ENTONCES** la plataforma muestra la indisponibilidad observada y no comunica una certificación o conexión inexistente.

**Bloqueada por:** —
**Relacionada con:** HU-SUP-02, HU-SUP-05

#### HU-SUP-07 · Gestión administrativa de usuario global sin acceso comercial
**Épica:** Administración técnica y soporte · **Prioridad:** Must

**Como** superadministrador, **quiero** administrar cuentas globales sin asumir roles comerciales, **para** gestionar usuarios del servicio con separación de funciones.

**Criterios de aceptación**

- CA-01 — **DADO** que hay una cuenta global con registros de auditoría,\
  **CUANDO** el Superadministrador autorizado modifica su estado o rol permitido,\
  **ENTONCES** la gestión se registra en plataforma y se conserva la auditoría de la persona afectada.
- CA-02 — **DADO** que se completa una gestión de cuenta global,\
  **CUANDO** el operador intenta vender, editar stock o consultar transacciones de un cliente,\
  **ENTONCES** se deniega el acceso comercial que no surja de una autorización independiente.

**Bloqueada por:** —
**Relacionada con:** HU-SUP-01, HU-USR-11

#### HU-SUP-08 · Atender soporte por metadatos cuando no hay acceso excepcional
**Épica:** Administración técnica y soporte · **Prioridad:** Should

**Como** superadministrador, **quiero** consultar metadatos de soporte sin acceso excepcional, **para** diagnosticar incidencias respetando datos comerciales.

**Criterios de aceptación**

- CA-01 — **DADO** que hay un ticket sin autorización excepcional de acceso,\
  **CUANDO** soporte revisa la incidencia y responde con metadatos técnicos permitidos,\
  **ENTONCES** el diagnóstico queda ligado al ticket con persona y fecha sin abrir recursos comerciales.
- CA-02 — **DADO** que soporte solicita ampliar el acceso o cambia el estado del ticket,\
  **CUANDO** intenta abrir información restringida,\
  **ENTONCES** la solicitud o el cambio de estado no concede acceso y se informa la restricción.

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
| HU-ACC-04 | Must | Eventos de denegación que se auditarán y datos que se conservarán. |
| HU-ACC-05 | Should | Guardado, recuperación o descarte de borradores y salida con pagos en curso. |
| HU-ACC-07 | Must | Identificador, verificación y requisitos de alta de la cuenta. |
| HU-ACC-09 | Should | Medio de recuperación, vigencia de la solicitud y efecto sobre sesiones anteriores. |
| HU-ACC-10 | Should | Tratamiento de borradores, ventas y pagos en curso al cambiar la función. |
| HU-ACC-11 | Should | Vigencia y revocación de sesiones. |
| HU-ORG-08 | Must | Baja definitiva de cajas y conservación de su historial. |
| HU-ORG-09 | Should | Precedencia entre parámetros de organización, marca y sucursal cuando se superponen. |
| HU-ORG-10 | Should | Cantidad de responsables simultáneos y tratamiento de la asignación anterior. |
| HU-ORG-11 | Could | Autoridad, vigencia y alcance para delegar la creación de sucursales. |
| HU-ORG-12 | Could | Parámetros editables y responsables de otorgar o revocar la facultad. |
| HU-ORG-13 | Could | Autoridad, vigencia y alcance para delegar la creación de marcas. |
| HU-USR-01 | Must | Canal, verificación y reenvío de la invitación. |
| HU-USR-07 | Should | Facultades para asignar y completar tareas operativas. |
| HU-USR-08 | Should | Regla de traspaso y conflictos de planificación. |
| HU-INV-03 | Must | Fuente externa, cobertura de catálogo y tratamiento de resultados incompletos. |
| HU-INV-07 | Must | Cuándo una merma exige autorización y cómo tratar cantidades insuficientes. |
| HU-INV-08 | Should | Selección de lote para salidas y umbrales de vencimiento. |
| HU-INV-10 | Must | Reserva de unidades y alcance permitido de origen y destino. |
| HU-INV-12 | Must | Quién puede resolver faltantes, pérdidas y daños en tránsito y qué movimiento genera. |
| HU-INV-14 | Should | Facultad limitada sobre reportes de sucursal y datos que quedan visibles para Inventario. |
| HU-INV-15 | Should | Registro y tratamiento de productos o cantidades discrepantes por línea y lote. |
| HU-COM-01 | Must | Campos obligatorios, ámbito de la ficha, identificador o combinación para detectar coincidencias y tratamiento de una coincidencia. |
| HU-COM-04 | Should | Límites y responsables para aprobar o escalar una compra. |
| HU-COM-05 | Must | Tratamiento de la documentación de recepción y criterios de conformidad. |
| HU-COM-06 | Must | Resolución de unidades rechazadas, faltantes o pendientes de reposición. |
| HU-POS-02 | Must | Fuente y momento de fijación del precio, tratamiento de cambios entre carrito y cobro y reglas de redondeo aplicables. Las excepciones de stock se resuelven en HU-POS-08. |
| HU-POS-04 | Must | Confirmaciones del proveedor y tratamiento de intentos con resultado incierto. |
| HU-POS-05 | Must | Verificación de transferencias y tratamiento de componentes ya recibidos al cancelar. |
| HU-POS-06 | Should | Límites de descuento y reenvío tras un cambio del carrito. |
| HU-POS-08 | Should | Si se admiten excepciones de stock y bajo qué condiciones. |
| HU-POS-09 | Must | Cancelación y conciliación de una venta con un intento de cobro iniciado. |
| HU-POS-15 | Should | Modalidad de emisión, reintentos y estados documentales. |
| HU-DEV-02 | Must | Autoridad, límites y escalamiento de devoluciones. |
| HU-DEV-05 | Must | Matriz de elegibilidad por estado de venta, pago y documento: ventana, autoridad y cuándo exige HU-DEV-07. Para cada caso, definir si procede reversa o reintegro, qué movimientos de stock corresponden y cómo se tramita la corrección tributaria. |
| HU-DEV-07 | Should | Autoridad, vigencia y condiciones para autorizar anulaciones. |
| HU-CAJ-01 | Must | Condiciones de apertura supervisada y turno habilitado. |
| HU-CAJ-04 | Must | Casos en que un cierre sin diferencia exige aprobación del Supervisor. |
| HU-CAJ-05 | Must | Quién resuelve el descuadre y en qué condiciones procede cerrar con observaciones. |
| HU-CAJ-08 | Should | Evidencia de rechazo o aprobación y responsable de la conciliación. |
| HU-CAJ-09 | Should | Cuándo se permite entregar un turno con incidencias y qué pendientes conserva. |
| HU-CAJ-10 | Must | Cuándo exige autorización el cierre y cómo se gestionan descuadres. |
| HU-CAJ-11 | Should | Autoridad y condiciones para resolver el cierre supervisado, incluida la vigencia del arqueo si el turno cambia antes de resolver. |
| HU-FIA-03 | Must | Ámbito, medios habilitados y validación del abono. |
| HU-FIA-05 | Should | Límites por cliente y alcance de aprobaciones extraordinarias. |
| HU-FIA-06 | Should | Criterio de antigüedad y condiciones de contacto con clientes. |
| HU-REP-02 | Must | Facultad limitada de consolidación de marca para Administración de Sucursal. |
| HU-REP-03 | Must | Facultad limitada de consolidación de organización para Administración General. |
| HU-REP-04 | Should | Fórmula de margen, costo de referencia y fecha de valoración, período de imputación de correcciones y tratamiento del resultado si faltan costos. |
| HU-AUT-03 | Should | Visibilidad y rol decisor por tipo de solicitud. |
| HU-AUT-04 | Should | Orden y responsables de escalamiento por tipo y alcance. |
| HU-AUT-06 | Should | Evidencia de cierre y autoridad para resolver o escalar. |
| HU-AUT-07 | Should | Inicio, duración y revocación de la autorización. |
| HU-CFG-01 | Must | Medios y proveedores habilitados, y tratamiento de su indisponibilidad. |
| HU-CFG-02 | Must | Modalidad de emisión, habilitación por contribuyente y gestión de correcciones. |
| HU-SUP-03 | Should | Aprobador, vigencia máxima, recursos y facultades de soporte, y revocación. |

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

- VER-01 — **DADO** que la sesión corresponde al Superadministrador de plataforma,\
  **CUANDO** intenta acceder a POS o confirmar una venta de un comercio, incluso desde un enlace directo,\
  **ENTONCES** se deniega la operación y Administración de Plataforma sigue disponible.
- VER-02 — **DADO** que existe un permiso excepcional de diagnóstico,\
  **CUANDO** el Superadministrador intenta usarlo para vender o ajustar inventario,\
  **ENTONCES** se rechaza la acción y los saldos comerciales se conservan.
## Verificación del incremento

Las pruebas de integración comprueban que un mismo hecho queda consistente en todos los módulos. No son historias de usuario: se ejecutan sobre los Incrementos que habilitan las historias de los cortes correspondientes.

#### PRUEBA-TRV-01 · Venta afecta inventario y reportes sin duplicación

**Escenarios de verificación**

- ESC-01 — **DADO** que el local tiene 8 unidades y se confirma una venta en efectivo de 1 unidad a $1.000,\
  **CUANDO** se consultan venta, caja, inventario y reporte después de reenviar la confirmación,\
  **ENTONCES** existe una venta por $1.000, un cobro en la caja, 7 unidades y una sola imputación de $1.000 en el reporte para esa sucursal y fecha.
- ESC-02 — **DADO** que se rechaza la operación antes del cobro,\
  **CUANDO** se consultan los mismos registros,\
  **ENTONCES** no hay venta confirmada, cobro ni descuento de stock.

#### PRUEBA-TRV-02 · Compra y recepción impactan stock y pendientes

**Escenarios de verificación**

- ESC-01 — **DADO** que la orden solicita 10 unidades y el stock inicial es conocido,\
  **CUANDO** se reciben 6 y luego las 4 restantes,\
  **ENTONCES** el stock aumenta primero 6 y después 4, y la orden pasa de parcial a completa conservando las dos recepciones con actor y fecha.
- ESC-02 — **DADO** que todavía faltan unidades o se repite la primera confirmación,\
  **CUANDO** se consulta la orden y el stock,\
  **ENTONCES** se conserva el pendiente real y la recepción no vuelve a sumar unidades.

#### PRUEBA-TRV-03 · Transferencia conserva unidades entre ubicaciones

**Escenarios de verificación**

- ESC-01 — **DADO** que origen despacha 5 unidades y destino recibe 4,\
  **CUANDO** se comparan movimientos y saldos de origen, destino y tránsito,\
  **ENTONCES** origen registra una salida de 5, destino una entrada de 4 y 1 queda pendiente de resolución con la misma referencia.
- ESC-02 — **DADO** que se reenvía la recepción de 4,\
  **CUANDO** se consultan los tres saldos,\
  **ENTONCES** se conservan los mismos movimientos y la unidad pendiente.

#### PRUEBA-TRV-04 · Fiado, abono y reportes distinguen ventas de cobros

**Escenarios de verificación**

- ESC-01 — **DADO** que se confirma una venta a fiado por $10.000 y luego un abono en efectivo por $4.000,\
  **CUANDO** se consultan el libro del cliente, el turno y los reportes,\
  **ENTONCES** la deuda queda en $6.000, el turno recibe $4.000, el reporte muestra $10.000 en ventas y $4.000 en cobros, sin registrar una segunda venta.

#### PRUEBA-TRV-05 · Devolución parcial conserva integridad de todos los módulos

**Escenarios de verificación**

- ESC-01 — **DADO** que una venta de dos unidades a $1.000 queda registrada y en un día posterior se devuelve una unidad apta,\
  **CUANDO** se revisan venta, reintegro, existencias y reporte,\
  **ENTONCES** la venta original y ambas unidades siguen en el historial, se reintegran $1.000 una vez, el stock vendible aumenta 1 y el ajuste se reporta en su fecha.
- ESC-02 — **DADO** que la confirmación de devolución ya fue procesada,\
  **CUANDO** se reenvía,\
  **ENTONCES** no se agrega un segundo reintegro ni se devuelve otra unidad.

#### PRUEBA-TRV-06 · Separación de datos entre organizaciones

**Escenarios de verificación**

- ESC-01 — **DADO** que dos organizaciones tienen registros de venta, inventario y clientes y una persona solo está asignada a A,\
  **CUANDO** intenta leer, editar o exportar datos de B usando sus identificadores,\
  **ENTONCES** el servicio deniega el acceso sin devolver datos personales o saldos, y los registros de ambas organizaciones conservan su estado.

#### PRUEBA-TRV-07 · Consistencia de filtros y estados vacíos

**Escenarios de verificación**

- ESC-01 — **DADO** que el período de A tiene datos, otro período de A no tiene ventas y B tiene otros importes,\
  **CUANDO** se alternan los filtros de período y sucursal autorizada,\
  **ENTONCES** cada total y listado coincide con su filtro en fechas y CLP, el período vacío muestra $0 y conserva opciones para cambiar filtros.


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

## Planificación

La planificación se hace por cortes verticales: cada Sprint entrega un resultado que una persona puede usar de extremo a extremo. El equipo dimensiona las historias antes de comprometerlas. Una decisión abierta debe resolverse si afecta los criterios del alcance seleccionado. Las capacidades de las historias bloqueantes deben estar disponibles al completar la historia dependiente.

### Dependencias por épica

| Épica | Prioridad funcional | Entrega reconocible y dependencias | Preparación |
|---|---|---|---|
| Acceso, identidad y contexto | Crítica | La autenticación admite cuentas existentes. El registro de nuevos propietarios habilita el flujo de alta, y la selección de ámbito se usa cuando existe más de uno. `HU-ACC-11` depende de la política de sesión. | Requiere decisión para sesión, recuperación y cambio de función. |
| Organización y equipo | Crítica | Organización → marca → sucursal con contribuyente; después roles y delegaciones. | Crear marca o sucursal por delegación requiere definir la facultad. |
| Catálogo e inventario | Crítica | Catálogo local y stock por sucursal → conteo → autorización → ajuste → movimientos. | Lotes, bodegas y salida de stock requieren política. |
| Caja, POS y pagos | Crítica | Caja y turno autorizados → carrito → cobro confirmado → venta y documento → inventario y reporte. | Pago incierto, documento pendiente y cierre supervisado requieren decisión. |
| Clientes y fiados | Alta | Cliente y límite → confirmación conjunta de venta a crédito y cargo (HU-POS-07 y HU-FIA-02) → abono y saldo. Los abonos en efectivo requieren turno habilitado. | Límite excepcional y ámbito del crédito requieren decisión. |
| Compras y proveedores | Alta | Proveedor → propuesta u orden → autorización → recepción y stock. | Límites de compras y discrepancias requieren decisión. |
| Devoluciones y anulaciones | Alta | Devolución: venta → solicitud y decisión → ejecución. Anulación: comprobar elegibilidad, resolver su autorización cuando corresponda (HU-DEV-07) y ejecutar (HU-DEV-05). | Estados y documentos que admiten anulación requieren decisión. |
| Transferencias | Alta | Origen → despacho → tránsito → destino parcial → conciliación. Depende de stock por sucursal. | Saldo en tránsito y discrepancias requieren decisión. |
| Reportes, calendario y configuración | Media | Eventos confiables → filtros por alcance y fecha → análisis y exportación; actividades por entidad. | Configuración delegada y documentos productivos requieren política. |
| Plataforma y soporte | Alta para seguridad | Administración técnica separada → ticket → acceso excepcional limitado y auditado. | Aprobador, vigencia y alcance de soporte requieren decisión. |

### Cortes verticales sugeridos

| Corte | Sprint Goal | Resultado demostrable |
|---|---|---|
| 1 | Que una persona entre con su identidad y vea solo el ámbito que tiene asignado. | Sesión, selección de contexto, restricción por ámbito y revocación de una asignación existente. |
| 2 | Que el primer local quede operativo con su contribuyente, sucursal, caja y catálogo inicial. | Registro de organización, sucursal, contribuyente, caja y producto. |
| 3 | Que un Cajero abra turno, venda en efectivo y cuadre la caja con el stock actualizado una sola vez. | Turno, venta, cobro, vuelto, salida de stock y cierre. Incluir arqueo y resolución supervisada cuando lo exija la política. |
| 4 | Que el comercio reponga existencias y pueda explicar cada diferencia. | Orden de compra, recepción, conteo, ajuste autorizado y transferencia en tránsito. |
| 5 | Que la venta se cobre por otros medios, acredite deuda cuando corresponda y tenga documento con estado propio. | Tarjeta, pago mixto, fiado, abono y documento pendiente. |
| 6 | Que los responsables resuelvan excepciones y consulten resultados confiables. | Devoluciones, anulaciones, autorizaciones, reportes consolidados y soporte acotado. |

### Reglas de planificación

- Al planificar, se seleccionan historias listas según la Definition of Ready. Si una capacidad previa se entrega en el mismo Sprint, el equipo acuerda el orden y verifica que ambas entregas quepan.
- El Product Owner y el equipo resuelven las decisiones que condicionan los criterios de aceptación antes de seleccionar ese alcance.
- El alcance de un Sprint no se amplía con módulos nuevos sin retirar otro ítem de alcance equivalente.
- Al cerrar un Sprint se verifica el Definition of Done y se actualizan las decisiones que cambiaron.

### Ajustes de dependencias y tamaño

- **Inventario.** HU-INV-05 y HU-INV-06 parten del mismo conteo y comparan con el stock registrado. La coincidencia se registra sin ajuste. La diferencia puede dar lugar a una solicitud de ajuste. El ajuste (HU-INV-18) se ejecuta con autorización vigente.
- **Autorizaciones de operación.** HU-AUT-01 crea la solicitud y HU-AUT-02 registra la decisión. HU-AUT-04 puede escalar una solicitud pendiente. HU-AUT-07 comprueba vigencia y alcance antes de la ejecución. HU-AUT-05 aplica esa comprobación al consumo de una aprobación de descuento o fiado. El flujo que exige esa aprobación se verifica junto a la operación correspondiente.
- **Anulación y caja.** Cuando se exige autorización de anulación, HU-DEV-07 precede a HU-DEV-05. Cuando se exige cierre supervisado, HU-CAJ-10 crea la solicitud con el turno abierto y HU-CAJ-11 la resuelve antes del cierre. HU-CAJ-04 y HU-CAJ-05 son ramas según el resultado del arqueo. HU-CAJ-09 conserva las incidencias de un turno que se entrega abierto.

| Historia evaluada | Decisión de tamaño |
|---|---|
| HU-ORG-08 | Separar cajas de bodegas. Mantener HU-ORG-08 para cajas, turnos y baja con turno abierto. Crear HU-ORG-14 para registrar y delimitar el acceso a bodegas. Ambas conservan el viaje ORG-08. |
| HU-COM-01 | Mantener alta, edición y desactivación en una historia de gestión de la ficha. Los escenarios verifican cada acción y sus efectos sobre el historial. |
| HU-DEV-02 | Mantener la decisión de devolución en una historia. El escalamiento de una solicitud pendiente reutiliza la capacidad de HU-AUT-04 cuando corresponda. |
| HU-ACC-07 | Mantener registro y verificación de la cuenta en una historia. La configuración inicial del negocio ya se entrega en HU-ORG-01. |

## Trazabilidad de viajes

Cada historia conserva el viaje del documento de referencia que le dio origen. La relación con diagramas y otros antecedentes se consulta en ese documento; este backlog no los repite.

| Historia | Viaje |
|---|---|
| HU-ACC-01 | ACC-01 |
| HU-ACC-02 | ACC-02 |
| HU-ACC-03 | ACC-03 |
| HU-ACC-04 | ACC-04 |
| HU-ACC-05 | ACC-05 |
| HU-ACC-06 | ACC-06 |
| HU-ACC-07 | ACC-07 |
| HU-ACC-08 | ACC-08 |
| HU-ACC-09 | ACC-09 |
| HU-ACC-10 | ACC-10 |
| HU-ACC-11 | — |
| HU-ORG-01 | ORG-01 |
| HU-ORG-02 | ORG-02 |
| HU-ORG-03 | ORG-03 |
| HU-ORG-04 | ORG-04 |
| HU-ORG-05 | ORG-05 |
| HU-ORG-06 | ORG-06 |
| HU-ORG-07 | ORG-07 |
| HU-ORG-08 | ORG-08 (cajas) |
| HU-ORG-09 | ORG-09 |
| HU-ORG-10 | ORG-10 |
| HU-ORG-11 | ORG-11 |
| HU-ORG-12 | ORG-12 |
| HU-ORG-13 | — |
| HU-ORG-14 | ORG-08 (bodegas) |
| HU-USR-01 | USR-01 |
| HU-USR-02 | USR-02 |
| HU-USR-03 | USR-03 |
| HU-USR-04 | USR-04 |
| HU-USR-05 | USR-05 |
| HU-USR-06 | USR-06 |
| HU-USR-07 | USR-07 |
| HU-USR-08 | USR-08 |
| HU-USR-09 | USR-09 |
| HU-USR-10 | USR-04 |
| HU-USR-11 | USR-04 |
| HU-INV-01 | INV-01 |
| HU-INV-02 | INV-02 |
| HU-INV-03 | INV-03 |
| HU-INV-04 | INV-04 |
| HU-INV-05 | INV-05 |
| HU-INV-06 | INV-06 |
| HU-INV-07 | INV-07 |
| HU-INV-08 | INV-08 |
| HU-INV-09 | INV-09 |
| HU-INV-10 | INV-10 |
| HU-INV-11 | INV-11 |
| HU-INV-12 | INV-12 |
| HU-INV-13 | INV-13 |
| HU-INV-14 | INV-14 |
| HU-INV-15 | INV-15 |
| HU-INV-16 | INV-16 |
| HU-INV-17 | INV-17 |
| HU-INV-18 | INV-06 |
| HU-COM-01 | COM-01 |
| HU-COM-02 | COM-02 |
| HU-COM-03 | COM-03 |
| HU-COM-04 | COM-04 |
| HU-COM-05 | COM-05 |
| HU-COM-06 | COM-06 |
| HU-COM-07 | COM-07 |
| HU-COM-08 | COM-08 |
| HU-POS-01 | POS-01 |
| HU-POS-02 | POS-02 |
| HU-POS-03 | POS-03 |
| HU-POS-04 | POS-04 |
| HU-POS-05 | POS-05 |
| HU-POS-06 | POS-06 |
| HU-POS-07 | POS-07 |
| HU-POS-08 | POS-08 |
| HU-POS-09 | POS-09 |
| HU-POS-10 | POS-10 |
| HU-POS-11 | POS-11 |
| HU-POS-12 | POS-12 |
| HU-POS-13 | POS-13 |
| HU-POS-14 | POS-14 |
| HU-POS-15 | POS-15 |
| HU-DEV-01 | DEV-01 |
| HU-DEV-02 | DEV-02 |
| HU-DEV-03 | DEV-03 |
| HU-DEV-04 | DEV-04 |
| HU-DEV-05 | DEV-05 |
| HU-DEV-06 | DEV-06 |
| HU-DEV-07 | — |
| HU-CAJ-01 | CAJ-01 |
| HU-CAJ-02 | CAJ-02 |
| HU-CAJ-03 | CAJ-03 |
| HU-CAJ-04 | CAJ-04 |
| HU-CAJ-05 | CAJ-05 |
| HU-CAJ-06 | CAJ-06 |
| HU-CAJ-07 | CAJ-07 |
| HU-CAJ-08 | CAJ-08 |
| HU-CAJ-09 | CAJ-09 |
| HU-CAJ-10 | CAJ-10 |
| HU-CAJ-11 | CAJ-10 |
| HU-FIA-01 | FIA-01 |
| HU-FIA-02 | FIA-02 |
| HU-FIA-03 | FIA-03 |
| HU-FIA-04 | FIA-04 |
| HU-FIA-05 | FIA-05 |
| HU-FIA-06 | FIA-06 |
| HU-REP-01 | REP-01 |
| HU-REP-02 | REP-02 |
| HU-REP-03 | REP-03 |
| HU-REP-04 | REP-04 |
| HU-REP-05 | REP-05 |
| HU-REP-06 | REP-06 |
| HU-CAL-01 | CAL-01 |
| HU-CAL-02 | CAL-02 |
| HU-CAL-03 | CAL-03 |
| HU-AUT-01 | AUT-01 |
| HU-AUT-02 | AUT-02 |
| HU-AUT-03 | AUT-03 |
| HU-AUT-04 | AUT-04 |
| HU-AUT-05 | AUT-05 |
| HU-AUT-06 | AUT-06 |
| HU-AUT-07 | AUT-02 |
| HU-CFG-01 | CFG-01 |
| HU-CFG-02 | CFG-02 |
| HU-SUP-01 | SUP-01 |
| HU-SUP-02 | SUP-02 |
| HU-SUP-03 | SUP-03 |
| HU-SUP-05 | SUP-05 |
| HU-SUP-06 | SUP-06 |
| HU-SUP-07 | SUP-07 |
| HU-SUP-08 | SUP-08 |

| Elemento | Viaje |
|---|---|
| PRUEBA-TRV-01 | TRV-01 |
| PRUEBA-TRV-02 | TRV-02 |
| PRUEBA-TRV-03 | TRV-03 |
| PRUEBA-TRV-04 | TRV-04 |
| PRUEBA-TRV-05 | TRV-05 |
| PRUEBA-TRV-06 | TRV-06 |
| PRUEBA-TRV-07 | TRV-07 |
| REGLA-SUP-04 | SUP-04 |

## Changelog

- **v3.2 — 17 de diciembre de 2026.** Revisión de dependencias de las 125 historias, alcance de producción, criterios ambiguos y requisitos transversales. Se separan cajas y bodegas a partir de HU-ORG-08 y se conserva el viaje de origen en ambas. El backlog queda en 126 historias.
- **v3.1 — 17 de diciembre de 2026.** Reestructuración Scrum: Product Goal, personas, glosario, decisiones agrupadas, requisitos no funcionales, Definition of Ready y Done, cortes verticales y planificación sin estimación. Se retiraron las referencias a nodos y páginas de diagramas; cada historia declara bloqueos y relaciones mediante IDs; la trazabilidad con viajes quedó al final. Sin cambios de alcance ni de criterios de negocio.
- **v3.0 — 17 de diciembre de 2026.** 125 historias de producto en formato «Como, quiero, para», criterios «Dado, cuando, entonces», regla transversal y pruebas de integración.
- **v2.1 — 17 de diciembre de 2026.** Redacción orientada al producto completo.
- **v2.0 — 17 de diciembre de 2026.** Product Backlog refinado inicial desde los viajes de usuario.

## Fuentes

- *Reporte de Almacenes*, Vicente Ignacio Lopez López, 9 de diciembre de 2026, archivo `Reporte almacenes - Vicente Lopez (9).pdf`: necesidades del rubro, alternativas de integración, entidades y roles, matriz de permisos, alcance funcional y navegación.
- [Viajes de usuario y criterios de aceptación](VIAJES_USUARIO_Y_CRITERIOS_DE_ACEPTACION.md) (v2.3): 125 viajes de usuario y escenarios de referencia.
- `docs/diagramas/DiagramasActualizados.drawio`: ocho páginas oficiales de flujo.
- [Matriz de alcance del prototipo](MATRIZ_ALCANCE_PROTOTIPO.md) y [Decisiones](DECISIONES.md).
