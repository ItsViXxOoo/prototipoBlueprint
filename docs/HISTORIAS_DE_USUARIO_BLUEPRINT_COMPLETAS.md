# Historias de usuario — Blueprint de Almacenes

> **Product Backlog de producto · versión 5.0 · 22 de diciembre de 2026.**
> 144 historias documentadas: 126 originales revisadas y 18 nuevas para la jerarquía y perfiles operativos. Esta versión distingue el prototipo interactivo en Figma de la implementación funcional futura.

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

**Regla de alcance del prototipo:** una historia documentada no implica su inclusión automática en los sprints de diseño. Los sprints seleccionan las rutas demostrables, no pretenden entregar las 144 historias funcionando.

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

- **Formato de ficha:** nombre, ID, tipo, descripción en **Como / Quiero / Para**, prioridad, dependencias, módulo, diagrama y criterios numerados en una tabla independiente por historia. No se incluyen estimaciones.
- **Criterios de aceptación (CA):** se presentan como «Criterio de aceptación 1», «Criterio de aceptación 2», etc., sin nombre. Cada uno describe una condición inicial concreta, una acción y un resultado observable, incluidos errores, restricciones y confirmaciones.
- **Bloqueada por:** historia cuya capacidad debe estar disponible para completar esta. La capacidad puede entregarse primero dentro del mismo Sprint si el equipo puede completar ambas. **Relacionada con:** comparte datos, un flujo o una condición de política. Un guion indica que no hay historias en ese campo.
- **Decisión abierta:** la historia se planifica, pero no está lista para un Sprint mientras su política no se resuelva. Todas están agrupadas en [Decisiones de producto pendientes](#decisiones-de-producto-pendientes).
- **Prioridad:** Alta (sin ella el producto no se puede operar), Media (completa la experiencia), Baja (mejora acotada).
- **Sin estimar todavía:** el dimensionamiento se realiza al seleccionar historias para un Sprint.
- La relación entre historias y diagramas macro se consulta en la sección de trazabilidad.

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

| **Nombre Historia** | **Administrar capacidades propias del Blueprint** |
|---|---|
| **ID** | `HU-BLP-01` |
| **Tipo** | Historia de Usuario |
| **Épica** | Roles transversales y especializaciones |
| **Descripción** | **Como** Blueprint Owner<br>**Quiero** administrar las opciones generales del blueprint y delegar capacidades a Blueprint Admin<br>**Para** mantener separado el control del blueprint de las operaciones comerciales |
| **Prioridad** | Alta |
| **Bloqueada por** | — |
| **Relacionada con** | — |
| **Pantalla o módulo** | Administración del Blueprint |
| **Diagrama de referencia** | 01 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el panel de administración del Blueprint y selecciona la opción de organización, recurso o delegación correspondiente a la historia<br>**Entonces** la pantalla muestra las capacidades globales autorizadas y el contexto del Blueprint, separados de los datos operativos de clientes. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el usuario dispone de un rol y alcance autorizado,<br>**Cuando** utiliza la ruta correspondiente del prototipo,<br>**Entonces** muestra opciones globales y los ámbitos administrativos previstos. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el usuario no tiene permiso para una función del ámbito consultado,<br>**Cuando** intenta acceder a ella desde el recorrido,<br>**Entonces** bloquea visualmente las acciones fuera del perfil y ofrece un estado de restricción.<br>**Referencias:** diagramas macro por nivel/rol, matriz de permisos, RN-USR-02/03/04/09 como propuesta para validación. |
| **Criterio de aceptación 4** | **Dado que** la administración del blueprint solicita una acción fuera de sus permisos<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Administrar capacidades propias del Blueprint»<br>**Entonces** el sistema muestra el mensaje «No tienes permisos para realizar esta acción.», no modifica organizaciones, usuarios ni configuraciones. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ORG-15 · Consultar y delegar gestión especializada de Organización

| **Nombre Historia** | **Consultar y delegar gestión especializada de Organización** |
|---|---|
| **ID** | `HU-ORG-15` |
| **Tipo** | Historia de Usuario |
| **Épica** | Roles transversales y especializaciones |
| **Descripción** | **Como** Organization Owner<br>**Quiero** asignar perfiles de finanzas, operaciones y personal dentro de mi organización<br>**Para** delegar sin entregar el control total de la organización |
| **Prioridad** | Alta |
| **Bloqueada por** | — |
| **Relacionada con** | — |
| **Pantalla o módulo** | Administración de organización y estructura comercial |
| **Diagrama de referencia** | 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el menú «Organización» o «Administración comercial» y selecciona la sección de marcas, sucursales o datos legales correspondiente a la historia<br>**Entonces** la pantalla muestra la organización o marca actual, la lista de recursos relacionados y las acciones habilitadas para esa entidad. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el usuario dispone de un rol y alcance autorizado,<br>**Cuando** utiliza la ruta correspondiente del prototipo,<br>**Entonces** la vista ofrece roles Organization Finance Manager, Operations Manager y Staff Manager. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el usuario no tiene permiso para una función del ámbito consultado,<br>**Cuando** intenta acceder a ella desde el recorrido,<br>**Entonces** al escoger un rol, muestra el ámbito y las acciones autorizadas; no permite conceder permisos superiores.<br>**Referencias:** diagramas macro por nivel/rol, matriz de permisos, RN-USR-02/03/04/09 como propuesta para validación. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Organización / Marca / Sucursal» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Consultar y delegar gestión especializada de Organización»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** falta el nombre o dato obligatorio de la organización, marca o sucursal que intenta guardar<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Consultar y delegar gestión especializada de Organización»<br>**Entonces** el sistema muestra el mensaje «Completa los campos obligatorios.», conserva los datos ingresados y no muestra la creación o modificación como exitosa. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-BRD-01 · Administración superior de Marca

| **Nombre Historia** | **Administración superior de Marca** |
|---|---|
| **ID** | `HU-BRD-01` |
| **Tipo** | Historia de Usuario |
| **Épica** | Roles transversales y especializaciones |
| **Descripción** | **Como** Brand Owner<br>**Quiero** administrar responsables y ajustes de mi marca<br>**Para** mantener su control sin intervenir otras organizaciones ni marcas |
| **Prioridad** | Alta |
| **Bloqueada por** | — |
| **Relacionada con** | — |
| **Pantalla o módulo** | Administración de Marca |
| **Diagrama de referencia** | 05 / 06 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el panel de administración de Marca y selecciona la opción de responsables o configuración de la marca indicada en la historia<br>**Entonces** la pantalla muestra la marca activa, los responsables autorizados y los permisos aplicables. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el usuario dispone de un rol y alcance autorizado,<br>**Cuando** utiliza la ruta correspondiente del prototipo,<br>**Entonces** la pantalla identifica la marca y las funciones exclusivas de Brand Owner. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el usuario no tiene permiso para una función del ámbito consultado,<br>**Cuando** intenta acceder a ella desde el recorrido,<br>**Entonces** la asignación de Brand Admin o Manager exige selección de marca y permisos vigentes.<br>**Referencias:** diagramas macro por nivel/rol, matriz de permisos, RN-USR-02/03/04/09 como propuesta para validación. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Marca» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Administración superior de Marca»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** la gestión de marca intenta modificar una marca que no corresponde al contexto activo<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Administración superior de Marca»<br>**Entonces** el sistema muestra el mensaje «No tienes acceso a esta marca.», conserva sin cambios los datos de la marca. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-BRD-02 · Gestionar perfiles especializados por Marca

| **Nombre Historia** | **Gestionar perfiles especializados por Marca** |
|---|---|
| **ID** | `HU-BRD-02` |
| **Tipo** | Historia de Usuario |
| **Épica** | Roles transversales y especializaciones |
| **Descripción** | **Como** Brand Admin<br>**Quiero** consultar y gestionar responsables de finanzas, operaciones, inventario y personal de la marca<br>**Para** separar cada responsabilidad por función |
| **Prioridad** | Alta |
| **Bloqueada por** | — |
| **Relacionada con** | — |
| **Pantalla o módulo** | Administración de Marca |
| **Diagrama de referencia** | 05 / 06 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el panel de administración de Marca y selecciona la opción de responsables o configuración de la marca indicada en la historia<br>**Entonces** la pantalla muestra la marca activa, los responsables autorizados y los permisos aplicables. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el usuario dispone de un rol y alcance autorizado,<br>**Cuando** utiliza la ruta correspondiente del prototipo,<br>**Entonces** permite seleccionar Brand Finance, Operations, Staff e Inventory Manager según el ámbito. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el usuario no tiene permiso para una función del ámbito consultado,<br>**Cuando** intenta acceder a ella desde el recorrido,<br>**Entonces** viewer y Auditor presentan solamente pantallas de consulta y trazabilidad.<br>**Referencias:** diagramas macro por nivel/rol, matriz de permisos, RN-USR-02/03/04/09 como propuesta para validación. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Marca» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Gestionar perfiles especializados por Marca»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** la gestión de marca intenta modificar una marca que no corresponde al contexto activo<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Gestionar perfiles especializados por Marca»<br>**Entonces** el sistema muestra el mensaje «No tienes acceso a esta marca.», conserva sin cambios los datos de la marca. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-BRH-01 · Distinguir administración y supervisión de Sucursal

| **Nombre Historia** | **Distinguir administración y supervisión de Sucursal** |
|---|---|
| **ID** | `HU-BRH-01` |
| **Tipo** | Historia de Usuario |
| **Épica** | Roles transversales y especializaciones |
| **Descripción** | **Como** Branch Admin<br>**Quiero** administrar recursos de la sucursal y asignar supervisores con permisos limitados<br>**Para** evitar que la supervisión herede toda la administración local |
| **Prioridad** | Alta |
| **Bloqueada por** | — |
| **Relacionada con** | — |
| **Pantalla o módulo** | Administración de Sucursal |
| **Diagrama de referencia** | 07 / 08 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el panel de administración de Sucursal y selecciona la opción de recursos, personal o supervisión correspondiente a la historia<br>**Entonces** la pantalla muestra la sucursal activa, el recurso seleccionado y las funciones permitidas por Branch Admin, Manager o Supervisor. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el usuario dispone de un rol y alcance autorizado,<br>**Cuando** utiliza la ruta correspondiente del prototipo,<br>**Entonces** diferencia rutas de Branch Admin, Manager, Supervisor, Editor, Auditor y Viewer. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el usuario no tiene permiso para una función del ámbito consultado,<br>**Cuando** intenta acceder a ella desde el recorrido,<br>**Entonces** una opción restringida muestra denegación o solicitud de autorización; no concede acceso por jerarquía.<br>**Referencias:** diagramas macro por nivel/rol, matriz de permisos, RN-USR-02/03/04/09 como propuesta para validación. |
| **Criterio de aceptación 4** | **Dado que** el usuario intenta administrar una sucursal fuera de sus asignaciones<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Distinguir administración y supervisión de Sucursal»<br>**Entonces** el sistema muestra el mensaje «No tienes acceso a esta sucursal.», no modifica personal, inventario ni cajas del establecimiento. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-OPS-01 · Asignar perfiles operativos específicos de Almacenes

| **Nombre Historia** | **Asignar perfiles operativos específicos de Almacenes** |
|---|---|
| **ID** | `HU-OPS-01` |
| **Tipo** | Historia de Usuario |
| **Épica** | Roles transversales y especializaciones |
| **Descripción** | **Como** Branch Admin<br>**Quiero** asignar Sales, Inventory, Purchasing y Customer Service Operator a un trabajador<br>**Para** habilitar solo las funciones que realmente desempeña |
| **Prioridad** | Alta |
| **Bloqueada por** | — |
| **Relacionada con** | — |
| **Pantalla o módulo** | Operación especializada del almacén |
| **Diagrama de referencia** | 09 / 10 / 11 / 12 / 13 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el panel operativo de Sucursal y selecciona el perfil operativo y la función concreta indicada en la historia<br>**Entonces** la pantalla muestra el perfil activo, la sucursal correspondiente y solo las funciones autorizadas de ese perfil. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el usuario dispone de un rol y alcance autorizado,<br>**Cuando** utiliza la ruta correspondiente del prototipo,<br>**Entonces** la ficha permite asociar múltiples perfiles a una identidad y sucursal autorizada. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el usuario no tiene permiso para una función del ámbito consultado,<br>**Cuando** intenta acceder a ella desde el recorrido,<br>**Entonces** el menú y las acciones del perfil activo no muestran operaciones de otro perfil no asignado.<br>**Referencias:** diagramas macro por nivel/rol, matriz de permisos, RN-USR-02/03/04/09 como propuesta para validación. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Operación de sucursal» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Asignar perfiles operativos específicos de Almacenes»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** el perfil operativo intenta acceder a una función reservada a otro perfil<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Asignar perfiles operativos específicos de Almacenes»<br>**Entonces** el sistema muestra el mensaje «Esta función no está habilitada para tu perfil.», mantiene la operación anterior y ofrece volver al módulo permitido. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-OPS-02 · Gestionar compras mediante Purchasing Operator

| **Nombre Historia** | **Gestionar compras mediante Purchasing Operator** |
|---|---|
| **ID** | `HU-OPS-02` |
| **Tipo** | Historia de Usuario |
| **Épica** | Roles transversales y especializaciones |
| **Descripción** | **Como** Purchasing Operator<br>**Quiero** consultar proveedores y gestionar solicitudes, órdenes y recepciones dentro de mi sucursal<br>**Para** reponer productos con trazabilidad |
| **Prioridad** | Alta |
| **Bloqueada por** | — |
| **Relacionada con** | — |
| **Pantalla o módulo** | Operación especializada del almacén |
| **Diagrama de referencia** | 09 / 10 / 11 / 12 / 13 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el panel operativo de Sucursal y selecciona el perfil operativo y la función concreta indicada en la historia<br>**Entonces** la pantalla muestra el perfil activo, la sucursal correspondiente y solo las funciones autorizadas de ese perfil. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el usuario dispone de un rol y alcance autorizado,<br>**Cuando** utiliza la ruta correspondiente del prototipo,<br>**Entonces** muestra opciones de proveedor, solicitud, orden, seguimiento y recepción. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el usuario no tiene permiso para una función del ámbito consultado,<br>**Cuando** intenta acceder a ella desde el recorrido,<br>**Entonces** distingue orden creada de recepción confirmada y contempla recepción parcial sin actualizar stock antes de tiempo.<br>**Referencias:** diagramas macro por nivel/rol, matriz de permisos, RN-USR-02/03/04/09 como propuesta para validación. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Operación de sucursal» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Gestionar compras mediante Purchasing Operator»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** el perfil operativo intenta acceder a una función reservada a otro perfil<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Gestionar compras mediante Purchasing Operator»<br>**Entonces** el sistema muestra el mensaje «Esta función no está habilitada para tu perfil.», mantiene la operación anterior y ofrece volver al módulo permitido. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-OPS-03 · Atender solicitudes sin permiso comercial adicional

| **Nombre Historia** | **Atender solicitudes sin permiso comercial adicional** |
|---|---|
| **ID** | `HU-OPS-03` |
| **Tipo** | Historia de Usuario |
| **Épica** | Roles transversales y especializaciones |
| **Descripción** | **Como** Customer Service Operator<br>**Quiero** consultar clientes y productos y derivar solicitudes<br>**Para** atender al cliente sin poder vender, cobrar ni ajustar inventario sin otro perfil |
| **Prioridad** | Alta |
| **Bloqueada por** | — |
| **Relacionada con** | — |
| **Pantalla o módulo** | Operación especializada del almacén |
| **Diagrama de referencia** | 09 / 10 / 11 / 12 / 13 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el panel operativo de Sucursal y selecciona el perfil operativo y la función concreta indicada en la historia<br>**Entonces** la pantalla muestra el perfil activo, la sucursal correspondiente y solo las funciones autorizadas de ese perfil. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el usuario dispone de un rol y alcance autorizado,<br>**Cuando** utiliza la ruta correspondiente del prototipo,<br>**Entonces** muestra consulta de información autorizada y registro o derivación de solicitudes cuando se concedan. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el usuario no tiene permiso para una función del ámbito consultado,<br>**Cuando** intenta acceder a ella desde el recorrido,<br>**Entonces** los botones de POS, modificación de fiado o stock muestran restricción si no hay un perfil adicional.<br>**Referencias:** diagramas macro por nivel/rol, matriz de permisos, RN-USR-02/03/04/09 como propuesta para validación. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Operación de sucursal» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Atender solicitudes sin permiso comercial adicional»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** el perfil operativo intenta acceder a una función reservada a otro perfil<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Atender solicitudes sin permiso comercial adicional»<br>**Entonces** el sistema muestra el mensaje «Esta función no está habilitada para tu perfil.», mantiene la operación anterior y ofrece volver al módulo permitido. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |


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

| **Nombre Historia** | **Elegir función y ámbito al iniciar sesión** |
|---|---|
| **ID** | `HU-ACC-01` |
| **Tipo** | Historia de Usuario |
| **Épica** | Acceso, identidad y contextos |
| **Descripción** | **Como** persona autenticada con varias funciones o ámbitos asignados<br>**Quiero** elegir con cuál empezar<br>**Para** trabajar desde el inicio en el negocio y la función correctos |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-ACC-08 |
| **Relacionada con** | — |
| **Pantalla o módulo** | Acceso y selección de contexto |
| **Diagrama de referencia** | 00 |
| **Criterio de aceptación 1** | **Dado que** la persona ya inició sesión, tiene dos o más asignaciones vigentes y está en la pantalla de selección de función y contexto<br>**Cuando** abre la pantalla de acceso o el selector de contexto y selecciona la opción de sesión, rol o ámbito indicada en el nombre de la historia<br>**Entonces** la pantalla muestra sus alternativas disponibles, el rol o ámbito seleccionado y un estado de acceso o restricción. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la persona inició sesión y tiene dos combinaciones vigentes de función y ámbito,<br>**Cuando** elige una de la lista,<br>**Entonces** el sistema muestra la función y el ámbito elegidos y abre su pantalla de inicio. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** una asignación fue revocada después de que la persona abrió la lista,<br>**Cuando** intenta elegirla,<br>**Entonces** el sistema rechaza la selección y actualiza la lista con las asignaciones vigentes. |
| **Criterio de aceptación 4** | **Dado que** la cuenta solo tiene una combinación posible de función y ámbito,<br>**Cuando** la persona termina de iniciar sesión,<br>**Entonces** el sistema abre la pantalla de inicio de esa función sin pedirle que elija. |
| **Criterio de aceptación 5** | **Dado que** la cuenta no tiene un contexto autorizado para la acción seleccionada<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Elegir función y ámbito al iniciar sesión»<br>**Entonces** el sistema muestra el mensaje «No tienes acceso a esta función.», mantiene la pantalla de acceso o el último contexto permitido sin mostrar información de otras organizaciones. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ACC-02 · Ingreso directo al módulo principal del rol

| **Nombre Historia** | **Ingreso directo al módulo principal del rol** |
|---|---|
| **ID** | `HU-ACC-02` |
| **Tipo** | Historia de Usuario |
| **Épica** | Acceso, identidad y contextos |
| **Descripción** | **Como** persona con una función asignada<br>**Quiero** llegar directamente a mi espacio de trabajo<br>**Para** comenzar mis tareas sin recorrer niveles organizacionales innecesarios |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-ACC-08 |
| **Relacionada con** | HU-ACC-01, HU-ACC-03 |
| **Pantalla o módulo** | Acceso y selección de contexto |
| **Diagrama de referencia** | 00 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre la pantalla de acceso o el selector de contexto y selecciona la opción de sesión, rol o ámbito indicada en el nombre de la historia<br>**Entonces** la pantalla muestra sus alternativas disponibles, el rol o ámbito seleccionado y un estado de acceso o restricción. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la persona inició sesión y tiene una única función en un único ámbito,<br>**Cuando** abre su espacio de trabajo,<br>**Entonces** el sistema abre la pantalla de su rol:<br>- Sales Operator: Punto de Venta (POS).<br>- Cash Supervisor: Caja y Turnos.<br>- Inventory Operator: Productos e Inventario.<br>- Branch Admin: resumen de la sucursal.<br>- Brand Admin: resumen de la marca.<br>- Organization Owner: resumen de la organización.<br>- Blueprint Admin: Administración de Blueprint. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la persona tiene un rol operativo, pero ninguna asignación vigente para usarlo,<br>**Cuando** intenta entrar al espacio de trabajo,<br>**Entonces** el sistema indica que le falta una asignación y no carga datos comerciales. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Acceso» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Ingreso directo al módulo principal del rol»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** la cuenta no tiene un contexto autorizado para la acción seleccionada<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Ingreso directo al módulo principal del rol»<br>**Entonces** el sistema muestra el mensaje «No tienes acceso a esta función.», mantiene la pantalla de acceso o el último contexto permitido sin mostrar información de otras organizaciones. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ACC-03 · Cambio de organización, marca o sucursal

| **Nombre Historia** | **Cambio de organización, marca o sucursal** |
|---|---|
| **ID** | `HU-ACC-03` |
| **Tipo** | Historia de Usuario |
| **Épica** | Acceso, identidad y contextos |
| **Descripción** | **Como** persona con varios establecimientos asignados<br>**Quiero** cambiar entre establecimientos autorizados<br>**Para** trabajar con los datos del negocio correcto |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-ACC-08 |
| **Relacionada con** | HU-ACC-01, HU-ACC-02, HU-ACC-04, HU-ACC-05, HU-ACC-10, HU-ORG-06 |
| **Pantalla o módulo** | Acceso y selección de contexto |
| **Diagrama de referencia** | 00 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre la pantalla de acceso o el selector de contexto y selecciona la opción de sesión, rol o ámbito indicada en el nombre de la historia<br>**Entonces** la pantalla muestra sus alternativas disponibles, el rol o ámbito seleccionado y un estado de acceso o restricción. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** un Inventory Operator tiene acceso a dos sucursales:<br>- La sucursal A tiene 8 unidades de un producto.<br>- La sucursal B tiene 20 unidades del mismo producto.<br>**Cuando** el encargado cambia de la sucursal A a la sucursal B,<br>**Entonces** el sistema identifica la sucursal B y muestra sus 20 unidades. El cambio no altera las existencias. Los permisos se mantienen separados por sucursal. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el Inventory Operator está consultando la sucursal B y puede volver a la sucursal A:<br>- La sucursal B tiene 20 unidades del producto.<br>- La sucursal A tiene 8 unidades del mismo producto.<br>**Cuando** regresa a la sucursal A,<br>**Entonces** el sistema identifica la sucursal A y muestra sus 8 unidades con los permisos de ese local. |
| **Criterio de aceptación 4** | **Dado que** la persona tiene una venta sin terminar o un formulario sin guardar en la sucursal A,<br>**Cuando** intenta cambiar a la sucursal B y cancela al ver la advertencia,<br>**Entonces** el sistema mantiene abierta la sucursal A y conserva los datos sin guardar. |
| **Criterio de aceptación 5** | **Dado que** la persona trabaja en una sucursal autorizada y carece de acceso a la sucursal C,<br>**Cuando** intenta seleccionar directamente la sucursal C,<br>**Entonces** el sistema rechaza el cambio y mantiene abierta la sucursal de origen. |
| **Criterio de aceptación 6** | **Dado que** la cuenta no tiene un contexto autorizado para la acción seleccionada<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Cambio de organización, marca o sucursal»<br>**Entonces** el sistema muestra el mensaje «No tienes acceso a esta función.», mantiene la pantalla de acceso o el último contexto permitido sin mostrar información de otras organizaciones. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ACC-04 · Acceso restringido a recursos fuera del ámbito

| **Nombre Historia** | **Acceso restringido a recursos fuera del ámbito** |
|---|---|
| **ID** | `HU-ACC-04` |
| **Tipo** | Historia de Usuario |
| **Épica** | Acceso, identidad y contextos |
| **Descripción** | **Como** persona con una asignación vigente<br>**Quiero** recibir una restricción clara cuando no tengo acceso<br>**Para** proteger la información y regresar a una pantalla permitida |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-ACC-08 |
| **Relacionada con** | HU-ACC-03, HU-USR-06 |
| **Pantalla o módulo** | Acceso y selección de contexto |
| **Diagrama de referencia** | 00 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre la pantalla de acceso o el selector de contexto y selecciona la opción de sesión, rol o ámbito indicada en el nombre de la historia<br>**Entonces** la pantalla muestra sus alternativas disponibles, el rol o ámbito seleccionado y un estado de acceso o restricción. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la persona carece de acceso al registro solicitado,<br>**Cuando** intenta abrirlo por un enlace directo o pedir sus datos al servicio,<br>**Entonces** el sistema deniega la consulta y no devuelve datos del registro. La pantalla ofrece volver a un destino autorizado. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la persona carece de acceso al registro solicitado,<br>**Cuando** intenta modificarlo desde un enlace directo o mediante una solicitud al servicio,<br>**Entonces** el sistema deniega el cambio sin devolver datos ni modificar el registro. La pantalla ofrece volver a un destino autorizado. |
| **Criterio de aceptación 4** | **Dado que** la persona puede consultar un módulo, pero carece de permiso para editar sus registros,<br>**Cuando** intenta guardar una modificación,<br>**Entonces** el sistema deniega el cambio y conserva los datos que ya estaban guardados. |
| **Criterio de aceptación 5** | **Dado que** la política de auditoría exige registrar los accesos denegados,<br>**Cuando** el sistema deniega una solicitud de acceso,<br>**Entonces** la bitácora identifica a la persona, el recurso solicitado, la fecha y el resultado del intento. |
| **Criterio de aceptación 6** | **Dado que** la cuenta no tiene un contexto autorizado para la acción seleccionada<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Acceso restringido a recursos fuera del ámbito»<br>**Entonces** el sistema muestra el mensaje «No tienes acceso a esta función.», mantiene la pantalla de acceso o el último contexto permitido sin mostrar información de otras organizaciones. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ACC-05 · Salida segura con operaciones pendientes

| **Nombre Historia** | **Salida segura con operaciones pendientes** |
|---|---|
| **ID** | `HU-ACC-05` |
| **Tipo** | Historia de Usuario |
| **Épica** | Acceso, identidad y contextos |
| **Descripción** | **Como** persona que tiene una tarea abierta<br>**Quiero** recibir una advertencia antes de abandonarla<br>**Para** evitar perder cambios sin decidirlo |
| **Prioridad** | Media |
| **Bloqueada por** | HU-ACC-08 |
| **Relacionada con** | HU-ACC-01, HU-ACC-03, HU-ACC-10, HU-POS-09 |
| **Pantalla o módulo** | Acceso y selección de contexto |
| **Diagrama de referencia** | 00 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre la pantalla de acceso o el selector de contexto y selecciona la opción de sesión, rol o ámbito indicada en el nombre de la historia<br>**Entonces** la pantalla muestra sus alternativas disponibles, el rol o ámbito seleccionado y un estado de acceso o restricción. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la persona tiene cambios sin guardar y el sistema le advierte al iniciar la salida,<br>**Cuando** cancela la salida,<br>**Entonces** el sistema mantiene la sesión, el ámbito de trabajo y los datos que la persona escribió. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la persona tiene una tarea incompleta y el aviso de salida le indica qué ocurrirá con su borrador según la política vigente,<br>**Cuando** confirma la salida,<br>**Entonces** la sesión deja de dar acceso. El sistema guarda o descarta la tarea según la política de borradores y no la marca como completada. |
| **Criterio de aceptación 4** | **Dado que** la cuenta no tiene un contexto autorizado para la acción seleccionada<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Salida segura con operaciones pendientes»<br>**Entonces** el sistema muestra el mensaje «No tienes acceso a esta función.», mantiene la pantalla de acceso o el último contexto permitido sin mostrar información de otras organizaciones. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ACC-06 · Cuenta sin asignaciones, desactivada o suspendida

| **Nombre Historia** | **Cuenta sin asignaciones, desactivada o suspendida** |
|---|---|
| **ID** | `HU-ACC-06` |
| **Tipo** | Historia de Usuario |
| **Épica** | Acceso, identidad y contextos |
| **Descripción** | **Como** persona cuya cuenta o asignación no permite entrar<br>**Quiero** conocer el motivo<br>**Para** obtener una vía segura de recuperar el acceso |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-ACC-08 |
| **Relacionada con** | HU-ACC-11, HU-USR-10, HU-USR-11 |
| **Pantalla o módulo** | Acceso y selección de contexto |
| **Diagrama de referencia** | 00 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre la pantalla de acceso o el selector de contexto y selecciona la opción de sesión, rol o ámbito indicada en el nombre de la historia<br>**Entonces** la pantalla muestra sus alternativas disponibles, el rol o ámbito seleccionado y un estado de acceso o restricción. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la persona verificó su identidad, pero no tiene asignaciones activas,<br>**Cuando** intenta entrar,<br>**Entonces** el sistema indica que necesita una asignación y no carga datos comerciales. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la cuenta de la persona está desactivada,<br>**Cuando** intenta operar en el ámbito afectado, incluso si ya tenía una sesión abierta,<br>**Entonces** el sistema deniega la operación e informa que la cuenta está desactivada sin mostrar datos de otros negocios. |
| **Criterio de aceptación 4** | **Dado que** la organización está suspendida,<br>**Cuando** la persona intenta operar en esa organización, incluso si ya tenía una sesión abierta,<br>**Entonces** el sistema deniega la operación e informa que la organización está suspendida sin mostrar datos de otros negocios. |
| **Criterio de aceptación 5** | **Dado que** una persona con permiso reactivó la cuenta o la organización,<br>**Cuando** la persona afectada vuelve a ingresar,<br>**Entonces** el sistema solo habilita las asignaciones que siguen vigentes y conserva las operaciones anteriores. |
| **Criterio de aceptación 6** | **Dado que** el usuario se encuentra en «Acceso» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Cuenta sin asignaciones, desactivada o suspendida»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 7** | **Dado que** la cuenta no tiene un contexto autorizado para la acción seleccionada<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Cuenta sin asignaciones, desactivada o suspendida»<br>**Entonces** el sistema muestra el mensaje «No tienes acceso a esta función.», mantiene la pantalla de acceso o el último contexto permitido sin mostrar información de otras organizaciones. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ACC-07 · Registro de cuenta del Organization Owner

| **Nombre Historia** | **Registro de cuenta del Organization Owner** |
|---|---|
| **ID** | `HU-ACC-07` |
| **Tipo** | Historia de Usuario |
| **Épica** | Acceso, identidad y contextos |
| **Descripción** | **Como** Organization Owner<br>**Quiero** registrar y verificar mi cuenta<br>**Para** identificarme y continuar a la configuración inicial del almacén |
| **Prioridad** | Alta |
| **Bloqueada por** | — |
| **Relacionada con** | HU-ACC-08, HU-ACC-09, HU-ORG-01, HU-USR-01 |
| **Pantalla o módulo** | Acceso y selección de contexto |
| **Diagrama de referencia** | 00 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre la pantalla de acceso o el selector de contexto y selecciona la opción de sesión, rol o ámbito indicada en el nombre de la historia<br>**Entonces** la pantalla muestra sus alternativas disponibles, el rol o ámbito seleccionado y un estado de acceso o restricción. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Organization Owner usa un identificador nuevo y cumple la verificación exigida,<br>**Cuando** completa el registro,<br>**Entonces** puede ingresar con su cuenta y continuar a la configuración inicial. El registro no le concede acceso a negocios ya existentes. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el identificador ingresado no puede usarse para otra cuenta,<br>**Cuando** el Organization Owner envía el formulario de registro,<br>**Entonces** el sistema evita crear una cuenta duplicada y orienta al ingreso o a la recuperación de acceso sin divulgar información sensible. |
| **Criterio de aceptación 4** | **Dado que** la cuenta del Organization Owner está pendiente de verificación,<br>**Cuando** intenta administrar el negocio,<br>**Entonces** el sistema mantiene la cuenta pendiente y deniega el acceso a la operación comercial. |
| **Criterio de aceptación 5** | **Dado que** el usuario se encuentra en «Acceso» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Registro de cuenta del Organization Owner»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 6** | **Dado que** el usuario intenta registrarse dejando vacíos los campos obligatorios<br>**Cuando** presiona «Crear cuenta»<br>**Entonces** el formulario muestra «Completa los campos obligatorios» e identifica cada campo faltante. |
| **Criterio de aceptación 7** | **Dado que** la contraseña y su confirmación no coinciden<br>**Cuando** presiona «Crear cuenta»<br>**Entonces** se muestra «Las contraseñas no coinciden» y la cuenta no se presenta como creada. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ACC-08 · Inicio de sesión por credenciales

| **Nombre Historia** | **Inicio de sesión por credenciales** |
|---|---|
| **ID** | `HU-ACC-08` |
| **Tipo** | Historia de Usuario |
| **Épica** | Acceso, identidad y contextos |
| **Descripción** | **Como** persona con una cuenta en la blueprint<br>**Quiero** iniciar sesión con mis credenciales<br>**Para** identificarme y acceder a mis asignaciones vigentes |
| **Prioridad** | Alta |
| **Bloqueada por** | — |
| **Relacionada con** | HU-ACC-07 |
| **Pantalla o módulo** | Acceso y selección de contexto |
| **Diagrama de referencia** | 00 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre la pantalla de acceso o el selector de contexto y selecciona la opción de sesión, rol o ámbito indicada en el nombre de la historia<br>**Entonces** la pantalla muestra sus alternativas disponibles, el rol o ámbito seleccionado y un estado de acceso o restricción. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la cuenta está activa y las credenciales son válidas,<br>**Cuando** la persona inicia sesión,<br>**Entonces** el sistema vincula la sesión con su identidad y carga solo las funciones y los ámbitos que tiene vigentes. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** se prueban dos casos: un identificador desconocido y un identificador existente con contraseña incorrecta,<br>**Cuando** se intenta iniciar sesión con cada uno,<br>**Entonces** el sistema rechaza los dos intentos. El mensaje no revela cuál de las cuentas existe ni muestra la contraseña ingresada. |
| **Criterio de aceptación 4** | **Dado que** dos personas tienen el mismo rol en sucursales distintas,<br>**Cuando** cada una inicia sesión con su cuenta,<br>**Entonces** cada persona obtiene solo sus propias asignaciones. |
| **Criterio de aceptación 5** | **Dado que** un usuario abre la pantalla «Iniciar sesión» y deja vacío el correo electrónico o la contraseña<br>**Cuando** presiona el botón «Iniciar sesión»<br>**Entonces** el formulario no continúa, señala los campos vacíos y muestra «Completa todos los campos». La contraseña no aparece en el mensaje. |
| **Criterio de aceptación 6** | **Dado que** una persona introduce un correo no registrado o una contraseña incorrecta<br>**Cuando** presiona «Iniciar sesión»<br>**Entonces** el acceso se rechaza y se muestra «Correo o contraseña incorrecta», sin indicar cuál de los dos datos falló. |
| **Criterio de aceptación 7** | **Dado que** el usuario escribe un correo sin formato válido, por ejemplo «usuario@»<br>**Cuando** presiona «Iniciar sesión»<br>**Entonces** el campo de correo muestra «Ingresa un correo electrónico válido» y no se inicia una sesión. |
| **Criterio de aceptación 8** | **Dado que** la política de seguridad configurada establece un límite de intentos fallidos y la cuenta o sesión llega a ese límite<br>**Cuando** la persona intenta iniciar sesión nuevamente durante el bloqueo<br>**Entonces** se muestra «Demasiados intentos. Inténtalo más tarde», se deshabilita temporalmente la acción y se informa el tiempo restante cuando la política lo define. El umbral y la duración quedan pendientes de aprobación; no se fija automáticamente la regla de tres intentos ni quince minutos. |
| **Criterio de aceptación 9** | **Dado que** el período de bloqueo definido por la política ha finalizado<br>**Cuando** la persona vuelve a ingresar sus credenciales<br>**Entonces** la interfaz permite un nuevo intento y deja de mostrar el estado de bloqueo, sin conceder acceso hasta validar las credenciales. |
| **Criterio de aceptación 10** | **Dado que** la persona inicia sesión correctamente y tiene una sola asignación activa<br>**Cuando** confirma «Iniciar sesión»<br>**Entonces** se muestra un mensaje de acceso correcto y se abre la pantalla principal correspondiente a su rol y ámbito. |
| **Criterio de aceptación 11** | **Dado que** la persona inicia sesión correctamente pero tiene varias asignaciones activas<br>**Cuando** confirma «Iniciar sesión»<br>**Entonces** se presenta el selector de rol y ámbito para decidir dónde trabajar antes de entrar al módulo correspondiente. |
| **Criterio de aceptación 12** | **Dado que** la cuenta no tiene un contexto autorizado para la acción seleccionada<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Inicio de sesión por credenciales»<br>**Entonces** el sistema muestra el mensaje «No tienes acceso a esta función.», mantiene la pantalla de acceso o el último contexto permitido sin mostrar información de otras organizaciones. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ACC-09 · Recuperación de acceso

| **Nombre Historia** | **Recuperación de acceso** |
|---|---|
| **ID** | `HU-ACC-09` |
| **Tipo** | Historia de Usuario |
| **Épica** | Acceso, identidad y contextos |
| **Descripción** | **Como** persona que olvidó su contraseña<br>**Quiero** recuperar el acceso a mi cuenta<br>**Para** volver a usar la blueprint |
| **Prioridad** | Media |
| **Bloqueada por** | HU-ACC-08 |
| **Relacionada con** | HU-ACC-07 |
| **Pantalla o módulo** | Acceso y selección de contexto |
| **Diagrama de referencia** | 00 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre la pantalla de acceso o el selector de contexto y selecciona la opción de sesión, rol o ámbito indicada en el nombre de la historia<br>**Entonces** la pantalla muestra sus alternativas disponibles, el rol o ámbito seleccionado y un estado de acceso o restricción. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la persona completó un mecanismo de recuperación válido dentro de su plazo,<br>**Cuando** establece una nueva credencial,<br>**Entonces** puede entrar con la nueva credencial y la anterior deja de servir para iniciar sesión. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el enlace de recuperación ya se usó o venció,<br>**Cuando** la persona intenta restablecer su contraseña con ese enlace,<br>**Entonces** el sistema conserva la credencial actual y ofrece iniciar una nueva recuperación. |
| **Criterio de aceptación 4** | **Dado que** la cuenta tiene sesiones abiertas y existe una política para esos casos,<br>**Cuando** la persona completa el restablecimiento,<br>**Entonces** cada sesión anterior permanece activa o se cierra según la política de recuperación. |
| **Criterio de aceptación 5** | **Dado que** una persona necesita recuperar el acceso,<br>**Cuando** envía la solicitud de recuperación,<br>**Entonces** la respuesta no revela a terceros si la cuenta existe. |
| **Criterio de aceptación 6** | **Dado que** la cuenta no tiene un contexto autorizado para la acción seleccionada<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Recuperación de acceso»<br>**Entonces** el sistema muestra el mensaje «No tienes acceso a esta función.», mantiene la pantalla de acceso o el último contexto permitido sin mostrar información de otras organizaciones. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ACC-10 · Cambio de rol activo de una misma persona

| **Nombre Historia** | **Cambio de rol activo de una misma persona** |
|---|---|
| **ID** | `HU-ACC-10` |
| **Tipo** | Historia de Usuario |
| **Épica** | Acceso, identidad y contextos |
| **Descripción** | **Como** persona con varias funciones y contextos asignados<br>**Quiero** elegir con cuál trabajar<br>**Para** usar un único conjunto de permisos vigente |
| **Prioridad** | Media |
| **Bloqueada por** | HU-ACC-08, HU-USR-05 |
| **Relacionada con** | HU-ACC-01, HU-ACC-03, HU-ACC-05, HU-ACC-11 |
| **Pantalla o módulo** | Acceso y selección de contexto |
| **Diagrama de referencia** | 00 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre la pantalla de acceso o el selector de contexto y selecciona la opción de sesión, rol o ámbito indicada en el nombre de la historia<br>**Entonces** la pantalla muestra sus alternativas disponibles, el rol o ámbito seleccionado y un estado de acceso o restricción. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la misma persona es Sales Operator en la sucursal A y Inventory Operator en la sucursal B,<br>**Cuando** activa su función de Inventory Operator,<br>**Entonces** el sistema abre la sucursal B con las funciones de Inventario y bloquea el POS de la sucursal A, incluso si intenta acceder desde un enlace directo. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la persona tiene un carrito pendiente en su función actual y el sistema le advierte al intentar cambiar de función,<br>**Cuando** cancela el cambio,<br>**Entonces** el sistema mantiene el carrito y la función que estaba usando. |
| **Criterio de aceptación 4** | **Dado que** la persona no tiene asignado el rol que solicitó,<br>**Cuando** intenta activarlo,<br>**Entonces** el sistema rechaza la selección y mantiene la función y el ámbito que la persona tenía autorizados. |
| **Criterio de aceptación 5** | **Dado que** la cuenta no tiene un contexto autorizado para la acción seleccionada<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Cambio de rol activo de una misma persona»<br>**Entonces** el sistema muestra el mensaje «No tienes acceso a esta función.», mantiene la pantalla de acceso o el último contexto permitido sin mostrar información de otras organizaciones. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ACC-11 · Reanudar una sesión vigente con permisos actuales

| **Nombre Historia** | **Reanudar una sesión vigente con permisos actuales** |
|---|---|
| **ID** | `HU-ACC-11` |
| **Tipo** | Historia de Usuario |
| **Épica** | Acceso, identidad y contextos |
| **Descripción** | **Como** persona con una sesión vigente<br>**Quiero** reanudar mi trabajo con mis asignaciones actuales<br>**Para** continuar desde un ámbito autorizado |
| **Prioridad** | Media |
| **Bloqueada por** | HU-ACC-08 |
| **Relacionada con** | HU-ACC-06, HU-ACC-10 |
| **Pantalla o módulo** | Acceso y selección de contexto |
| **Diagrama de referencia** | 00 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre la pantalla de acceso o el selector de contexto y selecciona la opción de sesión, rol o ámbito indicada en el nombre de la historia<br>**Entonces** la pantalla muestra sus alternativas disponibles, el rol o ámbito seleccionado y un estado de acceso o restricción. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la sesión sigue vigente y la asignación de la persona permanece activa,<br>**Cuando** la persona vuelve a la blueprint,<br>**Entonces** el sistema comprueba la cuenta y la asignación y deja que la persona continúe sin volver a ingresar sus credenciales. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la asignación anterior fue revocada o la sesión ya no está vigente,<br>**Cuando** la persona intenta retomar su trabajo,<br>**Entonces** el sistema impide el acceso al ámbito anterior. Ofrece iniciar sesión o elegir otro ámbito vigente, según la situación de la cuenta. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Acceso» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Reanudar una sesión vigente con permisos actuales»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** la cuenta no tiene un contexto autorizado para la acción seleccionada<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Reanudar una sesión vigente con permisos actuales»<br>**Entonces** el sistema muestra el mensaje «No tienes acceso a esta función.», mantiene la pantalla de acceso o el último contexto permitido sin mostrar información de otras organizaciones. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |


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

| **Nombre Historia** | **Registro inicial de almacén único y configuración mínima** |
|---|---|
| **ID** | `HU-ORG-01` |
| **Tipo** | Historia de Usuario |
| **Épica** | Organización, marcas y sucursales |
| **Descripción** | **Como** Organization Owner<br>**Quiero** configurar mi primer almacén en un flujo simple<br>**Para** empezar a operar sin administrar jerarquías innecesarias |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-ACC-08 |
| **Relacionada con** | HU-ACC-07, HU-ORG-02, HU-ORG-03, HU-ORG-04 |
| **Pantalla o módulo** | Administración de organización y estructura comercial |
| **Diagrama de referencia** | 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el menú «Organización» o «Administración comercial» y selecciona la sección de marcas, sucursales o datos legales correspondiente a la historia<br>**Entonces** la pantalla muestra la organización o marca actual, la lista de recursos relacionados y las acciones habilitadas para esa entidad. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Organization Owner inició sesión y tiene los datos comerciales, la dirección y el contribuyente requeridos,<br>**Cuando** confirma la configuración inicial,<br>**Entonces** el sistema vincula la organización, la marca y su primera sucursal. Después abre una pantalla autorizada sin pedir que vuelva a elegir esos datos. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** falta un dato obligatorio o el vínculo con el contribuyente no es válido,<br>**Cuando** el Organization Owner confirma la configuración inicial,<br>**Entonces** el sistema indica qué dato debe corregir. No crea registros parciales ni emite documentos durante el alta. |
| **Criterio de aceptación 4** | **Dado que** falta el nombre o dato obligatorio de la organización, marca o sucursal que intenta guardar<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Registro inicial de almacén único y configuración mínima»<br>**Entonces** el sistema muestra el mensaje «Completa los campos obligatorios.», conserva los datos ingresados y no muestra la creación o modificación como exitosa. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ORG-02 · Crear marca comercial

| **Nombre Historia** | **Crear marca comercial** |
|---|---|
| **ID** | `HU-ORG-02` |
| **Tipo** | Historia de Usuario |
| **Épica** | Organización, marcas y sucursales |
| **Descripción** | **Como** Organization Owner<br>**Quiero** crear una marca comercial dentro de mi organización<br>**Para** administrar distintas marcas sin mezclar sus datos |
| **Prioridad** | Alta |
| **Bloqueada por** | — |
| **Relacionada con** | HU-ORG-01, HU-ORG-07 |
| **Pantalla o módulo** | Administración de organización y estructura comercial |
| **Diagrama de referencia** | 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el menú «Organización» o «Administración comercial» y selecciona la sección de marcas, sucursales o datos legales correspondiente a la historia<br>**Entonces** la pantalla muestra la organización o marca actual, la lista de recursos relacionados y las acciones habilitadas para esa entidad. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Organization Owner tiene permiso para crear marcas en la organización A,<br>**Cuando** registra una marca comercial en esa organización,<br>**Entonces** la marca aparece en la organización A con identidad comercial propia. El alta no crea un contribuyente ni asigna la marca automáticamente a los Administradores Generales. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la organización elegida está fuera de los permisos del Organization Owner,<br>**Cuando** el Organization Owner intenta registrar una marca,<br>**Entonces** el sistema deniega el alta y las marcas existentes quedan intactas. |
| **Criterio de aceptación 4** | **Dado que** la marca se creó, pero el Organization Owner no recibió la confirmación,<br>**Cuando** vuelve a enviar la misma solicitud,<br>**Entonces** el sistema devuelve la referencia de la marca creada sin generar otra. |
| **Criterio de aceptación 5** | **Dado que** el usuario se encuentra en «Organización / Marca / Sucursal» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Crear marca comercial»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 6** | **Dado que** falta el nombre o dato obligatorio de la organización, marca o sucursal que intenta guardar<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Crear marca comercial»<br>**Entonces** el sistema muestra el mensaje «Completa los campos obligatorios.», conserva los datos ingresados y no muestra la creación o modificación como exitosa. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ORG-03 · Crear sucursal y asociar contribuyente

| **Nombre Historia** | **Crear sucursal y asociar contribuyente** |
|---|---|
| **ID** | `HU-ORG-03` |
| **Tipo** | Historia de Usuario |
| **Épica** | Organización, marcas y sucursales |
| **Descripción** | **Como** Organization Owner<br>**Quiero** crear una sucursal y asociar su contribuyente<br>**Para** operar un nuevo local con responsabilidad legal identificada |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-ORG-02, HU-ORG-04 |
| **Relacionada con** | — |
| **Pantalla o módulo** | Administración de organización y estructura comercial |
| **Diagrama de referencia** | 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el menú «Organización» o «Administración comercial» y selecciona la sección de marcas, sucursales o datos legales correspondiente a la historia<br>**Entonces** la pantalla muestra la organización o marca actual, la lista de recursos relacionados y las acciones habilitadas para esa entidad. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la marca y el contribuyente pertenecen a la organización A,<br>**Cuando** el Organization Owner registra una sucursal para esa marca,<br>**Entonces** la ficha muestra la marca, la dirección y la identidad legal registrada. La sucursal inicia sin existencias ni turnos heredados. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el contribuyente pertenece a la organización B,<br>**Cuando** el Organization Owner intenta asociarlo al dar de alta una sucursal en la organización A,<br>**Entonces** el sistema rechaza el vínculo y no deja una sucursal creada a medias. |
| **Criterio de aceptación 4** | **Dado que** una persona solo está asignada a una sucursal existente,<br>**Cuando** el Organization Owner crea otra sucursal,<br>**Entonces** la asignación de la persona sigue limitada a la sucursal original. |
| **Criterio de aceptación 5** | **Dado que** falta el nombre o dato obligatorio de la organización, marca o sucursal que intenta guardar<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Crear sucursal y asociar contribuyente»<br>**Entonces** el sistema muestra el mensaje «Completa los campos obligatorios.», conserva los datos ingresados y no muestra la creación o modificación como exitosa. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ORG-04 · Registrar y editar Empresa/Contribuyente

| **Nombre Historia** | **Registrar y editar Empresa/Contribuyente** |
|---|---|
| **ID** | `HU-ORG-04` |
| **Tipo** | Historia de Usuario |
| **Épica** | Organización, marcas y sucursales |
| **Descripción** | **Como** Organization Owner<br>**Quiero** registrar y editar los datos de un contribuyente<br>**Para** separar la identidad legal del nombre comercial |
| **Prioridad** | Alta |
| **Bloqueada por** | — |
| **Relacionada con** | HU-ORG-01 |
| **Pantalla o módulo** | Administración de organización y estructura comercial |
| **Diagrama de referencia** | 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el menú «Organización» o «Administración comercial» y selecciona la sección de marcas, sucursales o datos legales correspondiente a la historia<br>**Entonces** la pantalla muestra la organización o marca actual, la lista de recursos relacionados y las acciones habilitadas para esa entidad. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Organization Owner administra la organización A,<br>**Cuando** registra un contribuyente válido y lo vincula a una sucursal de esa organización,<br>**Entonces** la ficha legal y la ficha de la sucursal muestran el RUT y la razón social registrados. El vínculo no crea otro nivel en la estructura comercial. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el RUT tiene un formato inválido o la razón social está vacía,<br>**Cuando** el Organization Owner intenta guardar la ficha,<br>**Entonces** el sistema indica qué campo debe corregir y conserva los datos ya guardados. |
| **Criterio de aceptación 4** | **Dado que** el Branch Admin solo tiene permiso de consulta, o el Brand Admin no tiene una facultad legal vigente,<br>**Cuando** intenta editar la ficha del contribuyente,<br>**Entonces** el sistema rechaza el cambio y los documentos anteriores mantienen sus datos originales. |
| **Criterio de aceptación 5** | **Dado que** falta el nombre o dato obligatorio de la organización, marca o sucursal que intenta guardar<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Registrar y editar Empresa/Contribuyente»<br>**Entonces** el sistema muestra el mensaje «Completa los campos obligatorios.», conserva los datos ingresados y no muestra la creación o modificación como exitosa. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ORG-05 · Editar y consultar marca o sucursal

| **Nombre Historia** | **Editar y consultar marca o sucursal** |
|---|---|
| **ID** | `HU-ORG-05` |
| **Tipo** | Historia de Usuario |
| **Épica** | Organización, marcas y sucursales |
| **Descripción** | **Como** Organization Owner o Brand Admin<br>**Quiero** actualizar los datos de las marcas o sucursales que puedo administrar<br>**Para** mantener la información comercial de mi ámbito al día |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-ORG-03 |
| **Relacionada con** | HU-ORG-09, HU-ORG-12 |
| **Pantalla o módulo** | Administración de organización y estructura comercial |
| **Diagrama de referencia** | 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el menú «Organización» o «Administración comercial» y selecciona la sección de marcas, sucursales o datos legales correspondiente a la historia<br>**Entonces** la pantalla muestra la organización o marca actual, la lista de recursos relacionados y las acciones habilitadas para esa entidad. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Organization Owner administra una marca, o el Brand Admin administra una sucursal dentro de su ámbito,<br>**Cuando** guarda un cambio permitido en la ficha que administra,<br>**Entonces** el sistema actualiza solo esa marca o sucursal. La bitácora muestra quién hizo el cambio, cuándo y qué cambió. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el Organization Owner cambió el nombre de la marca A y existe otra marca B,<br>**Cuando** consulta las marcas y sus sucursales,<br>**Entonces** la marca A conserva sus sucursales bajo el nombre nuevo y la marca B mantiene su nombre y sus sucursales. |
| **Criterio de aceptación 4** | **Dado que** un Brand Admin carece de permiso para editar la marca, o un Branch Admin está fuera de su ámbito,<br>**Cuando** intenta guardar una modificación, incluido un cambio de titularidad desde la edición común,<br>**Entonces** el sistema deniega la edición y conserva los datos registrados. |
| **Criterio de aceptación 5** | **Dado que** falta el nombre o dato obligatorio de la organización, marca o sucursal que intenta guardar<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Editar y consultar marca o sucursal»<br>**Entonces** el sistema muestra el mensaje «Completa los campos obligatorios.», conserva los datos ingresados y no muestra la creación o modificación como exitosa. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ORG-06 · Cambiar entre vistas consolidadas y operativas

| **Nombre Historia** | **Cambiar entre vistas consolidadas y operativas** |
|---|---|
| **ID** | `HU-ORG-06` |
| **Tipo** | Historia de Usuario |
| **Épica** | Organización, marcas y sucursales |
| **Descripción** | **Como** Organization Owner<br>**Quiero** consultar indicadores de organización, marca o sucursal<br>**Para** distinguir el consolidado de la operación de cada local |
| **Prioridad** | Media |
| **Bloqueada por** | HU-ORG-03 |
| **Relacionada con** | HU-ACC-03, HU-REP-02, HU-REP-03 |
| **Pantalla o módulo** | Administración de organización y estructura comercial |
| **Diagrama de referencia** | 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el menú «Organización» o «Administración comercial» y selecciona la sección de marcas, sucursales o datos legales correspondiente a la historia<br>**Entonces** la pantalla muestra la organización o marca actual, la lista de recursos relacionados y las acciones habilitadas para esa entidad. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Organization Owner tiene dos marcas y eligió un período en el resumen de su organización,<br>**Cuando** abre el resumen de una de sus marcas,<br>**Entonces** la vista identifica la marca y muestra solo las cifras de esa marca. Mantiene el período elegido si la vista admite ese filtro. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el Organization Owner está viendo el resumen de una marca y tiene un período seleccionado,<br>**Cuando** abre una sucursal de esa marca,<br>**Entonces** la vista identifica la sucursal y muestra solo sus cifras. Mantiene el período elegido si la vista admite ese filtro. |
| **Criterio de aceptación 4** | **Dado que** el Organization Owner está consultando los datos de una sucursal,<br>**Cuando** regresa al resumen de la marca o de la organización,<br>**Entonces** el sistema identifica la marca o la organización que vuelve a mostrar, presenta solo sus cifras y conserva el período si esa vista lo admite. |
| **Criterio de aceptación 5** | **Dado que** otra organización registró ventas durante el mismo período,<br>**Cuando** el Organization Owner consulta el total de su organización,<br>**Entonces** el total excluye las ventas ajenas y la vista permite distinguir las cifras de cada local de las cifras consolidadas. |
| **Criterio de aceptación 6** | **Dado que** el usuario se encuentra en «Organización / Marca / Sucursal» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Cambiar entre vistas consolidadas y operativas»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 7** | **Dado que** falta el nombre o dato obligatorio de la organización, marca o sucursal que intenta guardar<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Cambiar entre vistas consolidadas y operativas»<br>**Entonces** el sistema muestra el mensaje «Completa los campos obligatorios.», conserva los datos ingresados y no muestra la creación o modificación como exitosa. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ORG-07 · Suspender o reactivar organización desde blueprint

| **Nombre Historia** | **Suspender o reactivar organización desde blueprint** |
|---|---|
| **ID** | `HU-ORG-07` |
| **Tipo** | Historia de Usuario |
| **Épica** | Organización, marcas y sucursales |
| **Descripción** | **Como** Blueprint Admin<br>**Quiero** suspender o reactivar una organización vinculada a una cuenta<br>**Para** administrar el servicio sin borrar sus movimientos |
| **Prioridad** | Media |
| **Bloqueada por** | — |
| **Relacionada con** | HU-ACC-06, HU-ORG-02, HU-SUP-01 |
| **Pantalla o módulo** | Administración de organización y estructura comercial |
| **Diagrama de referencia** | 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el menú «Organización» o «Administración comercial» y selecciona la sección de marcas, sucursales o datos legales correspondiente a la historia<br>**Entonces** la pantalla muestra la organización o marca actual, la lista de recursos relacionados y las acciones habilitadas para esa entidad. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la cuenta de la blueprint está vinculada claramente a la organización A,<br>**Cuando** el Blueprint Admin confirma la suspensión,<br>**Entonces** el sistema registra el cambio en la bitácora. Las sesiones nuevas y las que ya estaban abiertas pierden acceso para operar en la organización A. Las demás organizaciones y el historial quedan intactos. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la cuenta de la organización está suspendida,<br>**Cuando** un Blueprint Admin autorizado confirma la reactivación,<br>**Entonces** las personas recuperan solo el acceso de sus asignaciones vigentes. Las ventas, las existencias y los turnos conservan su historial. |
| **Criterio de aceptación 4** | **Dado que** la cuenta no está vinculada claramente a una organización,<br>**Cuando** el Blueprint Admin intenta confirmar la suspensión,<br>**Entonces** el sistema pide identificar la organización y mantiene las cuentas en su estado anterior. |
| **Criterio de aceptación 5** | **Dado que** el usuario se encuentra en «Organización / Marca / Sucursal» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Suspender o reactivar organización desde blueprint»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 6** | **Dado que** falta el nombre o dato obligatorio de la organización, marca o sucursal que intenta guardar<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Suspender o reactivar organización desde blueprint»<br>**Entonces** el sistema muestra el mensaje «Completa los campos obligatorios.», conserva los datos ingresados y no muestra la creación o modificación como exitosa. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ORG-08 · Configurar cajas de una sucursal

| **Nombre Historia** | **Configurar cajas de una sucursal** |
|---|---|
| **ID** | `HU-ORG-08` |
| **Tipo** | Historia de Usuario |
| **Épica** | Organización, marcas y sucursales |
| **Descripción** | **Como** Organization Owner<br>**Quiero** configurar las cajas de mi sucursal<br>**Para** identificar dónde opera el personal y consultar por separado sus turnos y movimientos |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-ORG-03 |
| **Relacionada con** | HU-CAJ-01, HU-ORG-14 |
| **Pantalla o módulo** | Administración de organización y estructura comercial |
| **Diagrama de referencia** | 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el menú «Organización» o «Administración comercial» y selecciona la sección de marcas, sucursales o datos legales correspondiente a la historia<br>**Entonces** la pantalla muestra la organización o marca actual, la lista de recursos relacionados y las acciones habilitadas para esa entidad. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la sucursal está habilitada,<br>**Cuando** el Organization Owner autorizado registra dos cajas,<br>**Entonces** el sistema identifica cada caja por separado y permite consultar sus turnos, asignaciones y movimientos. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la caja tiene un turno abierto,<br>**Cuando** el Organization Owner solicita desactivarla,<br>**Entonces** el sistema rechaza la baja y conserva la caja, su turno y sus movimientos. |
| **Criterio de aceptación 4** | **Dado que** la persona carece de acceso a una caja,<br>**Cuando** intenta usarla desde un acceso directo,<br>**Entonces** el sistema deniega el acceso a esa caja. |
| **Criterio de aceptación 5** | **Dado que** falta el nombre o dato obligatorio de la organización, marca o sucursal que intenta guardar<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Configurar cajas de una sucursal»<br>**Entonces** el sistema muestra el mensaje «Completa los campos obligatorios.», conserva los datos ingresados y no muestra la creación o modificación como exitosa. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ORG-09 · Configurar políticas comerciales por marca o sucursal

| **Nombre Historia** | **Configurar políticas comerciales por marca o sucursal** |
|---|---|
| **ID** | `HU-ORG-09` |
| **Tipo** | Historia de Usuario |
| **Épica** | Organización, marcas y sucursales |
| **Descripción** | **Como** Organization Owner<br>**Quiero** definir políticas comerciales con un ámbito explícito de marca o sucursal<br>**Para** que cada operación aplique la regla vigente de su establecimiento |
| **Prioridad** | Media |
| **Bloqueada por** | HU-ORG-03 |
| **Relacionada con** | HU-ORG-05 |
| **Pantalla o módulo** | Administración de organización y estructura comercial |
| **Diagrama de referencia** | 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el menú «Organización» o «Administración comercial» y selecciona la sección de marcas, sucursales o datos legales correspondiente a la historia<br>**Entonces** la pantalla muestra la organización o marca actual, la lista de recursos relacionados y las acciones habilitadas para esa entidad. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Organization Owner dispone de un nuevo valor para un parámetro de la marca A y ya hay operaciones registradas con el valor anterior,<br>**Cuando** guarda el cambio y después se registra una operación nueva,<br>**Entonces** la nueva operación de la marca A usa el valor vigente. La marca B conserva su política y las operaciones anteriores mantienen los valores con que se registraron. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** un Brand Admin solo tiene permiso para editar un parámetro comercial concreto,<br>**Cuando** intenta modificar otro parámetro o aprobar una excepción sin autorización,<br>**Entonces** el sistema rechaza la acción que excede su permiso. |
| **Criterio de aceptación 4** | **Dado que** falta el nombre o dato obligatorio de la organización, marca o sucursal que intenta guardar<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Configurar políticas comerciales por marca o sucursal»<br>**Entonces** el sistema muestra el mensaje «Completa los campos obligatorios.», conserva los datos ingresados y no muestra la creación o modificación como exitosa. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ORG-10 · Revisar y cambiar responsable de sucursal

| **Nombre Historia** | **Revisar y cambiar responsable de sucursal** |
|---|---|
| **ID** | `HU-ORG-10` |
| **Tipo** | Historia de Usuario |
| **Épica** | Organización, marcas y sucursales |
| **Descripción** | **Como** Organization Owner<br>**Quiero** cambiar el administrador responsable de un local<br>**Para** mantener una responsabilidad operativa clara |
| **Prioridad** | Media |
| **Bloqueada por** | HU-USR-03 |
| **Relacionada con** | HU-USR-04, HU-USR-09 |
| **Pantalla o módulo** | Administración de organización y estructura comercial |
| **Diagrama de referencia** | 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el menú «Organización» o «Administración comercial» y selecciona la sección de marcas, sucursales o datos legales correspondiente a la historia<br>**Entonces** la pantalla muestra la organización o marca actual, la lista de recursos relacionados y las acciones habilitadas para esa entidad. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Organization Owner puede reasignar la sucursal A y la persona candidata cumple las condiciones,<br>**Cuando** confirma el cambio de responsable,<br>**Entonces** la sucursal A muestra al nuevo responsable. La bitácora identifica a la persona anterior y a la nueva. La asignación respeta la política vigente sobre responsables. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el cambio de responsable retiró a una persona su asignación a la sucursal A,<br>**Cuando** esa persona intenta volver a operar en la sucursal,<br>**Entonces** el sistema bloquea el acceso retirado y conserva sus otras asignaciones y su historial. |
| **Criterio de aceptación 4** | **Dado que** falta el nombre o dato obligatorio de la organización, marca o sucursal que intenta guardar<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Revisar y cambiar responsable de sucursal»<br>**Entonces** el sistema muestra el mensaje «Completa los campos obligatorios.», conserva los datos ingresados y no muestra la creación o modificación como exitosa. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ORG-11 · Administración delegada: crear sucursal con permiso excepcional

| **Nombre Historia** | **Administración delegada: crear sucursal con permiso excepcional** |
|---|---|
| **ID** | `HU-ORG-11` |
| **Tipo** | Historia de Usuario |
| **Épica** | Organización, marcas y sucursales |
| **Descripción** | **Como** Brand Admin<br>**Quiero** solicitar crear una sucursal usando delegación autorizada<br>**Para** ampliar la operación de la marca sin exceder mis facultades |
| **Prioridad** | Baja |
| **Bloqueada por** | HU-ORG-03, HU-USR-02 |
| **Relacionada con** | HU-ORG-12, HU-ORG-13, HU-USR-06 |
| **Pantalla o módulo** | Administración de organización y estructura comercial |
| **Diagrama de referencia** | 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el menú «Organización» o «Administración comercial» y selecciona la sección de marcas, sucursales o datos legales correspondiente a la historia<br>**Entonces** la pantalla muestra la organización o marca actual, la lista de recursos relacionados y las acciones habilitadas para esa entidad. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Brand Admin tiene una delegación vigente para la marca A y el contribuyente pertenece a su organización,<br>**Cuando** registra una sucursal dentro del ámbito autorizado,<br>**Entonces** el sistema vincula el local a la marca A y registra qué delegación se utilizó. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la delegación venció, fue revocada o corresponde a otra acción o a otro ámbito,<br>**Cuando** el Brand Admin intenta crear la sucursal,<br>**Entonces** el sistema rechaza el alta sin crear una sucursal ni otros registros. |
| **Criterio de aceptación 4** | **Dado que** el Organization Owner concedió o revocó una delegación,<br>**Cuando** consulta su historial,<br>**Entonces** la bitácora muestra quién la concedió, quién la recibió, qué acción cubría, su ámbito y su vigencia. El rol base conserva sus permisos. |
| **Criterio de aceptación 5** | **Dado que** falta el nombre o dato obligatorio de la organización, marca o sucursal que intenta guardar<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Administración delegada: crear sucursal con permiso excepcional»<br>**Entonces** el sistema muestra el mensaje «Completa los campos obligatorios.», conserva los datos ingresados y no muestra la creación o modificación como exitosa. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ORG-12 · Configuración comercial delegada del Brand Admin

| **Nombre Historia** | **Configuración comercial delegada del Brand Admin** |
|---|---|
| **ID** | `HU-ORG-12` |
| **Tipo** | Historia de Usuario |
| **Épica** | Organización, marcas y sucursales |
| **Descripción** | **Como** Brand Admin<br>**Quiero** modificar parámetros comerciales delegados<br>**Para** atender necesidades de la marca sin asumir permisos de Organization Owner |
| **Prioridad** | Baja |
| **Bloqueada por** | HU-ORG-09, HU-USR-02 |
| **Relacionada con** | HU-ORG-05, HU-ORG-11, HU-ORG-13, HU-USR-06 |
| **Pantalla o módulo** | Administración de organización y estructura comercial |
| **Diagrama de referencia** | 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el menú «Organización» o «Administración comercial» y selecciona la sección de marcas, sucursales o datos legales correspondiente a la historia<br>**Entonces** la pantalla muestra la organización o marca actual, la lista de recursos relacionados y las acciones habilitadas para esa entidad. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Brand Admin tiene una delegación vigente para un parámetro comercial de la marca A,<br>**Cuando** guarda un nuevo valor para ese parámetro,<br>**Entonces** el sistema cambia el valor solo en el ámbito autorizado y registra qué delegación se usó. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el Organization Owner revocó la delegación comercial,<br>**Cuando** el Brand Admin intenta guardar el cambio,<br>**Entonces** el sistema rechaza la edición y conserva el valor anterior. |
| **Criterio de aceptación 4** | **Dado que** la delegación comercial no cubre el cambio de titularidad, RUT u otro parámetro que se intenta editar,<br>**Cuando** el Brand Admin intenta guardar el cambio,<br>**Entonces** el sistema rechaza la edición y conserva los datos registrados. |
| **Criterio de aceptación 5** | **Dado que** falta el nombre o dato obligatorio de la organización, marca o sucursal que intenta guardar<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Configuración comercial delegada del Brand Admin»<br>**Entonces** el sistema muestra el mensaje «Completa los campos obligatorios.», conserva los datos ingresados y no muestra la creación o modificación como exitosa. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ORG-13 · Crear una marca mediante delegación específica

| **Nombre Historia** | **Crear una marca mediante delegación específica** |
|---|---|
| **ID** | `HU-ORG-13` |
| **Tipo** | Historia de Usuario |
| **Épica** | Organización, marcas y sucursales |
| **Descripción** | **Como** Brand Admin<br>**Quiero** crear una marca cuando el Organization Owner me delegue expresamente esa acción<br>**Para** organizar negocios bajo la organización autorizada |
| **Prioridad** | Baja |
| **Bloqueada por** | HU-USR-02 |
| **Relacionada con** | HU-ORG-11, HU-ORG-12, HU-USR-06 |
| **Pantalla o módulo** | Administración de organización y estructura comercial |
| **Diagrama de referencia** | 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el menú «Organización» o «Administración comercial» y selecciona la sección de marcas, sucursales o datos legales correspondiente a la historia<br>**Entonces** la pantalla muestra la organización o marca actual, la lista de recursos relacionados y las acciones habilitadas para esa entidad. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Organization Owner autorizó expresamente al Brand Admin a crear marcas en la organización A y el permiso sigue vigente,<br>**Cuando** el Brand Admin registra una marca en esa organización,<br>**Entonces** la marca queda vinculada a la organización A y la bitácora identifica el permiso utilizado. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el Brand Admin carece de una delegación vigente para esa organización o solo tiene permiso de consulta,<br>**Cuando** intenta crear una marca,<br>**Entonces** el sistema rechaza el alta sin crear registros ni ampliar permisos legales. |
| **Criterio de aceptación 4** | **Dado que** falta el nombre o dato obligatorio de la organización, marca o sucursal que intenta guardar<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Crear una marca mediante delegación específica»<br>**Entonces** el sistema muestra el mensaje «Completa los campos obligatorios.», conserva los datos ingresados y no muestra la creación o modificación como exitosa. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-ORG-14 · Configurar bodegas de una sucursal

| **Nombre Historia** | **Configurar bodegas de una sucursal** |
|---|---|
| **ID** | `HU-ORG-14` |
| **Tipo** | Historia de Usuario |
| **Épica** | Organización, marcas y sucursales |
| **Descripción** | **Como** Organization Owner<br>**Quiero** configurar las bodegas de mi sucursal<br>**Para** identificar las ubicaciones donde el personal controla existencias |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-ORG-03 |
| **Relacionada con** | HU-INV-16, HU-ORG-08, HU-USR-03 |
| **Pantalla o módulo** | Administración de organización y estructura comercial |
| **Diagrama de referencia** | 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el menú «Organización» o «Administración comercial» y selecciona la sección de marcas, sucursales o datos legales correspondiente a la historia<br>**Entonces** la pantalla muestra la organización o marca actual, la lista de recursos relacionados y las acciones habilitadas para esa entidad. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la sucursal está habilitada,<br>**Cuando** el Organization Owner autorizado registra una bodega,<br>**Entonces** el sistema vincula la bodega a la sucursal con un identificador propio. Sus asignaciones y movimientos se distinguen de los de otras ubicaciones. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la persona carece de acceso a la bodega,<br>**Cuando** intenta usarla desde un acceso directo,<br>**Entonces** el sistema rechaza el acceso y mantiene intactas sus existencias. |
| **Criterio de aceptación 4** | **Dado que** falta el nombre o dato obligatorio de la organización, marca o sucursal que intenta guardar<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Configurar bodegas de una sucursal»<br>**Entonces** el sistema muestra el mensaje «Completa los campos obligatorios.», conserva los datos ingresados y no muestra la creación o modificación como exitosa. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |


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

| **Nombre Historia** | **Registrar e invitar a un trabajador** |
|---|---|
| **ID** | `HU-USR-01` |
| **Tipo** | Historia de Usuario |
| **Épica** | Equipo, roles y asignaciones |
| **Descripción** | **Como** gestor autorizado<br>**Quiero** registrar e invitar a un trabajador con una asignación inicial<br>**Para** incorporarlo al equipo con el acceso que necesita |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-ACC-08 |
| **Relacionada con** | HU-ACC-07, HU-USR-02, HU-USR-03 |
| **Pantalla o módulo** | Usuarios, roles y asignaciones |
| **Diagrama de referencia** | 01 / 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Personal y accesos» y selecciona la lista de trabajadores y la opción de permisos o asignaciones relacionada con la historia<br>**Entonces** la pantalla muestra los usuarios autorizados, su rol o perfil funcional, el ámbito asignado y las opciones para consultar o gestionar su acceso. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el gestor puede incorporar personas y ha elegido un rol y un ámbito permitidos,<br>**Cuando** registra al trabajador y envía la invitación,<br>**Entonces** el sistema vincula una sola identidad con la asignación elegida y distingue la invitación pendiente de una cuenta habilitada. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el canal de envío informó un fallo,<br>**Cuando** el gestor consulta la invitación,<br>**Entonces** el sistema muestra que el envío falló. |
| **Criterio de aceptación 4** | **Dado que** el canal de envío informó un fallo y el trabajador ya está registrado,<br>**Cuando** el gestor vuelve a enviar la invitación,<br>**Entonces** el reenvío no crea otro trabajador ni concede permisos adicionales. |
| **Criterio de aceptación 5** | **Dado que** el gestor selecciona un rol superior o un ámbito que no puede conceder,<br>**Cuando** intenta guardar la ficha con esa asignación,<br>**Entonces** el sistema rechaza la concesión. |
| **Criterio de aceptación 6** | **Dado que** se intenta asignar un rol que el gestor no tiene facultad de conceder<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Registrar e invitar a un trabajador»<br>**Entonces** el sistema muestra el mensaje «No tienes permiso para asignar este rol.», mantiene la asignación anterior y no añade permisos al trabajador. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-USR-02 · Asignar Brand Admin por persona y marca

| **Nombre Historia** | **Asignar Brand Admin por persona y marca** |
|---|---|
| **ID** | `HU-USR-02` |
| **Tipo** | Historia de Usuario |
| **Épica** | Equipo, roles y asignaciones |
| **Descripción** | **Como** Organization Owner<br>**Quiero** asignar administradores generales a marcas concretas<br>**Para** separar las responsabilidades entre gestores |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-ORG-02 |
| **Relacionada con** | HU-ORG-13, HU-USR-01, HU-USR-03, HU-USR-06 |
| **Pantalla o módulo** | Usuarios, roles y asignaciones |
| **Diagrama de referencia** | 01 / 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Personal y accesos» y selecciona la lista de trabajadores y la opción de permisos o asignaciones relacionada con la historia<br>**Entonces** la pantalla muestra los usuarios autorizados, su rol o perfil funcional, el ámbito asignado y las opciones para consultar o gestionar su acceso. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** las marcas A y B pertenecen al Organization Owner,<br>**Cuando** asigna un Brand Admin distinto a cada marca,<br>**Entonces** cada administrador puede gestionar los registros permitidos de su marca y no puede acceder a la otra. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el Organization Owner creó la marca C,<br>**Cuando** los Administradores Generales consultan las marcas que pueden administrar,<br>**Entonces** la marca C solo está disponible para quien recibió una asignación explícita. |
| **Criterio de aceptación 4** | **Dado que** el Organization Owner retiró la asignación para la marca A,<br>**Cuando** los Administradores Generales consultan sus marcas autorizadas,<br>**Entonces** el acceso retirado a la marca A deja de estar disponible y la asignación para la marca B queda intacta. |
| **Criterio de aceptación 5** | **Dado que** un Brand Admin intenta asignar ese mismo rol a otra persona,<br>**Cuando** envía la solicitud de asignación,<br>**Entonces** el sistema rechaza la solicitud y mantiene las asignaciones existentes. |
| **Criterio de aceptación 6** | **Dado que** se intenta asignar un rol que el gestor no tiene facultad de conceder<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Asignar Brand Admin por persona y marca»<br>**Entonces** el sistema muestra el mensaje «No tienes permiso para asignar este rol.», mantiene la asignación anterior y no añade permisos al trabajador. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-USR-03 · Asignar Admin. de Sucursal y colaboradores a locales

| **Nombre Historia** | **Asignar Admin. de Sucursal y colaboradores a locales** |
|---|---|
| **ID** | `HU-USR-03` |
| **Tipo** | Historia de Usuario |
| **Épica** | Equipo, roles y asignaciones |
| **Descripción** | **Como** Organization Owner<br>**Quiero** asignar trabajadores y responsables a sucursales específicas<br>**Para** evitar que un cargo conceda acceso a locales ajenos |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-ORG-08, HU-ORG-14 |
| **Relacionada con** | HU-CAJ-01, HU-USR-01, HU-USR-02, HU-USR-06 |
| **Pantalla o módulo** | Usuarios, roles y asignaciones |
| **Diagrama de referencia** | 01 / 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Personal y accesos» y selecciona la lista de trabajadores y la opción de permisos o asignaciones relacionada con la historia<br>**Entonces** la pantalla muestra los usuarios autorizados, su rol o perfil funcional, el ámbito asignado y las opciones para consultar o gestionar su acceso. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** un gestor autorizado asignó al Sales Operator a la sucursal A, con una caja y un turno específicos,<br>**Cuando** el Sales Operator inicia sesión y consulta sus recursos,<br>**Entonces** el sistema permite acceder a los recursos de la sucursal A que figuran en su asignación y bloquea los demás, incluso los del mismo local o los de otra marca. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el Inventory Operator está asignado a una bodega concreta,<br>**Cuando** intenta registrar un movimiento en otra bodega,<br>**Entonces** el sistema rechaza el movimiento y conserva las existencias. |
| **Criterio de aceptación 4** | **Dado que** se intenta asignar un rol que el gestor no tiene facultad de conceder<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Asignar Admin. de Sucursal y colaboradores a locales»<br>**Entonces** el sistema muestra el mensaje «No tienes permiso para asignar este rol.», mantiene la asignación anterior y no añade permisos al trabajador. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-USR-04 · Editar una asignación individual

| **Nombre Historia** | **Editar una asignación individual** |
|---|---|
| **ID** | `HU-USR-04` |
| **Tipo** | Historia de Usuario |
| **Épica** | Equipo, roles y asignaciones |
| **Descripción** | **Como** Organization Owner o gestor autorizado<br>**Quiero** editar el rol o alcance de una asignación concreta<br>**Para** corregir el acceso sin alterar otras funciones de la persona |
| **Prioridad** | Alta |
| **Bloqueada por** | — |
| **Relacionada con** | HU-ORG-10, HU-USR-02, HU-USR-03, HU-USR-06, HU-USR-11 |
| **Pantalla o módulo** | Usuarios, roles y asignaciones |
| **Diagrama de referencia** | 01 / 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Personal y accesos» y selecciona la lista de trabajadores y la opción de permisos o asignaciones relacionada con la historia<br>**Entonces** la pantalla muestra los usuarios autorizados, su rol o perfil funcional, el ámbito asignado y las opciones para consultar o gestionar su acceso. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la persona tiene dos asignaciones y el gestor puede administrar solo una,<br>**Cuando** edita el rol o el ámbito permitido de esa asignación,<br>**Entonces** el sistema cambia solo la asignación elegida. La sesión aplica los nuevos permisos y el historial conserva la asignación anterior. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el gestor eligió un nuevo ámbito que no tiene permiso para conceder,<br>**Cuando** intenta guardar la edición,<br>**Entonces** el sistema rechaza el cambio y todas las asignaciones conservan sus datos. |
| **Criterio de aceptación 4** | **Dado que** se intenta asignar un rol que el gestor no tiene facultad de conceder<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Editar una asignación individual»<br>**Entonces** el sistema muestra el mensaje «No tienes permiso para asignar este rol.», mantiene la asignación anterior y no añade permisos al trabajador. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-USR-05 · Usuario con dos funciones operativas

| **Nombre Historia** | **Usuario con dos funciones operativas** |
|---|---|
| **ID** | `HU-USR-05` |
| **Tipo** | Historia de Usuario |
| **Épica** | Equipo, roles y asignaciones |
| **Descripción** | **Como** Organization Owner<br>**Quiero** asignar más de una función a una persona<br>**Para** evitar duplicar identidades y mantener separados los permisos |
| **Prioridad** | Media |
| **Bloqueada por** | HU-USR-03 |
| **Relacionada con** | — |
| **Pantalla o módulo** | Usuarios, roles y asignaciones |
| **Diagrama de referencia** | 01 / 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Personal y accesos» y selecciona la lista de trabajadores y la opción de permisos o asignaciones relacionada con la historia<br>**Entonces** la pantalla muestra los usuarios autorizados, su rol o perfil funcional, el ámbito asignado y las opciones para consultar o gestionar su acceso. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el trabajador ya tiene una cuenta registrada,<br>**Cuando** el Organization Owner le asigna Sales Operator en la sucursal A y Inventory Operator en la sucursal B,<br>**Entonces** el sistema registra dos asignaciones para la misma identidad, cada una con su rol y su sucursal. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el trabajador activó una de sus funciones,<br>**Cuando** intenta ejecutar una acción reservada a su otra función,<br>**Entonces** el sistema deniega la acción y sigue mostrando quién es, qué función está activa y dónde puede usarla. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Personal y accesos» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Usuario con dos funciones operativas»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** se intenta asignar un rol que el gestor no tiene facultad de conceder<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Usuario con dos funciones operativas»<br>**Entonces** el sistema muestra el mensaje «No tienes permiso para asignar este rol.», mantiene la asignación anterior y no añade permisos al trabajador. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-USR-06 · Proteger las asignaciones frente a concesiones indebidas

| **Nombre Historia** | **Proteger las asignaciones frente a concesiones indebidas** |
|---|---|
| **ID** | `HU-USR-06` |
| **Tipo** | Historia de Usuario |
| **Épica** | Equipo, roles y asignaciones |
| **Descripción** | **Como** responsable de administrar el equipo<br>**Quiero** que los cambios de acceso respeten la autoridad de quien los solicita<br>**Para** proteger los negocios de concesiones indebidas |
| **Prioridad** | Alta |
| **Bloqueada por** | — |
| **Relacionada con** | HU-ACC-04, HU-USR-02, HU-USR-03, HU-USR-04, HU-USR-05 |
| **Pantalla o módulo** | Usuarios, roles y asignaciones |
| **Diagrama de referencia** | 01 / 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Personal y accesos» y selecciona la lista de trabajadores y la opción de permisos o asignaciones relacionada con la historia<br>**Entonces** la pantalla muestra los usuarios autorizados, su rol o perfil funcional, el ámbito asignado y las opciones para consultar o gestionar su acceso. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el gestor puede administrar roles inferiores en la sucursal A,<br>**Cuando** intenta ampliar sus propios permisos,<br>**Entonces** el sistema deniega el cambio y conserva las asignaciones y delegaciones existentes. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el gestor solo puede administrar roles inferiores en la sucursal A,<br>**Cuando** intenta conceder acceso a la sucursal B,<br>**Entonces** el sistema rechaza la concesión y conserva las asignaciones y delegaciones existentes. |
| **Criterio de aceptación 4** | **Dado que** el gestor intenta ampliar sus permisos o conceder acceso fuera de su sucursal sin usar la pantalla,<br>**Cuando** envía el cambio directamente al servicio,<br>**Entonces** el sistema comprueba quién hizo la solicitud, qué acción pidió y sobre qué sucursal. Rechaza el cambio si excede sus permisos. |
| **Criterio de aceptación 5** | **Dado que** se intenta asignar un rol que el gestor no tiene facultad de conceder<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Proteger las asignaciones frente a concesiones indebidas»<br>**Entonces** el sistema muestra el mensaje «No tienes permiso para asignar este rol.», mantiene la asignación anterior y no añade permisos al trabajador. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-USR-07 · Asignar tareas y seguimiento del personal de sucursal

| **Nombre Historia** | **Asignar tareas y seguimiento del personal de sucursal** |
|---|---|
| **ID** | `HU-USR-07` |
| **Tipo** | Historia de Usuario |
| **Épica** | Equipo, roles y asignaciones |
| **Descripción** | **Como** Branch Admin<br>**Quiero** asignar tareas al personal de mi sucursal<br>**Para** coordinar responsabilidades y seguir su avance |
| **Prioridad** | Media |
| **Bloqueada por** | HU-USR-03 |
| **Relacionada con** | HU-CAL-03, HU-USR-08 |
| **Pantalla o módulo** | Usuarios, roles y asignaciones |
| **Diagrama de referencia** | 01 / 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Personal y accesos» y selecciona la lista de trabajadores y la opción de permisos o asignaciones relacionada con la historia<br>**Entonces** la pantalla muestra los usuarios autorizados, su rol o perfil funcional, el ámbito asignado y las opciones para consultar o gestionar su acceso. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Branch Admin coordina a un trabajador de su local,<br>**Cuando** le asigna una tarea con fecha de vencimiento,<br>**Entonces** la tarea queda pendiente y la ficha muestra quién la asignó, quién debe completarla, la sucursal y las fechas de creación y vencimiento. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la tarea está pendiente y la persona tiene permiso para cerrarla,<br>**Cuando** confirma la finalización,<br>**Entonces** la ficha registra quién completó la tarea y cuándo. |
| **Criterio de aceptación 4** | **Dado que** la tarea sigue pendiente,<br>**Cuando** una persona autorizada abre su ficha para consultarla,<br>**Entonces** el sistema muestra la tarea sin cambiar su estado. |
| **Criterio de aceptación 5** | **Dado que** el trabajador pertenece a un negocio fuera del alcance del administrador,<br>**Cuando** el administrador intenta asignarle la tarea,<br>**Entonces** el sistema rechaza la asignación. |
| **Criterio de aceptación 6** | **Dado que** se intenta asignar un rol que el gestor no tiene facultad de conceder<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Asignar tareas y seguimiento del personal de sucursal»<br>**Entonces** el sistema muestra el mensaje «No tienes permiso para asignar este rol.», mantiene la asignación anterior y no añade permisos al trabajador. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-USR-08 · Consultar y coordinar turnos operativos del equipo

| **Nombre Historia** | **Consultar y coordinar turnos operativos del equipo** |
|---|---|
| **ID** | `HU-USR-08` |
| **Tipo** | Historia de Usuario |
| **Épica** | Equipo, roles y asignaciones |
| **Descripción** | **Como** Branch Admin<br>**Quiero** coordinar turnos de trabajadores y cajas<br>**Para** saber quién está a cargo durante cada jornada |
| **Prioridad** | Media |
| **Bloqueada por** | HU-USR-03 |
| **Relacionada con** | HU-CAJ-07, HU-USR-07 |
| **Pantalla o módulo** | Usuarios, roles y asignaciones |
| **Diagrama de referencia** | 01 / 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Personal y accesos» y selecciona la lista de trabajadores y la opción de permisos o asignaciones relacionada con la historia<br>**Entonces** la pantalla muestra los usuarios autorizados, su rol o perfil funcional, el ámbito asignado y las opciones para consultar o gestionar su acceso. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** una caja ya tiene una asignación planificada para un período,<br>**Cuando** el Administrador intenta registrar otra asignación incompatible para el mismo período,<br>**Entonces** el sistema indica el conflicto y mantiene la primera asignación. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la caja tiene un turno abierto y es necesario cambiar a la persona responsable,<br>**Cuando** el Administrador tramita el cambio,<br>**Entonces** el sistema exige cerrar o traspasar el turno según la política vigente. Registra la fecha, quién hizo el cambio y quiénes son las personas responsables, y conserva el historial. |
| **Criterio de aceptación 4** | **Dado que** la persona no está autorizada a operar la caja,<br>**Cuando** el Administrador intenta asignarle el turno,<br>**Entonces** el sistema deniega la asignación y deja la planificación sin cambios. |
| **Criterio de aceptación 5** | **Dado que** se intenta asignar un rol que el gestor no tiene facultad de conceder<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Consultar y coordinar turnos operativos del equipo»<br>**Entonces** el sistema muestra el mensaje «No tienes permiso para asignar este rol.», mantiene la asignación anterior y no añade permisos al trabajador. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-USR-09 · Consultar historial de acciones y delegaciones

| **Nombre Historia** | **Consultar historial de acciones y delegaciones** |
|---|---|
| **ID** | `HU-USR-09` |
| **Tipo** | Historia de Usuario |
| **Épica** | Equipo, roles y asignaciones |
| **Descripción** | **Como** Organization Owner<br>**Quiero** consultar los cambios de asignaciones y delegaciones<br>**Para** identificar responsables y antecedentes de acceso |
| **Prioridad** | Media |
| **Bloqueada por** | — |
| **Relacionada con** | HU-AUT-02, HU-ORG-10, HU-USR-04, HU-USR-10, HU-USR-11 |
| **Pantalla o módulo** | Usuarios, roles y asignaciones |
| **Diagrama de referencia** | 01 / 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Personal y accesos» y selecciona la lista de trabajadores y la opción de permisos o asignaciones relacionada con la historia<br>**Entonces** la pantalla muestra los usuarios autorizados, su rol o perfil funcional, el ámbito asignado y las opciones para consultar o gestionar su acceso. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** primero se concedió y después se revocó una facultad,<br>**Cuando** el Organization Owner abre la bitácora,<br>**Entonces** puede ver ambos registros con la persona, la fecha, la acción y el ámbito. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** hay eventos de dos organizaciones y el usuario solo administra una,<br>**Cuando** filtra por persona, período o tipo de acción,<br>**Entonces** los resultados muestran únicamente los eventos de su organización. |
| **Criterio de aceptación 4** | **Dado que** el historial de una persona contiene registros de acciones o delegaciones,<br>**Cuando** el usuario busca borrarlos desde la ficha de esa persona,<br>**Entonces** la ficha no permite eliminar esos eventos. |
| **Criterio de aceptación 5** | **Dado que** se intenta asignar un rol que el gestor no tiene facultad de conceder<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Consultar historial de acciones y delegaciones»<br>**Entonces** el sistema muestra el mensaje «No tienes permiso para asignar este rol.», mantiene la asignación anterior y no añade permisos al trabajador. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-USR-10 · Revocar una asignación concreta

| **Nombre Historia** | **Revocar una asignación concreta** |
|---|---|
| **ID** | `HU-USR-10` |
| **Tipo** | Historia de Usuario |
| **Épica** | Equipo, roles y asignaciones |
| **Descripción** | **Como** Organization Owner o gestor autorizado<br>**Quiero** revocar una asignación específica<br>**Para** retirar ese acceso sin afectar las otras funciones de la persona |
| **Prioridad** | Alta |
| **Bloqueada por** | — |
| **Relacionada con** | HU-ACC-06, HU-USR-02, HU-USR-03, HU-USR-04 |
| **Pantalla o módulo** | Usuarios, roles y asignaciones |
| **Diagrama de referencia** | 01 / 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Personal y accesos» y selecciona la lista de trabajadores y la opción de permisos o asignaciones relacionada con la historia<br>**Entonces** la pantalla muestra los usuarios autorizados, su rol o perfil funcional, el ámbito asignado y las opciones para consultar o gestionar su acceso. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el trabajador está asignado a las sucursales A y B y el gestor puede administrar la sucursal A,<br>**Cuando** el gestor revoca la asignación a la sucursal A,<br>**Entonces** el siguiente acceso a la sucursal A se deniega, incluso si el trabajador tiene una sesión abierta. La asignación a la sucursal B sigue funcionando. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el sistema ya registró la revocación,<br>**Cuando** el gestor vuelve a enviar la misma confirmación,<br>**Entonces** el historial conserva una sola revocación y las demás asignaciones conservan sus permisos y su vigencia. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Personal y accesos» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Revocar una asignación concreta»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** se intenta asignar un rol que el gestor no tiene facultad de conceder<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Revocar una asignación concreta»<br>**Entonces** el sistema muestra el mensaje «No tienes permiso para asignar este rol.», mantiene la asignación anterior y no añade permisos al trabajador. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-USR-11 · Desactivar una persona sin borrar su historial

| **Nombre Historia** | **Desactivar una persona sin borrar su historial** |
|---|---|
| **ID** | `HU-USR-11` |
| **Tipo** | Historia de Usuario |
| **Épica** | Equipo, roles y asignaciones |
| **Descripción** | **Como** Organization Owner o gestor con facultad expresa<br>**Quiero** desactivar a una persona<br>**Para** bloquear todas sus funciones conservando las operaciones históricas |
| **Prioridad** | Media |
| **Bloqueada por** | — |
| **Relacionada con** | HU-ACC-06, HU-SUP-07, HU-USR-04, HU-USR-09, HU-USR-10 |
| **Pantalla o módulo** | Usuarios, roles y asignaciones |
| **Diagrama de referencia** | 01 / 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Personal y accesos» y selecciona la lista de trabajadores y la opción de permisos o asignaciones relacionada con la historia<br>**Entonces** la pantalla muestra los usuarios autorizados, su rol o perfil funcional, el ámbito asignado y las opciones para consultar o gestionar su acceso. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el gestor puede desactivar a la persona en todos sus ámbitos,<br>**Cuando** confirma la desactivación,<br>**Entonces** el sistema bloquea las sesiones y las acciones de todas sus funciones. Las ventas, los turnos y los cambios anteriores siguen en el historial. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el gestor solo puede administrar una asignación local,<br>**Cuando** intenta desactivar la cuenta completa,<br>**Entonces** el sistema rechaza la desactivación y mantiene todas las asignaciones en su estado anterior. |
| **Criterio de aceptación 4** | **Dado que** se intenta asignar un rol que el gestor no tiene facultad de conceder<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Desactivar una persona sin borrar su historial»<br>**Entonces** el sistema muestra el mensaje «No tienes permiso para asignar este rol.», mantiene la asignación anterior y no añade permisos al trabajador. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |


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

| **Nombre Historia** | **Consultar inventario de sucursal** |
|---|---|
| **ID** | `HU-INV-01` |
| **Tipo** | Historia de Usuario |
| **Épica** | Catálogo, inventario y traslados |
| **Descripción** | **Como** Inventory Operator<br>**Quiero** consultar las existencias de una sucursal<br>**Para** conocer el stock realmente disponible en ese local |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-ORG-03 |
| **Relacionada con** | HU-POS-08 |
| **Pantalla o módulo** | Catálogo e inventario |
| **Diagrama de referencia** | 10 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Productos e inventario» y selecciona la opción de catálogo, conteo, recepción, ajuste o traslado indicada en la historia<br>**Entonces** la pantalla muestra la sucursal o bodega activa, el producto o listado pertinente, las cantidades y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** de un mismo artículo hay 12 unidades físicas y 3 comprometidas en la sucursal A, y 20 unidades físicas en la sucursal B,<br>**Cuando** el Inventory Operator consulta el artículo en la sucursal A,<br>**Entonces** la ficha identifica la sucursal A y muestra 12 unidades físicas, 3 comprometidas y 9 disponibles. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** ningún artículo de la sucursal A coincide con el filtro elegido,<br>**Cuando** la persona aplica el filtro,<br>**Entonces** el sistema indica que no encontró artículos y mantiene la búsqueda en la sucursal A. |
| **Criterio de aceptación 4** | **Dado que** la persona solo tiene permiso para consultar el inventario,<br>**Cuando** intenta cambiar las existencias desde cualquier vía de acceso,<br>**Entonces** el sistema rechaza el ajuste y conserva las cantidades y los movimientos registrados. |
| **Criterio de aceptación 5** | **Dado que** la cantidad introducida para una operación de inventario está vacía, es cero cuando se requiere una cantidad positiva o no es numérica<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Consultar inventario de sucursal»<br>**Entonces** el sistema muestra el mensaje «Ingresa una cantidad válida.», conserva las existencias y muestra el campo que debe corregirse. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-INV-02 · Buscar producto por código de barras local

| **Nombre Historia** | **Buscar producto por código de barras local** |
|---|---|
| **ID** | `HU-INV-02` |
| **Tipo** | Historia de Usuario |
| **Épica** | Catálogo, inventario y traslados |
| **Descripción** | **Como** Inventory Operator<br>**Quiero** identificar un producto por código o nombre<br>**Para** consultar su ficha y decidir si debo incorporarlo a mi sucursal |
| **Prioridad** | Alta |
| **Bloqueada por** | — |
| **Relacionada con** | HU-INV-01 |
| **Pantalla o módulo** | Catálogo e inventario |
| **Diagrama de referencia** | 10 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Productos e inventario» y selecciona la opción de catálogo, conteo, recepción, ajuste o traslado indicada en la historia<br>**Entonces** la pantalla muestra la sucursal o bodega activa, el producto o listado pertinente, las cantidades y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el producto y su código existen en el catálogo, pero la sucursal activa no tiene unidades,<br>**Cuando** el Inventory Operator escanea el código o lo escribe,<br>**Entonces** el sistema abre la ficha existente y muestra cero unidades disponibles en la sucursal. No crea otra ficha ni deduce el precio a partir del código. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el código no coincide con ninguna ficha que la persona pueda consultar,<br>**Cuando** la persona busca ese código,<br>**Entonces** el sistema indica que no encontró coincidencias y también permite buscar por texto sin necesitar un lector adicional. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Productos e inventario» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Buscar producto por código de barras local»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** la cantidad introducida para una operación de inventario está vacía, es cero cuando se requiere una cantidad positiva o no es numérica<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Buscar producto por código de barras local»<br>**Entonces** el sistema muestra el mensaje «Ingresa una cantidad válida.», conserva las existencias y muestra el campo que debe corregirse. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-INV-03 · Registro asistido de producto nuevo

| **Nombre Historia** | **Registro asistido de producto nuevo** |
|---|---|
| **ID** | `HU-INV-03` |
| **Tipo** | Historia de Usuario |
| **Épica** | Catálogo, inventario y traslados |
| **Descripción** | **Como** Inventory Operator autorizado<br>**Quiero** registrar un producto nuevo con datos verificables<br>**Para** incorporarlo al catálogo sin duplicarlo ni alterar precios fuera de mis facultades |
| **Prioridad** | Alta |
| **Bloqueada por** | — |
| **Relacionada con** | HU-INV-02 |
| **Pantalla o módulo** | Catálogo e inventario |
| **Diagrama de referencia** | 10 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Productos e inventario» y selecciona la opción de catálogo, conteo, recepción, ajuste o traslado indicada en la historia<br>**Entonces** la pantalla muestra la sucursal o bodega activa, el producto o listado pertinente, las cantidades y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Inventory Operator puede registrar productos y el código aún no existe en el catálogo de su ámbito,<br>**Cuando** consulta la fuente configurada,<br>**Entonces** el sistema identifica los datos devueltos como sugerencias y permite corregirlos antes de guardar. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la fuente no responde, no identifica el artículo o el producto no tiene código,<br>**Cuando** el Inventory Operator completa los datos a mano,<br>**Entonces** puede registrar una sola ficha dentro de sus permisos. El precio solo se guarda si tiene permiso para editarlo. |
| **Criterio de aceptación 4** | **Dado que** otra persona ya registró un producto con el mismo identificador,<br>**Cuando** el Inventory Operator confirma el alta,<br>**Entonces** el sistema abre o señala la ficha existente sin duplicarla. |
| **Criterio de aceptación 5** | **Dado que** el usuario se encuentra en «Productos e inventario» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Registro asistido de producto nuevo»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 6** | **Dado que** un encargado escanea un código que no existe en el catálogo y la consulta externa simulada no devuelve información<br>**Cuando** selecciona «Agregar producto»<br>**Entonces** se informa «No encontramos datos para este código. Ingresa la información manualmente» y se abre el formulario sin crear una ficha duplicada. |
| **Criterio de aceptación 7** | **Dado que** el formulario contiene un nombre de producto vacío o un precio inválido cuando corresponde<br>**Cuando** presiona «Guardar producto»<br>**Entonces** se marcan los campos que debe corregir y aparece «Revisa los datos del producto»; no se presenta el producto como registrado. |
| **Criterio de aceptación 8** | **Dado que** la cantidad introducida para una operación de inventario está vacía, es cero cuando se requiere una cantidad positiva o no es numérica<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Registro asistido de producto nuevo»<br>**Entonces** el sistema muestra el mensaje «Ingresa una cantidad válida.», conserva las existencias y muestra el campo que debe corregirse. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-INV-04 · Incorporar producto existente a otra sucursal

| **Nombre Historia** | **Incorporar producto existente a otra sucursal** |
|---|---|
| **ID** | `HU-INV-04` |
| **Tipo** | Historia de Usuario |
| **Épica** | Catálogo, inventario y traslados |
| **Descripción** | **Como** Inventory Operator autorizado<br>**Quiero** habilitar en mi sucursal una ficha existente del catálogo<br>**Para** operar con el mismo producto y su stock local |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-ORG-03 |
| **Relacionada con** | HU-INV-01, HU-INV-03, HU-INV-17 |
| **Pantalla o módulo** | Catálogo e inventario |
| **Diagrama de referencia** | 10 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Productos e inventario» y selecciona la opción de catálogo, conteo, recepción, ajuste o traslado indicada en la historia<br>**Entonces** la pantalla muestra la sucursal o bodega activa, el producto o listado pertinente, las cantidades y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el producto está en el catálogo de la marca y en la sucursal A, pero aún no está habilitado en la sucursal B,<br>**Cuando** la persona responsable incorpora la ficha existente a la sucursal B,<br>**Entonces** el producto conserva su identificador. La sucursal B comienza con cero unidades y la sucursal A mantiene sus existencias. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la sucursal B ya tiene asociada la ficha del producto,<br>**Cuando** la persona responsable vuelve a incorporarla,<br>**Entonces** el sistema conserva una sola ficha vinculada y no registra un movimiento de inventario. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Productos e inventario» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Incorporar producto existente a otra sucursal»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** la cantidad introducida para una operación de inventario está vacía, es cero cuando se requiere una cantidad positiva o no es numérica<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Incorporar producto existente a otra sucursal»<br>**Entonces** el sistema muestra el mensaje «Ingresa una cantidad válida.», conserva las existencias y muestra el campo que debe corregirse. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-INV-05 · Conteo físico sin diferencia

| **Nombre Historia** | **Conteo físico sin diferencia** |
|---|---|
| **ID** | `HU-INV-05` |
| **Tipo** | Historia de Usuario |
| **Épica** | Catálogo, inventario y traslados |
| **Descripción** | **Como** Inventory Operator<br>**Quiero** registrar un conteo físico que coincide con el sistema<br>**Para** dejar evidencia de la revisión sin ajustar existencias |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-INV-01 |
| **Relacionada con** | HU-INV-06 |
| **Pantalla o módulo** | Catálogo e inventario |
| **Diagrama de referencia** | 10 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Productos e inventario» y selecciona la opción de catálogo, conteo, recepción, ajuste o traslado indicada en la historia<br>**Entonces** la pantalla muestra la sucursal o bodega activa, el producto o listado pertinente, las cantidades y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el sistema registra 8 unidades en la ubicación y el Inventory Operator cuenta 8,<br>**Cuando** el encargado confirma el conteo,<br>**Entonces** el historial muestra quién hizo el conteo, la fecha, el producto y la ubicación. Las 8 unidades se conservan sin registrar un ajuste. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el mismo producto existe en otra bodega distinta de la que se contó,<br>**Cuando** el Inventory Operator consulta el historial de movimientos de esa otra bodega,<br>**Entonces** no aparecen conteos ni ajustes atribuidos a esa bodega por la operación anterior. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Productos e inventario» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Conteo físico sin diferencia»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** la cantidad introducida para una operación de inventario está vacía, es cero cuando se requiere una cantidad positiva o no es numérica<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Conteo físico sin diferencia»<br>**Entonces** el sistema muestra el mensaje «Ingresa una cantidad válida.», conserva las existencias y muestra el campo que debe corregirse. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-INV-06 · Registrar diferencia y solicitar ajuste

| **Nombre Historia** | **Registrar diferencia y solicitar ajuste** |
|---|---|
| **ID** | `HU-INV-06` |
| **Tipo** | Historia de Usuario |
| **Épica** | Catálogo, inventario y traslados |
| **Descripción** | **Como** Inventory Operator<br>**Quiero** registrar una diferencia de conteo y solicitar su ajuste<br>**Para** que un responsable la evalúe antes de cambiar existencias |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-INV-01, HU-AUT-01 |
| **Relacionada con** | HU-AUT-02, HU-INV-05, HU-INV-07, HU-INV-16 |
| **Pantalla o módulo** | Catálogo e inventario |
| **Diagrama de referencia** | 10 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Productos e inventario» y selecciona la opción de catálogo, conteo, recepción, ajuste o traslado indicada en la historia<br>**Entonces** la pantalla muestra la sucursal o bodega activa, el producto o listado pertinente, las cantidades y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el sistema registra 8 unidades del producto en la ubicación y el Inventory Operator cuenta 6,<br>**Cuando** el encargado solicita un ajuste,<br>**Entonces** el sistema registra el producto, la ubicación, las 8 unidades registradas, las 6 contadas, el motivo y quién hizo la solicitud. Las existencias registradas siguen en 8. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la solicitud de ajuste fue rechazada,<br>**Cuando** el Inventory Operator consulta la solicitud y el historial del producto,<br>**Entonces** el sistema muestra el rechazo. El historial no registra una salida por esa solicitud y la cantidad permanece igual. |
| **Criterio de aceptación 4** | **Dado que** la cantidad introducida para una operación de inventario está vacía, es cero cuando se requiere una cantidad positiva o no es numérica<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Registrar diferencia y solicitar ajuste»<br>**Entonces** el sistema muestra el mensaje «Ingresa una cantidad válida.», conserva las existencias y muestra el campo que debe corregirse. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-INV-07 · Registrar merma por daño o pérdida

| **Nombre Historia** | **Registrar merma por daño o pérdida** |
|---|---|
| **ID** | `HU-INV-07` |
| **Tipo** | Historia de Usuario |
| **Épica** | Catálogo, inventario y traslados |
| **Descripción** | **Como** Inventory Operator<br>**Quiero** registrar mermas de productos<br>**Para** explicar pérdidas sin contabilizarlas como ventas |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-INV-01 |
| **Relacionada con** | HU-AUT-01, HU-AUT-07, HU-INV-06, HU-INV-18 |
| **Pantalla o módulo** | Catálogo e inventario |
| **Diagrama de referencia** | 10 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Productos e inventario» y selecciona la opción de catálogo, conteo, recepción, ajuste o traslado indicada en la historia<br>**Entonces** la pantalla muestra la sucursal o bodega activa, el producto o listado pertinente, las cantidades y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** hay unidades dañadas o perdidas y la persona tiene el permiso y la aprobación exigidos,<br>**Cuando** confirma la merma,<br>**Entonces** el sistema descuenta las unidades y registra tipo de merma, motivo, cantidad, responsable y ubicación. No registra venta ni cobro. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la cantidad de la merma supera lo que permite la política,<br>**Cuando** el Inventory Operator intenta confirmarla,<br>**Entonces** el sistema rechaza la salida y conserva la cantidad registrada. |
| **Criterio de aceptación 4** | **Dado que** el sistema ya descontó las unidades de esa merma,<br>**Cuando** el Inventory Operator vuelve a enviar la confirmación,<br>**Entonces** el sistema conserva un solo movimiento y no vuelve a descontar las unidades. |
| **Criterio de aceptación 5** | **Dado que** la cantidad introducida para una operación de inventario está vacía, es cero cuando se requiere una cantidad positiva o no es numérica<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Registrar merma por daño o pérdida»<br>**Entonces** el sistema muestra el mensaje «Ingresa una cantidad válida.», conserva las existencias y muestra el campo que debe corregirse. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-INV-08 · Registro y consulta de lote y vencimiento

| **Nombre Historia** | **Registro y consulta de lote y vencimiento** |
|---|---|
| **ID** | `HU-INV-08` |
| **Tipo** | Historia de Usuario |
| **Épica** | Catálogo, inventario y traslados |
| **Descripción** | **Como** Inventory Operator<br>**Quiero** registrar existencias por lote y vencimiento<br>**Para** rastrear unidades y detectar productos vencidos |
| **Prioridad** | Media |
| **Bloqueada por** | HU-INV-01 |
| **Relacionada con** | HU-INV-03 |
| **Pantalla o módulo** | Catálogo e inventario |
| **Diagrama de referencia** | 10 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Productos e inventario» y selecciona la opción de catálogo, conteo, recepción, ajuste o traslado indicada en la historia<br>**Entonces** la pantalla muestra la sucursal o bodega activa, el producto o listado pertinente, las cantidades y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el producto tiene dos lotes con fechas de vencimiento distintas y unidades sin lote,<br>**Cuando** el Inventory Operator abre la ficha,<br>**Entonces** la ficha muestra las unidades y la fecha por lote. El total coincide con la suma de las unidades registradas, incluidas las que no tienen lote. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** un lote ya venció y el otro vence fuera del plazo definido para alertas,<br>**Cuando** el Inventory Operator consulta las alertas en la fecha actual,<br>**Entonces** el sistema identifica el primer lote como vencido y excluye el segundo de las alertas de próximo vencimiento. |
| **Criterio de aceptación 4** | **Dado que** hay una regla vigente para elegir el lote del que salen las unidades,<br>**Cuando** el Inventory Operator confirma una salida,<br>**Entonces** el sistema identifica el lote afectado y solo descuenta de ese lote las unidades confirmadas una vez. |
| **Criterio de aceptación 5** | **Dado que** la cantidad introducida para una operación de inventario está vacía, es cero cuando se requiere una cantidad positiva o no es numérica<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Registro y consulta de lote y vencimiento»<br>**Entonces** el sistema muestra el mensaje «Ingresa una cantidad válida.», conserva las existencias y muestra el campo que debe corregirse. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-INV-09 · Alertas de stock bajo y vencimiento

| **Nombre Historia** | **Alertas de stock bajo y vencimiento** |
|---|---|
| **ID** | `HU-INV-09` |
| **Tipo** | Historia de Usuario |
| **Épica** | Catálogo, inventario y traslados |
| **Descripción** | **Como** Inventory Operator<br>**Quiero** recibir alertas de mínimos y vencimientos<br>**Para** reponer y revisar productos a tiempo |
| **Prioridad** | Media |
| **Bloqueada por** | HU-INV-08 |
| **Relacionada con** | — |
| **Pantalla o módulo** | Catálogo e inventario |
| **Diagrama de referencia** | 10 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Productos e inventario» y selecciona la opción de catálogo, conteo, recepción, ajuste o traslado indicada en la historia<br>**Entonces** la pantalla muestra la sucursal o bodega activa, el producto o listado pertinente, las cantidades y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el producto tiene 4 unidades frente a un mínimo de 12 y uno de sus lotes está próximo a vencer según el plazo vigente,<br>**Cuando** el Inventory Operator consulta las alertas,<br>**Entonces** cada alerta identifica el motivo, el producto y la sucursal. La alerta de existencias muestra las cantidades y la de vencimiento muestra la fecha. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** una alerta pertenece a la sucursal B y la persona tiene permiso para consultarla,<br>**Cuando** abre el detalle desde la sucursal A,<br>**Entonces** el sistema indica que cambió a la sucursal B y muestra la ficha de ese local sin incluir alertas de ámbitos ajenos. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Productos e inventario» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Alertas de stock bajo y vencimiento»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** la cantidad introducida para una operación de inventario está vacía, es cero cuando se requiere una cantidad positiva o no es numérica<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Alertas de stock bajo y vencimiento»<br>**Entonces** el sistema muestra el mensaje «Ingresa una cantidad válida.», conserva las existencias y muestra el campo que debe corregirse. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-INV-10 · Solicitar transferencia entre sucursales

| **Nombre Historia** | **Solicitar transferencia entre sucursales** |
|---|---|
| **ID** | `HU-INV-10` |
| **Tipo** | Historia de Usuario |
| **Épica** | Catálogo, inventario y traslados |
| **Descripción** | **Como** Inventory Operator<br>**Quiero** solicitar una transferencia entre sucursales<br>**Para** reubicar existencias sin alterar saldos prematuramente |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-INV-01 |
| **Relacionada con** | HU-INV-12 |
| **Pantalla o módulo** | Catálogo e inventario |
| **Diagrama de referencia** | 10 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Productos e inventario» y selecciona la opción de catálogo, conteo, recepción, ajuste o traslado indicada en la historia<br>**Entonces** la pantalla muestra la sucursal o bodega activa, el producto o listado pertinente, las cantidades y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el encargado tiene permiso para operar en dos ubicaciones distintas y hay unidades suficientes en la de origen,<br>**Cuando** solicita el traslado,<br>**Entonces** el sistema guarda una solicitud pendiente con las sucursales, las personas responsables y la cantidad solicitada. Las existencias físicas quedan intactas. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la ubicación de origen no tiene unidades suficientes,<br>**Cuando** el encargado intenta enviar la solicitud,<br>**Entonces** el sistema informa que faltan unidades y no genera un despacho ni un movimiento. |
| **Criterio de aceptación 4** | **Dado que** el encargado carece de permiso para usar el destino elegido,<br>**Cuando** intenta enviar la solicitud,<br>**Entonces** el sistema informa la restricción de acceso y no genera un despacho ni un movimiento. |
| **Criterio de aceptación 5** | **Dado que** la cantidad introducida para una operación de inventario está vacía, es cero cuando se requiere una cantidad positiva o no es numérica<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Solicitar transferencia entre sucursales»<br>**Entonces** el sistema muestra el mensaje «Ingresa una cantidad válida.», conserva las existencias y muestra el campo que debe corregirse. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-INV-11 · Despachar transferencia y mantener en tránsito

| **Nombre Historia** | **Despachar transferencia y mantener en tránsito** |
|---|---|
| **ID** | `HU-INV-11` |
| **Tipo** | Historia de Usuario |
| **Épica** | Catálogo, inventario y traslados |
| **Descripción** | **Como** Inventory Operator<br>**Quiero** confirmar el despacho de una transferencia<br>**Para** identificar las unidades que están en tránsito |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-INV-10 |
| **Relacionada con** | — |
| **Pantalla o módulo** | Catálogo e inventario |
| **Diagrama de referencia** | 10 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Productos e inventario» y selecciona la opción de catálogo, conteo, recepción, ajuste o traslado indicada en la historia<br>**Entonces** la pantalla muestra la sucursal o bodega activa, el producto o listado pertinente, las cantidades y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el origen tiene 15 unidades y el traslado de 10 está aprobado,<br>**Cuando** el Inventory Operator confirma el despacho,<br>**Entonces** el origen queda con 5 unidades y el traslado registra 10 en tránsito. Las existencias físicas del destino permanecen iguales. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el despacho ya está confirmado,<br>**Cuando** el Inventory Operator vuelve a enviar la confirmación,<br>**Entonces** el sistema conserva un solo despacho y mantiene las existencias del destino. |
| **Criterio de aceptación 4** | **Dado que** la autorización de despacho dejó de estar vigente,<br>**Cuando** el Inventory Operator intenta confirmarlo,<br>**Entonces** el sistema rechaza el despacho y no aumenta las existencias del destino. |
| **Criterio de aceptación 5** | **Dado que** la cantidad introducida para una operación de inventario está vacía, es cero cuando se requiere una cantidad positiva o no es numérica<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Despachar transferencia y mantener en tránsito»<br>**Entonces** el sistema muestra el mensaje «Ingresa una cantidad válida.», conserva las existencias y muestra el campo que debe corregirse. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-INV-12 · Recibir transferencia parcial y conciliar diferencias

| **Nombre Historia** | **Recibir transferencia parcial y conciliar diferencias** |
|---|---|
| **ID** | `HU-INV-12` |
| **Tipo** | Historia de Usuario |
| **Épica** | Catálogo, inventario y traslados |
| **Descripción** | **Como** Inventory Operator del local de destino<br>**Quiero** recibir parcialmente una transferencia<br>**Para** registrar solo lo recibido y mantener pendientes las diferencias |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-INV-11 |
| **Relacionada con** | HU-INV-10 |
| **Pantalla o módulo** | Catálogo e inventario |
| **Diagrama de referencia** | 10 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Productos e inventario» y selecciona la opción de catálogo, conteo, recepción, ajuste o traslado indicada en la historia<br>**Entonces** la pantalla muestra la sucursal o bodega activa, el producto o listado pertinente, las cantidades y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** se despacharon 10 unidades y el responsable de destino recibió 6,<br>**Cuando** confirma la recepción parcial,<br>**Entonces** el destino suma 6 unidades. El traslado conserva 4 pendientes con su motivo y responsable, y las existencias de origen no vuelven a cambiar. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** quedan 4 unidades pendientes sin resolver,<br>**Cuando** el responsable de destino intenta registrar la recepción como completa,<br>**Entonces** el traslado sigue pendiente y el sistema no incorpora las 4 unidades. |
| **Criterio de aceptación 4** | **Dado que** el destino ya registró la recepción de 6 unidades y aún faltan 4,<br>**Cuando** el responsable reenvía la confirmación de las primeras 6,<br>**Entonces** el sistema conserva las 6 registradas y las 4 pendientes sin sumar unidades otra vez. |
| **Criterio de aceptación 5** | **Dado que** las 4 unidades pendientes llegaron al destino,<br>**Cuando** el responsable confirma la segunda recepción,<br>**Entonces** el historial del traslado muestra un despacho de 10 unidades y dos recepciones de 6 y 4. El pendiente queda en cero. |
| **Criterio de aceptación 6** | **Dado que** la cantidad introducida para una operación de inventario está vacía, es cero cuando se requiere una cantidad positiva o no es numérica<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Recibir transferencia parcial y conciliar diferencias»<br>**Entonces** el sistema muestra el mensaje «Ingresa una cantidad válida.», conserva las existencias y muestra el campo que debe corregirse. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-INV-13 · Devolución de mercadería al proveedor

| **Nombre Historia** | **Devolución de mercadería al proveedor** |
|---|---|
| **ID** | `HU-INV-13` |
| **Tipo** | Historia de Usuario |
| **Épica** | Catálogo, inventario y traslados |
| **Descripción** | **Como** Inventory Operator<br>**Quiero** devolver mercadería a un proveedor<br>**Para** ajustar existencias conservando el motivo y la referencia de compra |
| **Prioridad** | Media |
| **Bloqueada por** | HU-INV-01 |
| **Relacionada con** | HU-COM-05, HU-COM-06 |
| **Pantalla o módulo** | Catálogo e inventario |
| **Diagrama de referencia** | 10 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Productos e inventario» y selecciona la opción de catálogo, conteo, recepción, ajuste o traslado indicada en la historia<br>**Entonces** la pantalla muestra la sucursal o bodega activa, el producto o listado pertinente, las cantidades y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la recepción está vinculada al proveedor, hay unidades disponibles en el lote y la devolución fue solicitada y autorizada,<br>**Cuando** el Inventory Operator confirma la salida física,<br>**Entonces** las existencias disminuyen una sola vez al despachar. La salida queda vinculada al proveedor, la recepción y el lote. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la devolución al proveedor supera las unidades disponibles del lote,<br>**Cuando** el Inventory Operator intenta registrarla,<br>**Entonces** el sistema rechaza la cantidad excedente. |
| **Criterio de aceptación 4** | **Dado que** el crédito del proveedor no tiene confirmación,<br>**Cuando** la persona intenta registrarlo como confirmado,<br>**Entonces** el sistema no confirma ese crédito. |
| **Criterio de aceptación 5** | **Dado que** la cantidad introducida para una operación de inventario está vacía, es cero cuando se requiere una cantidad positiva o no es numérica<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Devolución de mercadería al proveedor»<br>**Entonces** el sistema muestra el mensaje «Ingresa una cantidad válida.», conserva las existencias y muestra el campo que debe corregirse. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-INV-14 · Encargado consulta indicadores logísticos de su ámbito

| **Nombre Historia** | **Encargado consulta indicadores logísticos de su ámbito** |
|---|---|
| **ID** | `HU-INV-14` |
| **Tipo** | Historia de Usuario |
| **Épica** | Catálogo, inventario y traslados |
| **Descripción** | **Como** Inventory Operator autorizado a consultar indicadores<br>**Quiero** ver existencias, vencimientos y movimientos de mi ámbito<br>**Para** identificar necesidades de reposición y diferencias |
| **Prioridad** | Media |
| **Bloqueada por** | HU-INV-01 |
| **Relacionada con** | HU-REP-01 |
| **Pantalla o módulo** | Catálogo e inventario |
| **Diagrama de referencia** | 10 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Productos e inventario» y selecciona la opción de catálogo, conteo, recepción, ajuste o traslado indicada en la historia<br>**Entonces** la pantalla muestra la sucursal o bodega activa, el producto o listado pertinente, las cantidades y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Inventory Operator tiene permiso limitado para consultar indicadores de la sucursal A y esa sucursal registra movimientos y vencimientos,<br>**Cuando** consulta los indicadores de la sucursal A,<br>**Entonces** los indicadores se calculan con los datos vigentes de la sucursal. El encargado puede abrir el movimiento autorizado que explica una diferencia. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el informe incluye información comercial fuera del permiso del encargado o datos de otra sucursal,<br>**Cuando** el encargado intenta abrir esa información por acceso directo,<br>**Entonces** el sistema deniega el acceso a esos datos y no muestra los costos, los márgenes ni la información ajena. |
| **Criterio de aceptación 4** | **Dado que** la cantidad introducida para una operación de inventario está vacía, es cero cuando se requiere una cantidad positiva o no es numérica<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Encargado consulta indicadores logísticos de su ámbito»<br>**Entonces** el sistema muestra el mensaje «Ingresa una cantidad válida.», conserva las existencias y muestra el campo que debe corregirse. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-INV-15 · Recepción con discrepancias ligada a orden y lote

| **Nombre Historia** | **Recepción con discrepancias ligada a orden y lote** |
|---|---|
| **ID** | `HU-INV-15` |
| **Tipo** | Historia de Usuario |
| **Épica** | Catálogo, inventario y traslados |
| **Descripción** | **Como** Inventory Operator<br>**Quiero** registrar discrepancias y lotes durante una recepción<br>**Para** aceptar existencias reales y dejar evidencia de diferencias |
| **Prioridad** | Media |
| **Bloqueada por** | HU-COM-06, HU-INV-08 |
| **Relacionada con** | HU-COM-05 |
| **Pantalla o módulo** | Catálogo e inventario |
| **Diagrama de referencia** | 10 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Productos e inventario» y selecciona la opción de catálogo, conteo, recepción, ajuste o traslado indicada en la historia<br>**Entonces** la pantalla muestra la sucursal o bodega activa, el producto o listado pertinente, las cantidades y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la orden pide 10 unidades en una línea y llegan 6 aptas de un lote identificado,<br>**Cuando** el Inventory Operator confirma la primera recepción,<br>**Entonces** se suman 6 unidades al lote y quedan 4 pendientes. La recepción identifica la línea, el proveedor, la fecha, el lote y la persona responsable. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** las 4 unidades restantes llegaron,<br>**Cuando** el Inventory Operator confirma la segunda recepción,<br>**Entonces** la línea queda sin unidades pendientes. El historial conserva las dos recepciones y el sistema no vuelve a sumar las primeras 6. |
| **Criterio de aceptación 4** | **Dado que** la recepción todavía no se confirmó,<br>**Cuando** el Inventory Operator cancela el borrador,<br>**Entonces** las existencias y las cantidades recibidas de la orden mantienen los valores anteriores. |
| **Criterio de aceptación 5** | **Dado que** el usuario se encuentra en «Productos e inventario» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Recepción con discrepancias ligada a orden y lote»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 6** | **Dado que** la cantidad introducida para una operación de inventario está vacía, es cero cuando se requiere una cantidad positiva o no es numérica<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Recepción con discrepancias ligada a orden y lote»<br>**Entonces** el sistema muestra el mensaje «Ingresa una cantidad válida.», conserva las existencias y muestra el campo que debe corregirse. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-INV-16 · Conteo y ajuste por ubicación autorizada

| **Nombre Historia** | **Conteo y ajuste por ubicación autorizada** |
|---|---|
| **ID** | `HU-INV-16` |
| **Tipo** | Historia de Usuario |
| **Épica** | Catálogo, inventario y traslados |
| **Descripción** | **Como** Inventory Operator<br>**Quiero** contar y ajustar stock de ubicaciones asignadas<br>**Para** mantener existencias precisas por bodega |
| **Prioridad** | Media |
| **Bloqueada por** | HU-INV-18, HU-ORG-14 |
| **Relacionada con** | HU-INV-05, HU-INV-06 |
| **Pantalla o módulo** | Catálogo e inventario |
| **Diagrama de referencia** | 10 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Productos e inventario» y selecciona la opción de catálogo, conteo, recepción, ajuste o traslado indicada en la historia<br>**Entonces** la pantalla muestra la sucursal o bodega activa, el producto o listado pertinente, las cantidades y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** dos bodegas tienen el mismo producto y la aprobación permite ajustarlo solo en la primera,<br>**Cuando** el Inventory Operator confirma el ajuste,<br>**Entonces** el sistema registra en la primera bodega las cantidades anterior y nueva, el motivo y quién hizo el ajuste. Las existencias de la otra bodega permanecen iguales. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la aprobación corresponde a otro producto o a otra bodega,<br>**Cuando** el Inventory Operator intenta confirmar el ajuste,<br>**Entonces** el sistema lo rechaza sin cambiar las existencias ni consumir la aprobación. |
| **Criterio de aceptación 4** | **Dado que** el ajuste dejaría una cantidad negativa que la política no admite,<br>**Cuando** el Inventory Operator intenta confirmarlo,<br>**Entonces** el sistema rechaza el cambio, conserva las existencias y no consume una aprobación ajena. |
| **Criterio de aceptación 5** | **Dado que** la cantidad introducida para una operación de inventario está vacía, es cero cuando se requiere una cantidad positiva o no es numérica<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Conteo y ajuste por ubicación autorizada»<br>**Entonces** el sistema muestra el mensaje «Ingresa una cantidad válida.», conserva las existencias y muestra el campo que debe corregirse. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-INV-17 · Producto ya registrado: abrir ficha y recepcionar unidades

| **Nombre Historia** | **Producto ya registrado: abrir ficha y recepcionar unidades** |
|---|---|
| **ID** | `HU-INV-17` |
| **Tipo** | Historia de Usuario |
| **Épica** | Catálogo, inventario y traslados |
| **Descripción** | **Como** Inventory Operator<br>**Quiero** abrir una ficha existente y registrar su recepción<br>**Para** evitar productos duplicados al ingresar mercadería |
| **Prioridad** | Media |
| **Bloqueada por** | HU-INV-02, HU-COM-06 |
| **Relacionada con** | HU-COM-05, HU-INV-03, HU-INV-04 |
| **Pantalla o módulo** | Catálogo e inventario |
| **Diagrama de referencia** | 10 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Productos e inventario» y selecciona la opción de catálogo, conteo, recepción, ajuste o traslado indicada en la historia<br>**Entonces** la pantalla muestra la sucursal o bodega activa, el producto o listado pertinente, las cantidades y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Inventory Operator abrió la ficha por su código. El local cuenta con 8 unidades y la orden tiene 24 unidades pendientes,<br>**Cuando** el Encargado confirma la recepción de 5 unidades contra la orden,<br>**Entonces** el local queda con 13 unidades y la orden con 19 pendientes. El sistema no crea otra ficha ni cambia sus precios o costos. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el encargado abrió la ficha o creó una propuesta de pedido, pero aún no confirmó ninguna recepción,<br>**Cuando** consulta el inventario,<br>**Entonces** el local conserva las 8 unidades originales y las existencias de los demás locales no cambian. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Productos e inventario» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Producto ya registrado: abrir ficha y recepcionar unidades»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** la cantidad introducida para una operación de inventario está vacía, es cero cuando se requiere una cantidad positiva o no es numérica<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Producto ya registrado: abrir ficha y recepcionar unidades»<br>**Entonces** el sistema muestra el mensaje «Ingresa una cantidad válida.», conserva las existencias y muestra el campo que debe corregirse. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-INV-18 · Ejecutar un ajuste de inventario aprobado

| **Nombre Historia** | **Ejecutar un ajuste de inventario aprobado** |
|---|---|
| **ID** | `HU-INV-18` |
| **Tipo** | Historia de Usuario |
| **Épica** | Catálogo, inventario y traslados |
| **Descripción** | **Como** Inventory Operator autorizado<br>**Quiero** aplicar una aprobación al conteo que la originó<br>**Para** corregir existencias una sola vez |
| **Prioridad** | Media |
| **Bloqueada por** | HU-INV-06, HU-AUT-07 |
| **Relacionada con** | HU-AUT-02, HU-INV-07 |
| **Pantalla o módulo** | Catálogo e inventario |
| **Diagrama de referencia** | 10 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Productos e inventario» y selecciona la opción de catálogo, conteo, recepción, ajuste o traslado indicada en la historia<br>**Entonces** la pantalla muestra la sucursal o bodega activa, el producto o listado pertinente, las cantidades y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** hay 8 unidades registradas y una aprobación vigente para dejar 6 en el producto y la ubicación indicados,<br>**Cuando** el Inventory Operator confirma el ajuste,<br>**Entonces** el saldo queda en 6. El sistema registra un movimiento con las cantidades anterior y nueva, el motivo y las personas responsables. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el ajuste autorizado de 8 a 6 unidades ya quedó registrado,<br>**Cuando** el Inventory Operator reenvía la confirmación,<br>**Entonces** el saldo sigue en 6 y el historial conserva un solo movimiento con las cantidades, el motivo y las personas responsables. |
| **Criterio de aceptación 4** | **Dado que** hay 8 unidades registradas y la autorización corresponde a otro producto, ubicación o cantidad,<br>**Cuando** el Inventory Operator intenta usarla,<br>**Entonces** el sistema rechaza el ajuste, conserva las 8 unidades y no consume la aprobación. |
| **Criterio de aceptación 5** | **Dado que** la cantidad introducida para una operación de inventario está vacía, es cero cuando se requiere una cantidad positiva o no es numérica<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Ejecutar un ajuste de inventario aprobado»<br>**Entonces** el sistema muestra el mensaje «Ingresa una cantidad válida.», conserva las existencias y muestra el campo que debe corregirse. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |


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

| **Nombre Historia** | **Crear y editar proveedor** |
|---|---|
| **ID** | `HU-COM-01` |
| **Tipo** | Historia de Usuario |
| **Épica** | Proveedores, compras y recepción |
| **Descripción** | **Como** Branch Admin<br>**Quiero** registrar y mantener proveedores<br>**Para** organizar las compras conservando su historial |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-ORG-03 |
| **Relacionada con** | HU-COM-03, HU-COM-08 |
| **Pantalla o módulo** | Compras y proveedores |
| **Diagrama de referencia** | 11 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Compras y proveedores» y selecciona la opción de proveedores, solicitudes, órdenes o recepciones indicada en la historia<br>**Entonces** la pantalla muestra el proveedor o documento seleccionado, sus productos, cantidades y el estado de compra o recepción. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Branch Admin tiene permiso para gestionar proveedores en su ámbito y completó los datos obligatorios,<br>**Cuando** guarda la ficha nueva,<br>**Entonces** la ficha recibe un identificador y el proveedor activo queda disponible para las nuevas órdenes autorizadas. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el proveedor está activo y tiene órdenes vinculadas,<br>**Cuando** un Administrador autorizado corrige un dato que puede editar,<br>**Entonces** el sistema guarda la ficha con el mismo identificador y las órdenes siguen vinculadas al proveedor. |
| **Criterio de aceptación 4** | **Dado que** los datos coinciden con una ficha existente según la regla de identificación acordada,<br>**Cuando** el Administrador intenta registrar otra ficha,<br>**Entonces** el sistema muestra la coincidencia antes de confirmar el alta. La regla acordada determina si se permite guardar. |
| **Criterio de aceptación 5** | **Dado que** el proveedor tiene órdenes vinculadas,<br>**Cuando** un Administrador autorizado desactiva su ficha,<br>**Entonces** el proveedor deja de aparecer como opción en nuevas órdenes del ámbito afectado. Las órdenes existentes mantienen su vínculo y su historial. |
| **Criterio de aceptación 6** | **Dado que** el usuario se encuentra en «Compras y proveedores» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Crear y editar proveedor»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 7** | **Dado que** la orden o recepción contiene una línea sin producto o sin cantidad positiva<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Crear y editar proveedor»<br>**Entonces** el sistema muestra el mensaje «Revisa los productos y las cantidades.», conserva el borrador y no presenta la orden o recepción como confirmada. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-COM-02 · Generar propuesta de reposición desde mínimos

| **Nombre Historia** | **Generar propuesta de reposición desde mínimos** |
|---|---|
| **ID** | `HU-COM-02` |
| **Tipo** | Historia de Usuario |
| **Épica** | Proveedores, compras y recepción |
| **Descripción** | **Como** Inventory Operator<br>**Quiero** obtener una propuesta de reposición por mínimos<br>**Para** pedir solo las unidades que realmente faltan |
| **Prioridad** | Media |
| **Bloqueada por** | HU-INV-01, HU-COM-03 |
| **Relacionada con** | HU-INV-09 |
| **Pantalla o módulo** | Compras y proveedores |
| **Diagrama de referencia** | 11 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Compras y proveedores» y selecciona la opción de proveedores, solicitudes, órdenes o recepciones indicada en la historia<br>**Entonces** la pantalla muestra el proveedor o documento seleccionado, sus productos, cantidades y el estado de compra o recepción. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** las existencias están por debajo del mínimo y parte de la reposición ya se pidió,<br>**Cuando** la persona genera una propuesta,<br>**Entonces** el sistema considera las cantidades pendientes de llegar y permite revisar la sugerencia antes de enviarla. Generar la propuesta no envía una orden al proveedor. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** los pedidos pendientes ya cubren la reposición necesaria,<br>**Cuando** la persona genera una propuesta,<br>**Entonces** el sistema no sugiere cantidades negativas. |
| **Criterio de aceptación 4** | **Dado que** ya se confirmó la propuesta,<br>**Cuando** la persona reenvía la confirmación,<br>**Entonces** el sistema no crea una segunda orden. |
| **Criterio de aceptación 5** | **Dado que** el usuario se encuentra en «Compras y proveedores» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Generar propuesta de reposición desde mínimos»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 6** | **Dado que** la orden o recepción contiene una línea sin producto o sin cantidad positiva<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Generar propuesta de reposición desde mínimos»<br>**Entonces** el sistema muestra el mensaje «Revisa los productos y las cantidades.», conserva el borrador y no presenta la orden o recepción como confirmada. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-COM-03 · Crear orden de compra manual

| **Nombre Historia** | **Crear orden de compra manual** |
|---|---|
| **ID** | `HU-COM-03` |
| **Tipo** | Historia de Usuario |
| **Épica** | Proveedores, compras y recepción |
| **Descripción** | **Como** Purchasing Operator autorizado<br>**Quiero** crear una orden de compra manual<br>**Para** formalizar las cantidades y costos esperados |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-COM-01 |
| **Relacionada con** | HU-CAL-01, HU-COM-02 |
| **Pantalla o módulo** | Compras y proveedores |
| **Diagrama de referencia** | 11 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Compras y proveedores» y selecciona la opción de proveedores, solicitudes, órdenes o recepciones indicada en la historia<br>**Entonces** la pantalla muestra el proveedor o documento seleccionado, sus productos, cantidades y el estado de compra o recepción. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el gestor de compras tiene permiso sobre la sucursal y sus productos,<br>**Cuando** prepara una orden de compra,<br>**Entonces** cada línea muestra el producto, la cantidad y el costo previsto. El gestor puede editarla antes de que se apruebe. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el gestor ya guardó una orden válida,<br>**Cuando** consulta la orden, el inventario y la caja,<br>**Entonces** la orden queda disponible para seguimiento. Las existencias y el saldo de caja conservan sus valores anteriores. |
| **Criterio de aceptación 4** | **Dado que** el gestor incluyó un producto de un ámbito no autorizado,<br>**Cuando** intenta confirmar la orden,<br>**Entonces** el sistema rechaza esa línea e indica qué debe corregir. |
| **Criterio de aceptación 5** | **Dado que** el usuario deja una orden sin seleccionar proveedor<br>**Cuando** presiona «Guardar orden»<br>**Entonces** se muestra «Selecciona un proveedor» y la orden permanece en edición. |
| **Criterio de aceptación 6** | **Dado que** el usuario intenta crear una orden sin agregar productos<br>**Cuando** presiona «Guardar orden»<br>**Entonces** se muestra «Agrega al menos un producto» y no se informa que la orden fue creada. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-COM-04 · Autorizar, rechazar o escalar compra

| **Nombre Historia** | **Autorizar, rechazar o escalar compra** |
|---|---|
| **ID** | `HU-COM-04` |
| **Tipo** | Historia de Usuario |
| **Épica** | Proveedores, compras y recepción |
| **Descripción** | **Como** Branch Admin<br>**Quiero** decidir sobre compras dentro de mis facultades y escalar las restantes<br>**Para** controlar el abastecimiento sin exceder mi alcance |
| **Prioridad** | Media |
| **Bloqueada por** | HU-COM-03, HU-AUT-02 |
| **Relacionada con** | HU-AUT-04 |
| **Pantalla o módulo** | Compras y proveedores |
| **Diagrama de referencia** | 11 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Compras y proveedores» y selecciona la opción de proveedores, solicitudes, órdenes o recepciones indicada en la historia<br>**Entonces** la pantalla muestra el proveedor o documento seleccionado, sus productos, cantidades y el estado de compra o recepción. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** hay una solicitud pendiente dentro de las facultades de quien decide en la sucursal A,<br>**Cuando** esa persona aprueba la solicitud,<br>**Entonces** el sistema emite una orden vinculada a la solicitud y registra quién decidió y cuándo. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la aprobación ya generó una orden de compra,<br>**Cuando** la persona reenvía la confirmación,<br>**Entonces** el sistema conserva una sola orden, vinculada a la solicitud con la identidad y la fecha de quien decidió. |
| **Criterio de aceptación 4** | **Dado que** la solicitud está dentro de las facultades de la persona responsable,<br>**Cuando** la rechaza e indica el motivo,<br>**Entonces** el sistema conserva la solicitud con las cantidades y el proveedor originales. No emite una orden de compra. |
| **Criterio de aceptación 5** | **Dado que** la solicitud supera las facultades de la persona responsable,<br>**Cuando** la deriva según la política vigente,<br>**Entonces** el sistema la asigna a quien tiene permiso para resolverla y conserva el historial. No emite una orden por el solo hecho de derivarla. |
| **Criterio de aceptación 6** | **Dado que** la orden o recepción contiene una línea sin producto o sin cantidad positiva<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Autorizar, rechazar o escalar compra»<br>**Entonces** el sistema muestra el mensaje «Revisa los productos y las cantidades.», conserva el borrador y no presenta la orden o recepción como confirmada. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-COM-05 · Registrar recepción completa

| **Nombre Historia** | **Registrar recepción completa** |
|---|---|
| **ID** | `HU-COM-05` |
| **Tipo** | Historia de Usuario |
| **Épica** | Proveedores, compras y recepción |
| **Descripción** | **Como** Inventory Operator<br>**Quiero** registrar la recepción de una compra<br>**Para** incorporar a inventario solamente la mercadería recibida |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-COM-03 |
| **Relacionada con** | HU-COM-04, HU-COM-06, HU-INV-17 |
| **Pantalla o módulo** | Compras y proveedores |
| **Diagrama de referencia** | 11 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Compras y proveedores» y selecciona la opción de proveedores, solicitudes, órdenes o recepciones indicada en la historia<br>**Entonces** la pantalla muestra el proveedor o documento seleccionado, sus productos, cantidades y el estado de compra o recepción. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Inventory Operator autorizado recibió todas las unidades de la orden en condiciones aceptables,<br>**Cuando** confirma la recepción,<br>**Entonces** el inventario del local aumenta por la cantidad recibida y la orden queda sin unidades pendientes. La recepción registra la fecha, la persona responsable y el proveedor. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el sistema ya sumó las unidades al inventario,<br>**Cuando** el encargado vuelve a enviar la confirmación,<br>**Entonces** el saldo y la orden reflejan un solo movimiento de entrada. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Compras y proveedores» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Registrar recepción completa»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** la orden o recepción contiene una línea sin producto o sin cantidad positiva<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Registrar recepción completa»<br>**Entonces** el sistema muestra el mensaje «Revisa los productos y las cantidades.», conserva el borrador y no presenta la orden o recepción como confirmada. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-COM-06 · Registrar recepción parcial y diferencias

| **Nombre Historia** | **Registrar recepción parcial y diferencias** |
|---|---|
| **ID** | `HU-COM-06` |
| **Tipo** | Historia de Usuario |
| **Épica** | Proveedores, compras y recepción |
| **Descripción** | **Como** Inventory Operator<br>**Quiero** registrar recepciones parciales y diferencias<br>**Para** mantener pendientes verificables para el proveedor |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-COM-03 |
| **Relacionada con** | HU-COM-04, HU-COM-05, HU-INV-13, HU-INV-15, HU-INV-17 |
| **Pantalla o módulo** | Compras y proveedores |
| **Diagrama de referencia** | 11 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Compras y proveedores» y selecciona la opción de proveedores, solicitudes, órdenes o recepciones indicada en la historia<br>**Entonces** la pantalla muestra el proveedor o documento seleccionado, sus productos, cantidades y el estado de compra o recepción. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la orden pide 10 unidades: llegaron 6 aptas, se detectaron 2 dañadas y faltan 2,<br>**Cuando** el Inventory Operator confirma la recepción parcial,<br>**Entonces** las existencias disponibles para venta aumentan en 6 y quedan 4 unidades por resolver. El daño y el faltante quedan vinculados a la línea, al proveedor y a la incidencia. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la orden aún tiene unidades pendientes de resolver,<br>**Cuando** el encargado intenta marcarla como completa,<br>**Entonces** la orden no se completa y sigue mostrando las unidades pendientes. |
| **Criterio de aceptación 4** | **Dado que** la misma entrega parcial ya se incorporó al inventario,<br>**Cuando** el encargado reenvía la confirmación,<br>**Entonces** las unidades pendientes y las existencias mantienen sus cantidades sin duplicar la entrada. |
| **Criterio de aceptación 5** | **Dado que** la orden tiene 10 unidades pendientes y se registran 12 unidades aptas recibidas sin autorización para excedentes<br>**Cuando** presiona «Confirmar recepción»<br>**Entonces** se muestra «La cantidad recibida supera lo pendiente. Revisa la recepción» y no se aumenta el inventario. |
| **Criterio de aceptación 6** | **Dado que** el operador declara unidades dañadas pero no registra su cantidad o motivo cuando es obligatorio<br>**Cuando** presiona «Confirmar recepción»<br>**Entonces** se muestra «Completa las diferencias de la recepción» y el registro sigue en borrador. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-COM-07 · Seguimiento de orden y entrega atrasada

| **Nombre Historia** | **Seguimiento de orden y entrega atrasada** |
|---|---|
| **ID** | `HU-COM-07` |
| **Tipo** | Historia de Usuario |
| **Épica** | Proveedores, compras y recepción |
| **Descripción** | **Como** Branch Admin<br>**Quiero** consultar órdenes de compra atrasadas<br>**Para** hacer seguimiento a las entregas pendientes |
| **Prioridad** | Media |
| **Bloqueada por** | HU-COM-03 |
| **Relacionada con** | HU-COM-08 |
| **Pantalla o módulo** | Compras y proveedores |
| **Diagrama de referencia** | 11 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Compras y proveedores» y selecciona la opción de proveedores, solicitudes, órdenes o recepciones indicada en la historia<br>**Entonces** la pantalla muestra el proveedor o documento seleccionado, sus productos, cantidades y el estado de compra o recepción. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la orden tiene unidades pendientes y ya pasó la fecha de entrega prometida,<br>**Cuando** el Administrador revisa sus compras,<br>**Entonces** el sistema muestra la orden como atrasada. La revisión no la marca como recibida. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** una persona autorizada cambió la fecha de entrega,<br>**Cuando** el Administrador consulta el historial,<br>**Entonces** el historial muestra la fecha nueva, la anterior, quién hizo el cambio y cuándo. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Compras y proveedores» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Seguimiento de orden y entrega atrasada»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** la orden o recepción contiene una línea sin producto o sin cantidad positiva<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Seguimiento de orden y entrega atrasada»<br>**Entonces** el sistema muestra el mensaje «Revisa los productos y las cantidades.», conserva el borrador y no presenta la orden o recepción como confirmada. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-COM-08 · Repetir pedido anterior sin duplicar stock

| **Nombre Historia** | **Repetir pedido anterior sin duplicar stock** |
|---|---|
| **ID** | `HU-COM-08` |
| **Tipo** | Historia de Usuario |
| **Épica** | Proveedores, compras y recepción |
| **Descripción** | **Como** Branch Admin<br>**Quiero** repetir una orden anterior como nueva propuesta<br>**Para** agilizar un pedido sin alterar su historial |
| **Prioridad** | Media |
| **Bloqueada por** | HU-COM-03 |
| **Relacionada con** | HU-COM-05, HU-COM-07 |
| **Pantalla o módulo** | Compras y proveedores |
| **Diagrama de referencia** | 11 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Compras y proveedores» y selecciona la opción de proveedores, solicitudes, órdenes o recepciones indicada en la historia<br>**Entonces** la pantalla muestra el proveedor o documento seleccionado, sus productos, cantidades y el estado de compra o recepción. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** existe una orden anterior y la persona puede comprar al proveedor vigente,<br>**Cuando** usa la orden como base de un nuevo pedido,<br>**Entonces** el sistema crea un borrador editable. La orden anterior y las existencias no cambian, y el borrador no hereda el estado de recepción. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el borrador incluye un producto inactivo o un proveedor que ya no se puede seleccionar,<br>**Cuando** la persona intenta continuar con el pedido,<br>**Entonces** el sistema identifica el producto o proveedor que debe corregir y no emite el pedido con esos datos. |
| **Criterio de aceptación 4** | **Dado que** la orden o recepción contiene una línea sin producto o sin cantidad positiva<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Repetir pedido anterior sin duplicar stock»<br>**Entonces** el sistema muestra el mensaje «Revisa los productos y las cantidades.», conserva el borrador y no presenta la orden o recepción como confirmada. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |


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

| **Nombre Historia** | **Iniciar venta en caja autorizada** |
|---|---|
| **ID** | `HU-POS-01` |
| **Tipo** | Historia de Usuario |
| **Épica** | Punto de venta y cobros |
| **Descripción** | **Como** Sales Operator<br>**Quiero** abrir el punto de venta de mi caja autorizada<br>**Para** atender clientes desde el turno correcto |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-CAJ-01 |
| **Relacionada con** | HU-CAJ-04 |
| **Pantalla o módulo** | Punto de venta (POS) |
| **Diagrama de referencia** | 09 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «POS / Ventas» y selecciona la opción de nueva venta, carrito, pago o historial indicada en la historia<br>**Entonces** la pantalla muestra la sucursal, caja y turno activos; los productos o importes de la operación y los controles de cobro habilitados. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Sales Operator tiene una sucursal, un terminal y un turno autorizados y la caja está abierta,<br>**Cuando** abre el Punto de Venta (POS),<br>**Entonces** el sistema muestra la sucursal, el terminal y el turno activos y permite preparar una venta dentro de esa asignación. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la caja requerida está cerrada o el turno no está habilitado,<br>**Cuando** el Sales Operator intenta confirmar la venta,<br>**Entonces** el sistema indica qué requisito falta y no registra la operación. |
| **Criterio de aceptación 4** | **Dado que** la caja no está asignada al Sales Operator,<br>**Cuando** el Sales Operator intenta confirmar la venta,<br>**Entonces** el sistema informa que carece de acceso a esa caja y no registra la operación. |
| **Criterio de aceptación 5** | **Dado que** la venta contiene un producto sin cantidad válida o el importe que se intenta cobrar no coincide con el total exigido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Iniciar venta en caja autorizada»<br>**Entonces** el sistema muestra el mensaje «Revisa los productos y el total antes de continuar.», mantiene el carrito y no confirma pago ni venta. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-POS-02 · Añadir productos y validar stock/precio

| **Nombre Historia** | **Añadir productos y validar stock/precio** |
|---|---|
| **ID** | `HU-POS-02` |
| **Tipo** | Historia de Usuario |
| **Épica** | Punto de venta y cobros |
| **Descripción** | **Como** Sales Operator<br>**Quiero** buscar productos y modificar cantidades en el carrito<br>**Para** preparar una venta con precio y stock correctos |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-POS-01, HU-INV-01 |
| **Relacionada con** | HU-POS-13 |
| **Pantalla o módulo** | Punto de venta (POS) |
| **Diagrama de referencia** | 09 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «POS / Ventas» y selecciona la opción de nueva venta, carrito, pago o historial indicada en la historia<br>**Entonces** la pantalla muestra la sucursal, caja y turno activos; los productos o importes de la operación y los controles de cobro habilitados. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el precio final por unidad es $1.500 en la sucursal A y $1.700 en la sucursal B. La sucursal A tiene al menos tres unidades,<br>**Cuando** el Sales Operator de la sucursal A busca el artículo por nombre o código y añade dos unidades,<br>**Entonces** el carrito usa el precio de $1.500 de la sucursal A y muestra un total de $3.000. Las existencias aún no disminuyen. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el carrito tiene dos unidades de $1.500 de la sucursal A por un total de $3.000 y queda al menos una unidad más disponible,<br>**Cuando** el Sales Operator aumenta la cantidad a tres,<br>**Entonces** el carrito mantiene el precio unitario de la sucursal A y cambia el total a $4.500 sin registrar una salida de inventario. |
| **Criterio de aceptación 4** | **Dado que** la venta tiene un descuento autorizado o está sujeta a un tratamiento tributario vigente,<br>**Cuando** el Sales Operator cambia la cantidad de un artículo,<br>**Entonces** el carrito vuelve a calcular el importe de cada línea y el total con el descuento o tratamiento tributario vigente. El Sales Operator ve el nuevo importe antes de cobrar. |
| **Criterio de aceptación 5** | **Dado que** el carrito pide más unidades de las que hay disponibles en la sucursal,<br>**Cuando** el Sales Operator valida el carrito,<br>**Entonces** el sistema identifica el artículo y muestra cuántas unidades están disponibles. El Sales Operator puede corregir la cantidad. HU-POS-08 describe la excepción de stock. |
| **Criterio de aceptación 6** | **Dado que** el Sales Operator carece de permiso para modificar precios,<br>**Cuando** intenta reemplazar el precio de un artículo del carrito,<br>**Entonces** el sistema rechaza el cambio y conserva el precio autorizado. |
| **Criterio de aceptación 7** | **Dado que** el precio del carrito difiere del que determina la política vigente para esa venta,<br>**Cuando** el Sales Operator intenta confirmar el cobro,<br>**Entonces** el sistema muestra el importe que debe revisar y no cobra el importe desactualizado sin confirmación. |
| **Criterio de aceptación 8** | **Dado que** el usuario intenta incorporar un producto cuyo código no coincide con ningún artículo del catálogo autorizado<br>**Cuando** presiona «Buscar» o confirma la lectura del código<br>**Entonces** se muestra «Producto no encontrado» y el carrito permanece sin cambios. |
| **Criterio de aceptación 9** | **Dado que** la cantidad que solicita el usuario es mayor al stock disponible en la sucursal<br>**Cuando** presiona «Continuar al pago»<br>**Entonces** se muestra «Stock insuficiente» y la cantidad disponible, sin avanzar al cobro. |
| **Criterio de aceptación 10** | **Dado que** la venta contiene un producto sin cantidad válida o el importe que se intenta cobrar no coincide con el total exigido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Añadir productos y validar stock/precio»<br>**Entonces** el sistema muestra el mensaje «Revisa los productos y el total antes de continuar.», mantiene el carrito y no confirma pago ni venta. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-POS-03 · Venta en efectivo y cálculo de vuelto

| **Nombre Historia** | **Venta en efectivo y cálculo de vuelto** |
|---|---|
| **ID** | `HU-POS-03` |
| **Tipo** | Historia de Usuario |
| **Épica** | Punto de venta y cobros |
| **Descripción** | **Como** Sales Operator<br>**Quiero** cobrar una venta en efectivo y calcular vuelto<br>**Para** registrar venta, efectivo y descuento de stock una sola vez |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-POS-02 |
| **Relacionada con** | HU-CAJ-02, HU-POS-04 |
| **Pantalla o módulo** | Punto de venta (POS) |
| **Diagrama de referencia** | 09 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «POS / Ventas» y selecciona la opción de nueva venta, carrito, pago o historial indicada en la historia<br>**Entonces** la pantalla muestra la sucursal, caja y turno activos; los productos o importes de la operación y los controles de cobro habilitados. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la venta cuesta $1.300 y el turno está habilitado,<br>**Cuando** el Sales Operator confirma que recibió $2.000 en efectivo,<br>**Entonces** el sistema muestra $700 de vuelto y suma $1.300 al efectivo del turno. Registra la venta y la salida de inventario una sola vez. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el cliente entrega $1.200 para pagar por completo una venta de $1.300,<br>**Cuando** el Sales Operator intenta confirmar el cobro,<br>**Entonces** el sistema avisa que faltan $100 y no registra el cobro, la venta ni la salida de inventario. |
| **Criterio de aceptación 4** | **Dado que** el cobro fue confirmado, pero el Sales Operator no recibió la respuesta,<br>**Cuando** vuelve a enviar la misma operación,<br>**Entonces** el sistema devuelve la referencia original sin duplicar el cobro ni el movimiento. |
| **Criterio de aceptación 5** | **Dado que** la venta tiene un total de $5.000 y el cajero registra $4.000 recibidos en efectivo<br>**Cuando** presiona «Confirmar cobro»<br>**Entonces** se muestra «El efectivo recibido es insuficiente. Faltan $1.000» y no se presenta la venta como pagada. |
| **Criterio de aceptación 6** | **Dado que** una venta de $5.000 se paga con $10.000<br>**Cuando** presiona «Confirmar cobro»<br>**Entonces** la vista de éxito muestra $5.000 de vuelto, la venta confirmada y una opción para consultar su comprobante simulado. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-POS-04 · Pago con tarjeta aprobado o rechazado

| **Nombre Historia** | **Pago con tarjeta aprobado o rechazado** |
|---|---|
| **ID** | `HU-POS-04` |
| **Tipo** | Historia de Usuario |
| **Épica** | Punto de venta y cobros |
| **Descripción** | **Como** Sales Operator<br>**Quiero** registrar el resultado de un pago con tarjeta<br>**Para** evitar declarar cobrada una transacción rechazada |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-POS-02 |
| **Relacionada con** | HU-CAJ-08, HU-CFG-01, HU-POS-03 |
| **Pantalla o módulo** | Punto de venta (POS) |
| **Diagrama de referencia** | 09 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «POS / Ventas» y selecciona la opción de nueva venta, carrito, pago o historial indicada en la historia<br>**Entonces** la pantalla muestra la sucursal, caja y turno activos; los productos o importes de la operación y los controles de cobro habilitados. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el medio de pago rechazó definitivamente la operación con tarjeta,<br>**Cuando** el sistema recibe la respuesta de rechazo,<br>**Entonces** el intento figura como rechazado y el carrito sigue disponible. No se registra una venta pagada, una salida de inventario ni un ingreso de efectivo. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el medio de pago confirma el importe con una referencia única,<br>**Cuando** el sistema recibe la confirmación,<br>**Entonces** el cobro queda vinculado a la venta y el saldo de efectivo de la caja permanece igual. |
| **Criterio de aceptación 4** | **Dado que** la venta ya tiene vinculado el cobro confirmado con esa referencia,<br>**Cuando** el medio de pago reenvía la misma confirmación,<br>**Entonces** el sistema conserva un solo cobro vinculado y no altera el saldo de efectivo de la caja. |
| **Criterio de aceptación 5** | **Dado que** el medio de pago todavía no confirma el resultado,<br>**Cuando** el Sales Operator consulta la operación,<br>**Entonces** el cobro aparece pendiente hasta que se compruebe su resultado. |
| **Criterio de aceptación 6** | **Dado que** la venta contiene un producto sin cantidad válida o el importe que se intenta cobrar no coincide con el total exigido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Pago con tarjeta aprobado o rechazado»<br>**Entonces** el sistema muestra el mensaje «Revisa los productos y el total antes de continuar.», mantiene el carrito y no confirma pago ni venta. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-POS-05 · Pago mixto o transferencia

| **Nombre Historia** | **Pago mixto o transferencia** |
|---|---|
| **ID** | `HU-POS-05` |
| **Tipo** | Historia de Usuario |
| **Épica** | Punto de venta y cobros |
| **Descripción** | **Como** Sales Operator<br>**Quiero** combinar medios de pago en una venta<br>**Para** cuadrar cada cobro sin confundirlo con efectivo |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-POS-03 |
| **Relacionada con** | HU-POS-04, HU-POS-10 |
| **Pantalla o módulo** | Punto de venta (POS) |
| **Diagrama de referencia** | 09 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «POS / Ventas» y selecciona la opción de nueva venta, carrito, pago o historial indicada en la historia<br>**Entonces** la pantalla muestra la sucursal, caja y turno activos; los productos o importes de la operación y los controles de cobro habilitados. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** una venta de $10.000 se paga con $4.000 netos en efectivo y $6.000 por un medio de transferencia habilitado,<br>**Cuando** el Sales Operator confirma ambos pagos con la evidencia exigida para cada medio,<br>**Entonces** la venta queda pagada y muestra cuánto se recibió por cada medio. El efectivo del turno aumenta solo en $4.000. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la transferencia aún no se verificó o las cantidades confirmadas no cubren el total,<br>**Cuando** el Sales Operator intenta marcar la venta como pagada,<br>**Entonces** el sistema conserva el importe y el estado registrados para cada medio y no muestra la venta como pagada. |
| **Criterio de aceptación 4** | **Dado que** la venta contiene un producto sin cantidad válida o el importe que se intenta cobrar no coincide con el total exigido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Pago mixto o transferencia»<br>**Entonces** el sistema muestra el mensaje «Revisa los productos y el total antes de continuar.», mantiene el carrito y no confirma pago ni venta. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-POS-06 · Descuento autorizado vinculado al carrito

| **Nombre Historia** | **Descuento autorizado vinculado al carrito** |
|---|---|
| **ID** | `HU-POS-06` |
| **Tipo** | Historia de Usuario |
| **Épica** | Punto de venta y cobros |
| **Descripción** | **Como** Sales Operator<br>**Quiero** solicitar y aplicar un descuento autorizado<br>**Para** ofrecer excepciones sin exceder los límites de mi caja |
| **Prioridad** | Media |
| **Bloqueada por** | HU-POS-02 |
| **Relacionada con** | HU-AUT-05, HU-POS-07 |
| **Pantalla o módulo** | Punto de venta (POS) |
| **Diagrama de referencia** | 09 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «POS / Ventas» y selecciona la opción de nueva venta, carrito, pago o historial indicada en la historia<br>**Entonces** la pantalla muestra la sucursal, caja y turno activos; los productos o importes de la operación y los controles de cobro habilitados. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la política exige aprobar el descuento y el carrito está identificado,<br>**Cuando** el Sales Operator envía la solicitud,<br>**Entonces** la persona autorizada puede revisar el ámbito, el carrito y el descuento solicitado. El carrito conserva su total anterior hasta la aprobación. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la aprobación para ese carrito está vigente y la venta conserva los datos aprobados,<br>**Cuando** el Sales Operator confirma la venta con el descuento,<br>**Entonces** el sistema registra una sola aplicación del descuento e identifica quién lo aprobó. |
| **Criterio de aceptación 4** | **Dado que** el descuento fue rechazado, la aprobación venció o cambiaron los productos, las cantidades o el total aprobado,<br>**Cuando** el Sales Operator intenta aplicar la decisión anterior,<br>**Entonces** el sistema bloquea el descuento y exige una nueva validación. |
| **Criterio de aceptación 5** | **Dado que** la venta contiene un producto sin cantidad válida o el importe que se intenta cobrar no coincide con el total exigido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Descuento autorizado vinculado al carrito»<br>**Entonces** el sistema muestra el mensaje «Revisa los productos y el total antes de continuar.», mantiene el carrito y no confirma pago ni venta. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-POS-07 · Venta a fiado con autorización

| **Nombre Historia** | **Venta a fiado con autorización** |
|---|---|
| **ID** | `HU-POS-07` |
| **Tipo** | Historia de Usuario |
| **Épica** | Punto de venta y cobros |
| **Descripción** | **Como** Sales Operator<br>**Quiero** vender a fiado a un cliente autorizado<br>**Para** registrar deuda sin confundirla con dinero cobrado |
| **Prioridad** | Media |
| **Bloqueada por** | HU-POS-02, HU-FIA-01 |
| **Relacionada con** | HU-AUT-05, HU-FIA-02, HU-FIA-05, HU-POS-06 |
| **Pantalla o módulo** | Punto de venta (POS) |
| **Diagrama de referencia** | 09 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «POS / Ventas» y selecciona la opción de nueva venta, carrito, pago o historial indicada en la historia<br>**Entonces** la pantalla muestra la sucursal, caja y turno activos; los productos o importes de la operación y los controles de cobro habilitados. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el cliente debe $3.000, su límite es $10.000 y la compra de $5.000 cumple la política de fiado,<br>**Cuando** el Sales Operator confirma la venta a crédito,<br>**Entonces** el sistema registra la venta y un cargo en la cuenta del cliente. La deuda sube a $8.000 y la caja no recibe efectivo. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el cliente no está identificado, el importe supera el límite autorizado o la aprobación pertenece a otra venta,<br>**Cuando** el Sales Operator intenta confirmar la venta a fiado,<br>**Entonces** el sistema no registra la venta a crédito y la deuda no cambia. |
| **Criterio de aceptación 4** | **Dado que** la venta contiene un producto sin cantidad válida o el importe que se intenta cobrar no coincide con el total exigido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Venta a fiado con autorización»<br>**Entonces** el sistema muestra el mensaje «Revisa los productos y el total antes de continuar.», mantiene el carrito y no confirma pago ni venta. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-POS-08 · Venta con producto sin stock

| **Nombre Historia** | **Venta con producto sin stock** |
|---|---|
| **ID** | `HU-POS-08` |
| **Tipo** | Historia de Usuario |
| **Épica** | Punto de venta y cobros |
| **Descripción** | **Como** Sales Operator<br>**Quiero** corregir un carrito con stock insuficiente<br>**Para** evitar ventas de unidades inexistentes |
| **Prioridad** | Media |
| **Bloqueada por** | HU-POS-02 |
| **Relacionada con** | HU-INV-01, HU-POS-09 |
| **Pantalla o módulo** | Punto de venta (POS) |
| **Diagrama de referencia** | 09 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «POS / Ventas» y selecciona la opción de nueva venta, carrito, pago o historial indicada en la historia<br>**Entonces** la pantalla muestra la sucursal, caja y turno activos; los productos o importes de la operación y los controles de cobro habilitados. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el carrito pide 3 unidades, pero la sucursal solo tiene 2 disponibles y no hay una excepción autorizada,<br>**Cuando** el Sales Operator intenta confirmar la venta,<br>**Entonces** el sistema identifica el artículo, muestra las 2 unidades disponibles y conserva el carrito para corregirlo. No genera un cobro ni deja existencias negativas. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** dos carritos incluyen la última unidad disponible y ninguno tiene una excepción aprobada,<br>**Cuando** los Cajeros confirman las dos ventas,<br>**Entonces** solo una venta puede descontar la unidad. El otro Sales Operator recibe un aviso de existencias insuficientes. |
| **Criterio de aceptación 4** | **Dado que** la venta contiene un producto sin cantidad válida o el importe que se intenta cobrar no coincide con el total exigido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Venta con producto sin stock»<br>**Entonces** el sistema muestra el mensaje «Revisa los productos y el total antes de continuar.», mantiene el carrito y no confirma pago ni venta. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-POS-09 · Cancelar venta pendiente o abandonar carrito

| **Nombre Historia** | **Cancelar venta pendiente o abandonar carrito** |
|---|---|
| **ID** | `HU-POS-09` |
| **Tipo** | Historia de Usuario |
| **Épica** | Punto de venta y cobros |
| **Descripción** | **Como** Sales Operator<br>**Quiero** cancelar una venta aún no confirmada<br>**Para** dejar sin efecto su preparación sin registrar movimientos comerciales |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-POS-02 |
| **Relacionada con** | HU-ACC-05, HU-POS-08 |
| **Pantalla o módulo** | Punto de venta (POS) |
| **Diagrama de referencia** | 09 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «POS / Ventas» y selecciona la opción de nueva venta, carrito, pago o historial indicada en la historia<br>**Entonces** la pantalla muestra la sucursal, caja y turno activos; los productos o importes de la operación y los controles de cobro habilitados. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el carrito no tiene cobros ni una venta confirmada y el Sales Operator ya recibió la advertencia de cancelación,<br>**Cuando** el Sales Operator confirma que quiere descartarlo,<br>**Entonces** el sistema elimina el carrito pendiente y permite iniciar otro. No registra una venta, anulación, documento ni deuda. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el sistema advierte que el carrito está por descartarse,<br>**Cuando** el Sales Operator cancela la salida,<br>**Entonces** el carrito se mantiene disponible. |
| **Criterio de aceptación 4** | **Dado que** ya se inició un pago para el carrito,<br>**Cuando** el Sales Operator intenta abandonar la operación,<br>**Entonces** el sistema tramita el pago según su estado antes de presentar la operación como descartada. |
| **Criterio de aceptación 5** | **Dado que** el usuario se encuentra en «POS / Ventas» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Cancelar venta pendiente o abandonar carrito»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 6** | **Dado que** la venta contiene un producto sin cantidad válida o el importe que se intenta cobrar no coincide con el total exigido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Cancelar venta pendiente o abandonar carrito»<br>**Entonces** el sistema muestra el mensaje «Revisa los productos y el total antes de continuar.», mantiene el carrito y no confirma pago ni venta. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-POS-10 · Estados independientes de venta, cobro y documento

| **Nombre Historia** | **Estados independientes de venta, cobro y documento** |
|---|---|
| **ID** | `HU-POS-10` |
| **Tipo** | Historia de Usuario |
| **Épica** | Punto de venta y cobros |
| **Descripción** | **Como** Sales Operator<br>**Quiero** distinguir el estado de la venta, del pago y del documento<br>**Para** saber qué acción corresponde ante una incidencia sin duplicar cobros |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-POS-03 |
| **Relacionada con** | HU-POS-05 |
| **Pantalla o módulo** | Punto de venta (POS) |
| **Diagrama de referencia** | 09 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «POS / Ventas» y selecciona la opción de nueva venta, carrito, pago o historial indicada en la historia<br>**Entonces** la pantalla muestra la sucursal, caja y turno activos; los productos o importes de la operación y los controles de cobro habilitados. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el pago está confirmado, pero falló la emisión del documento,<br>**Cuando** la persona consulta la venta,<br>**Entonces** la vista separa el estado de la venta, el cobro confirmado y el fallo de emisión. Ofrece una forma de dar seguimiento al documento y conserva un solo cobro. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el medio de pago rechazó el cobro,<br>**Cuando** la persona consulta el estado de la venta,<br>**Entonces** la venta no figura como pagada y se identifica al contribuyente de la sucursal. |
| **Criterio de aceptación 4** | **Dado que** el documento de venta sigue pendiente,<br>**Cuando** la persona consulta su estado,<br>**Entonces** el sistema identifica al contribuyente de la sucursal y no muestra el documento como emitido sin evidencia. |
| **Criterio de aceptación 5** | **Dado que** la venta contiene un producto sin cantidad válida o el importe que se intenta cobrar no coincide con el total exigido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Estados independientes de venta, cobro y documento»<br>**Entonces** el sistema muestra el mensaje «Revisa los productos y el total antes de continuar.», mantiene el carrito y no confirma pago ni venta. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-POS-11 · Consulta de historial y detalle de venta

| **Nombre Historia** | **Consulta de historial y detalle de venta** |
|---|---|
| **ID** | `HU-POS-11` |
| **Tipo** | Historia de Usuario |
| **Épica** | Punto de venta y cobros |
| **Descripción** | **Como** Sales Operator<br>**Quiero** consultar el historial de ventas autorizado<br>**Para** revisar operaciones y sus ajustes anteriores |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-POS-03 |
| **Relacionada con** | HU-DEV-01, HU-DEV-06 |
| **Pantalla o módulo** | Punto de venta (POS) |
| **Diagrama de referencia** | 09 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «POS / Ventas» y selecciona la opción de nueva venta, carrito, pago o historial indicada en la historia<br>**Entonces** la pantalla muestra la sucursal, caja y turno activos; los productos o importes de la operación y los controles de cobro habilitados. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** hay ventas y correcciones en distintas fechas y sucursales y la persona solo puede consultar parte de ellas,<br>**Cuando** la persona filtra el historial y abre una venta autorizada,<br>**Entonces** la lista respeta los filtros y sus permisos. El detalle muestra quién registró la venta, su importe, las referencias que existen y las correcciones vinculadas. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la venta está fuera del ámbito de la persona,<br>**Cuando** intenta abrir su detalle,<br>**Entonces** el sistema deniega el acceso. |
| **Criterio de aceptación 4** | **Dado que** la persona tiene permiso para consultar la venta,<br>**Cuando** abre el detalle,<br>**Entonces** la consulta no cambia sus datos ni su estado. |
| **Criterio de aceptación 5** | **Dado que** la venta contiene un producto sin cantidad válida o el importe que se intenta cobrar no coincide con el total exigido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Consulta de historial y detalle de venta»<br>**Entonces** el sistema muestra el mensaje «Revisa los productos y el total antes de continuar.», mantiene el carrito y no confirma pago ni venta. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-POS-12 · Supervisor registra una venta en una caja asignada

| **Nombre Historia** | **Supervisor registra una venta en una caja asignada** |
|---|---|
| **ID** | `HU-POS-12` |
| **Tipo** | Historia de Usuario |
| **Épica** | Punto de venta y cobros |
| **Descripción** | **Como** Cash Supervisor<br>**Quiero** registrar una venta con mi propia identidad en una caja de mi ámbito<br>**Para** atender una operación sin perder la trazabilidad |
| **Prioridad** | Media |
| **Bloqueada por** | HU-POS-03 |
| **Relacionada con** | HU-CAJ-07, HU-CAJ-08 |
| **Pantalla o módulo** | Punto de venta (POS) |
| **Diagrama de referencia** | 09 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «POS / Ventas» y selecciona la opción de nueva venta, carrito, pago o historial indicada en la historia<br>**Entonces** la pantalla muestra la sucursal, caja y turno activos; los productos o importes de la operación y los controles de cobro habilitados. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Supervisor tiene una caja asignada en su sucursal y el turno está habilitado,<br>**Cuando** confirma una venta válida,<br>**Entonces** el sistema verifica las existencias, el importe, el pago y las autorizaciones de excepción. Registra la venta a nombre del Supervisor y con su función. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la caja no está asignada al Supervisor o el turno no está habilitado,<br>**Cuando** intenta completar la venta,<br>**Entonces** el sistema indica qué caja o turno no está habilitado y no registra una venta ni un movimiento. |
| **Criterio de aceptación 4** | **Dado que** la venta requiere una excepción y el Supervisor no cuenta con la autorización,<br>**Cuando** intenta completarla,<br>**Entonces** el sistema indica que falta autorización y no registra una venta ni un movimiento. |
| **Criterio de aceptación 5** | **Dado que** la venta contiene un producto sin cantidad válida o el importe que se intenta cobrar no coincide con el total exigido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Supervisor registra una venta en una caja asignada»<br>**Entonces** el sistema muestra el mensaje «Revisa los productos y el total antes de continuar.», mantiene el carrito y no confirma pago ni venta. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-POS-13 · Sales Operator consulta productos y precios sin iniciar venta

| **Nombre Historia** | **Sales Operator consulta productos y precios sin iniciar venta** |
|---|---|
| **ID** | `HU-POS-13` |
| **Tipo** | Historia de Usuario |
| **Épica** | Punto de venta y cobros |
| **Descripción** | **Como** Sales Operator<br>**Quiero** consultar productos y precios sin confirmar una venta<br>**Para** informar al cliente sin mover inventario |
| **Prioridad** | Media |
| **Bloqueada por** | HU-INV-01 |
| **Relacionada con** | HU-POS-02, HU-POS-14 |
| **Pantalla o módulo** | Punto de venta (POS) |
| **Diagrama de referencia** | 09 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «POS / Ventas» y selecciona la opción de nueva venta, carrito, pago o historial indicada en la historia<br>**Entonces** la pantalla muestra la sucursal, caja y turno activos; los productos o importes de la operación y los controles de cobro habilitados. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Sales Operator puede consultar productos de su sucursal,<br>**Cuando** busca un artículo por código o nombre sin abrir una venta,<br>**Entonces** el sistema muestra la disponibilidad y el precio que el Sales Operator puede consultar en su local. No muestra costos fuera de su permiso ni cambia el carrito o las existencias. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el producto no está en el catálogo que el Sales Operator tiene autorizado,<br>**Cuando** el Sales Operator realiza la búsqueda,<br>**Entonces** el sistema informa que no encontró coincidencias y no crea un producto. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «POS / Ventas» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Sales Operator consulta productos y precios sin iniciar venta»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** la venta contiene un producto sin cantidad válida o el importe que se intenta cobrar no coincide con el total exigido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Sales Operator consulta productos y precios sin iniciar venta»<br>**Entonces** el sistema muestra el mensaje «Revisa los productos y el total antes de continuar.», mantiene el carrito y no confirma pago ni venta. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-POS-14 · Sales Operator consulta ventas propias autorizadas

| **Nombre Historia** | **Sales Operator consulta ventas propias autorizadas** |
|---|---|
| **ID** | `HU-POS-14` |
| **Tipo** | Historia de Usuario |
| **Épica** | Punto de venta y cobros |
| **Descripción** | **Como** Sales Operator<br>**Quiero** ver mis propias ventas autorizadas<br>**Para** dar seguimiento a mis operaciones sin acceder a otras personas |
| **Prioridad** | Media |
| **Bloqueada por** | HU-POS-11 |
| **Relacionada con** | HU-POS-13 |
| **Pantalla o módulo** | Punto de venta (POS) |
| **Diagrama de referencia** | 09 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «POS / Ventas» y selecciona la opción de nueva venta, carrito, pago o historial indicada en la historia<br>**Entonces** la pantalla muestra la sucursal, caja y turno activos; los productos o importes de la operación y los controles de cobro habilitados. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Sales Operator tiene ventas propias y existen ventas de otras personas fuera de su alcance,<br>**Cuando** consulta su historial,<br>**Entonces** el sistema muestra solo los registros que tiene autorizados. Permite distinguir el estado de la venta, el pago y el documento. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el Sales Operator carece de acceso a una venta de otra persona,<br>**Cuando** intenta abrir su detalle,<br>**Entonces** el sistema deniega el acceso y no muestra el registro ajeno. |
| **Criterio de aceptación 4** | **Dado que** el Sales Operator solo tiene permiso para consultar sus ventas,<br>**Cuando** intenta devolver o corregir una de ellas,<br>**Entonces** el sistema deniega la modificación y conserva el estado de la operación. |
| **Criterio de aceptación 5** | **Dado que** la venta contiene un producto sin cantidad válida o el importe que se intenta cobrar no coincide con el total exigido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Sales Operator consulta ventas propias autorizadas»<br>**Entonces** el sistema muestra el mensaje «Revisa los productos y el total antes de continuar.», mantiene el carrito y no confirma pago ni venta. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-POS-15 · Documento de venta pendiente y seguimiento

| **Nombre Historia** | **Documento de venta pendiente y seguimiento** |
|---|---|
| **ID** | `HU-POS-15` |
| **Tipo** | Historia de Usuario |
| **Épica** | Punto de venta y cobros |
| **Descripción** | **Como** Sales Operator<br>**Quiero** consultar y dar seguimiento a documentos de venta pendientes<br>**Para** informar su estado y resolver incidencias sin repetir el cobro |
| **Prioridad** | Media |
| **Bloqueada por** | HU-POS-10, HU-CFG-02 |
| **Relacionada con** | — |
| **Pantalla o módulo** | Punto de venta (POS) |
| **Diagrama de referencia** | 09 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «POS / Ventas» y selecciona la opción de nueva venta, carrito, pago o historial indicada en la historia<br>**Entonces** la pantalla muestra la sucursal, caja y turno activos; los productos o importes de la operación y los controles de cobro habilitados. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la venta está registrada y aún falta confirmar la emisión del documento,<br>**Cuando** el Sales Operator consulta el documento,<br>**Entonces** el sistema muestra el seguimiento vinculado a la venta. No muestra un folio oficial antes de la confirmación ni repite el cobro. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el emisor confirma la emisión del documento,<br>**Cuando** el sistema recibe la confirmación,<br>**Entonces** el documento figura como emitido con una referencia vinculada a la venta. |
| **Criterio de aceptación 4** | **Dado que** ese documento ya figura como emitido para la venta,<br>**Cuando** el emisor reenvía la misma respuesta,<br>**Entonces** el sistema conserva una sola referencia del documento para esa venta. |
| **Criterio de aceptación 5** | **Dado que** el usuario se encuentra en «POS / Ventas» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Documento de venta pendiente y seguimiento»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 6** | **Dado que** la venta contiene un producto sin cantidad válida o el importe que se intenta cobrar no coincide con el total exigido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Documento de venta pendiente y seguimiento»<br>**Entonces** el sistema muestra el mensaje «Revisa los productos y el total antes de continuar.», mantiene el carrito y no confirma pago ni venta. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |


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

| **Nombre Historia** | **Solicitud de devolución de venta existente** |
|---|---|
| **ID** | `HU-DEV-01` |
| **Tipo** | Historia de Usuario |
| **Épica** | Devoluciones y anulaciones |
| **Descripción** | **Como** Sales Operator<br>**Quiero** solicitar devolución sobre una venta existente<br>**Para** iniciar un reintegro verificable |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-POS-03 |
| **Relacionada con** | HU-POS-11 |
| **Pantalla o módulo** | Devoluciones y anulaciones |
| **Diagrama de referencia** | 09 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el menú «Ventas» y la opción «Historial» y selecciona una venta autorizada y su opción de devolución, anulación o revisión<br>**Entonces** la pantalla muestra la venta original, las unidades e importes que pueden corregirse, el motivo y el estado de autorización. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Sales Operator tiene acceso a una venta original que puede identificarse,<br>**Cuando** indica las líneas o unidades que quiere devolver y envía la solicitud con un motivo,<br>**Entonces** la solicitud queda pendiente, vinculada a la venta y dirigida a una persona autorizada. El dinero y las existencias no cambian. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** no hay una venta original válida o la cantidad solicitada supera las unidades que se pueden devolver,<br>**Cuando** el Sales Operator envía la solicitud,<br>**Entonces** el sistema indica qué debe corregir y no registra un reintegro. |
| **Criterio de aceptación 4** | **Dado que** la corrección solicitada no tiene una venta original válida o excede el importe y las unidades reintegrables<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Solicitud de devolución de venta existente»<br>**Entonces** el sistema muestra el mensaje «No es posible procesar esta devolución. Revisa la venta original.», no muestra un reintegro, anulación o ajuste como ejecutado. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-DEV-02 · Aprobar, rechazar o escalar devolución

| **Nombre Historia** | **Aprobar, rechazar o escalar devolución** |
|---|---|
| **ID** | `HU-DEV-02` |
| **Tipo** | Historia de Usuario |
| **Épica** | Devoluciones y anulaciones |
| **Descripción** | **Como** Cash Supervisor<br>**Quiero** revisar solicitudes de devolución y decidir las que están dentro de mis facultades<br>**Para** controlar los reintegros y escalar las excepciones |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-DEV-01, HU-AUT-02 |
| **Relacionada con** | HU-AUT-04, HU-DEV-06 |
| **Pantalla o módulo** | Devoluciones y anulaciones |
| **Diagrama de referencia** | 09 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el menú «Ventas» y la opción «Historial» y selecciona una venta autorizada y su opción de devolución, anulación o revisión<br>**Entonces** la pantalla muestra la venta original, las unidades e importes que pueden corregirse, el motivo y el estado de autorización. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la solicitud identifica la venta, las unidades y el importe, y el Supervisor está autorizado a resolverla,<br>**Cuando** el Supervisor la aprueba e indica el motivo,<br>**Entonces** el sistema registra quién aprobó, cuándo y con qué motivo. La aprobación solo permite ejecutar esa devolución una vez. La caja, las existencias y la venta no cambian hasta la ejecución. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el Supervisor tiene permiso para resolver la solicitud,<br>**Cuando** la rechaza e indica el motivo,<br>**Entonces** el sistema registra el rechazo y mantiene la venta, el efectivo y las existencias. |
| **Criterio de aceptación 4** | **Dado que** la solicitud supera las facultades del Supervisor y la política permite derivarla,<br>**Cuando** el Supervisor deriva la solicitud,<br>**Entonces** la persona autorizada recibe la solicitud con su historial. Derivarla no la aprueba ni ejecuta la devolución. |
| **Criterio de aceptación 5** | **Dado que** la solicitud pertenece a una caja fuera del alcance del Supervisor,<br>**Cuando** intenta aprobarla,<br>**Entonces** el sistema rechaza la aprobación y la solicitud conserva su estado anterior. |
| **Criterio de aceptación 6** | **Dado que** la corrección solicitada no tiene una venta original válida o excede el importe y las unidades reintegrables<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Aprobar, rechazar o escalar devolución»<br>**Entonces** el sistema muestra el mensaje «No es posible procesar esta devolución. Revisa la venta original.», no muestra un reintegro, anulación o ajuste como ejecutado. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-DEV-03 · Devolución total

| **Nombre Historia** | **Devolución total** |
|---|---|
| **ID** | `HU-DEV-03` |
| **Tipo** | Historia de Usuario |
| **Épica** | Devoluciones y anulaciones |
| **Descripción** | **Como** Sales Operator autorizado<br>**Quiero** registrar una devolución total aprobada<br>**Para** reintegrar lo pagado y tratar correctamente las unidades devueltas |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-DEV-02 |
| **Relacionada con** | HU-DEV-05 |
| **Pantalla o módulo** | Devoluciones y anulaciones |
| **Diagrama de referencia** | 09 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el menú «Ventas» y la opción «Historial» y selecciona una venta autorizada y su opción de devolución, anulación o revisión<br>**Entonces** la pantalla muestra la venta original, las unidades e importes que pueden corregirse, el motivo y el estado de autorización. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la venta de dos unidades fue pagada, la devolución total está autorizada y solo una unidad se puede volver a vender,<br>**Cuando** la persona autorizada confirma la devolución,<br>**Entonces** el sistema registra un ajuste por el importe efectivamente cobrado. Solo vuelve al inventario vendible la unidad apta. El reporte neto refleja la corrección y el historial conserva la venta original. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la devolución requiere una corrección del documento de venta,<br>**Cuando** la persona consulta el detalle de la devolución,<br>**Entonces** puede ver el vínculo con el documento original. La emisión figura confirmada solo si hay evidencia del emisor. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Ventas / Historial» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Devolución total»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** la corrección solicitada no tiene una venta original válida o excede el importe y las unidades reintegrables<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Devolución total»<br>**Entonces** el sistema muestra el mensaje «No es posible procesar esta devolución. Revisa la venta original.», no muestra un reintegro, anulación o ajuste como ejecutado. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-DEV-04 · Devolución parcial

| **Nombre Historia** | **Devolución parcial** |
|---|---|
| **ID** | `HU-DEV-04` |
| **Tipo** | Historia de Usuario |
| **Épica** | Devoluciones y anulaciones |
| **Descripción** | **Como** Sales Operator<br>**Quiero** registrar una devolución parcial<br>**Para** reembolsar solo las unidades aceptadas |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-DEV-02 |
| **Relacionada con** | — |
| **Pantalla o módulo** | Devoluciones y anulaciones |
| **Diagrama de referencia** | 09 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el menú «Ventas» y la opción «Historial» y selecciona una venta autorizada y su opción de devolución, anulación o revisión<br>**Entonces** la pantalla muestra la venta original, las unidades e importes que pueden corregirse, el motivo y el estado de autorización. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** se vendieron dos unidades a $1.000 netos cada una y hay autorización para devolver una,<br>**Cuando** la persona autorizada confirma la devolución parcial,<br>**Entonces** el sistema registra el ajuste de $1.000 y conserva el medio y el estado del reintegro. Queda una unidad que se puede devolver. La unidad devuelta solo vuelve al inventario vendible si está apta. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** solo queda una unidad que se puede devolver,<br>**Cuando** la persona intenta devolver dos,<br>**Entonces** el sistema rechaza la cantidad que supera lo disponible para devolución. |
| **Criterio de aceptación 4** | **Dado que** la devolución parcial ya fue confirmada,<br>**Cuando** la persona reenvía la confirmación,<br>**Entonces** el sistema no vuelve a registrar el reintegro ni la reposición. |
| **Criterio de aceptación 5** | **Dado que** la corrección solicitada no tiene una venta original válida o excede el importe y las unidades reintegrables<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Devolución parcial»<br>**Entonces** el sistema muestra el mensaje «No es posible procesar esta devolución. Revisa la venta original.», no muestra un reintegro, anulación o ajuste como ejecutado. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-DEV-05 · Anulación diferenciada de devolución

| **Nombre Historia** | **Anulación diferenciada de devolución** |
|---|---|
| **ID** | `HU-DEV-05` |
| **Tipo** | Historia de Usuario |
| **Épica** | Devoluciones y anulaciones |
| **Descripción** | **Como** Cash Supervisor<br>**Quiero** anular una venta conforme a su estado y política<br>**Para** diferenciar anulación de devolución |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-POS-10 |
| **Relacionada con** | HU-DEV-03, HU-DEV-07 |
| **Pantalla o módulo** | Devoluciones y anulaciones |
| **Diagrama de referencia** | 09 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el menú «Ventas» y la opción «Historial» y selecciona una venta autorizada y su opción de devolución, anulación o revisión<br>**Entonces** la pantalla muestra la venta original, las unidades e importes que pueden corregirse, el motivo y el estado de autorización. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la venta está identificada y sus estados de pago y documento permiten anularla. El Supervisor cuenta con las autorizaciones exigidas,<br>**Cuando** el Supervisor confirma la anulación,<br>**Entonces** el sistema la vincula a la venta y registra el motivo, quién la confirmó y cuándo. Conserva la venta original y su historial. La registra como anulación, no como devolución. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la anulación está aprobada y, según la política acordada, afecta el dinero, las existencias o los documentos,<br>**Cuando** la persona autorizada la ejecuta,<br>**Entonces** el sistema guarda un registro de anulación y muestra el estado y la referencia de cada efecto. Un reintegro o una corrección documental solo figuran confirmados si existe evidencia. |
| **Criterio de aceptación 4** | **Dado que** el sistema ya registró la anulación y sus efectos sobre el dinero, las existencias o los documentos,<br>**Cuando** la persona reenvía la confirmación,<br>**Entonces** se conserva una sola anulación con los estados y referencias de sus efectos. No se duplican los movimientos ni se confirma un reintegro o una corrección documental sin evidencia. |
| **Criterio de aceptación 5** | **Dado que** la política exige autorización para anular esa venta y no hay aprobación vigente,<br>**Cuando** el Supervisor intenta anularla,<br>**Entonces** el sistema rechaza la anulación. La venta, el pago, el documento y los movimientos de caja e inventario quedan intactos. |
| **Criterio de aceptación 6** | **Dado que** la venta está fuera del plazo o de las condiciones de anulación aprobadas,<br>**Cuando** el Supervisor intenta anularla,<br>**Entonces** el sistema explica qué condición lo impide, conserva la venta y no la convierte en una devolución. |
| **Criterio de aceptación 7** | **Dado que** la corrección solicitada no tiene una venta original válida o excede el importe y las unidades reintegrables<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Anulación diferenciada de devolución»<br>**Entonces** el sistema muestra el mensaje «No es posible procesar esta devolución. Revisa la venta original.», no muestra un reintegro, anulación o ajuste como ejecutado. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-DEV-06 · Supervisor verifica venta original y reintegro

| **Nombre Historia** | **Supervisor verifica venta original y reintegro** |
|---|---|
| **ID** | `HU-DEV-06` |
| **Tipo** | Historia de Usuario |
| **Épica** | Devoluciones y anulaciones |
| **Descripción** | **Como** Cash Supervisor<br>**Quiero** verificar la venta original y el reintegro<br>**Para** evitar que una devolución exceda lo cobrado |
| **Prioridad** | Media |
| **Bloqueada por** | HU-DEV-01 |
| **Relacionada con** | HU-DEV-02, HU-DEV-03, HU-DEV-04, HU-POS-11 |
| **Pantalla o módulo** | Devoluciones y anulaciones |
| **Diagrama de referencia** | 09 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el menú «Ventas» y la opción «Historial» y selecciona una venta autorizada y su opción de devolución, anulación o revisión<br>**Entonces** la pantalla muestra la venta original, las unidades e importes que pueden corregirse, el motivo y el estado de autorización. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** se solicitó un reintegro para una venta identificada de una caja asignada al Supervisor,<br>**Cuando** el Supervisor revisa la operación,<br>**Entonces** puede ver el medio de pago original, cuánto se cobró, cuánto ya se reintegró, cuánto todavía puede reintegrarse y los efectos permitidos sobre las existencias. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el importe solicitado supera lo que todavía puede reintegrarse,<br>**Cuando** el Supervisor intenta confirmarlo,<br>**Entonces** el sistema rechaza el exceso y mantiene fuera del inventario vendible las unidades no aptas. |
| **Criterio de aceptación 4** | **Dado que** la operación autorizada ya fue ejecutada,<br>**Cuando** el Supervisor intenta confirmarla otra vez,<br>**Entonces** el sistema rechaza la repetición y mantiene fuera del inventario vendible las unidades no aptas. |
| **Criterio de aceptación 5** | **Dado que** la corrección solicitada no tiene una venta original válida o excede el importe y las unidades reintegrables<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Supervisor verifica venta original y reintegro»<br>**Entonces** el sistema muestra el mensaje «No es posible procesar esta devolución. Revisa la venta original.», no muestra un reintegro, anulación o ajuste como ejecutado. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-DEV-07 · Resolver autorización de anulación

| **Nombre Historia** | **Resolver autorización de anulación** |
|---|---|
| **ID** | `HU-DEV-07` |
| **Tipo** | Historia de Usuario |
| **Épica** | Devoluciones y anulaciones |
| **Descripción** | **Como** Cash Supervisor<br>**Quiero** revisar la venta y el motivo de una anulación solicitada<br>**Para** aprobarla o rechazarla dentro de mis facultades sin confundirla con una devolución |
| **Prioridad** | Media |
| **Bloqueada por** | HU-POS-10, HU-AUT-02 |
| **Relacionada con** | HU-AUT-04, HU-DEV-05 |
| **Pantalla o módulo** | Devoluciones y anulaciones |
| **Diagrama de referencia** | 09 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el menú «Ventas» y la opción «Historial» y selecciona una venta autorizada y su opción de devolución, anulación o revisión<br>**Entonces** la pantalla muestra la venta original, las unidades e importes que pueden corregirse, el motivo y el estado de autorización. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** hay una solicitud vigente y la persona responsable tiene permiso para resolverla en ese ámbito,<br>**Cuando** aprueba la solicitud,<br>**Entonces** la autorización queda vinculada a esa venta y esa anulación. El sistema registra quién aprobó, cuándo y con qué motivo, sin ejecutar aún la corrección. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la persona responsable tiene permiso para resolver la solicitud,<br>**Cuando** la rechaza e indica el motivo,<br>**Entonces** la solicitud y su historial muestran el rechazo. La venta, la caja y las existencias quedan intactas. |
| **Criterio de aceptación 4** | **Dado que** la solicitud supera las facultades del Supervisor,<br>**Cuando** intenta resolverla,<br>**Entonces** el sistema deniega la decisión y permite derivar el caso si la política lo contempla. La venta no cambia. |
| **Criterio de aceptación 5** | **Dado que** la corrección solicitada no tiene una venta original válida o excede el importe y las unidades reintegrables<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Resolver autorización de anulación»<br>**Entonces** el sistema muestra el mensaje «No es posible procesar esta devolución. Revisa la venta original.», no muestra un reintegro, anulación o ajuste como ejecutado. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |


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

| **Nombre Historia** | **Apertura de caja con fondo inicial** |
|---|---|
| **ID** | `HU-CAJ-01` |
| **Tipo** | Historia de Usuario |
| **Épica** | Caja y turnos |
| **Descripción** | **Como** Sales Operator autorizado<br>**Quiero** abrir mi caja con un fondo inicial<br>**Para** comenzar un turno con saldo identificable |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-ORG-08 |
| **Relacionada con** | — |
| **Pantalla o módulo** | Caja y turnos |
| **Diagrama de referencia** | 09 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Caja y turnos» y selecciona la caja autorizada y la opción de apertura, movimiento, arqueo, cierre o historial indicada en la historia<br>**Entonces** la pantalla muestra la caja y el turno activos, los montos esperados y contados cuando proceda y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la caja está cerrada y el Sales Operator tiene la asignación y la autorización de apertura exigidas,<br>**Cuando** confirma la apertura con un fondo de $20.000,<br>**Entonces** el sistema identifica el nuevo turno, la sucursal, la caja, la persona responsable, la hora y el fondo. El Punto de Venta queda habilitado para ese turno. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** hay dos solicitudes incompatibles para abrir turnos en una misma caja,<br>**Cuando** se confirman ambas solicitudes,<br>**Entonces** solo una crea un turno. La otra recibe el aviso de que la caja ya está abierta. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Caja y turnos» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Apertura de caja con fondo inicial»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** la caja seleccionada ya tiene un turno abierto<br>**Cuando** presiona «Abrir caja»<br>**Entonces** se muestra «Esta caja ya tiene un turno abierto» y no se crea otro turno. |
| **Criterio de aceptación 6** | **Dado que** el fondo inicial contiene un importe negativo o caracteres no numéricos<br>**Cuando** presiona «Confirmar apertura»<br>**Entonces** se muestra «Ingresa un fondo inicial válido» y la caja conserva su estado anterior. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-CAJ-02 · Registrar ingreso o retiro de efectivo

| **Nombre Historia** | **Registrar ingreso o retiro de efectivo** |
|---|---|
| **ID** | `HU-CAJ-02` |
| **Tipo** | Historia de Usuario |
| **Épica** | Caja y turnos |
| **Descripción** | **Como** Sales Operator<br>**Quiero** registrar ingresos y retiros de efectivo<br>**Para** mantener correcto el saldo esperado del turno |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-CAJ-01 |
| **Relacionada con** | HU-CAJ-03, HU-POS-03 |
| **Pantalla o módulo** | Caja y turnos |
| **Diagrama de referencia** | 09 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Caja y turnos» y selecciona la caja autorizada y la opción de apertura, movimiento, arqueo, cierre o historial indicada en la historia<br>**Entonces** la pantalla muestra la caja y el turno activos, los montos esperados y contados cuando proceda y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el turno tiene un efectivo esperado de $20.000 y el operador puede registrar ingresos en esa caja,<br>**Cuando** registra un ingreso de $5.000 con el motivo exigido,<br>**Entonces** el efectivo esperado sube a $25.000. El historial registra el ingreso, la persona responsable y la caja, separado de las ventas. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el turno tenía $20.000 esperados y ya se registró un ingreso autorizado de $5.000,<br>**Cuando** el operador autorizado registra un retiro de $3.000 con el motivo exigido,<br>**Entonces** el efectivo esperado queda en $22.000. El historial conserva el ingreso y el retiro, sus responsables y su caja, separados de las ventas. |
| **Criterio de aceptación 4** | **Dado que** el importe del movimiento es negativo o falta un motivo exigido,<br>**Cuando** el operador intenta confirmarlo,<br>**Entonces** el sistema rechaza el registro y conserva los saldos de caja. |
| **Criterio de aceptación 5** | **Dado que** el operador intenta registrar un movimiento en una caja que no le corresponde,<br>**Cuando** confirma el movimiento,<br>**Entonces** el sistema lo rechaza sin cambiar los saldos. |
| **Criterio de aceptación 6** | **Dado que** se intenta confirmar una operación de caja sin turno habilitado o con un importe que no es válido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Registrar ingreso o retiro de efectivo»<br>**Entonces** el sistema muestra el mensaje «Verifica el turno de caja y el importe ingresado.», mantiene el turno y los saldos previos sin registrar el movimiento. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-CAJ-03 · Clasificar gasto operativo y retiro personal

| **Nombre Historia** | **Clasificar gasto operativo y retiro personal** |
|---|---|
| **ID** | `HU-CAJ-03` |
| **Tipo** | Historia de Usuario |
| **Épica** | Caja y turnos |
| **Descripción** | **Como** Organization Owner<br>**Quiero** separar gastos operativos de retiros del Organization Owner<br>**Para** presentar resultados financieros sin clasificaciones erróneas |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-CAJ-01 |
| **Relacionada con** | HU-CAJ-02, HU-REP-01 |
| **Pantalla o módulo** | Caja y turnos |
| **Diagrama de referencia** | 09 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Caja y turnos» y selecciona la caja autorizada y la opción de apertura, movimiento, arqueo, cierre o historial indicada en la historia<br>**Entonces** la pantalla muestra la caja y el turno activos, los montos esperados y contados cuando proceda y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** se registró un gasto operativo de $2.000 y un retiro personal de $2.000 en la misma caja,<br>**Cuando** la persona consulta el efectivo y los egresos,<br>**Entonces** el efectivo disminuye en $4.000. Solo los $2.000 del gasto operativo reducen el resultado operativo. El retiro personal se muestra por separado. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** un gasto corresponde a una compra de inventario,<br>**Cuando** la persona registra el gasto con la referencia de esa compra,<br>**Entonces** el sistema permite consultar el vínculo sin generar otra venta ni duplicar el egreso. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Caja y turnos» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Clasificar gasto operativo y retiro personal»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** se intenta confirmar una operación de caja sin turno habilitado o con un importe que no es válido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Clasificar gasto operativo y retiro personal»<br>**Entonces** el sistema muestra el mensaje «Verifica el turno de caja y el importe ingresado.», mantiene el turno y los saldos previos sin registrar el movimiento. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-CAJ-04 · Cierre de turno sin descuadre

| **Nombre Historia** | **Cierre de turno sin descuadre** |
|---|---|
| **ID** | `HU-CAJ-04` |
| **Tipo** | Historia de Usuario |
| **Épica** | Caja y turnos |
| **Descripción** | **Como** Sales Operator<br>**Quiero** cerrar un turno sin descuadre<br>**Para** dejar constancia de los importes contados y esperados |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-CAJ-01 |
| **Relacionada con** | HU-CAJ-05, HU-CAJ-10, HU-CAJ-11, HU-POS-01, HU-POS-03 |
| **Pantalla o módulo** | Caja y turnos |
| **Diagrama de referencia** | 09 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Caja y turnos» y selecciona la caja autorizada y la opción de apertura, movimiento, arqueo, cierre o historial indicada en la historia<br>**Entonces** la pantalla muestra la caja y el turno activos, los montos esperados y contados cuando proceda y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el efectivo contado coincide con el esperado y se cumplen las autorizaciones de cierre,<br>**Cuando** la persona responsable confirma el arqueo,<br>**Entonces** el turno queda cerrado con ambos importes y diferencia cero. El historial conserva sus movimientos. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el turno anterior de la caja se cerró con arqueo,<br>**Cuando** la persona autorizada abre un turno nuevo en la misma caja,<br>**Entonces** el sistema registra los movimientos, el fondo y la fecha del nuevo turno por separado de los del turno cerrado. |
| **Criterio de aceptación 4** | **Dado que** el arqueo es obligatorio y aún no está registrado,<br>**Cuando** la persona responsable intenta cerrar el turno,<br>**Entonces** el sistema rechaza el cierre y mantiene el turno abierto. |
| **Criterio de aceptación 5** | **Dado que** se intenta confirmar una operación de caja sin turno habilitado o con un importe que no es válido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Cierre de turno sin descuadre»<br>**Entonces** el sistema muestra el mensaje «Verifica el turno de caja y el importe ingresado.», mantiene el turno y los saldos previos sin registrar el movimiento. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-CAJ-05 · Cierre con diferencia de caja

| **Nombre Historia** | **Cierre con diferencia de caja** |
|---|---|
| **ID** | `HU-CAJ-05` |
| **Tipo** | Historia de Usuario |
| **Épica** | Caja y turnos |
| **Descripción** | **Como** Sales Operator<br>**Quiero** registrar y gestionar un descuadre<br>**Para** explicar diferencias sin alterar el historial |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-CAJ-01 |
| **Relacionada con** | HU-AUT-01, HU-CAJ-04, HU-CAJ-10, HU-CAJ-11 |
| **Pantalla o módulo** | Caja y turnos |
| **Diagrama de referencia** | 09 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Caja y turnos» y selecciona la caja autorizada y la opción de apertura, movimiento, arqueo, cierre o historial indicada en la historia<br>**Entonces** la pantalla muestra la caja y el turno activos, los montos esperados y contados cuando proceda y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el turno tiene $30.000 esperados y el Sales Operator cuenta $28.000,<br>**Cuando** guarda el arqueo,<br>**Entonces** el sistema registra un faltante de $2.000 y lo vincula al Sales Operator y al turno. El faltante se ve al revisar el arqueo y en el cierre con observaciones, si se autoriza. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el descuadre del turno ya está registrado,<br>**Cuando** la persona intenta cuadrar la caja sobrescribiendo movimientos,<br>**Entonces** el historial conserva el cálculo original y la evidencia del descuadre. |
| **Criterio de aceptación 4** | **Dado que** el turno anterior tiene un descuadre registrado,<br>**Cuando** la persona autorizada abre el turno siguiente,<br>**Entonces** el historial del turno anterior conserva el cálculo original y la evidencia del descuadre. |
| **Criterio de aceptación 5** | **Dado que** se intenta confirmar una operación de caja sin turno habilitado o con un importe que no es válido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Cierre con diferencia de caja»<br>**Entonces** el sistema muestra el mensaje «Verifica el turno de caja y el importe ingresado.», mantiene el turno y los saldos previos sin registrar el movimiento. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-CAJ-06 · Consultar historial de múltiples turnos

| **Nombre Historia** | **Consultar historial de múltiples turnos** |
|---|---|
| **ID** | `HU-CAJ-06` |
| **Tipo** | Historia de Usuario |
| **Épica** | Caja y turnos |
| **Descripción** | **Como** Cash Supervisor<br>**Quiero** consultar el historial de turnos<br>**Para** revisar movimientos de jornadas anteriores |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-CAJ-01 |
| **Relacionada con** | HU-CAJ-04, HU-CAJ-05, HU-REP-01 |
| **Pantalla o módulo** | Caja y turnos |
| **Diagrama de referencia** | 09 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Caja y turnos» y selecciona la caja autorizada y la opción de apertura, movimiento, arqueo, cierre o historial indicada en la historia<br>**Entonces** la pantalla muestra la caja y el turno activos, los montos esperados y contados cuando proceda y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la caja tiene dos turnos anteriores con movimientos distintos,<br>**Cuando** la persona elige uno de los turnos en el filtro,<br>**Entonces** el sistema muestra solo los movimientos de ese turno, su caja, su sucursal y su efectivo esperado. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la persona está consultando el primero de dos turnos de la misma caja,<br>**Cuando** cambia el filtro al segundo turno,<br>**Entonces** el sistema muestra únicamente los movimientos, la caja, la sucursal y el efectivo esperado del segundo turno. |
| **Criterio de aceptación 4** | **Dado que** se abrió un turno nuevo,<br>**Cuando** la persona vuelve al historial de la caja,<br>**Entonces** el sistema conserva los turnos anteriores y sus movimientos. |
| **Criterio de aceptación 5** | **Dado que** la persona carece de permiso para una caja,<br>**Cuando** intenta consultar su historial,<br>**Entonces** el sistema no muestra los movimientos de esa caja. |
| **Criterio de aceptación 6** | **Dado que** el usuario se encuentra en «Caja y turnos» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Consultar historial de múltiples turnos»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 7** | **Dado que** se intenta confirmar una operación de caja sin turno habilitado o con un importe que no es válido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Consultar historial de múltiples turnos»<br>**Entonces** el sistema muestra el mensaje «Verifica el turno de caja y el importe ingresado.», mantiene el turno y los saldos previos sin registrar el movimiento. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-CAJ-07 · Supervisor gestiona múltiples cajas asignadas

| **Nombre Historia** | **Supervisor gestiona múltiples cajas asignadas** |
|---|---|
| **ID** | `HU-CAJ-07` |
| **Tipo** | Historia de Usuario |
| **Épica** | Caja y turnos |
| **Descripción** | **Como** Cash Supervisor<br>**Quiero** supervisar varias cajas asignadas<br>**Para** resolver incidencias sin mezclar turnos |
| **Prioridad** | Media |
| **Bloqueada por** | HU-CAJ-01 |
| **Relacionada con** | HU-CAJ-09, HU-USR-08 |
| **Pantalla o módulo** | Caja y turnos |
| **Diagrama de referencia** | 09 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Caja y turnos» y selecciona la caja autorizada y la opción de apertura, movimiento, arqueo, cierre o historial indicada en la historia<br>**Entonces** la pantalla muestra la caja y el turno activos, los montos esperados y contados cuando proceda y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Supervisor tiene dos cajas asignadas y hay una tercera fuera de sus permisos,<br>**Cuando** consulta los turnos y movimientos de la sucursal,<br>**Entonces** el sistema muestra por separado los turnos y movimientos de las dos cajas permitidas y bloquea el acceso a la tercera. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el Supervisor realizó una acción autorizada en una de sus cajas,<br>**Cuando** consulta la bitácora,<br>**Entonces** el registro muestra quién ejecutó la acción, en qué caja y en qué turno. |
| **Criterio de aceptación 4** | **Dado que** se intenta confirmar una operación de caja sin turno habilitado o con un importe que no es válido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Supervisor gestiona múltiples cajas asignadas»<br>**Entonces** el sistema muestra el mensaje «Verifica el turno de caja y el importe ingresado.», mantiene el turno y los saldos previos sin registrar el movimiento. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-CAJ-08 · Supervisor gestiona incidencia de pago rechazado o incierto

| **Nombre Historia** | **Supervisor gestiona incidencia de pago rechazado o incierto** |
|---|---|
| **ID** | `HU-CAJ-08` |
| **Tipo** | Historia de Usuario |
| **Épica** | Caja y turnos |
| **Descripción** | **Como** Cash Supervisor<br>**Quiero** gestionar un cobro rechazado o incierto<br>**Para** evitar duplicar ingresos durante la conciliación |
| **Prioridad** | Media |
| **Bloqueada por** | HU-POS-04 |
| **Relacionada con** | HU-AUT-06, HU-POS-12 |
| **Pantalla o módulo** | Caja y turnos |
| **Diagrama de referencia** | 09 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Caja y turnos» y selecciona la caja autorizada y la opción de apertura, movimiento, arqueo, cierre o historial indicada en la historia<br>**Entonces** la pantalla muestra la caja y el turno activos, los montos esperados y contados cuando proceda y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** hay un pago rechazado o de resultado incierto en una caja asignada al Supervisor,<br>**Cuando** el Supervisor abre la incidencia,<br>**Entonces** puede ver la caja, la venta o el intento, la fecha, quién participó, la referencia y el estado verificado. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el resultado del pago todavía es incierto,<br>**Cuando** el Supervisor intenta cerrar la incidencia sin evidencia del resultado,<br>**Entonces** la incidencia sigue pendiente y la venta no figura como cobrada por el solo paso del tiempo. |
| **Criterio de aceptación 4** | **Dado que** el Supervisor recibió la confirmación del medio de pago o evidencia del rechazo,<br>**Cuando** concilia la operación,<br>**Entonces** el sistema guarda el resultado del pago y la evidencia que lo respalda. |
| **Criterio de aceptación 5** | **Dado que** el resultado del intento de pago ya se registró,<br>**Cuando** llega la misma respuesta nuevamente,<br>**Entonces** el sistema conserva el registro previo sin duplicar el cobro. |
| **Criterio de aceptación 6** | **Dado que** se intenta confirmar una operación de caja sin turno habilitado o con un importe que no es válido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Supervisor gestiona incidencia de pago rechazado o incierto»<br>**Entonces** el sistema muestra el mensaje «Verifica el turno de caja y el importe ingresado.», mantiene el turno y los saldos previos sin registrar el movimiento. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-CAJ-09 · Entrega de turno con incidencias pendientes

| **Nombre Historia** | **Entrega de turno con incidencias pendientes** |
|---|---|
| **ID** | `HU-CAJ-09` |
| **Tipo** | Historia de Usuario |
| **Épica** | Caja y turnos |
| **Descripción** | **Como** Cash Supervisor<br>**Quiero** entregar el turno con incidencias registradas<br>**Para** permitir continuidad y seguimiento del siguiente responsable |
| **Prioridad** | Media |
| **Bloqueada por** | HU-CAJ-08 |
| **Relacionada con** | HU-CAJ-04, HU-CAJ-07, HU-CAJ-10, HU-CAJ-11 |
| **Pantalla o módulo** | Caja y turnos |
| **Diagrama de referencia** | 09 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Caja y turnos» y selecciona la caja autorizada y la opción de apertura, movimiento, arqueo, cierre o historial indicada en la historia<br>**Entonces** la pantalla muestra la caja y el turno activos, los montos esperados y contados cuando proceda y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el turno tiene una diferencia de caja y una incidencia de pago pendientes, y la política permite el traspaso,<br>**Cuando** las personas responsables confirman la entrega,<br>**Entonces** la persona que recibe puede revisar ambos pendientes. El historial identifica a quien entrega y a quien recibe. Los movimientos anteriores conservan su autor. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la política vigente distingue ese traspaso del cierre del turno,<br>**Cuando** la persona que recibe consulta las incidencias,<br>**Entonces** las incidencias continúan abiertas y el turno no figura cerrado solo por la entrega. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Caja y turnos» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Entrega de turno con incidencias pendientes»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** se intenta confirmar una operación de caja sin turno habilitado o con un importe que no es válido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Entrega de turno con incidencias pendientes»<br>**Entonces** el sistema muestra el mensaje «Verifica el turno de caja y el importe ingresado.», mantiene el turno y los saldos previos sin registrar el movimiento. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-CAJ-10 · Sales Operator realiza arqueo y solicita cierre supervisor

| **Nombre Historia** | **Sales Operator realiza arqueo y solicita cierre supervisor** |
|---|---|
| **ID** | `HU-CAJ-10` |
| **Tipo** | Historia de Usuario |
| **Épica** | Caja y turnos |
| **Descripción** | **Como** Sales Operator<br>**Quiero** realizar el arqueo y solicitar cierre al supervisor<br>**Para** cerrar la jornada con control de diferencias |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-CAJ-01 |
| **Relacionada con** | HU-AUT-01, HU-CAJ-04, HU-CAJ-05, HU-CAJ-09, HU-CAJ-11 |
| **Pantalla o módulo** | Caja y turnos |
| **Diagrama de referencia** | 09 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Caja y turnos» y selecciona la caja autorizada y la opción de apertura, movimiento, arqueo, cierre o historial indicada en la historia<br>**Entonces** la pantalla muestra la caja y el turno activos, los montos esperados y contados cuando proceda y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Sales Operator contó el efectivo y la política exige autorización del Supervisor,<br>**Cuando** registra el arqueo y envía la solicitud de cierre,<br>**Entonces** el turno sigue abierto. La solicitud queda pendiente e identifica al Sales Operator, la caja, el turno, los importes esperado y contado, y la diferencia. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el arqueo enviado muestra un faltante,<br>**Cuando** el Supervisor consulta la solicitud,<br>**Entonces** puede ver el faltante sin cambiar el conteo ni atribuirlo a su propio nombre. |
| **Criterio de aceptación 4** | **Dado que** el cajero no ingresó el efectivo contado<br>**Cuando** presiona «Solicitar cierre»<br>**Entonces** se muestra «Ingresa el efectivo contado» y el turno permanece abierto. |
| **Criterio de aceptación 5** | **Dado que** el arqueo registra una diferencia entre el efectivo esperado y el contado<br>**Cuando** presiona «Solicitar cierre»<br>**Entonces** la pantalla muestra el importe de la diferencia y solicita una observación cuando la política lo exige; no presenta el turno como cerrado antes de la decisión correspondiente. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-CAJ-11 · Resolver una solicitud de cierre de turno

| **Nombre Historia** | **Resolver una solicitud de cierre de turno** |
|---|---|
| **ID** | `HU-CAJ-11` |
| **Tipo** | Historia de Usuario |
| **Épica** | Caja y turnos |
| **Descripción** | **Como** Cash Supervisor<br>**Quiero** aprobar o rechazar el arqueo presentado por un Sales Operator<br>**Para** cerrar el turno solo con una decisión atribuible |
| **Prioridad** | Media |
| **Bloqueada por** | HU-CAJ-10 |
| **Relacionada con** | HU-CAJ-04, HU-CAJ-05, HU-CAJ-09 |
| **Pantalla o módulo** | Caja y turnos |
| **Diagrama de referencia** | 09 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Caja y turnos» y selecciona la caja autorizada y la opción de apertura, movimiento, arqueo, cierre o historial indicada en la historia<br>**Entonces** la pantalla muestra la caja y el turno activos, los montos esperados y contados cuando proceda y el estado de la operación. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** hay una solicitud con un arqueo válido de una caja asignada al Supervisor,<br>**Cuando** el Supervisor aprueba la solicitud de cierre,<br>**Entonces** el sistema cierra el turno y el historial distingue al Sales Operator que hizo el conteo del Supervisor que aprobó. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el Supervisor puede resolver la solicitud de cierre presentada,<br>**Cuando** la rechaza e indica el motivo,<br>**Entonces** el sistema conserva el arqueo y el motivo del rechazo. El turno sigue abierto. |
| **Criterio de aceptación 4** | **Dado que** la solicitud de cierre pertenece a una caja que no está asignada al Supervisor,<br>**Cuando** el Supervisor intenta resolverla,<br>**Entonces** el sistema deniega la acción y conserva la solicitud en su estado anterior. |
| **Criterio de aceptación 5** | **Dado que** se intenta confirmar una operación de caja sin turno habilitado o con un importe que no es válido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Resolver una solicitud de cierre de turno»<br>**Entonces** el sistema muestra el mensaje «Verifica el turno de caja y el importe ingresado.», mantiene el turno y los saldos previos sin registrar el movimiento. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |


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

| **Nombre Historia** | **Crear y consultar ficha de cliente** |
|---|---|
| **ID** | `HU-FIA-01` |
| **Tipo** | Historia de Usuario |
| **Épica** | Clientes y fiados |
| **Descripción** | **Como** Sales Operator<br>**Quiero** crear y consultar fichas de clientes<br>**Para** asociar cada deuda a una persona correcta |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-ORG-03 |
| **Relacionada con** | — |
| **Pantalla o módulo** | Clientes y fiados |
| **Diagrama de referencia** | 09 / 13 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Clientes y fiados» y selecciona un cliente autorizado y la opción de ficha, deuda, abono o seguimiento indicada en la historia<br>**Entonces** la pantalla muestra los datos autorizados del cliente, el saldo y las operaciones disponibles según su permiso. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la persona tiene permiso vigente para crear fichas de clientes,<br>**Cuando** registra los datos requeridos,<br>**Entonces** el sistema guarda la ficha en el ámbito autorizado y solo pide datos necesarios para registrar al cliente. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la ficha del cliente está guardada dentro del ámbito autorizado,<br>**Cuando** la persona abre la ficha,<br>**Entonces** la ficha muestra el saldo del cliente y la información que explica su origen. |
| **Criterio de aceptación 4** | **Dado que** la persona carece de acceso a la ficha del cliente,<br>**Cuando** intenta consultar sus datos personales,<br>**Entonces** el sistema deniega la consulta y no muestra datos de otros negocios. |
| **Criterio de aceptación 5** | **Dado que** el contacto externo con el cliente no está autorizado,<br>**Cuando** la persona intenta enviarle un mensaje,<br>**Entonces** el sistema deniega el envío y no expone datos de otros negocios. |
| **Criterio de aceptación 6** | **Dado que** se intenta registrar una operación de fiado sin cliente identificado o sin importe válido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Crear y consultar ficha de cliente»<br>**Entonces** el sistema muestra el mensaje «Selecciona un cliente e ingresa un monto válido.», mantiene la deuda anterior y no muestra la operación como completada. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-FIA-02 · Registrar cargo por venta a fiado

| **Nombre Historia** | **Registrar cargo por venta a fiado** |
|---|---|
| **ID** | `HU-FIA-02` |
| **Tipo** | Historia de Usuario |
| **Épica** | Clientes y fiados |
| **Descripción** | **Como** Sales Operator<br>**Quiero** que una venta a fiado genere un cargo en la cuenta del cliente<br>**Para** conocer la deuda pendiente sin registrarla como efectivo cobrado |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-FIA-01 |
| **Relacionada con** | HU-FIA-05, HU-POS-07 |
| **Pantalla o módulo** | Clientes y fiados |
| **Diagrama de referencia** | 09 / 13 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Clientes y fiados» y selecciona un cliente autorizado y la opción de ficha, deuda, abono o seguimiento indicada en la historia<br>**Entonces** la pantalla muestra los datos autorizados del cliente, el saldo y las operaciones disponibles según su permiso. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la venta a crédito es válida y está vinculada a un cliente autorizado,<br>**Cuando** el Sales Operator confirma la venta,<br>**Entonces** la cuenta del cliente muestra un solo cargo con importe, venta, fecha y Sales Operator. El saldo de la deuda aumenta y el efectivo de caja no cambia. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el cargo no se puede registrar o el cliente no tiene autorización vigente,<br>**Cuando** el Sales Operator intenta confirmar la venta a fiado,<br>**Entonces** la venta no figura como completada. No se registra una deuda sin su venta ni se suma efectivo a la caja. |
| **Criterio de aceptación 4** | **Dado que** se intenta registrar una operación de fiado sin cliente identificado o sin importe válido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Registrar cargo por venta a fiado»<br>**Entonces** el sistema muestra el mensaje «Selecciona un cliente e ingresa un monto válido.», mantiene la deuda anterior y no muestra la operación como completada. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-FIA-03 · Registrar abono parcial

| **Nombre Historia** | **Registrar abono parcial** |
|---|---|
| **ID** | `HU-FIA-03` |
| **Tipo** | Historia de Usuario |
| **Épica** | Clientes y fiados |
| **Descripción** | **Como** Sales Operator<br>**Quiero** registrar abonos parciales a una deuda<br>**Para** reducir el saldo y registrar el cobro una sola vez |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-FIA-02, HU-CAJ-01 |
| **Relacionada con** | — |
| **Pantalla o módulo** | Clientes y fiados |
| **Diagrama de referencia** | 09 / 13 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Clientes y fiados» y selecciona un cliente autorizado y la opción de ficha, deuda, abono o seguimiento indicada en la historia<br>**Entonces** la pantalla muestra los datos autorizados del cliente, el saldo y las operaciones disponibles según su permiso. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el cliente debe $10.000 y el turno del Sales Operator está habilitado,<br>**Cuando** el Sales Operator confirma un abono de $4.000 en efectivo,<br>**Entonces** la deuda baja a $6.000. La caja y los reportes muestran el cobro de $4.000 sin registrar una venta nueva. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el abono de $4.000 ya redujo la deuda de $10.000 a $6.000,<br>**Cuando** el Sales Operator reenvía la confirmación,<br>**Entonces** la deuda sigue en $6.000. La caja y los reportes mantienen un solo cobro de $4.000 y no se registra otra venta. |
| **Criterio de aceptación 4** | **Dado que** el importe es negativo, supera el saldo permitido o corresponde a otro cliente,<br>**Cuando** el Sales Operator intenta confirmar el abono,<br>**Entonces** el sistema rechaza el abono y conserva el saldo de la deuda, su historial y el efectivo de caja. |
| **Criterio de aceptación 5** | **Dado que** el cliente tiene un saldo de fiado de $8.000 y se intenta registrar un abono de $10.000<br>**Cuando** presiona «Registrar abono»<br>**Entonces** se muestra «El abono supera la deuda pendiente» y el saldo sigue en $8.000. |
| **Criterio de aceptación 6** | **Dado que** el importe del abono está vacío o es cero<br>**Cuando** presiona «Registrar abono»<br>**Entonces** se muestra «Ingresa un monto mayor a cero» y no se registra ningún pago. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-FIA-04 · Liquidar saldo y conservar historial

| **Nombre Historia** | **Liquidar saldo y conservar historial** |
|---|---|
| **ID** | `HU-FIA-04` |
| **Tipo** | Historia de Usuario |
| **Épica** | Clientes y fiados |
| **Descripción** | **Como** Sales Operator<br>**Quiero** liquidar una deuda y consultar su historial<br>**Para** mostrar saldo cero conservando los movimientos |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-FIA-03 |
| **Relacionada con** | HU-FIA-06 |
| **Pantalla o módulo** | Clientes y fiados |
| **Diagrama de referencia** | 09 / 13 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Clientes y fiados» y selecciona un cliente autorizado y la opción de ficha, deuda, abono o seguimiento indicada en la historia<br>**Entonces** la pantalla muestra los datos autorizados del cliente, el saldo y las operaciones disponibles según su permiso. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el cliente debía $6.000 y se confirmó un abono válido de $6.000,<br>**Cuando** la persona autorizada consulta la cuenta,<br>**Entonces** la cuenta figura saldada y muestra saldo cero. El registro que respalda el abono y los cargos anteriores siguen disponibles para consulta. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la deuda ya quedó saldada,<br>**Cuando** el Sales Operator reenvía el mismo abono o intenta cobrar otra vez esa deuda,<br>**Entonces** el sistema no registra un cargo nuevo ni un cobro duplicado. El saldo permanece en cero. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Clientes y fiados» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Liquidar saldo y conservar historial»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** se intenta registrar una operación de fiado sin cliente identificado o sin importe válido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Liquidar saldo y conservar historial»<br>**Entonces** el sistema muestra el mensaje «Selecciona un cliente e ingresa un monto válido.», mantiene la deuda anterior y no muestra la operación como completada. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-FIA-05 · Límite de fiado y aprobación extraordinaria

| **Nombre Historia** | **Límite de fiado y aprobación extraordinaria** |
|---|---|
| **ID** | `HU-FIA-05` |
| **Tipo** | Historia de Usuario |
| **Épica** | Clientes y fiados |
| **Descripción** | **Como** Sales Operator<br>**Quiero** solicitar autorización para exceder un límite de fiado<br>**Para** ofrecer una excepción controlada al cliente |
| **Prioridad** | Media |
| **Bloqueada por** | HU-FIA-01, HU-AUT-05 |
| **Relacionada con** | HU-FIA-02, HU-POS-07 |
| **Pantalla o módulo** | Clientes y fiados |
| **Diagrama de referencia** | 09 / 13 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Clientes y fiados» y selecciona un cliente autorizado y la opción de ficha, deuda, abono o seguimiento indicada en la historia<br>**Entonces** la pantalla muestra los datos autorizados del cliente, el saldo y las operaciones disponibles según su permiso. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el importe de la compra supera el crédito disponible del cliente,<br>**Cuando** el Sales Operator intenta confirmarla a fiado,<br>**Entonces** el sistema bloquea la venta a crédito y permite solicitar una excepción indicando el cliente, la operación, la sucursal y el importe. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la persona responsable concedió una excepción vigente para un cliente, una compra y un importe concretos,<br>**Cuando** el Sales Operator confirma esa compra,<br>**Entonces** la venta consume la aprobación una vez. La aprobación no se puede usar en otra compra. |
| **Criterio de aceptación 4** | **Dado que** la persona responsable rechazó la excepción,<br>**Cuando** el Sales Operator intenta confirmar la compra a fiado,<br>**Entonces** la venta no se confirma a crédito y la deuda del cliente no cambia. |
| **Criterio de aceptación 5** | **Dado que** se intenta registrar una operación de fiado sin cliente identificado o sin importe válido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Límite de fiado y aprobación extraordinaria»<br>**Entonces** el sistema muestra el mensaje «Selecciona un cliente e ingresa un monto válido.», mantiene la deuda anterior y no muestra la operación como completada. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-FIA-06 · Seguimiento de deuda y antigüedad

| **Nombre Historia** | **Seguimiento de deuda y antigüedad** |
|---|---|
| **ID** | `HU-FIA-06` |
| **Tipo** | Historia de Usuario |
| **Épica** | Clientes y fiados |
| **Descripción** | **Como** Branch Admin<br>**Quiero** consultar la antigüedad de las deudas<br>**Para** priorizar el seguimiento de clientes pendientes |
| **Prioridad** | Media |
| **Bloqueada por** | HU-FIA-02 |
| **Relacionada con** | HU-FIA-04, HU-REP-01 |
| **Pantalla o módulo** | Clientes y fiados |
| **Diagrama de referencia** | 09 / 13 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Clientes y fiados» y selecciona un cliente autorizado y la opción de ficha, deuda, abono o seguimiento indicada en la historia<br>**Entonces** la pantalla muestra los datos autorizados del cliente, el saldo y las operaciones disponibles según su permiso. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** hay cargos y abonos registrados en fechas distintas,<br>**Cuando** la persona responsable consulta la deuda y su antigüedad para un período autorizado,<br>**Entonces** el total coincide con la suma de los saldos de los clientes. La antigüedad se calcula con las fechas registradas y la regla acordada. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** hay clientes de otros ámbitos en los datos del sistema,<br>**Cuando** la persona responsable filtra el reporte,<br>**Entonces** el reporte excluye la información de los clientes que no puede consultar. |
| **Criterio de aceptación 4** | **Dado que** la persona carece de autorización para contactar al cliente,<br>**Cuando** intenta comunicarse con ese cliente,<br>**Entonces** el sistema mantiene la restricción y no habilita la comunicación sin autorización. |
| **Criterio de aceptación 5** | **Dado que** se intenta registrar una operación de fiado sin cliente identificado o sin importe válido<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Seguimiento de deuda y antigüedad»<br>**Entonces** el sistema muestra el mensaje «Selecciona un cliente e ingresa un monto válido.», mantiene la deuda anterior y no muestra la operación como completada. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |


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

| **Nombre Historia** | **Reportes por sucursal y rango de fechas** |
|---|---|
| **ID** | `HU-REP-01` |
| **Tipo** | Historia de Usuario |
| **Épica** | Reportes y estadísticas |
| **Descripción** | **Como** Branch Admin<br>**Quiero** filtrar reportes por sucursal y período<br>**Para** analizar ventas y cobros del intervalo correcto |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-POS-03 |
| **Relacionada con** | HU-CAJ-03, HU-CAJ-04, HU-CAJ-06, HU-FIA-06, HU-INV-14 |
| **Pantalla o módulo** | Reportes y estadísticas |
| **Diagrama de referencia** | 04 / 05 / 06 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Reportes» y selecciona el ámbito y período que desea consultar en el reporte de esta historia<br>**Entonces** la pantalla muestra los filtros seleccionados, los indicadores correspondientes y una indicación clara cuando no hay datos. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la sucursal tiene ventas, abonos y devoluciones con sus fechas registradas,<br>**Cuando** la persona responsable cambia el período del reporte,<br>**Entonces** el sistema recalcula las ventas netas, los cobros y las devoluciones con las fechas de los eventos correspondientes. Un abono suma un cobro, no una venta. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la sucursal no tiene ventas en el período seleccionado,<br>**Cuando** la persona responsable abre el reporte,<br>**Entonces** el total de ventas muestra $0 y la vista indica que no hay ventas para la sucursal y el período seleccionados. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Reportes» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Reportes por sucursal y rango de fechas»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** el filtro de fechas tiene una fecha de inicio posterior a la de término<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Reportes por sucursal y rango de fechas»<br>**Entonces** el sistema muestra el mensaje «La fecha de inicio no puede ser posterior a la fecha de término.», conserva los filtros y no muestra un informe basado en ese rango inválido. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-REP-02 · Resumen consolidado por marca

| **Nombre Historia** | **Resumen consolidado por marca** |
|---|---|
| **ID** | `HU-REP-02` |
| **Tipo** | Historia de Usuario |
| **Épica** | Reportes y estadísticas |
| **Descripción** | **Como** responsable autorizado de una marca<br>**Quiero** consultar los resultados consolidados de sus sucursales autorizadas<br>**Para** comparar el desempeño de los locales de mi ámbito |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-REP-01 |
| **Relacionada con** | HU-CAL-02, HU-ORG-06, HU-REP-05 |
| **Pantalla o módulo** | Reportes y estadísticas |
| **Diagrama de referencia** | 04 / 05 / 06 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Reportes» y selecciona el ámbito y período que desea consultar en el reporte de esta historia<br>**Entonces** la pantalla muestra los filtros seleccionados, los indicadores correspondientes y una indicación clara cuando no hay datos. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Brand Admin está asignado a la marca A y existe otra marca B,<br>**Cuando** consulta el consolidado de la marca A,<br>**Entonces** el total coincide con el desglose de las sucursales autorizadas. El reporte indica si quedaron sucursales fuera por los permisos y no muestra datos de la marca B. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el Branch Admin solo puede consultar su reporte de sucursal y carece del permiso limitado para el consolidado,<br>**Cuando** solicita el reporte de marca,<br>**Entonces** el sistema deniega el consolidado y mantiene disponible el reporte de su sucursal. |
| **Criterio de aceptación 4** | **Dado que** el filtro de fechas tiene una fecha de inicio posterior a la de término<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Resumen consolidado por marca»<br>**Entonces** el sistema muestra el mensaje «La fecha de inicio no puede ser posterior a la fecha de término.», conserva los filtros y no muestra un informe basado en ese rango inválido. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-REP-03 · Resumen consolidado por organización

| **Nombre Historia** | **Resumen consolidado por organización** |
|---|---|
| **ID** | `HU-REP-03` |
| **Tipo** | Historia de Usuario |
| **Épica** | Reportes y estadísticas |
| **Descripción** | **Como** Organization Owner<br>**Quiero** consultar los resultados de mi organización y de sus marcas<br>**Para** entender el desempeño conjunto de mis negocios |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-REP-01 |
| **Relacionada con** | HU-ORG-06, HU-REP-02 |
| **Pantalla o módulo** | Reportes y estadísticas |
| **Diagrama de referencia** | 04 / 05 / 06 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Reportes» y selecciona el ámbito y período que desea consultar en el reporte de esta historia<br>**Entonces** la pantalla muestra los filtros seleccionados, los indicadores correspondientes y una indicación clara cuando no hay datos. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Organization Owner tiene acceso a una organización con varias marcas,<br>**Cuando** abre el reporte consolidado de la organización,<br>**Entonces** el reporte desglosa los totales por marca autorizada y distingue ventas, cobros, deuda, gastos y margen estimado. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el Organization Owner está consultando el consolidado de su organización,<br>**Cuando** abre una de sus marcas autorizadas,<br>**Entonces** el detalle muestra las cifras de esa marca y distingue sus ventas, cobros, deuda, gastos y margen estimado. |
| **Criterio de aceptación 4** | **Dado que** el Brand Admin solo tiene acceso a su marca, o la organización solicitada está fuera del ámbito de la persona,<br>**Cuando** la persona solicita el consolidado de esa organización,<br>**Entonces** el sistema deniega el acceso y no muestra cifras consolidadas de ese ámbito. |
| **Criterio de aceptación 5** | **Dado que** el filtro de fechas tiene una fecha de inicio posterior a la de término<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Resumen consolidado por organización»<br>**Entonces** el sistema muestra el mensaje «La fecha de inicio no puede ser posterior a la fecha de término.», conserva los filtros y no muestra un informe basado en ese rango inválido. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-REP-04 · Cálculo de margen estimado y movimientos

| **Nombre Historia** | **Cálculo de margen estimado y movimientos** |
|---|---|
| **ID** | `HU-REP-04` |
| **Tipo** | Historia de Usuario |
| **Épica** | Reportes y estadísticas |
| **Descripción** | **Como** Organization Owner<br>**Quiero** consultar márgenes estimados y movimientos<br>**Para** distinguir ventas, costos y retiros |
| **Prioridad** | Media |
| **Bloqueada por** | HU-REP-01 |
| **Relacionada con** | HU-CAJ-03, HU-INV-03, HU-REP-06 |
| **Pantalla o módulo** | Reportes y estadísticas |
| **Diagrama de referencia** | 04 / 05 / 06 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Reportes» y selecciona el ámbito y período que desea consultar en el reporte de esta historia<br>**Entonces** la pantalla muestra los filtros seleccionados, los indicadores correspondientes y una indicación clara cuando no hay datos. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el ámbito y el período seleccionados tienen estos movimientos registrados:<br>- Ventas y costos de los productos vendidos.<br>- Gastos operativos y retiros personales.<br>**Cuando** el Organization Owner consulta el reporte,<br>**Entonces** el reporte identifica los valores que se usaron para calcular el margen con la fórmula acordada. Los gastos operativos y los retiros personales se muestran por separado. Los retiros no se incluyen en el margen ni en los gastos operativos. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** uno o más productos vendidos no tienen un costo disponible para el cálculo,<br>**Cuando** el Organization Owner consulta el reporte,<br>**Entonces** el sistema identifica los productos o líneas sin costo y explica qué parte del resultado se ve afectada. El monto se muestra como una estimación incompleta. |
| **Criterio de aceptación 4** | **Dado que** el filtro de fechas tiene una fecha de inicio posterior a la de término<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Cálculo de margen estimado y movimientos»<br>**Entonces** el sistema muestra el mensaje «La fecha de inicio no puede ser posterior a la fecha de término.», conserva los filtros y no muestra un informe basado en ese rango inválido. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-REP-05 · Exportación de reportes autorizados

| **Nombre Historia** | **Exportación de reportes autorizados** |
|---|---|
| **ID** | `HU-REP-05` |
| **Tipo** | Historia de Usuario |
| **Épica** | Reportes y estadísticas |
| **Descripción** | **Como** Organization Owner<br>**Quiero** exportar reportes de mi ámbito<br>**Para** compartir información sin exponer otros negocios |
| **Prioridad** | Media |
| **Bloqueada por** | HU-REP-01 |
| **Relacionada con** | HU-REP-02 |
| **Pantalla o módulo** | Reportes y estadísticas |
| **Diagrama de referencia** | 04 / 05 / 06 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Reportes» y selecciona el ámbito y período que desea consultar en el reporte de esta historia<br>**Entonces** la pantalla muestra los filtros seleccionados, los indicadores correspondientes y una indicación clara cuando no hay datos. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Organization Owner filtró el reporte por sucursal y período y tiene permiso para exportarlo,<br>**Cuando** descarga el archivo,<br>**Entonces** el archivo contiene las filas autorizadas y los valores del filtro. Las fechas y la moneda coinciden con las del reporte. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la descarga solicitada incluye expresamente una organización ajena,<br>**Cuando** la persona intenta exportar,<br>**Entonces** el sistema deniega la descarga y no entrega un archivo con datos de esa organización. |
| **Criterio de aceptación 4** | **Dado que** la persona puede exportar los totales, pero carece de permiso para exportar datos personales de clientes,<br>**Cuando** descarga el reporte autorizado,<br>**Entonces** el archivo incluye los totales permitidos y omite los datos personales. |
| **Criterio de aceptación 5** | **Dado que** el filtro de fechas tiene una fecha de inicio posterior a la de término<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Exportación de reportes autorizados»<br>**Entonces** el sistema muestra el mensaje «La fecha de inicio no puede ser posterior a la fecha de término.», conserva los filtros y no muestra un informe basado en ese rango inválido. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-REP-06 · Comparar ventas y cobros por período sin doble contabilización

| **Nombre Historia** | **Comparar ventas y cobros por período sin doble contabilización** |
|---|---|
| **ID** | `HU-REP-06` |
| **Tipo** | Historia de Usuario |
| **Épica** | Reportes y estadísticas |
| **Descripción** | **Como** Organization Owner<br>**Quiero** comparar ventas y cobros por período<br>**Para** evitar duplicar abonos y devoluciones en los indicadores |
| **Prioridad** | Media |
| **Bloqueada por** | HU-REP-01, HU-FIA-03 |
| **Relacionada con** | HU-REP-04 |
| **Pantalla o módulo** | Reportes y estadísticas |
| **Diagrama de referencia** | 04 / 05 / 06 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Reportes» y selecciona el ámbito y período que desea consultar en el reporte de esta historia<br>**Entonces** la pantalla muestra los filtros seleccionados, los indicadores correspondientes y una indicación clara cuando no hay datos. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** en el período se registraron tres operaciones:<br>- Una venta en efectivo de $10.000.<br>- Una venta a fiado de $5.000.<br>- Un abono de $2.000.<br>**Cuando** la persona autorizada consulta el reporte,<br>**Entonces** el reporte muestra $15.000 en ventas, $12.000 en cobros y $3.000 de deuda pendiente. El abono cuenta solo como cobro. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** las ventas ocurrieron en un período y el abono en el período siguiente,<br>**Cuando** la persona autorizada compara los dos períodos,<br>**Entonces** las ventas permanecen en las fechas en que se hicieron. El abono aparece como cobro en el período en que se recibió. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Reportes» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Comparar ventas y cobros por período sin doble contabilización»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** el filtro de fechas tiene una fecha de inicio posterior a la de término<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Comparar ventas y cobros por período sin doble contabilización»<br>**Entonces** el sistema muestra el mensaje «La fecha de inicio no puede ser posterior a la fecha de término.», conserva los filtros y no muestra un informe basado en ese rango inválido. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |


### Calendario y actividades

Que las tareas y recordatorios del negocio tengan responsable y fecha visibles en el ámbito autorizado.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-CAL-01 | Crear recordatorio de entrega o actividad | Media | No |
| HU-CAL-02 | Vista consolidada de actividades de marca | Baja | No |
| HU-CAL-03 | Consultar y marcar actividad de calendario de sucursal | Media | No |

#### HU-CAL-01 · Crear recordatorio de entrega o actividad

| **Nombre Historia** | **Crear recordatorio de entrega o actividad** |
|---|---|
| **ID** | `HU-CAL-01` |
| **Tipo** | Historia de Usuario |
| **Épica** | Calendario y actividades |
| **Descripción** | **Como** Branch Admin<br>**Quiero** crear recordatorios y actividades de la sucursal<br>**Para** organizar entregas y tareas próximas |
| **Prioridad** | Media |
| **Bloqueada por** | HU-ORG-03 |
| **Relacionada con** | HU-COM-03 |
| **Pantalla o módulo** | Calendario y actividades |
| **Diagrama de referencia** | 07 / 08 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Calendario» y selecciona una actividad o la opción para crear o consultar tareas indicada en la historia<br>**Entonces** la pantalla muestra el calendario del ámbito autorizado, las actividades correspondientes y sus fechas, responsables y estados. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la persona tiene permiso de edición y la entrega corresponde a una orden existente,<br>**Cuando** crea el recordatorio,<br>**Entonces** el calendario muestra la actividad en su sucursal, con fecha y un enlace a la orden. La orden no queda marcada como recibida. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la persona tiene permiso para crear una actividad general en la sucursal,<br>**Cuando** la guarda sin asociar una orden,<br>**Entonces** el sistema permite registrar la actividad sin vincularla a una orden. |
| **Criterio de aceptación 4** | **Dado que** la actividad pertenece a una sucursal fuera de los permisos de la persona,<br>**Cuando** intenta guardarla,<br>**Entonces** el sistema rechaza la creación en esa sucursal. |
| **Criterio de aceptación 5** | **Dado que** la actividad no tiene título o fecha obligatoria<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Crear recordatorio de entrega o actividad»<br>**Entonces** el sistema muestra el mensaje «Completa el nombre y la fecha de la actividad.», mantiene el formulario abierto y no muestra la actividad como registrada. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-CAL-02 · Vista consolidada de actividades de marca

| **Nombre Historia** | **Vista consolidada de actividades de marca** |
|---|---|
| **ID** | `HU-CAL-02` |
| **Tipo** | Historia de Usuario |
| **Épica** | Calendario y actividades |
| **Descripción** | **Como** Brand Admin<br>**Quiero** ver un calendario consolidado de la marca<br>**Para** coordinar actividades de varias sucursales |
| **Prioridad** | Baja |
| **Bloqueada por** | HU-CAL-01 |
| **Relacionada con** | HU-REP-02 |
| **Pantalla o módulo** | Calendario y actividades |
| **Diagrama de referencia** | 07 / 08 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Calendario» y selecciona una actividad o la opción para crear o consultar tareas indicada en la historia<br>**Entonces** la pantalla muestra el calendario del ámbito autorizado, las actividades correspondientes y sus fechas, responsables y estados. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Brand Admin puede consultar dos locales de una marca y hay un tercero fuera de su alcance,<br>**Cuando** abre la agenda consolidada y filtra por fecha,<br>**Entonces** cada actividad autorizada aparece una sola vez, con su sucursal y responsable. La agenda excluye las actividades del tercer local. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el Brand Admin puede ver un evento, pero no tiene permiso para editarlo,<br>**Cuando** intenta modificarlo desde el calendario consolidado,<br>**Entonces** el sistema deniega el cambio y el evento mantiene su estado anterior. |
| **Criterio de aceptación 4** | **Dado que** la actividad no tiene título o fecha obligatoria<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Vista consolidada de actividades de marca»<br>**Entonces** el sistema muestra el mensaje «Completa el nombre y la fecha de la actividad.», mantiene el formulario abierto y no muestra la actividad como registrada. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-CAL-03 · Consultar y marcar actividad de calendario de sucursal

| **Nombre Historia** | **Consultar y marcar actividad de calendario de sucursal** |
|---|---|
| **ID** | `HU-CAL-03` |
| **Tipo** | Historia de Usuario |
| **Épica** | Calendario y actividades |
| **Descripción** | **Como** Branch Admin<br>**Quiero** consultar y marcar el estado de mis actividades<br>**Para** seguir compromisos sin cambiar los de otras sucursales |
| **Prioridad** | Media |
| **Bloqueada por** | HU-CAL-01 |
| **Relacionada con** | HU-USR-07 |
| **Pantalla o módulo** | Calendario y actividades |
| **Diagrama de referencia** | 07 / 08 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Calendario» y selecciona una actividad o la opción para crear o consultar tareas indicada en la historia<br>**Entonces** la pantalla muestra el calendario del ámbito autorizado, las actividades correspondientes y sus fechas, responsables y estados. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Administrador tiene permiso para cambiar una actividad de su sucursal,<br>**Cuando** marca la actividad como completada,<br>**Entonces** la actividad queda completada con el mismo ámbito y responsable. El cambio no registra una recepción de mercancía. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el Sales Operator o el Supervisor solo puede consultar la actividad,<br>**Cuando** intenta marcarla como completada,<br>**Entonces** el sistema deniega el cambio y conserva el estado anterior. |
| **Criterio de aceptación 4** | **Dado que** la actividad pertenece a un ámbito ajeno a la persona,<br>**Cuando** intenta marcarla como completada,<br>**Entonces** el sistema deniega el cambio y conserva el estado anterior. |
| **Criterio de aceptación 5** | **Dado que** la actividad no tiene título o fecha obligatoria<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Consultar y marcar actividad de calendario de sucursal»<br>**Entonces** el sistema muestra el mensaje «Completa el nombre y la fecha de la actividad.», mantiene el formulario abierto y no muestra la actividad como registrada. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |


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

| **Nombre Historia** | **Solicitar autorización vinculada a operación** |
|---|---|
| **ID** | `HU-AUT-01` |
| **Tipo** | Historia de Usuario |
| **Épica** | Autorizaciones |
| **Descripción** | **Como** trabajador que necesita ejecutar una operación restringida<br>**Quiero** enviar una solicitud vinculada a esa operación<br>**Para** que el responsable pueda decidir sobre el caso concreto |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-ACC-08 |
| **Relacionada con** | HU-AUT-07, HU-CAJ-05, HU-INV-06 |
| **Pantalla o módulo** | Autorizaciones e incidencias |
| **Diagrama de referencia** | 01 / 03 / 05 / 07 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre la bandeja «Autorizaciones» y selecciona una solicitud pendiente o resuelta correspondiente a la historia<br>**Entonces** la pantalla muestra el solicitante, tipo de operación, ámbito, motivo, estado y las decisiones permitidas. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la operación requiere autorización y tiene referencia, ámbito e importe o cantidad,<br>**Cuando** la persona solicitante envía la petición,<br>**Entonces** la solicitud queda pendiente e identifica la operación, quién la pidió y qué ámbito cubre. La persona autorizada para resolverla puede abrir el detalle. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la solicitud de autorización sigue pendiente,<br>**Cuando** la persona intenta ejecutar el cambio comercial,<br>**Entonces** el sistema impide el cambio. |
| **Criterio de aceptación 4** | **Dado que** la solicitud corresponde a otro tipo de operación,<br>**Cuando** la persona intenta usarla para ejecutar el cambio,<br>**Entonces** el sistema bloquea el cambio y la solicitud no concede autorización para esa otra operación. |
| **Criterio de aceptación 5** | **Dado que** se intenta aprobar una solicitud que ya fue resuelta, venció o pertenece a otro ámbito<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Solicitar autorización vinculada a operación»<br>**Entonces** el sistema muestra el mensaje «La solicitud ya no está disponible para aprobar.», conserva su estado vigente y no genera una segunda autorización. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-AUT-02 · Aprobar o rechazar una solicitud

| **Nombre Historia** | **Aprobar o rechazar una solicitud** |
|---|---|
| **ID** | `HU-AUT-02` |
| **Tipo** | Historia de Usuario |
| **Épica** | Autorizaciones |
| **Descripción** | **Como** responsable autorizado de una operación<br>**Quiero** aprobar o rechazar solicitudes dentro de mi alcance<br>**Para** que cada excepción tenga una decisión atribuible y vinculada a su operación |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-AUT-01 |
| **Relacionada con** | HU-AUT-07, HU-USR-09 |
| **Pantalla o módulo** | Autorizaciones e incidencias |
| **Diagrama de referencia** | 01 / 03 / 05 / 07 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre la bandeja «Autorizaciones» y selecciona una solicitud pendiente o resuelta correspondiente a la historia<br>**Entonces** la pantalla muestra el solicitante, tipo de operación, ámbito, motivo, estado y las decisiones permitidas. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la persona puede resolver ese tipo de solicitud en su ámbito,<br>**Cuando** la aprueba e indica el motivo,<br>**Entonces** la solicitud muestra la aprobación, quién la registró, en qué ámbito y cuándo. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la persona puede resolver ese tipo de solicitud en su ámbito,<br>**Cuando** la rechaza e indica el motivo,<br>**Entonces** la solicitud muestra el rechazo, quién lo registró, en qué ámbito y cuándo. |
| **Criterio de aceptación 4** | **Dado que** la solicitud está fuera del alcance de la persona o la política le impide aprobar su propia solicitud,<br>**Cuando** intenta aprobarla,<br>**Entonces** el sistema no genera la aprobación y la solicitud conserva su estado anterior. |
| **Criterio de aceptación 5** | **Dado que** ya se registró una aprobación o un rechazo, pero la operación comercial aún no se ejecutó,<br>**Cuando** la persona consulta la operación y sus saldos,<br>**Entonces** la decisión por sí sola no cambia la caja, la deuda ni las existencias. |
| **Criterio de aceptación 6** | **Dado que** se intenta aprobar una solicitud que ya fue resuelta, venció o pertenece a otro ámbito<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Aprobar o rechazar una solicitud»<br>**Entonces** el sistema muestra el mensaje «La solicitud ya no está disponible para aprobar.», conserva su estado vigente y no genera una segunda autorización. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-AUT-03 · Bandeja consolidada de autorizaciones

| **Nombre Historia** | **Bandeja consolidada de autorizaciones** |
|---|---|
| **ID** | `HU-AUT-03` |
| **Tipo** | Historia de Usuario |
| **Épica** | Autorizaciones |
| **Descripción** | **Como** Organization Owner<br>**Quiero** consultar una bandeja consolidada de solicitudes<br>**Para** atender pendientes de todos mis ámbitos autorizados |
| **Prioridad** | Media |
| **Bloqueada por** | HU-AUT-01 |
| **Relacionada con** | HU-AUT-02, HU-AUT-04, HU-ORG-06 |
| **Pantalla o módulo** | Autorizaciones e incidencias |
| **Diagrama de referencia** | 01 / 03 / 05 / 07 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre la bandeja «Autorizaciones» y selecciona una solicitud pendiente o resuelta correspondiente a la historia<br>**Entonces** la pantalla muestra el solicitante, tipo de operación, ámbito, motivo, estado y las decisiones permitidas. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la persona responsable puede consultar varias sucursales y hay solicitudes de otros ámbitos,<br>**Cuando** filtra la bandeja por tipo, estado y sucursal,<br>**Entonces** cada solicitud visible muestra de dónde viene, quién es responsable y su prioridad si corresponde. Las solicitudes ajenas quedan fuera del resultado. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la persona cambió la sucursal en la que está trabajando o abrió la bandeja general,<br>**Cuando** intenta abrir una solicitud,<br>**Entonces** el sistema permite ver el detalle solo si la persona tiene permiso de consulta sobre la solicitud. Cambiar de sucursal no concede acceso adicional. |
| **Criterio de aceptación 4** | **Dado que** la persona está en la bandeja general o cambió de sucursal de trabajo,<br>**Cuando** intenta tomar una decisión sobre una solicitud,<br>**Entonces** el sistema exige autorización para resolver esa solicitud. El cambio de sucursal o de vista no concede esa facultad. |
| **Criterio de aceptación 5** | **Dado que** se intenta aprobar una solicitud que ya fue resuelta, venció o pertenece a otro ámbito<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Bandeja consolidada de autorizaciones»<br>**Entonces** el sistema muestra el mensaje «La solicitud ya no está disponible para aprobar.», conserva su estado vigente y no genera una segunda autorización. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-AUT-04 · Escalar solicitud al responsable siguiente dentro del alcance

| **Nombre Historia** | **Escalar solicitud al responsable siguiente dentro del alcance** |
|---|---|
| **ID** | `HU-AUT-04` |
| **Tipo** | Historia de Usuario |
| **Épica** | Autorizaciones |
| **Descripción** | **Como** responsable de una solicitud que supera mis facultades<br>**Quiero** derivarla a quien puede resolverla<br>**Para** que el solicitante reciba una decisión sin perder el historial |
| **Prioridad** | Media |
| **Bloqueada por** | HU-AUT-01 |
| **Relacionada con** | HU-AUT-02, HU-AUT-03, HU-COM-04, HU-DEV-02 |
| **Pantalla o módulo** | Autorizaciones e incidencias |
| **Diagrama de referencia** | 01 / 03 / 05 / 07 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre la bandeja «Autorizaciones» y selecciona una solicitud pendiente o resuelta correspondiente a la historia<br>**Entonces** la pantalla muestra el solicitante, tipo de operación, ámbito, motivo, estado y las decisiones permitidas. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la solicitud supera las facultades de la persona responsable,<br>**Cuando** esa persona la deriva según la política vigente,<br>**Entonces** el siguiente responsable autorizado de la misma organización recibe la solicitud con el historial y el motivo. La persona solicitante puede ver que el caso fue derivado. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la persona elegida carece de autoridad para resolver la solicitud o pertenece a otra organización,<br>**Cuando** el responsable intenta derivársela,<br>**Entonces** el sistema rechaza el destinatario y conserva la asignación y la decisión anteriores. |
| **Criterio de aceptación 4** | **Dado que** se intenta aprobar una solicitud que ya fue resuelta, venció o pertenece a otro ámbito<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Escalar solicitud al responsable siguiente dentro del alcance»<br>**Entonces** el sistema muestra el mensaje «La solicitud ya no está disponible para aprobar.», conserva su estado vigente y no genera una segunda autorización. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-AUT-05 · Autorizar descuento o fiado y consumir aprobación una sola vez

| **Nombre Historia** | **Autorizar descuento o fiado y consumir aprobación una sola vez** |
|---|---|
| **ID** | `HU-AUT-05` |
| **Tipo** | Historia de Usuario |
| **Épica** | Autorizaciones |
| **Descripción** | **Como** Sales Operator<br>**Quiero** consumir una autorización para un descuento o fiado específico<br>**Para** evitar reutilizar permisos entre operaciones |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-AUT-07 |
| **Relacionada con** | HU-FIA-05, HU-POS-06, HU-POS-07 |
| **Pantalla o módulo** | Autorizaciones e incidencias |
| **Diagrama de referencia** | 01 / 03 / 05 / 07 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre la bandeja «Autorizaciones» y selecciona una solicitud pendiente o resuelta correspondiente a la historia<br>**Entonces** la pantalla muestra el solicitante, tipo de operación, ámbito, motivo, estado y las decisiones permitidas. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** hay una aprobación vigente que identifica el descuento o fiado, la venta, el importe y las condiciones,<br>**Cuando** el Sales Operator confirma esa venta,<br>**Entonces** el sistema registra una sola operación autorizada y un solo uso de la aprobación. Conserva quién la pidió y quién la aprobó. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** una aprobación vigente cubre un descuento o fiado de una venta concreta,<br>**Cuando** se envían dos confirmaciones simultáneas para esa venta,<br>**Entonces** el sistema registra una sola operación autorizada y un solo uso de la aprobación. El registro identifica a quien solicitó la autorización y a quien la aprobó. |
| **Criterio de aceptación 4** | **Dado que** cambiaron el carrito, el cliente, el importe o la venta, o la aprobación ya se utilizó,<br>**Cuando** el Sales Operator intenta usar la decisión anterior,<br>**Entonces** el sistema rechaza el uso de esa aprobación y exige una nueva evaluación según la política. |
| **Criterio de aceptación 5** | **Dado que** se intenta aprobar una solicitud que ya fue resuelta, venció o pertenece a otro ámbito<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Autorizar descuento o fiado y consumir aprobación una sola vez»<br>**Entonces** el sistema muestra el mensaje «La solicitud ya no está disponible para aprobar.», conserva su estado vigente y no genera una segunda autorización. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-AUT-06 · Resolver o escalar una incidencia operativa con cierre verificable

| **Nombre Historia** | **Resolver o escalar una incidencia operativa con cierre verificable** |
|---|---|
| **ID** | `HU-AUT-06` |
| **Tipo** | Historia de Usuario |
| **Épica** | Autorizaciones |
| **Descripción** | **Como** Brand Admin<br>**Quiero** resolver incidencias con evidencia de cierre<br>**Para** asegurar seguimiento de cada excepción |
| **Prioridad** | Media |
| **Bloqueada por** | HU-AUT-04 |
| **Relacionada con** | HU-CAJ-08 |
| **Pantalla o módulo** | Autorizaciones e incidencias |
| **Diagrama de referencia** | 01 / 03 / 05 / 07 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre la bandeja «Autorizaciones» y selecciona una solicitud pendiente o resuelta correspondiente a la historia<br>**Entonces** la pantalla muestra el solicitante, tipo de operación, ámbito, motivo, estado y las decisiones permitidas. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** una incidencia de marca está asignada a un gestor que puede resolverla,<br>**Cuando** el gestor registra la decisión y su evidencia,<br>**Entonces** la persona solicitante puede consultar el estado, el motivo, quién resolvió y el efecto de la decisión dentro de su ámbito. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la decisión sobre la incidencia y sus efectos ya quedaron registrados,<br>**Cuando** el gestor reenvía la confirmación,<br>**Entonces** el sistema no duplica la decisión ni sus efectos. |
| **Criterio de aceptación 4** | **Dado que** la incidencia está fuera de la competencia del gestor,<br>**Cuando** el gestor la deriva al responsable autorizado por la política,<br>**Entonces** el caso conserva el motivo original y el historial. La derivación no ejecuta la operación restringida. |
| **Criterio de aceptación 5** | **Dado que** el usuario se encuentra en «Autorizaciones» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Resolver o escalar una incidencia operativa con cierre verificable»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 6** | **Dado que** se intenta aprobar una solicitud que ya fue resuelta, venció o pertenece a otro ámbito<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Resolver o escalar una incidencia operativa con cierre verificable»<br>**Entonces** el sistema muestra el mensaje «La solicitud ya no está disponible para aprobar.», conserva su estado vigente y no genera una segunda autorización. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-AUT-07 · Impedir uso de una autorización vencida

| **Nombre Historia** | **Impedir uso de una autorización vencida** |
|---|---|
| **ID** | `HU-AUT-07` |
| **Tipo** | Historia de Usuario |
| **Épica** | Autorizaciones |
| **Descripción** | **Como** responsable de una operación<br>**Quiero** comprobar la vigencia de su autorización al ejecutarla<br>**Para** evitar aplicar decisiones caducadas |
| **Prioridad** | Media |
| **Bloqueada por** | HU-AUT-02 |
| **Relacionada con** | HU-AUT-01, HU-AUT-05, HU-DEV-05, HU-INV-18 |
| **Pantalla o módulo** | Autorizaciones e incidencias |
| **Diagrama de referencia** | 01 / 03 / 05 / 07 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre la bandeja «Autorizaciones» y selecciona una solicitud pendiente o resuelta correspondiente a la historia<br>**Entonces** la pantalla muestra el solicitante, tipo de operación, ámbito, motivo, estado y las decisiones permitidas. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la aprobación venció o fue revocada conforme a la política,<br>**Cuando** la persona intenta ejecutar la operación vinculada,<br>**Entonces** el sistema informa que la aprobación ya no está vigente. No la consume ni realiza el cambio comercial. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la aprobación pertenece a una sucursal distinta de la que la persona tiene abierta,<br>**Cuando** intenta aplicar esa aprobación,<br>**Entonces** el sistema rechaza el uso y conserva la aprobación en su sucursal original. |
| **Criterio de aceptación 4** | **Dado que** se intenta aprobar una solicitud que ya fue resuelta, venció o pertenece a otro ámbito<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Impedir uso de una autorización vencida»<br>**Entonces** el sistema muestra el mensaje «La solicitud ya no está disponible para aprobar.», conserva su estado vigente y no genera una segunda autorización. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |


### Configuración e integraciones

Que cada sucursal configure sus medios de pago y la modalidad de emisión tributaria de su contribuyente y pueda consultar el estado verificable de los servicios habilitados.

| ID | Historia | Prioridad | Decisión abierta |
|---|---|---|---|
| HU-CFG-01 | Configurar medios de pago por sucursal | Alta | Sí |
| HU-CFG-02 | Configurar documentos de venta por sucursal | Alta | Sí |

#### HU-CFG-01 · Configurar medios de pago por sucursal

| **Nombre Historia** | **Configurar medios de pago por sucursal** |
|---|---|
| **ID** | `HU-CFG-01` |
| **Tipo** | Historia de Usuario |
| **Épica** | Configuración e integraciones |
| **Descripción** | **Como** Organization Owner<br>**Quiero** definir los medios de pago permitidos por sucursal<br>**Para** que cada venta use opciones habilitadas para ese establecimiento |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-ORG-03 |
| **Relacionada con** | HU-CFG-02, HU-ORG-09, HU-POS-04 |
| **Pantalla o módulo** | Configuración e integraciones |
| **Diagrama de referencia** | 01 / 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Configuración» y selecciona la configuración de pagos o documentos autorizada para su sucursal<br>**Entonces** la pantalla muestra los parámetros editables dentro del ámbito, su valor y el estado de guardado o restricción. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** las sucursales A y B tienen configuraciones de pago independientes,<br>**Cuando** el Organization Owner deshabilita un medio de pago en la sucursal A,<br>**Entonces** el Punto de Venta de la sucursal A deja de ofrecer ese medio. Los medios de la sucursal B se mantienen. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el medio de pago depende de un servicio externo que no está disponible,<br>**Cuando** el Sales Operator consulta los medios de pago,<br>**Entonces** el sistema indica que ese medio no está disponible. |
| **Criterio de aceptación 4** | **Dado que** el servicio externo del medio de pago no está disponible,<br>**Cuando** el Sales Operator intenta confirmar por ese medio,<br>**Entonces** el sistema indica su estado y no registra un cobro aprobado por el solo hecho de seleccionar el medio. |
| **Criterio de aceptación 5** | **Dado que** el usuario se encuentra en «Configuración» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Configurar medios de pago por sucursal»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 6** | **Dado que** se intenta guardar una configuración con un dato obligatorio vacío o una opción no permitida<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Configurar medios de pago por sucursal»<br>**Entonces** el sistema muestra el mensaje «Revisa la configuración antes de guardar.», mantiene los valores anteriores y señala el campo a corregir. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-CFG-02 · Configurar documentos de venta por sucursal

| **Nombre Historia** | **Configurar documentos de venta por sucursal** |
|---|---|
| **ID** | `HU-CFG-02` |
| **Tipo** | Historia de Usuario |
| **Épica** | Configuración e integraciones |
| **Descripción** | **Como** Organization Owner<br>**Quiero** configurar el tratamiento de documentos de venta para cada sucursal y contribuyente<br>**Para** identificar el documento esperado y conocer su estado |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-ORG-03 |
| **Relacionada con** | HU-CFG-01, HU-ORG-09 |
| **Pantalla o módulo** | Configuración e integraciones |
| **Diagrama de referencia** | 01 / 03 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el módulo «Configuración» y selecciona la configuración de pagos o documentos autorizada para su sucursal<br>**Entonces** la pantalla muestra los parámetros editables dentro del ámbito, su valor y el estado de guardado o restricción. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la sucursal tiene un contribuyente vinculado,<br>**Cuando** el Organization Owner guarda los tipos de documento y la modalidad permitida,<br>**Entonces** la configuración queda asociada a esa sucursal y a su contribuyente. La vista permite consultar el estado del servicio de emisión por separado del pago. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el emisor no confirmó la conexión o la emisión,<br>**Cuando** la persona consulta el estado documental,<br>**Entonces** el sistema muestra el estado que se puede verificar. No inventa un folio ni cambia documentos anteriores. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Configuración» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Configurar documentos de venta por sucursal»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** se intenta guardar una configuración con un dato obligatorio vacío o una opción no permitida<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Configurar documentos de venta por sucursal»<br>**Entonces** el sistema muestra el mensaje «Revisa la configuración antes de guardar.», mantiene los valores anteriores y señala el campo a corregir. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |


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

| **Nombre Historia** | **Administración autorizada de planes y cuentas del Blueprint** |
|---|---|
| **ID** | `HU-SUP-01` |
| **Tipo** | Historia de Usuario |
| **Épica** | Administración técnica y soporte |
| **Descripción** | **Como** Blueprint Owner o Blueprint Admin con delegación expresa<br>**Quiero** administrar cuentas y planes de las organizaciones clientes<br>**Para** mantener el servicio contratado sin intervenir en sus operaciones comerciales |
| **Prioridad** | Alta |
| **Bloqueada por** | — |
| **Relacionada con** | — |
| **Pantalla o módulo** | Administración y soporte del Blueprint |
| **Diagrama de referencia** | 01 / 02 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el panel «Blueprint» y su sección de soporte o administración y selecciona la incidencia, organización o recurso administrativo correspondiente a la historia<br>**Entonces** la pantalla muestra la identificación del recurso, su estado y solo las acciones técnicas habilitadas para el rol. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el Blueprint Admin identificó la cuenta y su organización vinculada,<br>**Cuando** cambia el plan o el estado de esa cuenta,<br>**Entonces** solo cambia la cuenta elegida. La bitácora muestra el valor anterior, el nuevo, quién efectuó el cambio y cuándo. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** la organización tiene operaciones comerciales registradas y su plan cambió,<br>**Cuando** el Blueprint Admin consulta el estado de la cuenta,<br>**Entonces** las ventas, las existencias y la caja mantienen sus registros. El cambio de plan no se considera un cobro sin confirmación del servicio correspondiente. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Blueprint / Soporte» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Administración autorizada de planes y cuentas del Blueprint»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** la acción de soporte solicita acceso a datos comerciales sin permiso excepcional vigente<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Administración autorizada de planes y cuentas del Blueprint»<br>**Entonces** el sistema muestra el mensaje «Acceso restringido. Solicita autorización para continuar.», mantiene la información protegida y permite gestionar la incidencia sin revelar esos datos. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-SUP-02 · Registrar y seguir incidencia de soporte

| **Nombre Historia** | **Registrar y seguir incidencia de soporte** |
|---|---|
| **ID** | `HU-SUP-02` |
| **Tipo** | Historia de Usuario |
| **Épica** | Administración técnica y soporte |
| **Descripción** | **Como** Blueprint Admin<br>**Quiero** crear y seguir tickets de soporte<br>**Para** atender incidencias de manera trazable |
| **Prioridad** | Alta |
| **Bloqueada por** | — |
| **Relacionada con** | HU-SUP-01, HU-SUP-06 |
| **Pantalla o módulo** | Administración y soporte del Blueprint |
| **Diagrama de referencia** | 01 / 02 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el panel «Blueprint» y su sección de soporte o administración y selecciona la incidencia, organización o recurso administrativo correspondiente a la historia<br>**Entonces** la pantalla muestra la identificación del recurso, su estado y solo las acciones técnicas habilitadas para el rol. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** hay una incidencia asociada a una organización,<br>**Cuando** la persona de soporte crea el ticket,<br>**Entonces** el sistema registra un identificador, quién lo creó, las fechas y el estado. El ticket no incluye datos de otros clientes. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** hay un ticket abierto vinculado a una organización,<br>**Cuando** la persona de soporte registra la decisión de cierre y su motivo,<br>**Entonces** el historial registra quién resolvió el caso, cuándo, por qué y cómo cambió su estado, sin mostrar datos de otros clientes. |
| **Criterio de aceptación 4** | **Dado que** un ticket cerrado recibió nueva evidencia,<br>**Cuando** la persona de soporte decide reabrirlo,<br>**Entonces** el sistema solo cambia el estado a abierto cuando la persona confirma la reapertura. |
| **Criterio de aceptación 5** | **Dado que** hay un ticket abierto,<br>**Cuando** la persona de soporte añade una nota,<br>**Entonces** la nota queda en el ticket y su estado sigue abierto. |
| **Criterio de aceptación 6** | **Dado que** el usuario se encuentra en «Blueprint / Soporte» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Registrar y seguir incidencia de soporte»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 7** | **Dado que** la acción de soporte solicita acceso a datos comerciales sin permiso excepcional vigente<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Registrar y seguir incidencia de soporte»<br>**Entonces** el sistema muestra el mensaje «Acceso restringido. Solicita autorización para continuar.», mantiene la información protegida y permite gestionar la incidencia sin revelar esos datos. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-SUP-03 · Acceso excepcional temporal de soporte

| **Nombre Historia** | **Acceso excepcional temporal de soporte** |
|---|---|
| **ID** | `HU-SUP-03` |
| **Tipo** | Historia de Usuario |
| **Épica** | Administración técnica y soporte |
| **Descripción** | **Como** Blueprint Support Agent<br>**Quiero** solicitar acceso excepcional temporal de soporte<br>**Para** resolver problemas con consentimiento y límites |
| **Prioridad** | Media |
| **Bloqueada por** | HU-SUP-02 |
| **Relacionada con** | HU-AUT-02, HU-SUP-08 |
| **Pantalla o módulo** | Administración y soporte del Blueprint |
| **Diagrama de referencia** | 01 / 02 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el panel «Blueprint» y su sección de soporte o administración y selecciona la incidencia, organización o recurso administrativo correspondiente a la historia<br>**Entonces** la pantalla muestra la identificación del recurso, su estado y solo las acciones técnicas habilitadas para el rol. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la incidencia justifica pedir acceso a información restringida,<br>**Cuando** el Blueprint Admin envía la solicitud,<br>**Entonces** la solicitud identifica la organización, el motivo, los recursos, las acciones y el período solicitado. El acceso sigue bloqueado mientras se decide. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el permiso está vigente y solo autoriza un recurso de la organización A,<br>**Cuando** la persona de soporte consulta ese recurso,<br>**Entonces** el sistema permite la consulta y la registra en la bitácora. |
| **Criterio de aceptación 4** | **Dado que** el permiso solo cubre un recurso de la organización A,<br>**Cuando** la persona de soporte intenta abrir datos de la organización B o usar el Punto de Venta,<br>**Entonces** el sistema deniega esas acciones. |
| **Criterio de aceptación 5** | **Dado que** el permiso excepcional venció o fue revocado,<br>**Cuando** la persona de soporte intenta acceder de nuevo, incluso con una sesión abierta,<br>**Entonces** el sistema bloquea el acceso y conserva la bitácora con la persona, la incidencia, el recurso, la acción, la fecha y el resultado. |
| **Criterio de aceptación 6** | **Dado que** la acción de soporte solicita acceso a datos comerciales sin permiso excepcional vigente<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Acceso excepcional temporal de soporte»<br>**Entonces** el sistema muestra el mensaje «Acceso restringido. Solicita autorización para continuar.», mantiene la información protegida y permite gestionar la incidencia sin revelar esos datos. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-SUP-05 · Consultar métricas de disponibilidad y alertas técnicas

| **Nombre Historia** | **Consultar métricas de disponibilidad y alertas técnicas** |
|---|---|
| **ID** | `HU-SUP-05` |
| **Tipo** | Historia de Usuario |
| **Épica** | Administración técnica y soporte |
| **Descripción** | **Como** Blueprint Admin<br>**Quiero** consultar indicadores técnicos y alertas del servicio<br>**Para** detectar incidentes y priorizar su atención |
| **Prioridad** | Media |
| **Bloqueada por** | — |
| **Relacionada con** | HU-SUP-01 |
| **Pantalla o módulo** | Administración y soporte del Blueprint |
| **Diagrama de referencia** | 01 / 02 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el panel «Blueprint» y su sección de soporte o administración y selecciona la incidencia, organización o recurso administrativo correspondiente a la historia<br>**Entonces** la pantalla muestra la identificación del recurso, su estado y solo las acciones técnicas habilitadas para el rol. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** hay mediciones de disponibilidad y alertas técnicas,<br>**Cuando** el Blueprint Admin abre el monitoreo,<br>**Entonces** cada indicador muestra de dónde viene el dato y cuándo se actualizó. Cada alerta muestra su estado y la fecha del último cambio. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** no hay un dato disponible para un indicador,<br>**Cuando** el Blueprint Admin consulta ese indicador,<br>**Entonces** el monitoreo informa que la medición no está disponible. |
| **Criterio de aceptación 4** | **Dado que** el permiso de monitoreo no cubre información comercial,<br>**Cuando** el Blueprint Admin intenta abrir ventas, clientes, saldos o fiados,<br>**Entonces** el sistema deniega el acceso a los datos fuera de su permiso. |
| **Criterio de aceptación 5** | **Dado que** la acción de soporte solicita acceso a datos comerciales sin permiso excepcional vigente<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Consultar métricas de disponibilidad y alertas técnicas»<br>**Entonces** el sistema muestra el mensaje «Acceso restringido. Solicita autorización para continuar.», mantiene la información protegida y permite gestionar la incidencia sin revelar esos datos. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-SUP-06 · Gestionar integración global o incidencia técnica

| **Nombre Historia** | **Gestionar integración global o incidencia técnica** |
|---|---|
| **ID** | `HU-SUP-06` |
| **Tipo** | Historia de Usuario |
| **Épica** | Administración técnica y soporte |
| **Descripción** | **Como** Blueprint Admin<br>**Quiero** gestionar incidencias e integraciones globales<br>**Para** mantener servicios comunes sin asumir funciones comerciales |
| **Prioridad** | Media |
| **Bloqueada por** | — |
| **Relacionada con** | HU-SUP-02, HU-SUP-05 |
| **Pantalla o módulo** | Administración y soporte del Blueprint |
| **Diagrama de referencia** | 01 / 02 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el panel «Blueprint» y su sección de soporte o administración y selecciona la incidencia, organización o recurso administrativo correspondiente a la historia<br>**Entonces** la pantalla muestra la identificación del recurso, su estado y solo las acciones técnicas habilitadas para el rol. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** un servicio general presenta una falla de conexión,<br>**Cuando** el Blueprint Admin registra la incidencia,<br>**Entonces** la ficha muestra el servicio, el entorno, el estado, quién registró la falla y cuándo. No expone información secreta ni cambia pagos, impuestos o datos legales de los comercios. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** no hay evidencia de que el servicio esté conectado,<br>**Cuando** el Blueprint Admin consulta el estado del servicio,<br>**Entonces** la blueprint muestra la indisponibilidad observada y no afirma que exista una conexión o certificación sin respaldo. |
| **Criterio de aceptación 4** | **Dado que** la acción de soporte solicita acceso a datos comerciales sin permiso excepcional vigente<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Gestionar integración global o incidencia técnica»<br>**Entonces** el sistema muestra el mensaje «Acceso restringido. Solicita autorización para continuar.», mantiene la información protegida y permite gestionar la incidencia sin revelar esos datos. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-SUP-07 · Gestión administrativa de usuario global sin acceso comercial

| **Nombre Historia** | **Gestión administrativa de usuario global sin acceso comercial** |
|---|---|
| **ID** | `HU-SUP-07` |
| **Tipo** | Historia de Usuario |
| **Épica** | Administración técnica y soporte |
| **Descripción** | **Como** Blueprint Admin<br>**Quiero** administrar cuentas globales sin asumir roles comerciales<br>**Para** gestionar usuarios del servicio con separación de funciones |
| **Prioridad** | Alta |
| **Bloqueada por** | — |
| **Relacionada con** | HU-SUP-01, HU-USR-11 |
| **Pantalla o módulo** | Administración y soporte del Blueprint |
| **Diagrama de referencia** | 01 / 02 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el panel «Blueprint» y su sección de soporte o administración y selecciona la incidencia, organización o recurso administrativo correspondiente a la historia<br>**Entonces** la pantalla muestra la identificación del recurso, su estado y solo las acciones técnicas habilitadas para el rol. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** la cuenta global tiene registros de auditoría,<br>**Cuando** el Blueprint Admin cambia el estado de la cuenta o le asigna un rol permitido,<br>**Entonces** la blueprint registra el cambio y conserva la bitácora de la persona afectada. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** el operador terminó una gestión de cuenta global y carece de un permiso comercial independiente,<br>**Cuando** intenta vender, editar existencias o consultar transacciones de un cliente,<br>**Entonces** el sistema deniega el acceso comercial. |
| **Criterio de aceptación 4** | **Dado que** la acción de soporte solicita acceso a datos comerciales sin permiso excepcional vigente<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Gestión administrativa de usuario global sin acceso comercial»<br>**Entonces** el sistema muestra el mensaje «Acceso restringido. Solicita autorización para continuar.», mantiene la información protegida y permite gestionar la incidencia sin revelar esos datos. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

#### HU-SUP-08 · Atender soporte por metadatos cuando no hay acceso excepcional

| **Nombre Historia** | **Atender soporte por metadatos cuando no hay acceso excepcional** |
|---|---|
| **ID** | `HU-SUP-08` |
| **Tipo** | Historia de Usuario |
| **Épica** | Administración técnica y soporte |
| **Descripción** | **Como** Blueprint Admin<br>**Quiero** consultar metadatos de soporte sin acceso excepcional<br>**Para** diagnosticar incidencias respetando datos comerciales |
| **Prioridad** | Media |
| **Bloqueada por** | HU-SUP-02 |
| **Relacionada con** | HU-SUP-03 |
| **Pantalla o módulo** | Administración y soporte del Blueprint |
| **Diagrama de referencia** | 01 / 02 |
| **Criterio de aceptación 1** | **Dado que** el usuario dispone de una asignación vigente y accede con un perfil autorizado para esta función<br>**Cuando** abre el panel «Blueprint» y su sección de soporte o administración y selecciona la incidencia, organización o recurso administrativo correspondiente a la historia<br>**Entonces** la pantalla muestra la identificación del recurso, su estado y solo las acciones técnicas habilitadas para el rol. Las opciones que no le correspondan no deben permitir confirmar cambios. |
| **Criterio de aceptación 2** | **Dado que** el ticket no tiene una autorización excepcional de acceso,<br>**Cuando** la persona de soporte revisa la incidencia y responde usando los datos técnicos que sí puede consultar,<br>**Entonces** el sistema vincula el diagnóstico al ticket con la persona y la fecha, sin abrir recursos comerciales. En el prototipo, el resultado debe poder reconocerse en pantalla mediante el dato actualizado, el estado correspondiente o un mensaje de confirmación o error. |
| **Criterio de aceptación 3** | **Dado que** soporte solicitó ampliar el acceso o cambió el estado del ticket, pero no recibió permiso adicional,<br>**Cuando** la persona intenta abrir información restringida,<br>**Entonces** el sistema deniega el acceso e informa la restricción. Ni la solicitud ni el cambio de estado conceden permiso. |
| **Criterio de aceptación 4** | **Dado que** el usuario se encuentra en «Blueprint / Soporte» y la operación solicitada contiene un dato obligatorio incompleto o excede un permiso de su ámbito<br>**Cuando** intenta confirmar o guardar la operación «Atender soporte por metadatos cuando no hay acceso excepcional»<br>**Entonces** el prototipo indica qué dato falta o qué autorización no está disponible, conserva la información previa necesaria para corregir y no muestra una confirmación de operación completada. El resultado se representa sin ejecutar cambios reales. |
| **Criterio de aceptación 5** | **Dado que** la acción de soporte solicita acceso a datos comerciales sin permiso excepcional vigente<br>**Cuando** el usuario presiona «Guardar», «Confirmar» o la acción principal de «Atender soporte por metadatos cuando no hay acceso excepcional»<br>**Entonces** el sistema muestra el mensaje «Acceso restringido. Solicita autorización para continuar.», mantiene la información protegida y permite gestionar la incidencia sin revelar esos datos. En Figma este escenario se representa como estado de error, sin alterar datos reales. |
| **Validación en la etapa actual** | Prototipo clicable en Figma con datos simulados. Los cambios reales, persistencia, pagos, autenticación y demás integraciones mencionadas por la historia pertenecen a una etapa futura; comprobar solo pantallas, estados y transiciones. |

### Historias funcionales complementarias — v5.0

Estas historias se agregan para describir funciones de interfaz y estados de validación que la documentación anterior no desarrollaba con suficiente detalle.

#### HU-ACC-12 · Mostrar validaciones y estados de formulario

| **Nombre Historia** | **Mostrar validaciones y estados de formulario** |
|---|---|
| **ID** | `HU-ACC-12` |
| **Tipo** | Historia de Usuario |
| **Épica** | Acceso, identidad y contextos |
| **Descripción** | **Como** persona que completa formularios del blueprint<br>**Quiero** identificar los campos incorrectos y corregirlos sin perder el trabajo<br>**Para** enviar información válida y comprender los errores |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-ACC-08 |
| **Relacionada con** | HU-ACC-07, HU-ORG-01 |
| **Diagrama de referencia** | 00 |
| **Criterio de aceptación 1** | **Dado que** la persona deja vacío un campo marcado como obligatorio<br>**Cuando** presiona el botón de confirmación<br>**Entonces** el formulario identifica el campo, muestra «Completa este campo» y no avanza a la confirmación. |
| **Criterio de aceptación 2** | **Dado que** el usuario ingresa un correo electrónico con formato incorrecto<br>**Cuando** abandona el campo o presiona confirmar<br>**Entonces** la pantalla muestra «Ingresa un correo electrónico válido» junto al campo, conservando los demás datos. |
| **Criterio de aceptación 3** | **Dado que** una operación contiene varios campos con errores<br>**Cuando** presiona «Guardar»<br>**Entonces** se indica cada campo a corregir y se mantiene el formulario con la información ya ingresada. |
| **Criterio de aceptación 4** | **Dado que** el usuario corrige los errores señalados<br>**Cuando** vuelve a confirmar el formulario<br>**Entonces** desaparecen las alertas corregidas y se muestra un estado de éxito simulado cuando los datos son válidos. |
| **Validación en la etapa actual** | Representar en Figma las pantallas, mensajes de error, estados y enlaces descritos con información simulada. La implementación funcional real queda fuera de esta fase. |

#### HU-USR-12 · Buscar y filtrar trabajadores

| **Nombre Historia** | **Buscar y filtrar trabajadores** |
|---|---|
| **ID** | `HU-USR-12` |
| **Tipo** | Historia de Usuario |
| **Épica** | Equipo, roles y asignaciones |
| **Descripción** | **Como** Organization Staff Manager o Branch Admin autorizado<br>**Quiero** buscar trabajadores por nombre, perfil y sucursal<br>**Para** encontrar rápidamente a las personas bajo mi responsabilidad |
| **Prioridad** | Media |
| **Bloqueada por** | HU-USR-01 |
| **Relacionada con** | HU-USR-03 |
| **Diagrama de referencia** | 03 / 07 |
| **Criterio de aceptación 1** | **Dado que** el listado contiene trabajadores de distintas sucursales dentro del ámbito autorizado<br>**Cuando** escribe un nombre en el buscador<br>**Entonces** la tabla muestra solo las coincidencias dentro del ámbito y mantiene visibles los filtros aplicados. |
| **Criterio de aceptación 2** | **Dado que** la búsqueda no devuelve trabajadores<br>**Cuando** escribe el término y confirma la consulta<br>**Entonces** se muestra «No se encontraron trabajadores» y una opción «Limpiar filtros». |
| **Criterio de aceptación 3** | **Dado que** la persona selecciona un filtro de rol y sucursal<br>**Cuando** presiona «Aplicar filtros»<br>**Entonces** el listado identifica los filtros activos y excluye las personas de sucursales no autorizadas. |
| **Criterio de aceptación 4** | **Dado que** el usuario borra la búsqueda y los filtros<br>**Cuando** presiona «Limpiar filtros»<br>**Entonces** la tabla vuelve al listado de trabajadores permitidos sin modificar sus asignaciones. |
| **Validación en la etapa actual** | Representar en Figma las pantallas, mensajes de error, estados y enlaces descritos con información simulada. La implementación funcional real queda fuera de esta fase. |

#### HU-INV-19 · Editar información de producto con validaciones

| **Nombre Historia** | **Editar información de producto con validaciones** |
|---|---|
| **ID** | `HU-INV-19` |
| **Tipo** | Historia de Usuario |
| **Épica** | Catálogo, inventario y traslados |
| **Descripción** | **Como** Brand Editor o Inventory Operator con permiso de edición específico<br>**Quiero** actualizar el nombre, descripción y código de un producto sin modificar stock<br>**Para** mantener información comercial correcta |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-INV-03 |
| **Relacionada con** | HU-INV-02, HU-INV-01 |
| **Diagrama de referencia** | 10 |
| **Criterio de aceptación 1** | **Dado que** un usuario autorizado abre la ficha de un producto existente<br>**Cuando** selecciona «Editar producto»<br>**Entonces** ve los campos editables precargados y la acción «Guardar cambios». |
| **Criterio de aceptación 2** | **Dado que** el usuario borra el nombre obligatorio<br>**Cuando** presiona «Guardar cambios»<br>**Entonces** se muestra «El nombre del producto es obligatorio» y se mantiene el formulario sin guardar. |
| **Criterio de aceptación 3** | **Dado que** el usuario escribe un código que ya está asociado a otro producto<br>**Cuando** presiona «Guardar cambios»<br>**Entonces** se muestra «Este código ya pertenece a otro producto» y se conserva el código anterior. |
| **Criterio de aceptación 4** | **Dado que** el usuario cambia una descripción válida<br>**Cuando** presiona «Guardar cambios»<br>**Entonces** aparece «Producto actualizado» en la demostración; no cambian automáticamente las existencias ni los precios que no tenía permiso de editar. |
| **Validación en la etapa actual** | Representar en Figma las pantallas, mensajes de error, estados y enlaces descritos con información simulada. La implementación funcional real queda fuera de esta fase. |

#### HU-INV-20 · Filtrar movimientos y consultar historial de stock

| **Nombre Historia** | **Filtrar movimientos y consultar historial de stock** |
|---|---|
| **ID** | `HU-INV-20` |
| **Tipo** | Historia de Usuario |
| **Épica** | Catálogo, inventario y traslados |
| **Descripción** | **Como** Inventory Operator autorizado<br>**Quiero** buscar movimientos por fecha, tipo, producto y ubicación<br>**Para** identificar por qué cambiaron las existencias |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-INV-01 |
| **Relacionada con** | HU-INV-05, HU-INV-18 |
| **Diagrama de referencia** | 10 |
| **Criterio de aceptación 1** | **Dado que** la sucursal tiene ingresos, salidas, mermas y ajustes de inventario<br>**Cuando** abre «Historial de movimientos»<br>**Entonces** la tabla muestra fecha, tipo, producto, cantidad, ubicación y responsable. |
| **Criterio de aceptación 2** | **Dado que** el usuario elige un rango de fechas y el tipo «Ajuste»<br>**Cuando** aplica los filtros<br>**Entonces** solo aparecen los movimientos autorizados que cumplen ambos criterios. |
| **Criterio de aceptación 3** | **Dado que** el usuario selecciona un rango donde no existen movimientos<br>**Cuando** aplica el filtro<br>**Entonces** se muestra «No hay movimientos para estos filtros» y una acción «Limpiar filtros». |
| **Criterio de aceptación 4** | **Dado que** el usuario intenta abrir un movimiento de otra bodega sin permiso<br>**Cuando** abre la referencia desde un enlace directo<br>**Entonces** se muestra «No tienes acceso a este movimiento» y no se exponen sus datos. |
| **Validación en la etapa actual** | Representar en Figma las pantallas, mensajes de error, estados y enlaces descritos con información simulada. La implementación funcional real queda fuera de esta fase. |

#### HU-POS-16 · Editar y quitar productos del carrito

| **Nombre Historia** | **Editar y quitar productos del carrito** |
|---|---|
| **ID** | `HU-POS-16` |
| **Tipo** | Historia de Usuario |
| **Épica** | Punto de venta y cobros |
| **Descripción** | **Como** Sales Operator autorizado<br>**Quiero** corregir cantidades y eliminar líneas antes de cobrar<br>**Para** preparar una venta sin productos ni importes incorrectos |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-POS-02 |
| **Relacionada con** | HU-POS-09 |
| **Diagrama de referencia** | 09 |
| **Criterio de aceptación 1** | **Dado que** el carrito contiene dos unidades de un producto<br>**Cuando** reduce la cantidad a una unidad<br>**Entonces** el carrito muestra una unidad y recalcula su subtotal y total sin descontar inventario. |
| **Criterio de aceptación 2** | **Dado que** el cajero identifica un producto agregado por error<br>**Cuando** presiona «Quitar» en esa línea<br>**Entonces** el producto desaparece del carrito y el total se recalcula sin registrar venta. |
| **Criterio de aceptación 3** | **Dado que** el cajero intenta introducir una cantidad negativa<br>**Cuando** confirma el cambio de cantidad<br>**Entonces** aparece «Ingresa una cantidad válida» y se conserva la cantidad anterior. |
| **Criterio de aceptación 4** | **Dado que** el cajero elimina el último producto del carrito<br>**Cuando** consulta el área de pago<br>**Entonces** se muestra «Tu carrito está vacío» y el botón de cobro no permite completar una venta. |
| **Validación en la etapa actual** | Representar en Figma las pantallas, mensajes de error, estados y enlaces descritos con información simulada. La implementación funcional real queda fuera de esta fase. |

#### HU-POS-17 · Suspender y recuperar una venta en preparación

| **Nombre Historia** | **Suspender y recuperar una venta en preparación** |
|---|---|
| **ID** | `HU-POS-17` |
| **Tipo** | Historia de Usuario |
| **Épica** | Punto de venta y cobros |
| **Descripción** | **Como** Sales Operator autorizado<br>**Quiero** guardar temporalmente un carrito y recuperarlo dentro de mi caja y turno<br>**Para** atender interrupciones sin registrar cobros o ventas anticipadas |
| **Prioridad** | Media |
| **Bloqueada por** | HU-POS-02 |
| **Relacionada con** | HU-POS-09, HU-CAJ-01 |
| **Diagrama de referencia** | 09 |
| **Criterio de aceptación 1** | **Dado que** el cajero tiene un carrito no cobrado<br>**Cuando** presiona «Suspender venta»<br>**Entonces** se muestra «Venta suspendida» con una referencia temporal y no se registra un cobro ni una salida de stock. |
| **Criterio de aceptación 2** | **Dado que** hay un carrito suspendido perteneciente al turno activo<br>**Cuando** selecciona «Ventas suspendidas» y elige la referencia<br>**Entonces** recupera los productos y cantidades en el POS y se valida nuevamente la disponibilidad. |
| **Criterio de aceptación 3** | **Dado que** el producto cambió de precio o ya no tiene stock suficiente<br>**Cuando** intenta recuperar el carrito<br>**Entonces** se muestra «Revisa los cambios de precio o stock antes de continuar» y no se habilita el cobro hasta corregir. |
| **Criterio de aceptación 4** | **Dado que** el cajero intenta recuperar un carrito de otra caja o usuario sin permiso<br>**Cuando** selecciona su referencia<br>**Entonces** se muestra «No tienes acceso a esta venta suspendida» y no se muestran los detalles ajenos. |
| **Validación en la etapa actual** | Representar en Figma las pantallas, mensajes de error, estados y enlaces descritos con información simulada. La implementación funcional real queda fuera de esta fase. |

#### HU-COM-09 · Buscar y filtrar proveedores y órdenes

| **Nombre Historia** | **Buscar y filtrar proveedores y órdenes** |
|---|---|
| **ID** | `HU-COM-09` |
| **Tipo** | Historia de Usuario |
| **Épica** | Proveedores, compras y recepción |
| **Descripción** | **Como** Purchasing Operator autorizado<br>**Quiero** encontrar proveedores y órdenes por nombre, estado o período<br>**Para** gestionar compras sin revisar listas completas |
| **Prioridad** | Media |
| **Bloqueada por** | HU-COM-01 |
| **Relacionada con** | HU-COM-03, HU-COM-07 |
| **Diagrama de referencia** | 11 |
| **Criterio de aceptación 1** | **Dado que** el usuario abre el listado de proveedores<br>**Cuando** escribe el nombre parcial de uno registrado<br>**Entonces** la tabla muestra coincidencias autorizadas y permite abrir su ficha. |
| **Criterio de aceptación 2** | **Dado que** el usuario elige el filtro de órdenes «Pendientes»<br>**Cuando** presiona «Aplicar»<br>**Entonces** la tabla muestra únicamente órdenes pendientes de sus sucursales autorizadas. |
| **Criterio de aceptación 3** | **Dado que** no existen órdenes en el período filtrado<br>**Cuando** aplica el período<br>**Entonces** se muestra «No hay órdenes para los filtros seleccionados» y se ofrece «Limpiar filtros». |
| **Criterio de aceptación 4** | **Dado que** el usuario intenta abrir una orden ajena<br>**Cuando** selecciona un enlace directo<br>**Entonces** se muestra «No tienes permiso para ver esta orden» sin mostrar sus productos ni importes. |
| **Validación en la etapa actual** | Representar en Figma las pantallas, mensajes de error, estados y enlaces descritos con información simulada. La implementación funcional real queda fuera de esta fase. |

#### HU-FIA-07 · Buscar clientes y validar sus datos

| **Nombre Historia** | **Buscar clientes y validar sus datos** |
|---|---|
| **ID** | `HU-FIA-07` |
| **Tipo** | Historia de Usuario |
| **Épica** | Clientes y fiados |
| **Descripción** | **Como** Customer Service Operator con permiso de consulta o edición de clientes<br>**Quiero** buscar clientes y detectar datos incompletos al registrar o actualizar su ficha<br>**Para** evitar duplicados y responder consultas correctamente |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-FIA-01 |
| **Relacionada con** | HU-OPS-03 |
| **Diagrama de referencia** | 13 |
| **Criterio de aceptación 1** | **Dado que** un usuario autorizado abre «Clientes»<br>**Cuando** escribe nombre o identificador en la búsqueda<br>**Entonces** se muestran solo las coincidencias del ámbito permitido y un acceso a la ficha. |
| **Criterio de aceptación 2** | **Dado que** no existen clientes coincidentes<br>**Cuando** ejecuta una búsqueda<br>**Entonces** se muestra «No se encontraron clientes» y una opción para limpiar el filtro. |
| **Criterio de aceptación 3** | **Dado que** el usuario con permiso de edición intenta guardar una ficha sin nombre obligatorio<br>**Cuando** presiona «Guardar cliente»<br>**Entonces** se muestra «Completa los datos obligatorios del cliente» y se señalan los campos incompletos. |
| **Criterio de aceptación 4** | **Dado que** el usuario no tiene permiso de edición<br>**Cuando** intenta abrir «Editar cliente»<br>**Entonces** la interfaz muestra «No tienes permiso para editar clientes» y mantiene disponible la consulta. |
| **Validación en la etapa actual** | Representar en Figma las pantallas, mensajes de error, estados y enlaces descritos con información simulada. La implementación funcional real queda fuera de esta fase. |

#### HU-REP-07 · Mostrar reportes vacíos y errores de filtros

| **Nombre Historia** | **Mostrar reportes vacíos y errores de filtros** |
|---|---|
| **ID** | `HU-REP-07` |
| **Tipo** | Historia de Usuario |
| **Épica** | Reportes y estadísticas |
| **Descripción** | **Como** Brand Viewer o administrador con permiso de reportes<br>**Quiero** distinguir períodos sin información de filtros incorrectos<br>**Para** interpretar los reportes sin confundir ausencia de datos con fallas |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-REP-01 |
| **Relacionada con** | HU-REP-02, HU-REP-03 |
| **Diagrama de referencia** | 04 / 05 / 07 |
| **Criterio de aceptación 1** | **Dado que** el usuario elige una sucursal sin operaciones en el rango seleccionado<br>**Cuando** presiona «Aplicar filtros»<br>**Entonces** la pantalla muestra «No hay datos para el período seleccionado» y conserva la sucursal y el período. |
| **Criterio de aceptación 2** | **Dado que** la fecha inicial del filtro es posterior a la final<br>**Cuando** presiona «Aplicar filtros»<br>**Entonces** se muestra «La fecha de inicio no puede ser posterior a la fecha de término» y no se presentan resultados inválidos. |
| **Criterio de aceptación 3** | **Dado que** el usuario solicita un reporte de otra organización no autorizada<br>**Cuando** intenta abrirlo desde un enlace<br>**Entonces** se muestra «No tienes permiso para consultar este reporte» sin revelar cifras. |
| **Criterio de aceptación 4** | **Dado que** el usuario cambia a un período con operaciones autorizadas<br>**Cuando** presiona «Aplicar filtros»<br>**Entonces** se muestran los indicadores y se elimina el estado vacío anterior. |
| **Validación en la etapa actual** | Representar en Figma las pantallas, mensajes de error, estados y enlaces descritos con información simulada. La implementación funcional real queda fuera de esta fase. |

#### HU-AUT-08 · Mostrar notificaciones y resultados de solicitudes

| **Nombre Historia** | **Mostrar notificaciones y resultados de solicitudes** |
|---|---|
| **ID** | `HU-AUT-08` |
| **Tipo** | Historia de Usuario |
| **Épica** | Autorizaciones |
| **Descripción** | **Como** usuario que envía o recibe autorizaciones operativas<br>**Quiero** consultar si una solicitud está pendiente, aprobada, rechazada o necesita corrección<br>**Para** saber cómo continuar sin repetir operaciones |
| **Prioridad** | Alta |
| **Bloqueada por** | HU-AUT-01 |
| **Relacionada con** | HU-AUT-02, HU-AUT-03 |
| **Diagrama de referencia** | 07 / 12 |
| **Criterio de aceptación 1** | **Dado que** el usuario envía una solicitud válida de ajuste o descuento<br>**Cuando** presiona «Enviar a aprobación»<br>**Entonces** aparece «Solicitud enviada» y la solicitud figura «Pendiente» con su identificador. |
| **Criterio de aceptación 2** | **Dado que** un responsable autorizado rechaza la solicitud<br>**Cuando** el solicitante abre sus notificaciones<br>**Entonces** ve el estado «Rechazada», el motivo disponible y la opción de corregir o crear una nueva solicitud si procede. |
| **Criterio de aceptación 3** | **Dado que** el responsable aprueba una solicitud vigente<br>**Cuando** el solicitante abre el detalle<br>**Entonces** ve «Aprobada», la persona que decidió y la acción siguiente permitida sin ejecutar automáticamente la operación. |
| **Criterio de aceptación 4** | **Dado que** el usuario entra sin solicitudes ni notificaciones<br>**Cuando** abre la bandeja<br>**Entonces** se muestra «No tienes notificaciones pendientes» y no aparecen solicitudes de otros ámbitos. |
| **Validación en la etapa actual** | Representar en Figma las pantallas, mensajes de error, estados y enlaces descritos con información simulada. La implementación funcional real queda fuera de esta fase. |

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

- **v5.0 — 22 de diciembre de 2026.** Eliminación de los títulos de cada criterio, ampliación de estados de error con mensajes verificables, escenarios detallados de inicio de sesión, y diez nuevas historias funcionales. No se incorporan estimaciones; la política de bloqueo por intentos fallidos queda explícitamente pendiente de decisión.



- **v4.3 — 22 de diciembre de 2026.** Reemplazo de criterios genéricos de navegación por escenarios concretos por módulo y ámbito: punto de entrada, opción elegida, datos que aparecen y restricción de permisos.

- **v4.2 — 22 de diciembre de 2026.** Corrección de redacción y consistencia de los 700 criterios tabulares; se explicita la ruta visible y el estado verificable en el prototipo sin afirmar funcionalidad productiva.

- **v4.1 — 22 de diciembre de 2026.** Reescritura de las 134 fichas al formato tabular solicitado (Como/Quiero/Para, dependencias, criterios Dado/Cuando/Entonces, acceso por pantalla, visibilidad del resultado y casos restrictivos). Sin estimación. Se preservan todos los escenarios originales y se agrega explicitación de su observación en prototipo Figma.

- **v4.0 — 22 de diciembre de 2026.** Normalización de roles para Blueprint → Organización → Marca → Sucursal, conservación de Brand Owner, perfiles operativos de almacenes, distinción explícita Figma/implementación, dieciocho historias complementarias, trazabilidad por 14 diagramas macro y plan de siete sprints visuales. Los criterios de aceptación técnicos originales permanecen como expectativas futuras.



- **v3.3 — 17 de diciembre de 2026.** Se renombran las prioridades Must/Should/Could a Alta/Media/Baja sin cambiar la asignación de ninguna historia ni el alcance del backlog.
- **v3.2 — 17 de diciembre de 2026.** Revisión de dependencias de las 125 historias, alcance de producción, criterios ambiguos y requisitos transversales. Se separan cajas y bodegas a partir de HU-ORG-08 y se conserva el viaje de origen en ambas. El backlog queda en 144 historias.
- **v3.1 — 17 de diciembre de 2026.** Reestructuración Scrum: Product Goal, personas, glosario, decisiones agrupadas, requisitos no funcionales, Definition of Ready y Done, cortes verticales y planificación sin estimación. Se retiraron las referencias a nodos y páginas de diagramas; cada historia declara bloqueos y relaciones mediante IDs; la trazabilidad con viajes quedó al final. Sin cambios de alcance ni de criterios de negocio.
- **v3.0 — 17 de diciembre de 2026.** 125 historias de producto en formato «Como, quiero, para», criterios «Dado, cuando, entonces», regla transversal y pruebas de integración.
- **v2.1 — 17 de diciembre de 2026.** Redacción orientada al producto completo.
- **v2.0 — 17 de diciembre de 2026.** Product Backlog refinado inicial desde los viajes de usuario.

## Fuentes

- Reporte de Almacenes (última versión PDF accesible en el contexto: v11; posteriores cambios informados por el usuario).
- Reglas de negocio del blueprint (PDF accesible; RN-USR-09 es una propuesta incorporada en conversación).
- Diagramas ajustados de 14 páginas recibidos el 22-12-2026 (archivo compartido en esta conversación; pendiente de sincronizar en GitHub). El archivo del repositorio `diagramas/DiagramasActualizados.drawio` sigue siendo la versión histórica de ocho páginas.
- [Plan de sprints de prototipado](PLAN_COMPLETO_SPRINTS_BLUEPRINT.md).
- [Scrum Guide 2020](https://scrumguides.org/scrum-guide.html).

**Nota de revisión:** los criterios de aceptación existentes que mencionan sistemas reales siguen describiendo el comportamiento esperado del producto futuro y no son pruebas implementadas en Figma.
