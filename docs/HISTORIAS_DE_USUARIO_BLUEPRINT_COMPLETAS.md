# Historias de usuario — Blueprint de Almacenes

> **Product Backlog de producto · versión 3.0.** Las 125 historias describen el comportamiento esperado de Blueprint de Almacenes.

## Objetivo de producto propuesto

Que un almacén de barrio en Chile pueda registrar sus ventas, cobros y movimientos de inventario desde un mismo lugar, cuadrar su caja y conocer sus existencias y deudas por sucursal. Los responsables pueden supervisar los negocios asignados y resolver excepciones con trazabilidad.

## Cómo leer y utilizar este documento

- Cada historia se escribe como «Como [usuario], quiero [capacidad], para [beneficio]».
- Los criterios usan **DADO** para la condición inicial, **CUANDO** para la acción y **ENTONCES** para el resultado que se puede comprobar. Los casos de rechazo, límites y reintentos usan el mismo formato. Los montos y saldos de los ejemplos son datos de prueba.
- La investigación define roles, alcance y capacidades. Sus marcas **✓** y **C** indican operación dentro del ámbito y solo consulta, respectivamente. **L** exige una condición definida y vigente para la acción. Un guion excluye esa función del rol. Los diagramas aportan secuencia y alternativas. Las historias usan ambas fuentes como referencia del producto.
- El Product Backlog es ordenado y evoluciona con el refinamiento. El Product Owner valida el objetivo y el orden propuestos. Los Developers dimensionan los ítems e identifican cuáles pueden completarse dentro de un Sprint. El formato de historia y los criterios por ítem son prácticas complementarias. La Definition of Done establece las condiciones de calidad del Incremento. [Guía Scrum](https://scrumguides.org/scrum-guide.html#product-backlog) · [Formato de historias en Scrum.org](https://www.scrum.org/resources/blog/user-story-format) · [Definition of Done y criterios de aceptación en Scrum.org](https://www.scrum.org/resources/blog/what-difference-between-definition-done-and-acceptance-criteria)
- Para cada tarjeta, se aplican el alcance vigente de la persona, la trazabilidad apropiada a la operación y la protección ante reintentos. Una confirmación repetida de la misma operación se comprueba revisando los saldos y los registros resultantes. Los importes monetarios de los escenarios están en CLP.

## Orden propuesto del Product Backlog

El orden es una propuesta basada en dependencias y valor operativo. Los grupos orientan la conversación con el equipo. Dentro de cada grupo se seleccionan y dimensionan los ítems según la capacidad y el objetivo del Sprint.

| Orden | Resultado verificable | Historias que abren el trabajo |
|---|---|---|
| 1 | Una persona autenticada entra al espacio de trabajo permitido y queda fuera del ámbito ajeno, incluso por acceso directo. | `HU-ACC-08` → `HU-ACC-01/02/03/04`, con `HU-USR-02/10` para validar asignación y revocación. |
| 2 | Un Propietario registra el contribuyente y abre una sucursal con su identidad legal y catálogo inicial. | `HU-ORG-04/03` → `HU-INV-01/03` y configuración de cajas en `HU-ORG-08`. |
| 3 | Un Cajero abre un turno, cobra una venta en efectivo y puede cuadrar el dinero con la venta y la salida de stock. | `HU-CAJ-01` → `HU-POS-01/02/03` → `HU-CAJ-04/05`, con `PRUEBA-TRV-01`. |
| 4 | El comercio puede reponer existencias y rastrear recepciones, diferencias y ajustes. | `HU-COM-03/04/05/06`, `HU-INV-06/18` y `HU-INV-10/11/12`, con `PRUEBA-TRV-02/03`. |
| 5 | La venta puede confirmarse por otros medios, acreditar deuda cuando corresponda y dar seguimiento al documento. | `HU-POS-04/05/07/10/15`, `HU-CAJ-08`, `HU-FIA-02/03` y `HU-CFG-01/02`, con `PRUEBA-TRV-04`. |
| 6 | Los responsables pueden resolver excepciones, corregir ventas, consultar resultados y dar soporte con alcance controlado. | `HU-AUT-05`, `HU-CAJ-10/11`, `HU-DEV-02/03/04/05`, `HU-REP-02/03` y `HU-SUP-03`, con `PRUEBA-TRV-05/06`. |

### Decisiones de producto abiertas

| Decisión | Historias relacionadas | Qué debe quedar definido |
|---|---|---|
| Sesión y operaciones pendientes | `HU-ACC-04/05/09/10/11` | Vigencia y revocación de sesiones, auditoría de denegaciones y conservación de borradores al salir o cambiar de función. |
| Acceso limitado | `HU-ORG-04/11/12/13`, `HU-REP-02/03`, `HU-USR-03` | Para cada facultad `L`, entidad, acciones, autoridad que la concede y revoca, vigencia y alcance. La consulta y la escritura se prueban por separado. |
| Catálogo, compras y traslado | `HU-INV-03/10/12/18`, `HU-COM-04/06` | Fuente externa del catálogo, tratamiento de reservas, diferencias y pérdidas, y responsable de ajustar o cerrar pendientes. Para compras, límites y destinatarios del escalamiento. |
| Medios de pago e incidentes | `HU-POS-04/05`, `HU-CAJ-08`, `HU-CFG-01` | Evidencia válida de aprobación por medio, responsable de la conciliación y tratamiento de un pago parcial o incierto al cancelar o reintentar. |
| Apertura, arqueo y cierre | `HU-CAJ-01/05/09/10/11` | En qué condiciones se exige autorización, cómo se entrega un turno con incidencias y cómo se resuelven diferencias. |
| Fiados, descuentos y devoluciones | `HU-FIA-05`, `HU-POS-06/07`, `HU-AUT-05/07`, `HU-DEV-02/04/05/07` | Límites y aprobadores, vigencia de la decisión, elegibilidad para anulación o devolución y tratamiento del reintegro según el medio. |
| Documentos de venta | `HU-POS-10/15`, `HU-CFG-02`, `HU-DEV-03/05` | Modalidad de emisión por contribuyente, evidencia de emisión, seguimiento de fallos y tratamiento de correcciones aplicables. El informe analiza alternativas en pp. 7–8. |
| Soporte excepcional | `HU-SUP-03/08` | Aprobador, acciones permitidas, duración máxima y revocación. El acceso a recursos fuera del permiso se puede verificar con la misma incidencia. |

### Correcciones de alcance sustentadas en la investigación

- **POS del Supervisor.** El Supervisor puede registrar ventas en una de sus cajas asignadas con un turno habilitado. Su identidad y función quedan registradas en la venta. Informe pp. 12 y 14, diagramas 04 y 05.
- **Edición de sucursales.** El Administrador General puede administrar las sucursales de las marcas asignadas. Administrar la marca como entidad y administrar datos tributarios tienen acceso limitado. [Historia HU-ORG-05](#hu-org-05--editar-y-consultar-marca-o-sucursal) · Informe pp. 11 y 13.
- **Consulta y acceso limitado.** Cajero y Supervisor pueden consultar su calendario. Consolidar una marca como Administrador de Sucursal o una organización como Administrador General requiere definir y conceder la condición correspondiente. Informe pp. 14–15.
- **Inicio por identidad.** Una persona autenticada puede elegir entre las funciones y ámbitos que tiene asignados. Su destino inicial depende de la combinación vigente. Informe pp. 11–15 y 20, diagrama 00.

## Índice de historias

| Área | Historias |
|---|---:|
| [Acceso, identidad y contextos](#acceso-identidad-y-contextos) | 11 |
| [Organización, marcas y sucursales](#organización-marcas-y-sucursales) | 13 |
| [Equipo, roles y asignaciones](#equipo-roles-y-asignaciones) | 11 |
| [Catálogo, inventario y traslados](#catálogo-inventario-y-traslados) | 18 |
| [Proveedores, compras y recepción](#proveedores-compras-y-recepción) | 8 |
| [Punto de venta y cobros](#punto-de-venta-y-cobros) | 15 |
| [Devoluciones y anulaciones](#devoluciones-y-anulaciones) | 7 |
| [Caja y turnos](#caja-y-turnos) | 11 |
| [Clientes y fiados](#clientes-y-fiados) | 6 |
| [Reportes y estadísticas](#reportes-y-estadísticas) | 6 |
| [Calendario y actividades](#calendario-y-actividades) | 3 |
| [Autorizaciones](#autorizaciones) | 7 |
| [Configuración e integraciones](#configuración-e-integraciones) | 2 |
| [Administración técnica y soporte](#administración-técnica-y-soporte) | 7 |
| [Regla transversal y pruebas de integración](#regla-transversal-y-pruebas-de-integración) | 1 regla y 7 pruebas |

## Catálogo de historias

### Acceso, identidad y contextos

#### HU-ACC-01 — Elegir función y ámbito al iniciar sesión

Como usuario autenticado con varias funciones o ámbitos asignados, quiero elegir con cuál empezar, para trabajar desde el inicio en el negocio y la función correctos.

**Criterios de aceptación**

- **DADO** que la persona inició sesión y tiene dos combinaciones vigentes de función y ámbito,\
  **CUANDO** elige una combinación de la lista,\
  **ENTONCES** el sistema muestra la función y el ámbito activos y abre el inicio correspondiente.
- **DADO** que una de las asignaciones se revoca después de cargar la lista,\
  **CUANDO** la persona intenta seleccionarla,\
  **ENTONCES** el sistema deniega esa selección y actualiza las opciones con las asignaciones vigentes.
- **DADO** que el único contexto posible ya está identificado,\
  **CUANDO** la persona termina de autenticarse,\
  **ENTONCES** el sistema abre su inicio sin pedir otra selección.

**Historias relacionadas.** HU-ACC-02, HU-ACC-08.

*Referencias.* Viaje ACC-01 como antecedente del identificador. Diagrama 00, selección por identidad y ámbito, nodos M–S. Informe p. 20.

#### HU-ACC-02 — Ingreso directo al módulo principal del rol

Como persona con una función asignada, quiero llegar directamente a mi espacio de trabajo, para comenzar mis tareas sin recorrer niveles organizacionales innecesarios.

**Criterios de aceptación**

- **DADO** que cada persona autenticada tiene una única función y ámbito aplicables,\
  **CUANDO** abre su espacio de trabajo,\
  **ENTONCES** Cajero abre POS, Supervisor abre Caja y Turnos, Inventario abre Productos e Inventario, Administrador de Sucursal abre su resumen, Administrador General abre el de marca, Propietario abre el de organización y Superadministrador abre Administración de Plataforma.
- **DADO** que una persona de operación carece de un ámbito vigente,\
  **CUANDO** intenta entrar,\
  **ENTONCES** se indica la restricción y no se cargan datos comerciales.

*Referencias.* Viaje ACC-02. Diagrama 00:M/N/O/P/Q/S. Informe pp. 11–15 y 20.

#### HU-ACC-03 — Cambio de organización, marca o sucursal

Como persona con varios establecimientos asignados, quiero cambiar entre establecimientos autorizados, para trabajar con los datos del negocio correcto.

**Criterios de aceptación**

- **DADO** que Inventario tiene acceso a A y B y un mismo producto tiene 8 unidades en A y 20 en B,\
  **CUANDO** cambia de A a B y vuelve a A,\
  **ENTONCES** cada vista identifica su sucursal y muestra primero 20 y después 8 sin mezclar saldos o permisos.
- **DADO** que la persona tiene una venta o formulario pendiente en A,\
  **CUANDO** intenta cambiar a B y cancela la advertencia,\
  **ENTONCES** conserva A y los datos sin guardar.
- **DADO** que C no pertenece al ámbito permitido,\
  **CUANDO** la persona intenta seleccionarla directamente,\
  **ENTONCES** la operación se rechaza y el contexto autorizado anterior se conserva.

**Historias relacionadas.** HU-ACC-05, HU-ACC-10.

*Referencias.* Viaje ACC-03. Diagrama 00:Z/J/M/N/P/Q; 01:R; 02:V; 03:T; 04:R; 06:S. Informe pp. 11–15 y 20.

#### HU-ACC-04 — Acceso restringido a recursos fuera del ámbito

Como usuario de la plataforma, quiero recibir una restricción clara cuando no tengo acceso, para proteger la información y regresar a una pantalla permitida.

**Criterios de aceptación**

- **DADO** que una persona no tiene acceso a una entidad,\
  **CUANDO** solicita sus datos o una modificación por enlace directo o por el servicio,\
  **ENTONCES** la operación se deniega sin devolver datos ni modificar registros y la interfaz permite volver a un destino autorizado.
- **DADO** que la persona solo puede consultar un módulo,\
  **CUANDO** intenta editar un registro,\
  **ENTONCES** se deniega la escritura y el registro conserva su versión.
- **DADO** que la política de auditoría exige registrar accesos denegados,\
  **CUANDO** se rechaza un acceso,\
  **ENTONCES** la bitácora muestra persona, recurso solicitado, fecha y resultado.

**Por definir.** Eventos de denegación que se auditarán y datos que se conservarán.

*Referencias.* Viaje ACC-04. Diagrama 00:G/Q; 02:U; 03:S; 06:R; 07:C/Q. Informe pp. 11–15 y 20.

#### HU-ACC-05 — Salida segura con operaciones pendientes

Como usuario de la plataforma, quiero ser advertido antes de abandonar una tarea incompleta, para evitar perder cambios sin decidirlo.

**Criterios de aceptación**

- **DADO** que hay cambios sin guardar,\
  **CUANDO** la persona inicia la salida y luego cancela,\
  **ENTONCES** se conserva la sesión, el ámbito y lo que escribió.
- **DADO** que hay una operación incompleta y existe una política vigente de borradores,\
  **CUANDO** la persona confirma la salida tras leer el efecto indicado,\
  **ENTONCES** la sesión deja de dar acceso y la tarea se conserva o descarta según esa política sin marcarla como completada.

**Por definir.** Guardado, recuperación o descarte de borradores y salida con pagos en curso.

*Referencias.* Viaje ACC-05. Diagrama 00:Z/AB; 04:R/S; 05:P/P5/P6. Informe pp. 11–15 y 20.

#### HU-ACC-06 — Cuenta sin asignaciones, desactivada o suspendida

Como usuario de la plataforma, quiero conocer por qué mi cuenta o asignación no permite entrar, para obtener una vía segura para recuperar el acceso.

**Criterios de aceptación**

- **DADO** que la persona verificó su identidad pero no tiene asignaciones activas,\
  **CUANDO** intenta entrar,\
  **ENTONCES** se informa que necesita una asignación y no se cargan datos comerciales.
- **DADO** que la persona está desactivada o su organización está suspendida,\
  **CUANDO** intenta operar en el ámbito afectado, incluso desde una sesión abierta,\
  **ENTONCES** se deniega la operación y se comunica la causa aplicable sin exponer datos de otros negocios.
- **DADO** que una autoridad competente reactiva la persona u organización,\
  **CUANDO** la persona intenta ingresar de nuevo,\
  **ENTONCES** solo accede a asignaciones aún vigentes y se conservan las operaciones históricas.

*Referencias.* Viaje ACC-06. Diagrama 00:G:No → H; 02:C:No; 03:C:No; 04:C:No; 06:C:No; 07:C:No. Informe pp. 11–15 y 20.

#### HU-ACC-07 — Registro de cuenta del propietario

Como propietario, quiero registrar mi cuenta y negocio inicial, para comenzar a administrar el almacén.

**Criterios de aceptación**

- **DADO** que el Propietario usa un identificador nuevo y cumple la verificación exigida,\
  **CUANDO** completa el registro,\
  **ENTONCES** puede ingresar con su propia cuenta y continuar a la configuración inicial, sin adquirir acceso a negocios existentes.
- **DADO** que el identificador no puede usarse para otra cuenta,\
  **CUANDO** envía el registro,\
  **ENTONCES** no se crea una cuenta duplicada y el mensaje orienta a ingreso o recuperación sin divulgar información sensible.
- **DADO** que la verificación está pendiente,\
  **CUANDO** intenta comenzar la administración comercial,\
  **ENTONCES** la cuenta queda pendiente y no obtiene acceso operativo.

**Por definir.** Identificador, verificación y requisitos de alta de la cuenta.

*Referencias.* Viaje ACC-07. Diagrama Sin nodo de alta de cuenta en `00`–`07`. Informe pp. 11–15 y 20.

#### HU-ACC-08 — Inicio de sesión por credenciales

Como usuario de la plataforma, quiero iniciar sesión con mis credenciales, para identificarme y acceder a mis asignaciones vigentes.

**Criterios de aceptación**

- **DADO** que la cuenta está activa y las credenciales son válidas,\
  **CUANDO** la persona inicia sesión,\
  **ENTONCES** la sesión se vincula a su identidad y se cargan solo funciones y ámbitos vigentes.
- **DADO** que se prueba un identificador desconocido y otro existente con contraseña incorrecta,\
  **CUANDO** se pide iniciar sesión en cada caso,\
  **ENTONCES** ambos intentos quedan sin sesión y reciben un error que no revela cuál cuenta existe ni devuelve la contraseña.
- **DADO** que dos personas tienen el mismo rol en diferentes sucursales,\
  **CUANDO** inician sesión por separado,\
  **ENTONCES** cada una obtiene solo sus asignaciones.

*Referencias.* Viaje ACC-08. Diagrama 00:B/C/D/F/G/J. Informe pp. 11–15 y 20.

#### HU-ACC-09 — Recuperación de acceso

Como usuario de la plataforma, quiero recuperar el acceso a mi cuenta, para volver a usar la plataforma cuando olvido mi contraseña.

**Criterios de aceptación**

- **DADO** que la persona completa el mecanismo de recuperación válido dentro de su vigencia,\
  **CUANDO** establece una nueva credencial,\
  **ENTONCES** puede entrar con la nueva y la anterior deja de autenticar.
- **DADO** que el enlace ya se usó o expiró,\
  **CUANDO** intenta restablecer la contraseña con él,\
  **ENTONCES** se conserva la credencial actual y se ofrece iniciar otra recuperación.
- **DADO** que una cuenta tiene sesiones abiertas y una política definida para recuperación,\
  **CUANDO** se completa el restablecimiento,\
  **ENTONCES** cada sesión previa se conserva o invalida según esa política, sin revelar la existencia de cuentas a terceros al solicitar recuperación.

**Por definir.** Medio de recuperación, vigencia de la solicitud y efecto sobre sesiones anteriores.

*Referencias.* Viaje ACC-09. Diagrama 00:D:No → E:Recuperar acceso → E1 → C. Informe pp. 11–15 y 20.

#### HU-ACC-10 — Cambio de rol activo de una misma persona

Como usuario multirrol, quiero elegir entre mis funciones y contextos asignados, para trabajar con un único conjunto de permisos vigente.

**Criterios de aceptación**

- **DADO** que una persona tiene Cajero en A e Inventario en B,\
  **CUANDO** cambia de Cajero a Inventario,\
  **ENTONCES** queda activa B con funciones de Inventario y POS de A se deniega, incluso por enlace directo.
- **DADO** que la función actual tiene un carrito pendiente,\
  **CUANDO** la persona inicia el cambio y cancela la advertencia,\
  **ENTONCES** el carrito y la función anterior se conservan.
- **DADO** que el rol solicitado no pertenece a la persona,\
  **CUANDO** intenta activarlo,\
  **ENTONCES** el sistema rechaza la selección y mantiene el contexto autorizado.

**Por definir.** Tratamiento de borradores, ventas y pagos en curso al cambiar la función.

*Referencias.* Viaje ACC-10. Diagrama 00:M:Sí → N → P → Q → S; Z:Cambiar contexto → J. Informe pp. 11–15 y 20.

#### HU-ACC-11 — Reanudar una sesión vigente con permisos actuales

Como usuario con una sesión vigente, quiero reanudar mi trabajo con mis asignaciones actuales, para continuar desde un ámbito autorizado.

**Criterios de aceptación**

- **DADO** que la sesión sigue vigente y la asignación permanece activa,\
  **CUANDO** la persona vuelve a la plataforma,\
  **ENTONCES** se revalida cuenta y ámbito y puede continuar sin volver a presentar credenciales.
- **DADO** que la asignación anterior se revocó o ya no hay una sesión vigente,\
  **CUANDO** la persona intenta retomar su trabajo,\
  **ENTONCES** el sistema deniega el contexto anterior y ofrece ingreso u otro ámbito vigente según corresponda.

**Por definir.** Vigencia y revocación de sesiones.

**Historias relacionadas.** HU-ACC-06, HU-ACC-08, HU-ACC-10.

*Referencias.* Diagrama 00, sesión activa y verificación de permisos. Informe pp. 11–15 y 20.

### Organización, marcas y sucursales

#### HU-ORG-01 — Registro inicial de almacén único y configuración mínima

Como propietario, quiero configurar mi primer almacén en un flujo simple, para empezar a operar sin administrar jerarquías innecesarias.

**Criterios de aceptación**

- **DADO** que el Propietario está autenticado y tiene los datos comerciales, dirección y contribuyente requeridos,\
  **CUANDO** confirma la configuración inicial,\
  **ENTONCES** quedan vinculados una organización, una marca y su primera sucursal, y se abre un destino autorizado sin selecciones redundantes.
- **DADO** que falta un dato obligatorio o el vínculo legal no es válido,\
  **CUANDO** confirma la configuración,\
  **ENTONCES** se señala el dato a corregir y no se crean entidades parciales ni se emiten documentos durante el alta.

**Historias relacionadas.** HU-ACC-07, HU-ORG-02, HU-ORG-03, HU-ORG-04.

*Referencias.* Viaje ORG-01. Diagrama 01:G:Organización → H (solo gestión existente). Informe pp. 10 y 13–15.

#### HU-ORG-02 — Crear marca comercial

Como propietario, quiero crear una marca comercial dentro de mi organización, para administrar distintas marcas sin mezclar sus datos.

**Criterios de aceptación**

- **DADO** que el Propietario tiene facultad en A,\
  **CUANDO** crea una marca comercial en esa organización,\
  **ENTONCES** la marca aparece en A, con identidad comercial propia, sin crear contribuyente ni asignarla automáticamente a Administradores Generales.
- **DADO** que la organización elegida está fuera del alcance del Propietario,\
  **CUANDO** intenta crear la marca,\
  **ENTONCES** se deniega el alta y las marcas existentes quedan intactas.
- **DADO** que se creó la marca y se perdió la respuesta del guardado,\
  **CUANDO** se reenvía la misma confirmación,\
  **ENTONCES** se obtiene la referencia original y no se duplica la marca.

*Referencias.* Viaje ORG-02. Diagrama 01:G:Marcas → I → I1:Crear marca → I2 → Q. Informe pp. 10 y 13–15.

#### HU-ORG-03 — Crear sucursal y asociar contribuyente

Como propietario, quiero crear una sucursal y asociar su contribuyente, para operar un nuevo local con responsabilidad legal identificada.

**Criterios de aceptación**

- **DADO** que la marca y el contribuyente pertenecen a A,\
  **CUANDO** el Propietario registra una sucursal,\
  **ENTONCES** la ficha identifica su marca, dirección e identidad legal registrada, y el local inicia sin existencias ni turnos heredados.
- **DADO** que el contribuyente pertenece a B,\
  **CUANDO** se envía el alta para A,\
  **ENTONCES** el sistema rechaza el vínculo y no crea una sucursal parcial.
- **DADO** que una persona solo tiene acceso a otro local,\
  **CUANDO** se crea la nueva sucursal,\
  **ENTONCES** su asignación conserva el ámbito original.

*Referencias.* Viaje ORG-03. Diagrama 01:J1:Crear sucursal → J2 → J5 → Q; 02:L1:Crear sucursal → L4 → U. Informe pp. 10 y 13–15.

#### HU-ORG-04 — Registrar y editar Empresa/Contribuyente

Como propietario, quiero registrar y editar los datos de un contribuyente, para separar la identidad legal del nombre comercial.

**Criterios de aceptación**

- **DADO** que el Propietario administra A,\
  **CUANDO** registra un contribuyente válido y lo vincula a una sucursal de A,\
  **ENTONCES** la ficha legal y el local muestran el RUT y la razón social registrados sin crear otro nivel comercial.
- **DADO** que el RUT tiene formato inválido o la razón social está vacía,\
  **CUANDO** se intenta guardar,\
  **ENTONCES** se indica el campo y se conserva el registro anterior.
- **DADO** que el Administrador de Sucursal solo tiene consulta o el Administrador General carece de facultad legal vigente,\
  **CUANDO** intenta editar la ficha,\
  **ENTONCES** se rechaza el cambio y los documentos históricos conservan sus datos originales.

*Referencias.* Viaje ORG-04. Diagrama 01:G:Empresas legales → L; 01:J5. Informe pp. 10 y 13–15.

#### HU-ORG-05 — Editar y consultar marca o sucursal

Como Propietario o Administrador General, quiero actualizar los datos de las marcas o sucursales que puedo administrar, para mantener la información comercial de mi ámbito al día.

**Criterios de aceptación**

- **DADO** que el Propietario administra una marca o el Administrador General administra una sucursal de su ámbito,\
  **CUANDO** guarda un cambio permitido,\
  **ENTONCES** se actualiza solo la entidad elegida y la bitácora registra persona, fecha y cambio.
- **DADO** que el Propietario renombra A y existe otra marca B,\
  **CUANDO** consulta la estructura,\
  **ENTONCES** A conserva sus sucursales bajo el nuevo nombre y B mantiene los suyos.
- **DADO** que un Administrador General sin facultad de edición de marca o un Administrador de Sucursal fuera de su ámbito intenta guardar,\
  **CUANDO** se procesa la edición,\
  **ENTONCES** se rechaza la modificación, incluso para titularidad desde la edición común.

*Referencias.* Viaje ORG-05. Diagrama 01:I1:Editar → I3; J1:Editar → J3; 02:L1:Editar → L3; 03:H:Configuración → R. Informe pp. 10 y 13–15.

#### HU-ORG-06 — Cambiar entre vistas consolidadas y operativas

Como propietario, quiero consultar indicadores de organización, marca o sucursal, para distinguir el consolidado de la operación de cada local.

**Criterios de aceptación**

- **DADO** que el Propietario tiene dos marcas y selecciona un período,\
  **CUANDO** navega de organización a marca, luego a sucursal y vuelve,\
  **ENTONCES** cada vista identifica su ámbito, muestra solo el agregado correspondiente y conserva el período si la vista lo admite.
- **DADO** que otra organización registra ventas en el mismo período,\
  **CUANDO** se consulta el total consolidado,\
  **ENTONCES** sus datos no aparecen y los indicadores locales se distinguen de los consolidados.

*Referencias.* Viaje ORG-06. Diagrama 01:F/G:Operaciones → N1; 02:I/N1; 03:G. Informe pp. 10 y 13–15.

#### HU-ORG-07 — Suspender o reactivar organización desde plataforma

Como superadministrador, quiero suspender o reactivar una organización vinculada a una cuenta, para administrar el servicio sin borrar sus movimientos.

**Criterios de aceptación**

- **DADO** que la cuenta SaaS está vinculada inequívocamente a A,\
  **CUANDO** el Superadministrador confirma la suspensión,\
  **ENTONCES** queda auditado el cambio y las sesiones nuevas y abiertas quedan impedidas de operar en A sin afectar otras organizaciones ni borrar su historial.
- **DADO** que la cuenta está suspendida,\
  **CUANDO** un Superadministrador autorizado confirma la reactivación,\
  **ENTONCES** se recupera el acceso que permitan las asignaciones vigentes y se conservan ventas, stock y turnos.
- **DADO** que el vínculo entre cuenta y organización es ambiguo,\
  **CUANDO** se intenta confirmar la suspensión,\
  **ENTONCES** el sistema requiere identificar el objetivo y no cambia estados.

*Referencias.* Viaje ORG-07. Diagrama 07:G:Organizaciones → H → H1:Habilitar/Suspender → H3/H4 → Q. Informe pp. 10 y 13–15.

#### HU-ORG-08 — Configurar cajas y bodegas de una sucursal

Como propietario, quiero configurar las cajas y bodegas de mi sucursal, para identificar los recursos operativos que utilizará el personal.

**Criterios de aceptación**

- **DADO** que una sucursal está habilitada,\
  **CUANDO** el Propietario autorizado registra dos cajas y una bodega,\
  **ENTONCES** cada recurso queda identificado y los turnos, movimientos y asignaciones se consultan por el recurso correspondiente.
- **DADO** que una caja tiene un turno abierto,\
  **CUANDO** el Propietario solicita desactivarla,\
  **ENTONCES** se rechaza la baja y se conservan caja, turno y movimientos.
- **DADO** que una persona no tiene acceso a una de las cajas o bodegas,\
  **CUANDO** intenta usarla por acceso directo,\
  **ENTONCES** se rechaza el acceso.

**Por definir.** Baja definitiva de cajas y conservación de su historial.

*Referencias.* Viaje ORG-08. Diagrama 01:J; 04:B; 06:B (mención de recursos). Informe pp. 10 y 13–15.

#### HU-ORG-09 — Configurar políticas comerciales por marca o sucursal

Como Propietario, quiero definir políticas comerciales con un ámbito explícito de marca o sucursal, para que cada operación aplique la regla vigente de su establecimiento.

**Criterios de aceptación**

- **DADO** que hay un parámetro nuevo para la marca A y operaciones históricas bajo el anterior,\
  **CUANDO** el Propietario guarda el cambio y se registra una nueva operación,\
  **ENTONCES** A aplica el valor vigente a la nueva operación, B conserva su política y el historial mantiene los valores originales.
- **DADO** que un Administrador General puede editar un parámetro comercial concreto,\
  **CUANDO** intenta cambiar otro parámetro o aprobar una excepción sin autorización,\
  **ENTONCES** se deniega esa acción ajena a la facultad concedida.

**Por definir.** Precedencia entre parámetros de organización, marca y sucursal cuando se superponen.

*Referencias.* Viaje ORG-09. Diagrama 01:G:Configuración → O; 02:J:Configuración → T; 03:H:Configuración → R. Informe pp. 10 y 13–15.

#### HU-ORG-10 — Revisar y cambiar responsable de sucursal

Como propietario, quiero cambiar el administrador responsable de un local, para mantener una responsabilidad operativa clara.

**Criterios de aceptación**

- **DADO** que el Propietario puede reasignar la responsabilidad de A y la persona candidata es elegible,\
  **CUANDO** confirma el cambio,\
  **ENTONCES** A muestra la nueva responsabilidad, se auditan titular anterior y nuevo y se respeta la regla de responsables vigente.
- **DADO** que el cambio retira la asignación previa de A,\
  **CUANDO** la persona anterior vuelve a operar,\
  **ENTONCES** el acceso retirado se bloquea y sus otras asignaciones e historial se conservan.

**Por definir.** Cantidad de responsables simultáneos y tratamiento de la asignación anterior.

*Referencias.* Viaje ORG-10. Diagrama 01:J1:Editar → J3; K1:Asignar administrador → K3 → K5. Informe pp. 10 y 13–15.

#### HU-ORG-11 — Administración delegada: crear sucursal con permiso excepcional

Como administrador general, quiero solicitar crear una sucursal usando delegación autorizada, para ampliar la operación de la marca sin exceder mis facultades.

**Criterios de aceptación**

- **DADO** que el Administrador General tiene delegación vigente sobre A y el contribuyente pertenece a su organización,\
  **CUANDO** registra una sucursal dentro de ese alcance,\
  **ENTONCES** el local queda vinculado a A y se registra la delegación aplicada.
- **DADO** que la delegación está vencida, revocada o es para otra acción o ámbito,\
  **CUANDO** se intenta crear la sucursal,\
  **ENTONCES** se deniega el alta sin crear entidades.
- **DADO** que el Propietario concede o revoca la delegación,\
  **CUANDO** se consulta su historial,\
  **ENTONCES** figuran otorgante, beneficiario, acción, ámbito y vigencia, y el rol base conserva sus facultades.

**Por definir.** Autoridad, vigencia y alcance para delegar la creación de sucursales.

*Referencias.* Viaje ORG-11. Diagrama 02:L1:Crear sucursal → L4 → U:No → U1/U2/U4. Informe pp. 10 y 13–15.

#### HU-ORG-12 — Configuración comercial delegada del Administrador General

Como administrador general, quiero modificar parámetros comerciales delegados, para atender necesidades de la marca sin asumir permisos de propietario.

**Criterios de aceptación**

- **DADO** que el Administrador General tiene una delegación comercial vigente para un parámetro de A,\
  **CUANDO** guarda ese parámetro,\
  **ENTONCES** el valor cambia solo en el ámbito concedido y el historial identifica la delegación.
- **DADO** que la delegación se revocó o el cambio afecta titularidad, RUT u otro parámetro fuera de alcance,\
  **CUANDO** intenta guardar,\
  **ENTONCES** se rechaza la edición y se conservan los datos previos.

**Por definir.** Parámetros editables y responsables de otorgar o revocar la facultad.

*Referencias.* Viaje ORG-12. Diagrama 02:J:Configuración → T → U/U2/U4. Informe pp. 10 y 13–15.

#### HU-ORG-13 — Crear una marca mediante delegación específica

Como Administrador General, quiero crear una marca cuando el Propietario me delegue expresamente esa acción, para organizar negocios bajo la organización autorizada.

**Criterios de aceptación**

- **DADO** que el Propietario delegó expresamente la creación de marca en A y la facultad sigue vigente,\
  **CUANDO** el Administrador General guarda una marca en A,\
  **ENTONCES** la marca queda en A y la bitácora identifica la facultad utilizada.
- **DADO** que falta la delegación, venció, corresponde a otra organización o solo permite consultar,\
  **CUANDO** intenta crear la marca,\
  **ENTONCES** se deniega el alta sin crear entidades ni ampliar permisos legales.

**Por definir.** Autoridad, vigencia y alcance para delegar la creación de marcas.

**Historias relacionadas.** HU-ORG-02, HU-USR-02, HU-USR-06.

*Referencias.* Informe p. 13, acceso limitado para creación de marcas. Diagrama 01, gestión de marcas.

### Equipo, roles y asignaciones

#### HU-USR-01 — Registrar e invitar a un trabajador

Como gestor autorizado, quiero registrar e invitar a un trabajador con una asignación inicial, para incorporarlo al equipo con el acceso que necesita.

**Criterios de aceptación**

- **DADO** que el gestor tiene facultad de incorporación y selecciona un rol y ámbito permitidos,\
  **CUANDO** registra al trabajador y envía una invitación,\
  **ENTONCES** se vincula una sola identidad a la asignación elegida y se distingue la invitación pendiente de la cuenta habilitada.
- **DADO** que el canal de invitación devuelve un fallo,\
  **CUANDO** el gestor consulta el estado o vuelve a enviar,\
  **ENTONCES** se muestra el fallo y el reenvío no crea otro trabajador ni más permisos.
- **DADO** que se intenta conceder un rol superior o un ámbito ajeno,\
  **CUANDO** se guarda la ficha con esa asignación,\
  **ENTONCES** el sistema rechaza la concesión.

**Por definir.** Canal, verificación y reenvío de la invitación.

*Referencias.* Viaje USR-01. Diagrama 01:K1:Invitar → K2 → K5; 02:M1:Asignar → M2; 03:I (consulta). Informe pp. 11–14, 17 y 19.

#### HU-USR-02 — Asignar Administrador General por persona y marca

Como propietario, quiero asignar administradores generales a marcas concretas, para separar las responsabilidades entre gestores.

**Criterios de aceptación**

- **DADO** que A y B son marcas del Propietario,\
  **CUANDO** asigna un Administrador General a A y otro a B,\
  **ENTONCES** cada persona administra las entidades permitidas de su marca sin acceso a la otra.
- **DADO** que se crea C o se retira la asignación de A,\
  **CUANDO** las personas consultan sus contextos activos,\
  **ENTONCES** C requiere asignación explícita y la revocación de A no afecta B.
- **DADO** que un Administrador General quiere asignar el mismo rol a otra persona,\
  **CUANDO** envía la solicitud,\
  **ENTONCES** se deniega y se conservan las asignaciones.

*Referencias.* Viaje USR-02. Diagrama 01:K1:Asignar administrador → K3 → K5 → Q. Informe pp. 11–14, 17 y 19.

#### HU-USR-03 — Asignar Admin. de Sucursal y colaboradores a locales

Como propietario, quiero asignar trabajadores y responsables a sucursales específicas, para evitar que un cargo conceda acceso a locales ajenos.

**Criterios de aceptación**

- **DADO** que un gestor autorizado asigna a un Cajero a la sucursal A, caja y turno permitidos,\
  **CUANDO** la persona entra y consulta sus recursos,\
  **ENTONCES** ve los de A vinculados a su asignación y se bloquean otros recursos del mismo local o de otra marca.
- **DADO** que un encargado está asignado a una bodega concreta,\
  **CUANDO** intenta registrar un movimiento en otra bodega,\
  **ENTONCES** se rechaza el movimiento y sus existencias se mantienen.

*Referencias.* Viaje USR-03. Diagrama 01:K5; 02:M1:Asignar trabajador → M2 → U; 03:H:Personal → I. Informe pp. 11–14, 17 y 19.

#### HU-USR-04 — Editar una asignación individual

Como Propietario o gestor autorizado, quiero editar el rol o alcance de una asignación concreta, para corregir el acceso sin alterar otras funciones de la persona.

**Criterios de aceptación**

- **DADO** que la persona tiene dos asignaciones y el gestor solo controla una,\
  **CUANDO** edita el rol o ámbito permitido de esa asignación,\
  **ENTONCES** solo cambia ese registro, la sesión aplica el nuevo alcance y el historial conserva el anterior.
- **DADO** que el nuevo alcance está fuera de su facultad,\
  **CUANDO** intenta guardar,\
  **ENTONCES** se rechaza la edición y no cambian las otras asignaciones.

**Historias relacionadas.** HU-USR-10, HU-USR-11.

*Referencias.* Viaje USR-04. Diagrama 01:K1:Modificar permisos → K4 → K5 → Q; 02:M1:Modificar acceso → M3 → U. Informe pp. 11–14, 17 y 19.

#### HU-USR-05 — Usuario con dos funciones operativas

Como propietario, quiero asignar más de una función a una persona, para evitar duplicar identidades y mantener separados los permisos.

**Criterios de aceptación**

- **DADO** que un trabajador tiene una identidad registrada,\
  **CUANDO** el Propietario le asigna Cajero en A e Inventario en B,\
  **ENTONCES** se crean dos asignaciones vinculadas a la misma identidad, cada una con su ámbito.
- **DADO** que el trabajador elige una de sus funciones,\
  **CUANDO** intenta ejecutar una acción exclusiva de la otra,\
  **ENTONCES** se deniega la acción y siguen visibles su identidad, su función activa y el ámbito asociado.

*Referencias.* Viaje USR-05. Diagrama 00:M:Sí → N → P → Q → S; 01:K5. Informe pp. 11–14, 17 y 19.

#### HU-USR-06 — Proteger las asignaciones frente a concesiones indebidas

Como responsable de administrar el equipo, quiero que los cambios de acceso respeten la autoridad de quien los solicita, para proteger los negocios de concesiones indebidas.

**Criterios de aceptación**

- **DADO** que el gestor puede administrar roles inferiores en A,\
  **CUANDO** intenta ampliarse permisos o conceder acceso a B,\
  **ENTONCES** el sistema deniega la operación y conserva asignaciones y delegaciones previas.
- **DADO** que el gestor intenta realizar el mismo cambio fuera de la interfaz,\
  **CUANDO** la solicitud llega al servicio,\
  **ENTONCES** se aplica la misma validación de actor, acción y ámbito.

*Referencias.* Viaje USR-06. Diagrama 00:Q:No; 01:Q:No; 02:U:No; 03:S:No; 07:C:No/Q:Sí. Informe pp. 11–14, 17 y 19.

#### HU-USR-07 — Asignar tareas y seguimiento del personal de sucursal

Como administrador de sucursal, quiero asignar tareas al personal de mi sucursal, para coordinar responsabilidades y seguir su avance.

**Criterios de aceptación**

- **DADO** que el Administrador de Sucursal coordina a una persona de su local,\
  **CUANDO** le asigna una tarea con vencimiento,\
  **ENTONCES** la ficha registra quién asignó, responsable, sucursal, fecha de creación y fecha objetivo, y queda pendiente.
- **DADO** que la tarea está pendiente,\
  **CUANDO** una persona autorizada confirma su finalización,\
  **ENTONCES** se registra quién y cuándo la completó, mientras que consultar la ficha conserva su estado.
- **DADO** que el trabajador pertenece a un negocio fuera del ámbito,\
  **CUANDO** se intenta asignar la tarea,\
  **ENTONCES** se rechaza la asignación.

**Por definir.** Facultades para asignar y completar tareas operativas.

*Referencias.* Viaje USR-07. Diagrama 03:H:Personal → I; H:Calendario → P. Informe pp. 11–14, 17 y 19.

#### HU-USR-08 — Consultar y coordinar turnos operativos del equipo

Como administrador de sucursal, quiero coordinar turnos de trabajadores y cajas, para saber quién está a cargo durante cada jornada.

**Criterios de aceptación**

- **DADO** que una caja tiene una asignación planificada para un período,\
  **CUANDO** el Administrador intenta coordinar otra incompatible en el mismo intervalo,\
  **ENTONCES** el sistema identifica el conflicto y conserva la primera asignación.
- **DADO** que hay un turno abierto y se requiere cambiar el responsable,\
  **CUANDO** el administrador tramita el cambio,\
  **ENTONCES** se exige un cierre o traspaso conforme a la política y se guarda fecha, actor y responsables sin perder el historial.
- **DADO** que la persona no tiene facultad para operar la caja,\
  **CUANDO** se intenta asignar el turno,\
  **ENTONCES** se deniega sin modificar la planificación.

**Por definir.** Regla de traspaso y conflictos de planificación.

*Referencias.* Viaje USR-08. Diagrama 03:H:Personal → I; 04:G:Aperturas y cierres → I. Informe pp. 11–14, 17 y 19.

#### HU-USR-09 — Consultar historial de acciones y delegaciones

Como propietario, quiero consultar los cambios de asignaciones y delegaciones, para identificar responsables y antecedentes de acceso.

**Criterios de aceptación**

- **DADO** que una facultad fue concedida y después revocada,\
  **CUANDO** el Propietario consulta la bitácora,\
  **ENTONCES** puede identificar ambos eventos con persona, fecha, acción y ámbito.
- **DADO** que hay eventos de dos organizaciones y el usuario solo administra una,\
  **CUANDO** filtra por actor, período o tipo,\
  **ENTONCES** los resultados siguen dentro de su ámbito y la ficha de usuario no permite borrar los eventos.

*Referencias.* Viaje USR-09. Diagrama 01:Q7; 02:U10; 07:G:Auditoría → O. Informe pp. 11–14, 17 y 19.

#### HU-USR-10 — Revocar una asignación concreta

Como Propietario o gestor autorizado, quiero revocar una asignación específica, para retirar ese acceso sin afectar las otras funciones de la persona.

**Criterios de aceptación**

- **DADO** que un trabajador tiene asignaciones en A y B y el gestor controla A,\
  **CUANDO** revoca A,\
  **ENTONCES** el siguiente acceso a A se deniega aunque exista una sesión abierta y B sigue operativa.
- **DADO** que la revocación ya está registrada,\
  **CUANDO** se reenvía la misma confirmación,\
  **ENTONCES** el historial mantiene una sola revocación y las demás asignaciones conservan su estado.

*Referencias.* Viaje USR-04, revocación puntual. Diagramas 01 y 02, administración de asignaciones. Informe pp. 14 y 17.

#### HU-USR-11 — Desactivar una persona sin borrar su historial

Como Propietario o gestor con facultad expresa, quiero desactivar a una persona, para bloquear todas sus funciones conservando las operaciones históricas.

**Criterios de aceptación**

- **DADO** que el gestor tiene autoridad para desactivar a una persona en todos sus ámbitos,\
  **CUANDO** confirma la desactivación,\
  **ENTONCES** se bloquean las sesiones y acciones de todas sus funciones y se conservan ventas, turnos y cambios históricos.
- **DADO** que el gestor solo administra una asignación local,\
  **CUANDO** intenta desactivar toda la cuenta,\
  **ENTONCES** se rechaza la operación y todas las asignaciones mantienen su estado.

*Referencias.* Viaje USR-04, desactivación de personas. Diagramas 01 y 02, administración de trabajadores. Informe pp. 14 y 17.

### Catálogo, inventario y traslados

#### HU-INV-01 — Consultar inventario de sucursal

Como encargado de inventario, quiero consultar las existencias de una sucursal, para conocer el stock realmente disponible en ese local.

**Criterios de aceptación**

- **DADO** que un artículo tiene 12 unidades físicas, 3 comprometidas en A y 20 físicas en B,\
  **CUANDO** se consulta el inventario de A,\
  **ENTONCES** la ficha identifica A y muestra 12 físicas, 3 comprometidas y 9 disponibles.
- **DADO** que el filtro no coincide con artículos de A,\
  **CUANDO** se aplica la búsqueda,\
  **ENTONCES** se muestra un resultado vacío y el ámbito sigue siendo A.
- **DADO** que la persona tiene solo consulta,\
  **CUANDO** intenta cambiar existencias desde cualquier entrada,\
  **ENTONCES** se rechaza el ajuste y se conservan los saldos y movimientos.

*Referencias.* Viaje INV-01. Páginas del diagrama `06` (relación temática). Informe pp. 9, 14, 16 y 18.

#### HU-INV-02 — Buscar producto por código de barras local

Como Encargado de Inventario, quiero identificar un producto por código o nombre, para consultar su ficha y decidir si debo incorporarlo a mi sucursal.

**Criterios de aceptación**

- **DADO** que el catálogo contiene el producto y su código, pero la sucursal activa no tiene unidades,\
  **CUANDO** se busca por código leído o ingresado manualmente,\
  **ENTONCES** se abre la ficha existente con disponibilidad local de cero, sin crear otra ficha ni inferir precio del código.
- **DADO** que el código no coincide con ninguna ficha autorizada,\
  **CUANDO** la persona realiza la búsqueda,\
  **ENTONCES** se informa que no hay coincidencias y puede buscar también por texto sin hardware adicional.

*Referencias.* Viaje INV-02. Páginas del diagrama `06` (relación temática). Informe pp. 9, 14, 16 y 18.

#### HU-INV-03 — Registro asistido de producto nuevo

Como Encargado de Inventario autorizado, quiero registrar un producto nuevo con datos verificables, para incorporarlo al catálogo sin duplicarlo ni alterar precios fuera de mis facultades.

**Criterios de aceptación**

- **DADO** que un Encargado tiene facultad de alta y el código no existe en el catálogo aplicable,\
  **CUANDO** consulta una fuente configurada,\
  **ENTONCES** sus datos aparecen como sugerencias identificadas y editables antes de guardar.
- **DADO** que la fuente no responde, no identifica el artículo o el producto no tiene código,\
  **CUANDO** el Encargado completa los datos manualmente,\
  **ENTONCES** puede registrar una sola ficha dentro de su facultad y el precio solo se guarda con permiso de edición.
- **DADO** que otro usuario ya registró el mismo identificador,\
  **CUANDO** se confirma el alta,\
  **ENTONCES** se recupera o informa la ficha existente sin duplicación.

**Por definir.** Fuente externa, cobertura de catálogo y tratamiento de resultados incompletos.

*Referencias.* Viaje INV-03. Páginas del diagrama `06` (relación temática). Informe pp. 9, 14, 16 y 18.

#### HU-INV-04 — Incorporar producto existente a otra sucursal

Como Encargado de Inventario autorizado, quiero habilitar en mi sucursal una ficha existente del catálogo, para operar con el mismo producto y su stock local.

**Criterios de aceptación**

- **DADO** que el producto existe en el catálogo de la marca pero aún no está habilitado en B,\
  **CUANDO** el responsable incorpora esa ficha a B,\
  **ENTONCES** se conserva la identidad del producto, el saldo de B comienza en cero y A conserva sus existencias.
- **DADO** que B ya tiene asociada la ficha,\
  **CUANDO** se repite la incorporación,\
  **ENTONCES** no se crea otra ficha ni un movimiento de stock.

*Referencias.* Viaje INV-04. Páginas del diagrama `06` (relación temática). Informe pp. 9, 14, 16 y 18.

#### HU-INV-05 — Conteo físico sin diferencia

Como encargado de inventario, quiero registrar un conteo físico que coincide con el sistema, para dejar evidencia de la revisión sin ajustar existencias.

**Criterios de aceptación**

- **DADO** que la ubicación registra 8 unidades y el encargado cuenta 8,\
  **CUANDO** confirma el conteo,\
  **ENTONCES** queda historial de conteo con actor, fecha, producto y ubicación y se conservan las 8 unidades sin movimiento de ajuste.
- **DADO** que otra bodega contiene el mismo producto,\
  **CUANDO** se consulta su kardex después del conteo,\
  **ENTONCES** no aparecen ajustes o conteos atribuidos a esa bodega.

*Referencias.* Viaje INV-05. Páginas del diagrama `06` (relación temática). Informe pp. 9, 14, 16 y 18.

#### HU-INV-06 — Registrar diferencia y solicitar ajuste

Como Encargado de Inventario, quiero registrar una diferencia de conteo y solicitar su ajuste, para que un responsable la evalúe antes de cambiar existencias.

**Criterios de aceptación**

- **DADO** que el stock registrado es 8 y el conteo físico da 6,\
  **CUANDO** el Encargado solicita el ajuste,\
  **ENTONCES** se guarda producto, ubicación, saldo de referencia, conteo, motivo y persona y el stock registrado sigue en 8.
- **DADO** que la solicitud fue rechazada,\
  **CUANDO** se consulta su estado y el historial del producto,\
  **ENTONCES** se muestra la decisión y no se registra salida ni cambio de saldo.

**Historias relacionadas.** HU-INV-18, HU-AUT-01.

*Referencias.* Viaje INV-06. Páginas del diagrama `06` (relación temática). Informe pp. 9, 14, 16 y 18.

#### HU-INV-07 — Registrar merma por daño o pérdida

Como encargado de inventario, quiero registrar mermas de productos, para explicar pérdidas sin contabilizarlas como ventas.

**Criterios de aceptación**

- **DADO** que hay unidades dañadas o perdidas y la persona tiene la facultad y aprobación aplicables,\
  **CUANDO** confirma la merma,\
  **ENTONCES** se registra motivo, tipo, cantidad, responsable y ubicación y se descuentan las unidades sin registrar venta ni cobro.
- **DADO** que la cantidad excede lo permitido por la política o ya se procesó la misma merma,\
  **CUANDO** se intenta confirmar,\
  **ENTONCES** se impide la salida no autorizada o duplicada y se conserva el saldo válido.

**Por definir.** Cuándo una merma exige autorización y cómo tratar cantidades insuficientes.

*Referencias.* Viaje INV-07. Páginas del diagrama `06` (relación temática). Informe pp. 9, 14, 16 y 18.

#### HU-INV-08 — Registro y consulta de lote y vencimiento

Como encargado de inventario, quiero registrar existencias por lote y vencimiento, para rastrear unidades y detectar productos vencidos.

**Criterios de aceptación**

- **DADO** que un producto tiene dos lotes con vencimientos distintos y unidades sin lote,\
  **CUANDO** se consulta la ficha,\
  **ENTONCES** se ven cantidades y fechas por lote y el total coincide con la suma de las cantidades registradas.
- **DADO** que un lote venció y otro vence fuera del umbral vigente,\
  **CUANDO** se consultan alertas en la fecha actual,\
  **ENTONCES** el primero se identifica como vencido y el segundo queda fuera de la alerta de próximos vencimientos.
- **DADO** que hay una regla de salida por lote vigente,\
  **CUANDO** se confirma una salida,\
  **ENTONCES** se identifica el lote afectado y solo se descuentan de él las unidades confirmadas una vez.

**Por definir.** Selección de lote para salidas y umbrales de vencimiento.

*Referencias.* Viaje INV-08. Páginas del diagrama `06` (relación temática). Informe pp. 9, 14, 16 y 18.

#### HU-INV-09 — Alertas de stock bajo y vencimiento

Como encargado de inventario, quiero recibir alertas de mínimos y vencimientos, para reponer y revisar productos a tiempo.

**Criterios de aceptación**

- **DADO** que el producto tiene stock 4 frente a mínimo 12 y existe un lote próximo a vencer según el umbral vigente,\
  **CUANDO** se consultan las alertas,\
  **ENTONCES** cada alerta identifica causa, producto y sucursal, y presenta cantidades o fecha aplicable.
- **DADO** que la alerta pertenece a B y el usuario tiene acceso a esa sucursal,\
  **CUANDO** abre el detalle desde A,\
  **ENTONCES** se identifica el cambio de contexto y se muestra la ficha de B, sin incluir alertas de ámbitos ajenos.

*Referencias.* Viaje INV-09. Páginas del diagrama `06` (relación temática). Informe pp. 9, 14, 16 y 18.

#### HU-INV-10 — Solicitar transferencia entre sucursales

Como encargado de inventario, quiero solicitar una transferencia entre sucursales, para reubicar existencias sin alterar saldos prematuramente.

**Criterios de aceptación**

- **DADO** que origen y destino son ubicaciones autorizadas, distintas, y hay cantidad suficiente,\
  **CUANDO** el Encargado solicita un traslado,\
  **ENTONCES** se guarda una solicitud pendiente con sucursales, responsables y unidades sin descontar existencias físicas.
- **DADO** que falta disponibilidad o la persona no está habilitada para el destino,\
  **CUANDO** intenta solicitar el traslado,\
  **ENTONCES** se informa la restricción y no se genera despacho ni movimiento.

**Por definir.** Reserva de unidades y alcance permitido de origen y destino.

*Referencias.* Viaje INV-10. Páginas del diagrama `06` (relación temática). Informe pp. 9, 14, 16 y 18.

#### HU-INV-11 — Despachar transferencia y mantener en tránsito

Como encargado de inventario, quiero confirmar el despacho de una transferencia, para identificar las unidades que están en tránsito.

**Criterios de aceptación**

- **DADO** que el origen registra 15 unidades y el traslado de 10 está aprobado,\
  **CUANDO** se confirma su despacho,\
  **ENTONCES** origen queda con 5, el traslado registra 10 en tránsito y el destino conserva su stock físico.
- **DADO** que el despacho ya está confirmado o su autorización dejó de ser válida,\
  **CUANDO** se intenta confirmar el mismo movimiento,\
  **ENTONCES** no se crea un segundo despacho ni se incrementa el stock de destino.

*Referencias.* Viaje INV-11. Páginas del diagrama `06` (relación temática). Informe pp. 9, 14, 16 y 18.

#### HU-INV-12 — Recibir transferencia parcial y conciliar diferencias

Como encargado de inventario del local de destino, quiero recibir parcialmente una transferencia, para registrar solo lo recibido y mantener pendientes las diferencias.

**Criterios de aceptación**

- **DADO** que hay 10 unidades despachadas y el responsable de destino recibe 6,\
  **CUANDO** confirma la recepción parcial,\
  **ENTONCES** destino suma 6, el traslado conserva 4 pendientes con motivo y responsable y no se modifica de nuevo el saldo de origen.
- **DADO** que aún faltan 4 unidades sin resolución,\
  **CUANDO** se intenta registrar una recepción completa o repetir la primera recepción,\
  **ENTONCES** no se cierra como completa ni se vuelve a sumar 6.
- **DADO** que las 4 restantes llegan al destino,\
  **CUANDO** el responsable confirma la segunda recepción,\
  **ENTONCES** el traslado registra un único despacho de 10 y dos recepciones de 6 y 4, y el pendiente queda en cero.

**Por definir.** Quién puede resolver faltantes, pérdidas y daños en tránsito y qué movimiento genera.

*Referencias.* Viaje INV-12. Páginas del diagrama `06` (relación temática). Informe pp. 9, 14, 16 y 18.

#### HU-INV-13 — Devolución de mercadería al proveedor

Como encargado de inventario, quiero devolver mercadería a un proveedor, para ajustar existencias conservando el motivo y la referencia de compra.

**Criterios de aceptación**

- **DADO** que existe una recepción vinculada a un proveedor y hay unidades disponibles en el lote,\
  **CUANDO** se solicita y después se confirma la salida física autorizada,\
  **ENTONCES** el stock disminuye una vez al despachar y la salida queda vinculada al proveedor, recepción y lote.
- **DADO** que se intenta devolver más unidades que las disponibles o registrar un crédito sin confirmación,\
  **CUANDO** se procesa la solicitud,\
  **ENTONCES** no se registra la cantidad excedente ni se confirma un crédito no acreditado.

*Referencias.* Viaje INV-13. Páginas del diagrama `06` (relación temática). Informe pp. 9, 14, 16 y 18.

#### HU-INV-14 — Encargado consulta indicadores logísticos de su ámbito

Como Encargado de Inventario autorizado a consultar indicadores, quiero ver existencias, vencimientos y movimientos de mi ámbito, para identificar necesidades de reposición y diferencias.

**Criterios de aceptación**

- **DADO** que la persona tiene concedida la facultad limitada de consultar indicadores logísticos de A y existen movimientos y vencimientos,\
  **CUANDO** consulta indicadores logísticos de A,\
  **ENTONCES** los indicadores usan los datos vigentes de A y puede abrir el movimiento autorizado que explica una diferencia.
- **DADO** que el informe incluye columnas comerciales fuera de su permiso u otra sucursal,\
  **CUANDO** intenta consultarlas por acceso directo,\
  **ENTONCES** se deniega ese alcance y no se muestran costos, márgenes ni datos ajenos.

**Por definir.** Facultad limitada sobre reportes de sucursal y datos que quedan visibles para Inventario.

*Referencias.* Viaje INV-14. Páginas del diagrama `06` (relación temática). Informe pp. 9, 14, 16 y 18.

#### HU-INV-15 — Recepción con discrepancias ligada a orden y lote

Como encargado de inventario, quiero registrar discrepancias y lotes durante una recepción, para aceptar existencias reales y dejar evidencia de diferencias.

**Criterios de aceptación**

- **DADO** que una línea de orden pide 10 unidades y llegan 6 aptas con lote identificado,\
  **CUANDO** se confirma la primera recepción,\
  **ENTONCES** el stock del lote aumenta 6, quedan 4 pendientes y el registro conserva línea, proveedor, fecha, lote y responsable.
- **DADO** que llegan las 4 restantes,\
  **CUANDO** se confirma esa nueva recepción,\
  **ENTONCES** se cierra el pendiente con dos recepciones asociadas sin duplicar las primeras 6.
- **DADO** que la recepción aún es borrador,\
  **CUANDO** se cancela,\
  **ENTONCES** no cambian stock ni cantidades recibidas de la orden.

**Por definir.** Registro y tratamiento de productos o cantidades discrepantes por línea y lote.

*Referencias.* Viaje INV-15. Páginas del diagrama `06` (relación temática). Informe pp. 9, 14, 16 y 18.

#### HU-INV-16 — Conteo y ajuste por ubicación autorizada

Como encargado de inventario, quiero contar y ajustar stock de ubicaciones asignadas, para mantener existencias precisas por bodega.

**Criterios de aceptación**

- **DADO** que el mismo producto está en dos bodegas y existe aprobación para ajustar solo la primera,\
  **CUANDO** se confirma el ajuste,\
  **ENTONCES** la primera conserva un movimiento con saldos, motivo y actor y la segunda permanece igual.
- **DADO** que se reutiliza la aprobación para otro producto o bodega, o el ajuste infringe la política de saldo negativo,\
  **CUANDO** se intenta confirmar,\
  **ENTONCES** se deniega sin consumir una aprobación ajena ni mover inventario.

*Referencias.* Viaje INV-16. Páginas del diagrama `06` (relación temática). Informe pp. 9, 14, 16 y 18.

#### HU-INV-17 — Producto ya registrado: abrir ficha y recepcionar unidades

Como encargado de inventario / bodega, quiero abrir una ficha existente y registrar su recepción, para evitar productos duplicados al ingresar mercadería.

**Criterios de aceptación**

- **DADO** que el código corresponde a una ficha existente, el local tiene 8 unidades y la orden tiene 24 pendientes,\
  **CUANDO** el Encargado abre la ficha y recibe 5 contra la orden,\
  **ENTONCES** el local queda con 13 y la orden conserva 19 pendientes, sin crear otro producto ni variar sus precios o costos por la recepción.
- **DADO** que se abre la ficha o se crea una propuesta de pedido sin confirmación de recepción,\
  **CUANDO** se consulta el inventario,\
  **ENTONCES** las 8 unidades originales y las existencias de otros locales se conservan.

**Historias relacionadas.** HU-INV-02, HU-COM-05, HU-COM-06.

*Referencias.* Viaje INV-17. Diagrama `06:J6/J8/K2/K5` (ficha existente y recepción); comparte la recepción con `COM-05/06`, sin duplicarla. Informe pp. 9, 14, 16 y 18.

#### HU-INV-18 — Ejecutar un ajuste de inventario aprobado

Como Encargado de Inventario autorizado, quiero aplicar una aprobación al conteo que la originó, para corregir existencias una sola vez.

**Criterios de aceptación**

- **DADO** que el saldo es 8 y existe aprobación vigente para dejar 6 del producto y ubicación indicados,\
  **CUANDO** el Encargado aplica el ajuste y luego reenvía esa confirmación,\
  **ENTONCES** el saldo termina en 6 y hay un único movimiento con saldos, motivo y responsables.
- **DADO** que la autorización es para otro producto, ubicación o cantidad,\
  **CUANDO** se intenta utilizarla,\
  **ENTONCES** el saldo permanece en 8 y no se consume la aprobación.

**Historias relacionadas.** HU-INV-06, HU-AUT-07.

*Referencias.* Viaje INV-06, ejecución del ajuste. Diagrama 06, conteo y movimientos autorizados. Informe pp. 14 y 16.

### Proveedores, compras y recepción

#### HU-COM-01 — Crear y editar proveedor

Como administrador de sucursal, quiero registrar y mantener proveedores, para organizar las compras conservando su historial.

**Criterios de aceptación**

- **DADO** que el administrador tiene acceso a proveedores en su ámbito,\
  **CUANDO** registra o edita los datos requeridos,\
  **ENTONCES** el proveedor queda disponible para compras autorizadas y el sistema señala una posible duplicación al detectar una coincidencia.
- **DADO** que hay órdenes vinculadas al proveedor,\
  **CUANDO** se desactiva su ficha,\
  **ENTONCES** se conserva el historial y el proveedor deja de ofrecerse en nuevas órdenes donde esté inactivo.

*Referencias.* Viaje COM-01. Páginas del diagrama `03`, `06` (relación temática). Informe pp. 14, 16 y 18.

#### HU-COM-02 — Generar propuesta de reposición desde mínimos

Como encargado de inventario, quiero obtener una propuesta de reposición por mínimos, para pedir solo las unidades que realmente faltan.

**Criterios de aceptación**

- **DADO** que hay existencias por debajo del mínimo y parte de la reposición ya está encargada,\
  **CUANDO** se genera la propuesta,\
  **ENTONCES** la cantidad sugerida considera lo pendiente y puede revisarse antes de enviarse, sin emitir una orden al proveedor.
- **DADO** que la necesidad ya está cubierta o se repite la misma confirmación de propuesta,\
  **CUANDO** se solicita otra vez,\
  **ENTONCES** no se sugieren cantidades negativas ni se duplica una orden.

*Referencias.* Viaje COM-02. Páginas del diagrama `03`, `06` (relación temática). Informe pp. 14, 16 y 18.

#### HU-COM-03 — Crear orden de compra manual

Como encargado de inventario autorizado, quiero crear una orden de compra manual, para formalizar las cantidades y costos esperados.

**Criterios de aceptación**

- **DADO** que un gestor de compras tiene alcance sobre la sucursal y sus productos,\
  **CUANDO** prepara una orden manual,\
  **ENTONCES** cada línea conserva producto, cantidad y costo previsto y puede editarse antes de la aprobación.
- **DADO** que se guarda una orden válida,\
  **CUANDO** se consultan inventario y caja,\
  **ENTONCES** la orden está disponible para seguimiento y los saldos de inventario y caja permanecen iguales.
- **DADO** que se intenta incluir un producto fuera del ámbito autorizado,\
  **CUANDO** se confirma la orden,\
  **ENTONCES** se rechaza la línea y se informa qué debe corregirse.

*Referencias.* Viaje COM-03. Páginas del diagrama `03`, `06` (relación temática). Informe pp. 14, 16 y 18.

#### HU-COM-04 — Autorizar, rechazar o escalar compra

Como Administrador de Sucursal, quiero decidir sobre compras dentro de mis facultades y escalar las restantes, para controlar el abastecimiento sin exceder mi alcance.

**Criterios de aceptación**

- **DADO** que una solicitud pendiente está dentro de las facultades del responsable en A,\
  **CUANDO** se aprueba y se repite la confirmación,\
  **ENTONCES** se emite una sola orden vinculada a la solicitud, con registro de decisor y fecha.
- **DADO** que la solicitud está dentro del alcance del responsable,\
  **CUANDO** la rechaza con motivo,\
  **ENTONCES** se conserva la solicitud con cantidades y proveedor originales y no se emite orden.
- **DADO** que la solicitud excede la facultad asignada,\
  **CUANDO** se escala según la política vigente,\
  **ENTONCES** se asigna al responsable competente, se conserva el historial y no se emite orden durante el escalamiento.

**Por definir.** Límites y responsables para aprobar o escalar una compra.

*Referencias.* Viaje COM-04. Páginas del diagrama `03`, `06` (relación temática). Informe pp. 14, 16 y 18.

#### HU-COM-05 — Registrar recepción completa

Como encargado de inventario, quiero registrar la recepción de una compra, para incorporar a inventario solamente la mercadería recibida.

**Criterios de aceptación**

- **DADO** que un encargado autorizado recibe completas y conformes las líneas de una orden,\
  **CUANDO** confirma la recepción,\
  **ENTONCES** el stock del local aumenta por lo recibido y se registra fecha, responsable y proveedor, con cantidad pendiente cero.
- **DADO** que la recepción ya está aplicada,\
  **CUANDO** se reenvía la misma confirmación,\
  **ENTONCES** el saldo y la orden mantienen un solo movimiento de entrada.

**Por definir.** Tratamiento de la documentación de recepción y criterios de conformidad.

*Referencias.* Viaje COM-05. Páginas del diagrama `03`, `06` (relación temática). Informe pp. 14, 16 y 18.

#### HU-COM-06 — Registrar recepción parcial y diferencias

Como encargado de inventario, quiero registrar recepciones parciales y diferencias, para mantener pendientes verificables para el proveedor.

**Criterios de aceptación**

- **DADO** que la orden pide 10 y llegan 6 aptas, 2 dañadas y faltan 2,\
  **CUANDO** se confirma la recepción parcial,\
  **ENTONCES** el stock vendible aumenta 6 y la orden muestra 4 pendientes de resolver, con daño y faltante vinculados a línea, proveedor e incidencia.
- **DADO** que existen pendientes sin resolver o la recepción ya fue aplicada,\
  **CUANDO** se intenta marcar la orden como completa o confirmar otra vez la misma entrega,\
  **ENTONCES** la orden conserva el pendiente y no se duplica el ingreso.

**Por definir.** Resolución de unidades rechazadas, faltantes o pendientes de reposición.

*Referencias.* Viaje COM-06. Páginas del diagrama `03`, `06` (relación temática). Informe pp. 14, 16 y 18.

#### HU-COM-07 — Seguimiento de orden y entrega atrasada

Como administrador de sucursal, quiero consultar órdenes de compra atrasadas, para hacer seguimiento a las entregas pendientes.

**Criterios de aceptación**

- **DADO** que una orden tiene unidades pendientes y su fecha prometida es anterior a la fecha de consulta,\
  **CUANDO** el administrador revisa sus compras,\
  **ENTONCES** la orden se muestra como atrasada sin marcarla recibida.
- **DADO** que un responsable autorizado reprograma la entrega,\
  **CUANDO** se consulta el historial,\
  **ENTONCES** se ve la nueva fecha y se conserva la anterior junto con el actor y la fecha de cambio.

*Referencias.* Viaje COM-07. Páginas del diagrama `03`, `06` (relación temática). Informe pp. 14, 16 y 18.

#### HU-COM-08 — Repetir pedido anterior sin duplicar stock

Como administrador de sucursal, quiero repetir una orden anterior como nueva propuesta, para agilizar un pedido sin alterar su historial.

**Criterios de aceptación**

- **DADO** que existe una orden histórica y el usuario puede comprar al proveedor vigente,\
  **CUANDO** la usa como base de una nueva,\
  **ENTONCES** se crea un borrador editable sin cambiar la histórica, copiar su estado de recepción ni sumar inventario.
- **DADO** que un producto está inactivo o el proveedor ya no puede elegirse,\
  **CUANDO** se intenta continuar con el nuevo pedido,\
  **ENTONCES** se identifica qué debe corregirse y se impide emitirlo con datos no autorizados.

*Referencias.* Viaje COM-08. Páginas del diagrama `03`, `06` (relación temática). Informe pp. 14, 16 y 18.

### Punto de venta y cobros

#### HU-POS-01 — Iniciar venta en caja autorizada

Como cajero, quiero abrir el punto de venta de mi caja autorizada, para atender clientes desde el turno correcto.

**Criterios de aceptación**

- **DADO** que el Cajero tiene sucursal, terminal y turno autorizados con caja abierta,\
  **CUANDO** abre POS,\
  **ENTONCES** se muestran los datos de la operación y puede preparar una venta en ese ámbito.
- **DADO** que la caja requerida está cerrada, el turno no está habilitado o la caja es ajena,\
  **CUANDO** intenta confirmar la venta,\
  **ENTONCES** el sistema explica el requisito y no registra operación.

*Referencias.* Viaje POS-01. Páginas del diagrama `05` (relación temática). Informe pp. 12, 14, 16 y 18.

#### HU-POS-02 — Añadir productos y validar stock/precio

Como cajero, quiero buscar productos y modificar cantidades en el carrito, para preparar una venta con precio y stock correctos.

**Criterios de aceptación**

- **DADO** que el producto está habilitado en A y tiene precio distinto en B,\
  **CUANDO** el Cajero lo agrega al carrito de A y cambia la cantidad,\
  **ENTONCES** se aplican precio y disponibilidad de A y se recalcula el importe con los descuentos y tratamiento tributario vigentes, sin descontar stock aún.
- **DADO** que la cantidad ya no está disponible o el precio no puede editarlo el Cajero,\
  **CUANDO** intenta confirmar o modificar ese precio,\
  **ENTONCES** se indica la corrección permitida, se protege el precio y no se acepta un importe desactualizado.

*Referencias.* Viaje POS-02. Páginas del diagrama `05` (relación temática). Informe pp. 12, 14, 16 y 18.

#### HU-POS-03 — Venta en efectivo y cálculo de vuelto

Como cajero, quiero cobrar una venta en efectivo y calcular vuelto, para registrar venta, efectivo y descuento de stock una sola vez.

**Criterios de aceptación**

- **DADO** que el total es $1.300 y el turno está habilitado,\
  **CUANDO** el Cajero confirma $2.000 recibidos en efectivo,\
  **ENTONCES** se muestra vuelto de $700, el turno suma $1.300 y la venta y la salida de stock se registran una sola vez.
- **DADO** que se intenta un pago íntegro de $1.300 con solo $1.200,\
  **CUANDO** el Cajero confirma,\
  **ENTONCES** se informa el faltante de $100 y no se registra cobro, venta ni salida.
- **DADO** que el cobro fue confirmado pero se perdió la respuesta,\
  **CUANDO** se reenvía la misma operación,\
  **ENTONCES** se recupera la misma referencia sin duplicar cobro ni movimiento.

*Referencias.* Viaje POS-03. Páginas del diagrama `05` (relación temática). Informe pp. 12, 14, 16 y 18.

#### HU-POS-04 — Pago con tarjeta aprobado o rechazado

Como cajero, quiero registrar el resultado de un pago con tarjeta, para evitar declarar cobrada una transacción rechazada.

**Criterios de aceptación**

- **DADO** que la operación con tarjeta tiene un rechazo definitivo,\
  **CUANDO** se registra la respuesta,\
  **ENTONCES** el intento queda rechazado, el carrito sigue disponible y no se registra venta pagada, salida de stock ni ingreso de efectivo.
- **DADO** que el medio confirma el importe con una referencia única,\
  **CUANDO** se procesa esa respuesta incluso si vuelve a llegar,\
  **ENTONCES** la venta queda vinculada una vez al cobro y la caja de efectivo conserva su saldo.
- **DADO** que el medio aún no confirma el resultado,\
  **CUANDO** el Cajero consulta la operación,\
  **ENTONCES** el cobro figura pendiente hasta su conciliación.

**Por definir.** Confirmaciones del proveedor y tratamiento de intentos con resultado incierto.

*Referencias.* Viaje POS-04. Páginas del diagrama `05` (relación temática). Informe pp. 12, 14, 16 y 18.

#### HU-POS-05 — Pago mixto o transferencia

Como cajero, quiero combinar medios de pago en una venta, para cuadrar cada cobro sin confundirlo con efectivo.

**Criterios de aceptación**

- **DADO** que una venta por $10.000 contempla $4.000 netos en efectivo y $6.000 por transferencia habilitada,\
  **CUANDO** ambos componentes se confirman con evidencia aplicable,\
  **ENTONCES** la venta queda pagada con desglose de ambos importes y el efectivo del turno suma solo $4.000.
- **DADO** que la transferencia aún no se verificó o la suma no cubre el total,\
  **CUANDO** se intenta cerrar la operación como pagada,\
  **ENTONCES** se conservan los estados e importes realmente registrados y no se declara pagada la venta.

**Por definir.** Verificación de transferencias y tratamiento de componentes ya recibidos al cancelar.

*Referencias.* Viaje POS-05. Páginas del diagrama `05` (relación temática). Informe pp. 12, 14, 16 y 18.

#### HU-POS-06 — Descuento autorizado vinculado al carrito

Como cajero, quiero solicitar y aplicar un descuento autorizado, para ofrecer excepciones sin exceder los límites de mi caja.

**Criterios de aceptación**

- **DADO** que el descuento requiere autorización según la política,\
  **CUANDO** el Cajero lo solicita sobre un carrito identificado,\
  **ENTONCES** el responsable autorizado puede revisar alcance, carrito y descuento y el total anterior se conserva hasta la aprobación.
- **DADO** que se aprueba un descuento vigente para ese carrito y se confirma la venta sin cambios,\
  **CUANDO** se aplica el descuento,\
  **ENTONCES** se registra una única aplicación y su aprobador.
- **DADO** que se rechaza, vence o cambian productos, cantidades o total aprobado,\
  **CUANDO** se intenta usar la decisión anterior,\
  **ENTONCES** se impide aplicarla y se requiere una nueva validación.

**Por definir.** Límites de descuento y reenvío tras un cambio del carrito.

*Referencias.* Viaje POS-06. Páginas del diagrama `05` (relación temática). Informe pp. 12, 14, 16 y 18.

#### HU-POS-07 — Venta a fiado con autorización

Como cajero, quiero vender a fiado a un cliente autorizado, para registrar deuda sin confundirla con dinero cobrado.

**Criterios de aceptación**

- **DADO** que el cliente tiene $3.000 de deuda, límite de $10.000 y una venta elegible de $5.000,\
  **CUANDO** el Cajero confirma el fiado conforme a la política,\
  **ENTONCES** se registra una venta a crédito y un cargo del cliente, que queda debiendo $8.000 sin ingreso de efectivo.
- **DADO** que el cliente no está identificado, supera el límite autorizado o se reutiliza una aprobación de otra venta,\
  **CUANDO** se intenta cobrar a fiado,\
  **ENTONCES** no se registra la venta a crédito ni se modifica la deuda.

**Historias relacionadas.** HU-FIA-02, HU-FIA-05.

*Referencias.* Viaje POS-07. Páginas del diagrama `05` (relación temática). Informe pp. 12, 14, 16 y 18.

#### HU-POS-08 — Venta con producto sin stock

Como cajero, quiero corregir un carrito con stock insuficiente, para evitar ventas de unidades inexistentes.

**Criterios de aceptación**

- **DADO** que el carrito pide 3 unidades y quedan 2 disponibles en la sucursal,\
  **CUANDO** se intenta confirmar sin una excepción aplicable,\
  **ENTONCES** se identifica el producto y la disponibilidad real y se conserva el carrito para corregirlo sin generar cobro ni stock negativo.
- **DADO** que dos carritos compiten por la última unidad,\
  **CUANDO** se confirman sin una excepción autorizada,\
  **ENTONCES** solo uno puede descontar la unidad y el otro recibe un resultado de disponibilidad insuficiente.

**Por definir.** Si se admiten excepciones de stock y bajo qué condiciones.

*Referencias.* Viaje POS-08. Páginas del diagrama `05` (relación temática). Informe pp. 12, 14, 16 y 18.

#### HU-POS-09 — Cancelar venta pendiente o abandonar carrito

Como Cajero, quiero cancelar una venta aún no confirmada, para dejar sin efecto su preparación sin registrar movimientos comerciales.

**Criterios de aceptación**

- **DADO** que hay un carrito sin cobros ni venta confirmada,\
  **CUANDO** el Cajero solicita cancelarlo y confirma después de la advertencia,\
  **ENTONCES** se descarta el carrito, puede iniciar otro y no se registran venta, anulación, documento ni deuda.
- **DADO** que la persona cancela la advertencia o existe un pago ya iniciado,\
  **CUANDO** intenta abandonar la operación,\
  **ENTONCES** se conserva el carrito al cancelar la advertencia y un pago iniciado se tramita según su estado antes de declarar descartada la operación.

**Por definir.** Cancelación y conciliación de una venta con un intento de cobro iniciado.

*Referencias.* Viaje POS-09. Páginas del diagrama `05` (relación temática). Informe pp. 12, 14, 16 y 18.

#### HU-POS-10 — Estados independientes de venta, cobro y documento

Como Cajero, quiero distinguir el estado de la venta, del pago y del documento, para saber qué acción corresponde ante una incidencia sin duplicar cobros.

**Criterios de aceptación**

- **DADO** que el pago está confirmado pero la emisión documental falla,\
  **CUANDO** se consulta la venta,\
  **ENTONCES** se muestran por separado la venta, el cobro confirmado y el estado documental con acción de seguimiento, manteniendo un solo cobro.
- **DADO** que el pago está rechazado o el documento sigue pendiente,\
  **CUANDO** se consulta el estado correspondiente,\
  **ENTONCES** no se muestra la venta como pagada por el rechazo ni se declara emitido un documento sin evidencia, y se identifica al contribuyente de la sucursal.

*Referencias.* Viaje POS-10. Páginas del diagrama `05` (relación temática). Informe pp. 12, 14, 16 y 18.

#### HU-POS-11 — Consulta de historial y detalle de venta

Como cajero, quiero consultar el historial de ventas autorizado, para revisar operaciones y sus ajustes anteriores.

**Criterios de aceptación**

- **DADO** que hay ventas y correcciones en distintas sucursales y fechas,\
  **CUANDO** un usuario con alcance acotado filtra el historial,\
  **ENTONCES** los resultados coinciden con los filtros autorizados y el detalle muestra actor, importe, referencias reales y correcciones vinculadas.
- **DADO** que se intenta abrir una venta ajena o se navega un detalle permitido,\
  **CUANDO** se procesa la consulta,\
  **ENTONCES** se bloquea el acceso ajeno y consultar no modifica la venta.

*Referencias.* Viaje POS-11. Páginas del diagrama `05` (relación temática). Informe pp. 12, 14, 16 y 18.

#### HU-POS-12 — Supervisor registra una venta en una caja asignada

Como Supervisor de Caja, quiero registrar una venta con mi propia identidad en una caja de mi ámbito, para atender una operación sin perder la trazabilidad.

**Criterios de aceptación**

- **DADO** que un Supervisor tiene asignada una caja de su sucursal y el turno está habilitado,\
  **CUANDO** confirma una venta válida,\
  **ENTONCES** la operación se registra a su nombre y con su función, aplicando las validaciones de stock, importe, pago y excepciones.
- **DADO** que la caja es ajena, el turno no está habilitado o falta autorización para una excepción,\
  **CUANDO** intenta completar la operación,\
  **ENTONCES** se deniega la acción sin venta ni movimiento.

*Referencias.* Viaje POS-12. Diagrama `04` (ámbito de cajas), `05` (validaciones del flujo de venta). Matriz del informe, p. 14 (acceso de Supervisor a POS). Informe pp. 12, 14, 16 y 18.

#### HU-POS-13 — Cajero consulta productos y precios sin iniciar venta

Como cajero / vendedor, quiero consultar productos y precios sin confirmar una venta, para informar al cliente sin mover inventario.

**Criterios de aceptación**

- **DADO** que un Cajero puede consultar artículos del local,\
  **CUANDO** busca un código o nombre sin abrir una venta,\
  **ENTONCES** ve la disponibilidad y el precio permitidos de su sucursal, sin costos fuera de su permiso ni modificación de carrito o stock.
- **DADO** que el producto no existe en el catálogo autorizado,\
  **CUANDO** realiza la búsqueda,\
  **ENTONCES** se informa que no hay coincidencia y no se crea un artículo.

*Referencias.* Viaje POS-13. Páginas del diagrama `05` (relación temática). Informe pp. 12, 14, 16 y 18.

#### HU-POS-14 — Cajero consulta ventas propias autorizadas

Como cajero / vendedor, quiero ver mis propias ventas autorizadas, para dar seguimiento a mis operaciones sin acceder a otras personas.

**Criterios de aceptación**

- **DADO** que el Cajero tiene ventas propias y hay ventas de terceros fuera de su alcance,\
  **CUANDO** consulta su historial o intenta abrir un detalle ajeno,\
  **ENTONCES** solo obtiene los registros autorizados y puede distinguir venta, pago y documento.
- **DADO** que su permiso es de consulta,\
  **CUANDO** intenta devolver o corregir una de sus ventas,\
  **ENTONCES** la modificación se deniega y se conservan los estados previos.

*Referencias.* Viaje POS-14. Páginas del diagrama `05` (relación temática). Informe pp. 12, 14, 16 y 18.

#### HU-POS-15 — Documento de venta pendiente y seguimiento

Como Cajero, quiero consultar y dar seguimiento a documentos de venta pendientes, para informar su estado y resolver incidencias sin repetir el cobro.

**Criterios de aceptación**

- **DADO** que la venta está registrada y el documento espera confirmación,\
  **CUANDO** el Cajero consulta su estado,\
  **ENTONCES** se muestra el seguimiento vinculado a esa venta sin presentar un folio oficial anticipado ni repetir el cobro.
- **DADO** que el emisor confirma y reenvía la respuesta de esa misma emisión,\
  **CUANDO** se procesa el resultado,\
  **ENTONCES** el documento se muestra emitido con una sola referencia asociada a la venta.

**Por definir.** Modalidad de emisión, reintentos y estados documentales.

**Historias relacionadas.** HU-POS-10, HU-CFG-02.

*Referencias.* Viaje POS-15. Páginas del diagrama `05` (relación temática). Informe pp. 12, 14, 16 y 18.

### Devoluciones y anulaciones

#### HU-DEV-01 — Solicitud de devolución de venta existente

Como cajero, quiero solicitar devolución sobre una venta existente, para iniciar un reintegro verificable.

**Criterios de aceptación**

- **DADO** que existe una venta verificable en el ámbito del Cajero,\
  **CUANDO** solicita devolver líneas o unidades con un motivo,\
  **ENTONCES** la solicitud queda pendiente, vinculada a la venta y dirigida a un responsable autorizado, sin cambios de dinero ni stock.
- **DADO** que no existe una venta original válida o la cantidad supera lo devolvible,\
  **CUANDO** se intenta enviar la solicitud,\
  **ENTONCES** el sistema informa qué debe corregirse y no se registra un reintegro.

*Referencias.* Viaje DEV-01. Páginas del diagrama `04`, `05` (relación temática). Informe pp. 14, 16 y 18.

#### HU-DEV-02 — Aprobar, rechazar o escalar devolución

Como Supervisor de Caja, quiero revisar solicitudes de devolución y decidir las que están dentro de mis facultades, para controlar los reintegros y escalar las excepciones.

**Criterios de aceptación**

- **DADO** que el Supervisor tiene alcance de caja y la devolución cumple su límite,\
  **CUANDO** aprueba con motivo,\
  **ENTONCES** la decisión queda ligada a la venta, unidades e importe, registra persona y fecha y habilita una sola ejecución.
- **DADO** que el responsable rechaza o el caso excede su facultad,\
  **CUANDO** registra el rechazo o escala según la política,\
  **ENTONCES** se conserva la trazabilidad y no cambian caja, inventario ni venta por la decisión.
- **DADO** que un Supervisor de otra caja intenta aprobar,\
  **CUANDO** se procesa la acción,\
  **ENTONCES** se deniega el cambio y se conserva el estado anterior.

**Por definir.** Autoridad, límites y escalamiento de devoluciones.

*Referencias.* Viaje DEV-02. Páginas del diagrama `04`, `05` (relación temática). Informe pp. 14, 16 y 18.

#### HU-DEV-03 — Devolución total

Como cajero autorizado, quiero registrar una devolución total aprobada, para reintegrar lo pagado y tratar correctamente las unidades devueltas.

**Criterios de aceptación**

- **DADO** que una venta pagada de dos unidades se devuelve completa con permiso y solo una unidad está apta para vender,\
  **CUANDO** se confirma la devolución,\
  **ENTONCES** se registra un ajuste por el importe efectivamente cobrado, solo una unidad vuelve al stock vendible y el reporte neto refleja la corrección sin borrar la venta.
- **DADO** que corresponde corrección documental,\
  **CUANDO** se consulta la devolución,\
  **ENTONCES** se muestra el vínculo con el documento original y la emisión solo figura confirmada cuando existe evidencia del emisor.

*Referencias.* Viaje DEV-03. Páginas del diagrama `04`, `05` (relación temática). Informe pp. 14, 16 y 18.

#### HU-DEV-04 — Devolución parcial

Como cajero, quiero registrar una devolución parcial, para reembolsar solo las unidades aceptadas.

**Criterios de aceptación**

- **DADO** que se vendieron dos unidades a $1.000 netos cada una y hay autorización para devolver una,\
  **CUANDO** se confirma la devolución parcial,\
  **ENTONCES** se registra el ajuste por $1.000 y el reintegro conserva su medio y estado, queda una unidad devolvible y el stock vendible suma una solo si está apta.
- **DADO** que queda una unidad devolvible o ya se confirmó la misma devolución,\
  **CUANDO** se intenta devolver dos o se reenvía la confirmación,\
  **ENTONCES** el exceso se rechaza y ningún reenvío duplica el reintegro ni la reposición.

*Referencias.* Viaje DEV-04. Páginas del diagrama `04`, `05` (relación temática). Informe pp. 14, 16 y 18.

#### HU-DEV-05 — Anulación diferenciada de devolución

Como supervisor de caja, quiero anular una venta conforme a su estado y política, para diferenciar anulación de devolución.

**Criterios de aceptación**

- **DADO** que la política vigente permite anular una venta en su estado de pago y documento,\
  **CUANDO** un Supervisor autorizado confirma la anulación,\
  **ENTONCES** se registra una anulación vinculada con los efectos comerciales, financieros, de stock y documentales que correspondan, conservando la venta original.
- **DADO** que la venta está fuera de la ventana o condición autorizada,\
  **CUANDO** se intenta anular,\
  **ENTONCES** se rechaza sin borrar la venta ni convertirla en devolución.

**Por definir.** Elegibilidad para anular y efectos según pago y documento.

*Referencias.* Viaje DEV-05. Páginas del diagrama `04`, `05` (relación temática). Informe pp. 14, 16 y 18.

#### HU-DEV-06 — Supervisor verifica venta original y reintegro

Como supervisor de caja, quiero verificar la venta original y el reintegro, para evitar que una devolución exceda lo cobrado.

**Criterios de aceptación**

- **DADO** que se solicitó un reintegro para una venta identificada en la caja asignada,\
  **CUANDO** el Supervisor revisa la operación,\
  **ENTONCES** ve el medio original, lo cobrado, lo ya reintegrado y el saldo elegible, incluidos los efectos permitidos sobre stock.
- **DADO** que el importe excede el saldo elegible o la operación autorizada ya fue ejecutada,\
  **CUANDO** se intenta confirmar,\
  **ENTONCES** se rechaza el exceso o la repetición y una unidad no apta queda fuera del stock vendible.

*Referencias.* Viaje DEV-06. Páginas del diagrama `04`, `05` (relación temática). Informe pp. 14, 16 y 18.

#### HU-DEV-07 — Resolver autorización de anulación

Como Supervisor de Caja, quiero revisar la venta y el motivo de una anulación solicitada, para aprobarla o rechazarla dentro de mis facultades sin confundirla con una devolución.

**Criterios de aceptación**

- **DADO** que hay una solicitud de anulación vigente y el responsable tiene alcance y facultad,\
  **CUANDO** la aprueba,\
  **ENTONCES** queda una autorización para esa venta y anulación, con actor, fecha y motivo, sin ejecutar aún la corrección.
- **DADO** que el responsable competente rechaza la solicitud con motivo,\
  **CUANDO** se registra la decisión,\
  **ENTONCES** el estado de la solicitud y el historial reflejan el rechazo, sin afectar venta, caja o stock.
- **DADO** que la solicitud excede la facultad del Supervisor,\
  **CUANDO** intenta resolverla,\
  **ENTONCES** se deniega la decisión y el caso puede escalar según la política, sin modificar la venta.

**Por definir.** Autoridad, vigencia y condiciones para autorizar anulaciones.

**Historias relacionadas.** HU-DEV-05.

*Referencias.* Diagramas 03, 04 y 05, autorización de correcciones de venta. Informe pp. 14 y 18.

### Caja y turnos

#### HU-CAJ-01 — Apertura de caja con fondo inicial

Como cajero autorizado, quiero abrir mi caja con un fondo inicial, para comenzar un turno con saldo identificable.

**Criterios de aceptación**

- **DADO** que la caja está cerrada y el Cajero tiene la asignación y autorización de apertura aplicables,\
  **CUANDO** confirma un fondo inicial de $20.000,\
  **ENTONCES** se identifica el nuevo turno, sucursal, caja, responsable, hora y fondo y POS puede operar en ese turno.
- **DADO** que dos confirmaciones intentan abrir turnos incompatibles en la misma caja,\
  **CUANDO** se procesan las solicitudes,\
  **ENTONCES** una sola crea turno y la otra informa que la caja ya está abierta.

**Por definir.** Condiciones de apertura supervisada y turno habilitado.

*Referencias.* Viaje CAJ-01. Páginas del diagrama `04`, `05` (relación temática). Informe pp. 12, 14, 16 y 20.

#### HU-CAJ-02 — Registrar ingreso o retiro de efectivo

Como cajero, quiero registrar ingresos y retiros de efectivo, para mantener correcto el saldo esperado del turno.

**Criterios de aceptación**

- **DADO** que el turno tiene $20.000 esperados,\
  **CUANDO** el operador autorizado registra ingreso de $5.000 y retiro de $3.000 con los motivos exigidos,\
  **ENTONCES** el efectivo esperado queda en $22.000 y el historial conserva ambos movimientos, actores y caja, separados de ventas.
- **DADO** que el importe es negativo, falta un motivo obligatorio o se intenta registrar en otra caja,\
  **CUANDO** se confirma el movimiento,\
  **ENTONCES** se rechaza sin afectar los saldos.

*Referencias.* Viaje CAJ-02. Páginas del diagrama `04`, `05` (relación temática). Informe pp. 12, 14, 16 y 20.

#### HU-CAJ-03 — Clasificar gasto operativo y retiro personal

Como propietario, quiero separar gastos operativos de retiros del propietario, para presentar resultados financieros sin clasificaciones erróneas.

**Criterios de aceptación**

- **DADO** que se registra un gasto operativo y un retiro personal por $2.000 cada uno desde la misma caja,\
  **CUANDO** se consultan efectivo y egresos,\
  **ENTONCES** el efectivo baja $4.000 y solo el gasto operativo reduce el resultado de ese tipo, clasificándose el retiro por separado.
- **DADO** que un gasto se relaciona con una compra de inventario,\
  **CUANDO** se registra con su referencia,\
  **ENTONCES** se puede consultar el vínculo sin generar otra venta ni duplicar el egreso.

*Referencias.* Viaje CAJ-03. Páginas del diagrama `04`, `05` (relación temática). Informe pp. 12, 14, 16 y 20.

#### HU-CAJ-04 — Cierre de turno sin descuadre

Como cajero, quiero cerrar un turno sin descuadre, para dejar constancia de los importes contados y esperados.

**Criterios de aceptación**

- **DADO** que el efectivo esperado y contado coinciden y se cumplen las autorizaciones de cierre,\
  **CUANDO** la persona responsable confirma el arqueo,\
  **ENTONCES** se cierra el turno con saldo esperado, contado y diferencia cero, y se conservan sus movimientos.
- **DADO** que el turno anterior fue cerrado con arqueo,\
  **CUANDO** se abre un nuevo turno en la misma caja,\
  **ENTONCES** sus movimientos, fondo y fecha se registran por separado del turno cerrado.
- **DADO** que el arqueo es obligatorio y aún no existe,\
  **CUANDO** se intenta cerrar el turno,\
  **ENTONCES** se rechaza el cierre y el turno queda abierto.

*Referencias.* Viaje CAJ-04. Páginas del diagrama `04`, `05` (relación temática). Informe pp. 12, 14, 16 y 20.

#### HU-CAJ-05 — Cierre con diferencia de caja

Como cajero, quiero registrar y gestionar un descuadre, para explicar diferencias sin alterar el historial.

**Criterios de aceptación**

- **DADO** que el turno registra $30.000 esperados y el Cajero cuenta $28.000,\
  **CUANDO** guarda el arqueo,\
  **ENTONCES** se registra un faltante de $2.000 con persona y turno, visible en la revisión y en el cierre con observaciones si se autoriza.
- **DADO** que existe un descuadre registrado,\
  **CUANDO** se intenta cuadrar sobrescribiendo movimientos o abrir un turno siguiente,\
  **ENTONCES** el historial conserva el cálculo original y la evidencia del descuadre.

*Referencias.* Viaje CAJ-05. Páginas del diagrama `04`, `05` (relación temática). Informe pp. 12, 14, 16 y 20.

#### HU-CAJ-06 — Consultar historial de múltiples turnos

Como supervisor de caja, quiero consultar el historial de turnos, para revisar movimientos de jornadas anteriores.

**Criterios de aceptación**

- **DADO** que una caja tiene dos turnos históricos con movimientos distintos,\
  **CUANDO** el usuario filtra primero por uno y luego por el otro,\
  **ENTONCES** cada período muestra únicamente movimientos, caja, sucursal y efectivo esperado de ese turno.
- **DADO** que se abre un turno nuevo o se intenta consultar una caja ajena,\
  **CUANDO** se revisa el historial,\
  **ENTONCES** los turnos anteriores se conservan y los movimientos de ámbitos ajenos no aparecen.

*Referencias.* Viaje CAJ-06. Páginas del diagrama `04`, `05` (relación temática). Informe pp. 12, 14, 16 y 20.

#### HU-CAJ-07 — Supervisor gestiona múltiples cajas asignadas

Como supervisor de caja, quiero supervisar varias cajas asignadas, para resolver incidencias sin mezclar turnos.

**Criterios de aceptación**

- **DADO** que el Supervisor tiene dos cajas asignadas y la sucursal tiene una tercera fuera de su ámbito,\
  **CUANDO** consulta turnos y movimientos,\
  **ENTONCES** ve los resultados separados por las dos cajas permitidas y se bloquea el acceso a la tercera.
- **DADO** que el Supervisor ejecuta una acción autorizada en una de sus cajas,\
  **CUANDO** se consulta la bitácora,\
  **ENTONCES** la acción identifica a la persona supervisora, la caja y el turno correctos.

*Referencias.* Viaje CAJ-07. Páginas del diagrama `04`, `05` (relación temática). Informe pp. 12, 14, 16 y 20.

#### HU-CAJ-08 — Supervisor gestiona incidencia de pago rechazado o incierto

Como supervisor de caja, quiero gestionar un cobro rechazado o incierto, para evitar duplicar ingresos durante la conciliación.

**Criterios de aceptación**

- **DADO** que hay un pago rechazado o incierto de una caja asignada,\
  **CUANDO** el Supervisor abre la incidencia,\
  **ENTONCES** ve caja, venta o intento, fecha, actor, referencia y estado verificado.
- **DADO** que el resultado sigue incierto,\
  **CUANDO** el Supervisor intenta cerrar sin evidencia,\
  **ENTONCES** la incidencia sigue pendiente y la venta no figura cobrada por el solo paso del tiempo.
- **DADO** que llega confirmación del medio de pago o evidencia de rechazo,\
  **CUANDO** el Supervisor concilia la operación,\
  **ENTONCES** se registra el resultado y su evidencia, y una respuesta repetida no duplica el cobro.

**Por definir.** Evidencia de rechazo o aprobación y responsable de la conciliación.

*Referencias.* Viaje CAJ-08. Páginas del diagrama `04`, `05` (relación temática). Informe pp. 12, 14, 16 y 20.

#### HU-CAJ-09 — Entrega de turno con incidencias pendientes

Como supervisor de caja, quiero entregar el turno con incidencias registradas, para permitir continuidad y seguimiento del siguiente responsable.

**Criterios de aceptación**

- **DADO** que el turno tiene una diferencia y una incidencia de pago pendientes y la política permite traspasarlo,\
  **CUANDO** los responsables confirman la entrega,\
  **ENTONCES** el receptor puede consultar los pendientes, el historial identifica quién entrega y recibe, y los movimientos previos conservan su autor.
- **DADO** que el traspaso no equivale al cierre según la política vigente,\
  **CUANDO** se consulta el estado de las incidencias,\
  **ENTONCES** siguen abiertas y no se presenta un cierre confirmado solo por la entrega.

**Por definir.** Cuándo se permite entregar un turno con incidencias y qué pendientes conserva.

*Referencias.* Viaje CAJ-09. Páginas del diagrama `04`, `05` (relación temática). Informe pp. 12, 14, 16 y 20.

#### HU-CAJ-10 — Cajero realiza arqueo y solicita cierre supervisor

Como cajero, quiero realizar el arqueo y solicitar cierre al supervisor, para cerrar la jornada con control de diferencias.

**Criterios de aceptación**

- **DADO** que el Cajero cuenta el efectivo y la política exige autorización supervisora,\
  **CUANDO** registra el arqueo y solicita cierre,\
  **ENTONCES** el turno sigue abierto y la solicitud pendiente identifica Cajero, caja, turno, importe esperado, contado y diferencia.
- **DADO** que el arqueo presenta un faltante,\
  **CUANDO** el Supervisor consulta la solicitud,\
  **ENTONCES** puede ver el faltante sin que se cambie el conteo ni se atribuya al Supervisor.

**Por definir.** Cuándo exige autorización el cierre y cómo se gestionan descuadres.

**Historias relacionadas.** HU-CAJ-11.

*Referencias.* Viaje CAJ-10. Páginas del diagrama `04`, `05` (relación temática). Informe pp. 12, 14, 16 y 20.

#### HU-CAJ-11 — Resolver una solicitud de cierre de turno

Como Supervisor de Caja, quiero aprobar o rechazar el arqueo presentado por un Cajero, para cerrar el turno solo con una decisión atribuible.

**Criterios de aceptación**

- **DADO** que hay una solicitud de cierre con arqueo válido de una caja asignada,\
  **CUANDO** el Supervisor aprueba,\
  **ENTONCES** el turno se cierra y el historial distingue al Cajero que contó de la persona que aprobó.
- **DADO** que el Supervisor rechaza con motivo o la solicitud pertenece a otra caja,\
  **CUANDO** intenta resolverla,\
  **ENTONCES** el rechazo autorizado conserva el arqueo con su motivo y el turno abierto, y el intento fuera de alcance no cambia la solicitud.

**Historias relacionadas.** HU-CAJ-10.

*Referencias.* Viaje CAJ-10, decisión sobre el arqueo. Diagramas 04 y 05. Informe pp. 12, 14 y 16.

### Clientes y fiados

#### HU-FIA-01 — Crear y consultar ficha de cliente

Como cajero, quiero crear y consultar fichas de clientes, para asociar cada deuda a una persona correcta.

**Criterios de aceptación**

- **DADO** que la persona tiene facultad vigente para crear fichas de clientes,\
  **CUANDO** registra los datos requeridos y consulta la ficha,\
  **ENTONCES** la ficha se conserva en el ámbito aplicable y muestra el saldo con su origen, sin exigir datos ajenos al propósito.
- **DADO** que el usuario carece de acceso al cliente o el contacto externo no está autorizado,\
  **CUANDO** intenta consultar datos personales o enviar un mensaje,\
  **ENTONCES** se deniega la acción correspondiente y no se exponen datos de otros negocios.

*Referencias.* Viaje FIA-01. Páginas del diagrama `03`, `05` (relación temática). Informe pp. 12, 14, 16 y 18.

#### HU-FIA-02 — Registrar cargo por venta a fiado

Como Cajero, quiero que una venta a fiado genere un cargo en la cuenta del cliente, para conocer la deuda pendiente sin registrarla como efectivo cobrado.

**Criterios de aceptación**

- **DADO** que la venta a crédito es válida y está vinculada al cliente autorizado,\
  **CUANDO** se confirma la operación,\
  **ENTONCES** el libro del cliente muestra un único cargo con importe, venta, fecha y actor, el saldo aumenta y el efectivo se mantiene.
- **DADO** que no puede registrarse el cargo o el cliente no tiene autorización vigente,\
  **CUANDO** se intenta confirmar,\
  **ENTONCES** la venta a fiado no figura como completada y no se registra una deuda sin su venta ni un ingreso en efectivo.

**Historias relacionadas.** HU-POS-07, PRUEBA-TRV-04.

*Referencias.* Viaje FIA-02. Páginas del diagrama `03`, `05` (relación temática). Informe pp. 12, 14, 16 y 18.

#### HU-FIA-03 — Registrar abono parcial

Como cajero, quiero registrar abonos parciales a una deuda, para reducir el saldo y registrar el cobro una sola vez.

**Criterios de aceptación**

- **DADO** que el cliente debe $10.000 y el Cajero confirma un abono en efectivo por $4.000 en su turno,\
  **CUANDO** se procesa y luego se repite la misma confirmación,\
  **ENTONCES** el saldo queda en $6.000 y caja y reportes muestran un solo cobro de $4.000 sin otra venta.
- **DADO** que el importe es negativo, supera el saldo permitido o corresponde a otro cliente,\
  **CUANDO** se intenta confirmar,\
  **ENTONCES** se deniega y quedan intactos saldo, historial y caja.

**Por definir.** Ámbito, medios habilitados y validación del abono.

*Referencias.* Viaje FIA-03. Páginas del diagrama `03`, `05` (relación temática). Informe pp. 12, 14, 16 y 18.

#### HU-FIA-04 — Liquidar saldo y conservar historial

Como cajero, quiero liquidar una deuda y consultar su historial, para mostrar saldo cero conservando los movimientos.

**Criterios de aceptación**

- **DADO** que la deuda vigente es $6.000 y se confirma un abono válido de $6.000,\
  **CUANDO** se consulta la cuenta,\
  **ENTONCES** figura saldada con saldo cero, comprobación del abono y cargos anteriores consultables.
- **DADO** que ya se liquidó el saldo,\
  **CUANDO** se reenvía el abono o se intenta pagar otra vez la misma deuda,\
  **ENTONCES** no hay un nuevo cargo, saldo negativo ni cobro duplicado.

*Referencias.* Viaje FIA-04. Páginas del diagrama `03`, `05` (relación temática). Informe pp. 12, 14, 16 y 18.

#### HU-FIA-05 — Límite de fiado y aprobación extraordinaria

Como cajero, quiero solicitar autorización para exceder un límite de fiado, para ofrecer una excepción controlada al cliente.

**Criterios de aceptación**

- **DADO** que el importe supera el crédito disponible,\
  **CUANDO** el Cajero intenta confirmar el fiado,\
  **ENTONCES** se bloquea la venta a crédito y puede solicitar una excepción por cliente, operación, sucursal e importe.
- **DADO** que el responsable otorga una excepción vigente que identifica cliente, compra e importe,\
  **CUANDO** el Cajero confirma la operación,\
  **ENTONCES** esa venta consume la aprobación una vez y ninguna otra compra puede usarla.
- **DADO** que el responsable rechaza la excepción,\
  **CUANDO** el Cajero intenta confirmar la venta a fiado,\
  **ENTONCES** la venta sigue sin confirmarse a crédito y la deuda no cambia.

**Por definir.** Límites por cliente y alcance de aprobaciones extraordinarias.

*Referencias.* Viaje FIA-05. Páginas del diagrama `03`, `05` (relación temática). Informe pp. 12, 14, 16 y 18.

#### HU-FIA-06 — Seguimiento de deuda y antigüedad

Como administrador de sucursal, quiero consultar la antigüedad de las deudas, para priorizar el seguimiento de clientes pendientes.

**Criterios de aceptación**

- **DADO** que hay cargos y abonos registrados en fechas distintas,\
  **CUANDO** el responsable consulta deuda y antigüedad en un período permitido,\
  **ENTONCES** el total reconcilia con los saldos de los clientes y la antigüedad usa las fechas registradas y la regla acordada.
- **DADO** que existen clientes de ámbitos ajenos o el contacto no está permitido,\
  **CUANDO** se filtra el reporte o se intenta contactar,\
  **ENTONCES** los datos ajenos quedan fuera y cualquier comunicación queda sujeta a autorización.

**Por definir.** Criterio de antigüedad y condiciones de contacto con clientes.

*Referencias.* Viaje FIA-06. Páginas del diagrama `03`, `05` (relación temática). Informe pp. 12, 14, 16 y 18.

### Reportes y estadísticas

#### HU-REP-01 — Reportes por sucursal y rango de fechas

Como administrador de sucursal, quiero filtrar reportes por sucursal y período, para analizar ventas y cobros del intervalo correcto.

**Criterios de aceptación**

- **DADO** que hay ventas, abonos y devoluciones fechados en una sucursal,\
  **CUANDO** el responsable cambia el filtro de período,\
  **ENTONCES** ventas netas, cobros y devoluciones se recalculan con la fecha del evento aplicable y un abono no suma una venta.
- **DADO** que el período seleccionado carece de ventas,\
  **CUANDO** se consulta el reporte,\
  **ENTONCES** el total es $0 y se muestra el estado vacío para ese ámbito.

*Referencias.* Viaje REP-01. Páginas del diagrama `01`, `02`, `03`, `04` (relación temática). Informe pp. 14–15 y 17.

#### HU-REP-02 — Resumen consolidado por marca

Como responsable autorizado de una marca, quiero consultar los resultados consolidados de sus sucursales autorizadas, para comparar el desempeño de los locales de mi ámbito.

**Criterios de aceptación**

- **DADO** que el Administrador General tiene la marca A y existe otra marca B,\
  **CUANDO** consulta el consolidado de A,\
  **ENTONCES** el total coincide con el desglose de sucursales autorizadas y se indica cualquier exclusión por alcance sin exponer datos de B.
- **DADO** que el Administrador de Sucursal carece de la facultad limitada de consolidación,\
  **CUANDO** pide el reporte de marca,\
  **ENTONCES** se deniega el agregado y permanece disponible su reporte de sucursal.

**Por definir.** Facultad limitada de consolidación de marca para Administración de Sucursal.

*Referencias.* Viaje REP-02. Páginas del diagrama `01`, `02`, `03`, `04` (relación temática). Informe pp. 14–15 y 17.

#### HU-REP-03 — Resumen consolidado por organización

Como Propietario, quiero consultar los resultados de mi organización y de sus marcas, para entender el desempeño conjunto de mis negocios.

**Criterios de aceptación**

- **DADO** que el Propietario tiene acceso a una organización con varias marcas,\
  **CUANDO** consulta el consolidado y abre una marca,\
  **ENTONCES** los totales se desglosan por marca autorizada y se distinguen ventas, cobros, deuda, gastos y margen estimado.
- **DADO** que un Administrador General solo tiene acceso a marca o el usuario pide otra organización,\
  **CUANDO** solicita el consolidado de organización,\
  **ENTONCES** se deniega el ámbito no autorizado sin exponer agregados ajenos.

**Por definir.** Facultad limitada de consolidación de organización para Administración General.

*Referencias.* Viaje REP-03. Páginas del diagrama `01`, `02`, `03`, `04` (relación temática). Informe pp. 14–15 y 17.

#### HU-REP-04 — Cálculo de margen estimado y movimientos

Como propietario, quiero consultar márgenes estimados y movimientos, para distinguir ventas, costos y retiros.

**Criterios de aceptación**

- **DADO** que existen ventas, costos, gastos operativos y retiros personales identificados,\
  **CUANDO** se calcula el margen para un período,\
  **ENTONCES** se muestra un margen estimado basado en los importes aplicables y los retiros personales quedan separados de los gastos operativos.
- **DADO** que faltan costos para algunos productos,\
  **CUANDO** se consulta el resultado,\
  **ENTONCES** se identifica qué datos faltan y queda visible que el margen es una estimación.

*Referencias.* Viaje REP-04. Páginas del diagrama `01`, `02`, `03`, `04` (relación temática). Informe pp. 14–15 y 17.

#### HU-REP-05 — Exportación de reportes autorizados

Como propietario, quiero exportar reportes de mi ámbito, para compartir información sin exponer otros negocios.

**Criterios de aceptación**

- **DADO** que el Propietario filtra un reporte por sucursal y período y puede exportarlo,\
  **CUANDO** descarga el archivo,\
  **ENTONCES** contiene las filas y valores autorizados del filtro, con fechas y moneda coherentes.
- **DADO** que la descarga solicita expresamente una organización ajena,\
  **CUANDO** se intenta exportar,\
  **ENTONCES** el servidor la deniega sin entregar un archivo con datos de ese ámbito.
- **DADO** que el usuario puede exportar totales pero no datos personales del cliente,\
  **CUANDO** descarga el reporte autorizado,\
  **ENTONCES** el archivo conserva los totales permitidos y no contiene datos personales.

*Referencias.* Viaje REP-05. Páginas del diagrama `01`, `02`, `03`, `04` (relación temática). Informe pp. 14–15 y 17.

#### HU-REP-06 — Comparar ventas y cobros por período sin doble contabilización

Como propietario, quiero comparar ventas y cobros por período, para evitar duplicar abonos y devoluciones en los indicadores.

**Criterios de aceptación**

- **DADO** que en el período se registra una venta de $10.000 en efectivo, una de $5.000 a fiado y un abono de $2.000,\
  **CUANDO** se consulta el reporte,\
  **ENTONCES** ventas son $15.000, cobros $12.000 y deuda pendiente $3.000, con el abono contabilizado solo como cobro.
- **DADO** que el abono ocurre en el período siguiente,\
  **CUANDO** se consultan ambos períodos,\
  **ENTONCES** las ventas permanecen en su fecha y el abono figura como cobro en su propio período.

*Referencias.* Viaje REP-06. Páginas del diagrama `01`, `02`, `03`, `04` (relación temática). Informe pp. 14–15 y 17.

### Calendario y actividades

#### HU-CAL-01 — Crear recordatorio de entrega o actividad

Como administrador de sucursal, quiero crear recordatorios y actividades de la sucursal, para organizar entregas y tareas próximas.

**Criterios de aceptación**

- **DADO** que la persona tiene facultad de edición y una entrega corresponde a una orden existente,\
  **CUANDO** crea un recordatorio,\
  **ENTONCES** la actividad queda en su sucursal con fecha y referencia navegable a la orden sin marcarla recibida.
- **DADO** que la actividad es general o pertenece a otro ámbito,\
  **CUANDO** se intenta guardarla,\
  **ENTONCES** una actividad autorizada puede quedar sin orden y la creación en ámbito ajeno se rechaza.

*Referencias.* Viaje CAL-01. Páginas del diagrama `03`, `06` (relación temática). Informe pp. 14 y 17.

#### HU-CAL-02 — Vista consolidada de actividades de marca

Como administrador general, quiero ver un calendario consolidado de la marca, para coordinar actividades de varias sucursales.

**Criterios de aceptación**

- **DADO** que el Administrador General tiene una marca con dos locales autorizados y otro fuera de alcance,\
  **CUANDO** consulta la agenda consolidada con un filtro de fecha,\
  **ENTONCES** se ven una sola vez las actividades correspondientes, con sucursal y responsable, sin datos del otro local.
- **DADO** que carece de facultad de edición sobre determinado evento,\
  **CUANDO** intenta modificarlo desde el consolidado,\
  **ENTONCES** se deniega el cambio y el evento conserva su estado.

*Referencias.* Viaje CAL-02. Páginas del diagrama `03`, `06` (relación temática). Informe pp. 14 y 17.

#### HU-CAL-03 — Consultar y marcar actividad de calendario de sucursal

Como administrador de sucursal, quiero consultar y marcar el estado de mis actividades, para seguir compromisos sin cambiar los de otras sucursales.

**Criterios de aceptación**

- **DADO** que el Administrador tiene facultad sobre una actividad de su sucursal,\
  **CUANDO** registra su finalización,\
  **ENTONCES** se actualiza el estado y se preservan ámbito y responsable sin recepcionar mercadería.
- **DADO** que el Cajero o Supervisor solo tiene permiso de consulta, o una actividad pertenece a un ámbito ajeno,\
  **CUANDO** intenta marcarla como completada,\
  **ENTONCES** se deniega la modificación y se conserva el estado original.

*Referencias.* Viaje CAL-03. Páginas del diagrama `03`, `06` (relación temática). Informe pp. 14 y 17.

### Autorizaciones

#### HU-AUT-01 — Solicitar autorización vinculada a operación

Como trabajador que necesita ejecutar una operación restringida, quiero enviar una solicitud vinculada a esa operación, para que el responsable pueda decidir sobre el caso concreto.

**Criterios de aceptación**

- **DADO** que una operación requiere autorización y tiene referencia, ámbito e importe o cantidad,\
  **CUANDO** el solicitante envía la petición,\
  **ENTONCES** queda pendiente, identifica operación, solicitante y alcance y permite al responsable autorizado abrir el detalle.
- **DADO** que la solicitud queda pendiente o se refiere a otro tipo de operación,\
  **CUANDO** se intenta usarla para ejecutar un cambio,\
  **ENTONCES** se bloquea el efecto comercial y no se amplía la autorización a otra operación.

*Referencias.* Viaje AUT-01. Páginas del diagrama `00`, `01`, `02`, `03`, `04`, `05`, `06` (relación temática). Informe pp. 13–15 y 18–19.

#### HU-AUT-02 — Aprobar o rechazar una solicitud

Como Supervisor de Caja, quiero aprobar o rechazar solicitudes dentro de mi alcance, para que cada excepción tenga una decisión atribuible y aplicable a su operación.

**Criterios de aceptación**

- **DADO** que la persona puede resolver una solicitud en su ámbito,\
  **CUANDO** registra la aprobación o el rechazo con motivo,\
  **ENTONCES** se conserva persona, alcance, fecha y decisión, y un rechazo deja intactos dinero, deuda y existencias.
- **DADO** que la solicitud pertenece a otra caja o la política impide autoaprobarla,\
  **CUANDO** se intenta aprobar,\
  **ENTONCES** la solicitud conserva su estado y no se genera aprobación.

**Historias relacionadas.** HU-AUT-05, HU-AUT-07.

*Referencias.* Viaje AUT-02. Páginas del diagrama `00`, `01`, `02`, `03`, `04`, `05`, `06` (relación temática). Informe pp. 13–15 y 18–19.

#### HU-AUT-03 — Bandeja consolidada de autorizaciones

Como propietario, quiero consultar una bandeja consolidada de solicitudes, para atender pendientes de todos mis ámbitos autorizados.

**Criterios de aceptación**

- **DADO** que el responsable tiene varias sucursales autorizadas y hay solicitudes de otro ámbito,\
  **CUANDO** filtra la bandeja por tipo, estado y sucursal,\
  **ENTONCES** cada fila visible muestra origen, responsable y prioridad aplicable, y las solicitudes ajenas quedan fuera.
- **DADO** que el usuario cambia de sucursal operativa o intenta actuar desde el consolidado,\
  **CUANDO** abre o resuelve una solicitud,\
  **ENTONCES** la consulta y la decisión aplican sus respectivos alcances y el cambio de contexto no concede facultades.

**Por definir.** Visibilidad y rol decisor por tipo de solicitud.

*Referencias.* Viaje AUT-03. Páginas del diagrama `00`, `01`, `02`, `03`, `04`, `05`, `06` (relación temática). Informe pp. 13–15 y 18–19.

#### HU-AUT-04 — Escalar solicitud al responsable siguiente dentro del alcance

Como responsable de una solicitud que supera mis facultades, quiero derivarla a quien puede resolverla, para que el solicitante reciba una decisión sin perder el historial.

**Criterios de aceptación**

- **DADO** que una solicitud supera la facultad del responsable actual,\
  **CUANDO** este la escala conforme a la regla vigente,\
  **ENTONCES** el siguiente responsable autorizado de la organización recibe el caso con historial, motivo y estado escalado, visible para el solicitante.
- **DADO** que el destinatario no tiene autoridad o pertenece a otra organización,\
  **CUANDO** se intenta escalar,\
  **ENTONCES** se rechaza la selección y se conserva la asignación y decisión anteriores.

**Por definir.** Orden y responsables de escalamiento por tipo y alcance.

*Referencias.* Viaje AUT-04. Páginas del diagrama `00`, `01`, `02`, `03`, `04`, `05`, `06` (relación temática). Informe pp. 13–15 y 18–19.

#### HU-AUT-05 — Autorizar descuento o fiado y consumir aprobación una sola vez

Como cajero, quiero consumir una autorización para un descuento o fiado específico, para evitar reutilizar permisos entre operaciones.

**Criterios de aceptación**

- **DADO** que la aprobación vigente identifica un descuento o fiado de una venta con importe y condiciones concretos,\
  **CUANDO** se confirma esa venta, incluso con dos solicitudes simultáneas,\
  **ENTONCES** se registra una única operación autorizada y un único consumo con identidad de solicitante y aprobador.
- **DADO** que se cambian carrito, cliente, importe o venta, o la autorización ya se consumió,\
  **CUANDO** se intenta aplicar la decisión anterior,\
  **ENTONCES** se rechaza su uso y se requiere evaluación conforme a la política.

*Referencias.* Viaje AUT-05. Páginas del diagrama `00`, `01`, `02`, `03`, `04`, `05`, `06` (relación temática). Informe pp. 13–15 y 18–19.

#### HU-AUT-06 — Resolver o escalar una incidencia operativa con cierre verificable

Como administrador general, quiero resolver incidencias con evidencia de cierre, para asegurar seguimiento de cada excepción.

**Criterios de aceptación**

- **DADO** que una incidencia de marca está asignada a un gestor con autoridad,\
  **CUANDO** registra decisión y evidencia,\
  **ENTONCES** el solicitante puede consultar estado, motivo, actor y efecto en su ámbito sin que se duplique el resultado al repetir la confirmación.
- **DADO** que la incidencia excede la competencia del gestor,\
  **CUANDO** la escala al responsable válido según la política,\
  **ENTONCES** se conserva el motivo original y el historial, y escalar no ejecuta la operación restringida.

**Por definir.** Evidencia de cierre y autoridad para resolver o escalar.

*Referencias.* Viaje AUT-06. Diagrama `02:P2/U/U2` y `03:K1/S/S3`; reutiliza `AUT-01/02/04` para solicitar, decidir y escalar. Informe pp. 13–15 y 18–19.

#### HU-AUT-07 — Impedir uso de una autorización vencida

Como responsable de una operación, quiero comprobar la vigencia de su autorización al ejecutarla, para evitar aplicar decisiones caducadas.

**Criterios de aceptación**

- **DADO** que una aprobación venció o se revocó conforme a la política,\
  **CUANDO** la persona intenta ejecutar la operación vinculada,\
  **ENTONCES** se informa que carece de vigencia, sin consumo ni cambio comercial.
- **DADO** que la aprobación pertenece a otra sucursal,\
  **CUANDO** se intenta aplicarla desde el nuevo contexto,\
  **ENTONCES** se deniega y se conserva la autorización en su ámbito original.

**Por definir.** Inicio, duración y revocación de la autorización.

*Referencias.* Viaje AUT-02, comprobación de vigencia al ejecutar. Informe pp. 13–15 y 18.

### Configuración e integraciones

#### HU-CFG-01 — Configurar medios de pago por sucursal

Como Propietario, quiero definir los medios de pago permitidos por sucursal, para que cada venta use opciones habilitadas para ese establecimiento.

**Criterios de aceptación**

- **DADO** que los medios habilitados de A y B son independientes,\
  **CUANDO** el Propietario deshabilita uno en A,\
  **ENTONCES** POS de A lo deja de ofrecer y los medios de B se mantienen.
- **DADO** que un medio depende de un servicio externo y está indisponible,\
  **CUANDO** el Cajero consulta sus opciones o intenta confirmar por ese medio,\
  **ENTONCES** se indica su estado y seleccionar el medio no registra un cobro aprobado.

**Por definir.** Medios y proveedores habilitados, y tratamiento de su indisponibilidad.

*Referencias.* Viaje CFG-01. Páginas del diagrama `01`, `02`, `03`, `05` (relación temática). Informe pp. 7–8 y 15–17.

#### HU-CFG-02 — Configurar documentos de venta por sucursal

Como Propietario, quiero configurar el tratamiento de documentos de venta para cada sucursal y contribuyente, para identificar el documento esperado y conocer su estado.

**Criterios de aceptación**

- **DADO** que la sucursal tiene un contribuyente vinculado,\
  **CUANDO** el Propietario guarda los tipos de documento y la modalidad permitida,\
  **ENTONCES** la configuración queda aplicada a ese vínculo y se puede consultar el estado del servicio separado del pago.
- **DADO** que el emisor no confirma la conexión o la emisión,\
  **CUANDO** se consulta el estado documental,\
  **ENTONCES** se muestra el resultado verificable sin inventar folios ni alterar documentos históricos.

**Por definir.** Modalidad de emisión, habilitación por contribuyente y gestión de correcciones.

*Referencias.* Viaje CFG-02. Páginas del diagrama `01`, `02`, `03`, `05` (relación temática). Informe pp. 7–8 y 15–17.

### Administración técnica y soporte

#### HU-SUP-01 — Superadministrador administra planes y cuentas SaaS

Como Superadministrador, quiero administrar cuentas y planes de las organizaciones clientes, para mantener el servicio contratado sin intervenir en sus operaciones comerciales.

**Criterios de aceptación**

- **DADO** que el Superadministrador identifica la cuenta SaaS y su organización vinculada,\
  **CUANDO** cambia el plan o estado de esa cuenta,\
  **ENTONCES** solo cambia la cuenta elegida y se auditan el valor anterior y nuevo, la persona y la fecha.
- **DADO** que hay operaciones comerciales registradas,\
  **CUANDO** se consulta su estado después de un cambio de plan,\
  **ENTONCES** ventas, inventario y caja se conservan, y el cambio no acredita un cobro sin confirmación del servicio correspondiente.

*Referencias.* Viaje SUP-01. Páginas del diagrama `07` (relación temática). Informe pp. 11, 13–15 y 20.

#### HU-SUP-02 — Registrar y seguir incidencia de soporte

Como superadministrador, quiero crear y seguir tickets de soporte, para atender incidencias de manera trazable.

**Criterios de aceptación**

- **DADO** que hay una incidencia asociada a una organización,\
  **CUANDO** soporte crea el ticket y registra una decisión de cierre,\
  **ENTONCES** quedan identificador, persona, fechas, cambios de estado y motivo de resolución sin datos de otros clientes.
- **DADO** que un ticket cerrado recibe nueva evidencia o solo se añade una nota a uno abierto,\
  **CUANDO** se actualiza el ticket,\
  **ENTONCES** la reapertura requiere una acción explícita y la nota por sí sola no cambia el estado.

*Referencias.* Viaje SUP-02. Páginas del diagrama `07` (relación temática). Informe pp. 11, 13–15 y 20.

#### HU-SUP-03 — Acceso excepcional temporal de soporte

Como superadministrador, quiero solicitar acceso excepcional temporal de soporte, para resolver problemas con consentimiento y límites.

**Criterios de aceptación**

- **DADO** que la incidencia justifica acceso restringido,\
  **CUANDO** el Superadministrador solicita una autorización excepcional,\
  **ENTONCES** se guarda organización, motivo, recursos, acciones y período, y el acceso sigue denegado mientras esté pendiente.
- **DADO** que el permiso está vigente y solo autoriza un recurso de A,\
  **CUANDO** el agente consulta ese recurso y luego intenta abrir B u operar POS,\
  **ENTONCES** la consulta autorizada se audita y se deniegan las acciones fuera del alcance.
- **DADO** que el permiso expira o se revoca,\
  **CUANDO** el agente intenta acceder de nuevo, incluso con la sesión abierta,\
  **ENTONCES** se bloquea el acceso y se conserva la auditoría con actor, incidencia, objeto, acción, fecha y resultado.

**Por definir.** Aprobador, vigencia máxima, recursos y facultades de soporte, y revocación.

*Referencias.* Viaje SUP-03. Páginas del diagrama `07` (relación temática). Informe pp. 11, 13–15 y 20.

#### HU-SUP-05 — Consultar métricas de disponibilidad y alertas técnicas

Como Superadministrador, quiero consultar indicadores técnicos y alertas del servicio, para detectar incidentes y priorizar su atención.

**Criterios de aceptación**

- **DADO** que hay métricas de disponibilidad y alertas técnicas,\
  **CUANDO** el Superadministrador consulta el monitoreo,\
  **ENTONCES** cada indicador identifica su fuente y actualización y cada alerta muestra estado y fecha de cambio.
- **DADO** que no hay medición disponible o la persona intenta abrir saldos comerciales desde monitoreo,\
  **CUANDO** consulta el resultado,\
  **ENTONCES** se informa la falta de medición y se deniega el acceso a ventas, clientes o fiados fuera del permiso.

*Referencias.* Viaje SUP-05. Páginas del diagrama `07` (relación temática). Informe pp. 11, 13–15 y 20.

#### HU-SUP-06 — Gestionar integración global o incidencia técnica

Como superadministrador, quiero gestionar incidencias e integraciones globales, para mantener servicios comunes sin asumir funciones comerciales.

**Criterios de aceptación**

- **DADO** que un servicio global presenta una falla de conexión,\
  **CUANDO** el Superadministrador registra la incidencia,\
  **ENTONCES** la ficha identifica servicio, entorno, estado, actor y fecha, sin exponer secretos ni modificar pagos, impuestos o datos legales de comercios.
- **DADO** que la conexión no está acreditada,\
  **CUANDO** se consulta el estado del servicio,\
  **ENTONCES** la plataforma muestra la indisponibilidad observada y no comunica una certificación o conexión inexistente.

*Referencias.* Viaje SUP-06. Páginas del diagrama `07` (relación temática). Informe pp. 11, 13–15 y 20.

#### HU-SUP-07 — Gestión administrativa de usuario global sin acceso comercial

Como superadministrador, quiero administrar cuentas globales sin asumir roles comerciales, para gestionar usuarios del servicio con separación de funciones.

**Criterios de aceptación**

- **DADO** que hay una cuenta global con registros de auditoría,\
  **CUANDO** el Superadministrador autorizado modifica su estado o rol permitido,\
  **ENTONCES** la gestión se registra en plataforma y se conserva la auditoría de la persona afectada.
- **DADO** que se completa una gestión de cuenta global,\
  **CUANDO** el operador intenta vender, editar stock o consultar transacciones de un cliente,\
  **ENTONCES** se deniega el acceso comercial que no surja de una autorización independiente.

*Referencias.* Viaje SUP-07. Páginas del diagrama `07` (relación temática). Informe pp. 11, 13–15 y 20.

#### HU-SUP-08 — Atender soporte por metadatos cuando no hay acceso excepcional

Como superadministrador, quiero consultar metadatos de soporte sin acceso excepcional, para diagnosticar incidencias respetando datos comerciales.

**Criterios de aceptación**

- **DADO** que hay un ticket sin autorización excepcional de acceso,\
  **CUANDO** soporte revisa la incidencia y responde con metadatos técnicos permitidos,\
  **ENTONCES** el diagnóstico queda ligado al ticket con persona y fecha sin abrir recursos comerciales.
- **DADO** que soporte solicita ampliar el acceso o cambia el estado del ticket,\
  **CUANDO** intenta abrir información restringida,\
  **ENTONCES** la solicitud o el cambio de estado no concede acceso y se informa la restricción.

*Referencias.* Viaje SUP-08. Diagrama `07:K2/K5`, rama No; se complementa con `SUP-03` para la rama Sí. Informe pp. 11, 13–15 y 20.

## Regla transversal y pruebas de integración

#### REGLA-SUP-04 — Superadmin no puede operar POS de clientes

**Escenarios de verificación**

- **DADO** que la sesión corresponde al Superadministrador de plataforma,\
  **CUANDO** intenta acceder a POS o confirmar una venta de un comercio, incluso desde un enlace directo,\
  **ENTONCES** se deniega la operación y Administración de Plataforma sigue disponible.
- **DADO** que existe un permiso excepcional de diagnóstico,\
  **CUANDO** el Superadministrador intenta usarlo para vender o ajustar inventario,\
  **ENTONCES** se rechaza la acción y los saldos comerciales se conservan.

*Referencias.* Viaje SUP-04. Páginas del diagrama `07` (relación temática). Informe pp. 11, 13–15 y 20.

#### PRUEBA-TRV-01 — Venta afecta inventario y reportes sin duplicación

**Escenarios de verificación**

- **DADO** que el local tiene 8 unidades y se confirma una venta en efectivo de 1 unidad a $1.000,\
  **CUANDO** se consultan venta, caja, inventario y reporte después de reenviar la confirmación,\
  **ENTONCES** existe una venta por $1.000, un cobro en la caja, 7 unidades y una sola imputación de $1.000 en el reporte para esa sucursal y fecha.
- **DADO** que se rechaza la operación antes del cobro,\
  **CUANDO** se consultan los mismos registros,\
  **ENTONCES** no hay venta confirmada, cobro ni descuento de stock.

*Referencias.* Viaje TRV-01. Páginas del diagrama `01`, `02`, `03`, `04`, `05`, `06` (relación temática). Informe pp. 16–19.

#### PRUEBA-TRV-02 — Compra y recepción impactan stock y pendientes

**Escenarios de verificación**

- **DADO** que la orden solicita 10 unidades y el stock inicial es conocido,\
  **CUANDO** se reciben 6 y luego las 4 restantes,\
  **ENTONCES** el stock aumenta primero 6 y después 4, y la orden pasa de parcial a completa conservando las dos recepciones con actor y fecha.
- **DADO** que todavía faltan unidades o se repite la primera confirmación,\
  **CUANDO** se consulta la orden y el stock,\
  **ENTONCES** se conserva el pendiente real y la recepción no vuelve a sumar unidades.

*Referencias.* Viaje TRV-02. Páginas del diagrama `01`, `02`, `03`, `04`, `05`, `06` (relación temática). Informe pp. 16–19.

#### PRUEBA-TRV-03 — Transferencia conserva unidades entre ubicaciones

**Escenarios de verificación**

- **DADO** que origen despacha 5 unidades y destino recibe 4,\
  **CUANDO** se comparan movimientos y saldos de origen, destino y tránsito,\
  **ENTONCES** origen registra una salida de 5, destino una entrada de 4 y 1 queda pendiente de resolución con la misma referencia.
- **DADO** que se reenvía la recepción de 4,\
  **CUANDO** se consultan los tres saldos,\
  **ENTONCES** se conservan los mismos movimientos y la unidad pendiente.

*Referencias.* Viaje TRV-03. Páginas del diagrama `01`, `02`, `03`, `04`, `05`, `06` (relación temática). Informe pp. 16–19.

#### PRUEBA-TRV-04 — Fiado, abono y reportes distinguen ventas de cobros

**Escenarios de verificación**

- **DADO** que se confirma una venta a fiado por $10.000 y luego un abono en efectivo por $4.000,\
  **CUANDO** se consultan el libro del cliente, el turno y los reportes,\
  **ENTONCES** la deuda queda en $6.000, el turno recibe $4.000, el reporte muestra $10.000 en ventas y $4.000 en cobros, sin registrar una segunda venta.

*Referencias.* Viaje TRV-04. Páginas del diagrama `01`, `02`, `03`, `04`, `05`, `06` (relación temática). Informe pp. 16–19.

#### PRUEBA-TRV-05 — Devolución parcial conserva integridad de todos los módulos

**Escenarios de verificación**

- **DADO** que una venta de dos unidades a $1.000 queda registrada y en un día posterior se devuelve una unidad apta,\
  **CUANDO** se revisan venta, reintegro, existencias y reporte,\
  **ENTONCES** la venta original y ambas unidades siguen en el historial, se reintegran $1.000 una vez, el stock vendible aumenta 1 y el ajuste se reporta en su fecha.
- **DADO** que la confirmación de devolución ya fue procesada,\
  **CUANDO** se reenvía,\
  **ENTONCES** no se agrega un segundo reintegro ni se devuelve otra unidad.

*Referencias.* Viaje TRV-05. Páginas del diagrama `01`, `02`, `03`, `04`, `05`, `06` (relación temática). Informe pp. 16–19.

#### PRUEBA-TRV-06 — Separación de datos entre organizaciones

**Escenarios de verificación**

- **DADO** que dos organizaciones tienen registros de venta, inventario y clientes y una persona solo está asignada a A,\
  **CUANDO** intenta leer, editar o exportar datos de B usando sus identificadores,\
  **ENTONCES** el servicio deniega el acceso sin devolver datos personales o saldos, y los registros de ambas organizaciones conservan su estado.

*Referencias.* Viaje TRV-06. Páginas del diagrama `01`, `02`, `03`, `04`, `05`, `06` (relación temática). Informe pp. 16–19.

#### PRUEBA-TRV-07 — Consistencia de filtros y estados vacíos

**Escenarios de verificación**

- **DADO** que el período de A tiene datos, otro período de A no tiene ventas y B tiene otros importes,\
  **CUANDO** se alternan los filtros de período y sucursal autorizada,\
  **ENTONCES** cada total y listado coincide con su filtro en fechas y CLP, el período vacío muestra $0 y conserva opciones para cambiar filtros.

*Referencias.* Viaje TRV-07. Páginas del diagrama `01`, `02`, `03`, `04`, `05`, `06` (relación temática). Informe pp. 16–19.

## Dependencias por épica

El orden parte del valor operativo y las dependencias. Las decisiones abiertas se refinan con el Product Owner y el equipo antes de seleccionar los ítems que dependan de ellas.

| Épica | Prioridad funcional | Entrega reconocible y dependencias | Preparación |
|---|---|---|---|
| Acceso, identidad y contexto | Crítica | Identidad → asignaciones → contexto vigente → destino de rol. `ACC-11` depende de política de sesión. | Requiere decisión para sesión, recuperación y cambio de función. |
| Organización y equipo | Crítica | Organización → marca → sucursal con contribuyente; después roles y delegaciones. | Creación delegada de marca/sucursal requiere definir facultad `L`. |
| Catálogo e inventario | Crítica | Catálogo local y stock por sucursal → conteo → autorización → ajuste → movimientos. | Lotes, bodegas y salida de stock requieren política. |
| Caja, POS y pagos | Crítica | Caja/turno autorizado → carrito → cobro confirmado → venta/documento → inventario y reporte. | Pago incierto, documento pendiente y cierre supervisado requieren decisión. |
| Clientes y fiados | Alta | Cliente y límite → venta a crédito y cargo único → abono y saldo. Depende de POS y caja. | Límite excepcional y ámbito del crédito requieren decisión. |
| Compras y proveedores | Alta | Proveedor → propuesta/orden → autorización → recepción y stock. | Límites de compras y discrepancias requieren decisión. |
| Devoluciones y anulaciones | Alta | Venta original → solicitud → decisión → ejecución → reintegro, stock y reporte. | Estados/documentos que admiten anulación requieren decisión. |
| Transferencias | Alta | Origen → despacho → tránsito → destino parcial → conciliación. Depende de stock por sucursal. | Saldo en tránsito y discrepancias requieren decisión. |
| Reportes, calendario y configuración | Media | Eventos confiables → filtros por alcance y fecha → análisis/exportación; actividades por entidad. | Configuración delegada y documentos productivos requieren política. |
| Plataforma y soporte | Alta para seguridad | Administración técnica separada → ticket → acceso excepcional limitado y auditado. | Aprobador, vigencia y alcance de soporte requieren decisión. |

## Correspondencia con los viajes de origen

La tabla conserva el vínculo de cada viaje con su historia, regla o prueba actual. Los escenarios históricos de evaluación se pueden consultar en el [documento de viajes](VIAJES_USUARIO_Y_CRITERIOS_DE_ACEPTACION.md). El identificador ACC-01 pasa a describir la selección de función y ámbito de una persona autenticada.

| Viaje | Elemento del backlog |
|---|---|
| ACC-01 | `HU-ACC-01` |
| ACC-02 | `HU-ACC-02` |
| ACC-03 | `HU-ACC-03` |
| ACC-04 | `HU-ACC-04` |
| ACC-05 | `HU-ACC-05` |
| ACC-06 | `HU-ACC-06` |
| ACC-07 | `HU-ACC-07` |
| ACC-08 | `HU-ACC-08` |
| ACC-09 | `HU-ACC-09` |
| ACC-10 | `HU-ACC-10` |
| ORG-01 | `HU-ORG-01` |
| ORG-02 | `HU-ORG-02` |
| ORG-03 | `HU-ORG-03` |
| ORG-04 | `HU-ORG-04` |
| ORG-05 | `HU-ORG-05` |
| ORG-06 | `HU-ORG-06` |
| ORG-07 | `HU-ORG-07` |
| ORG-08 | `HU-ORG-08` |
| ORG-09 | `HU-ORG-09` |
| ORG-10 | `HU-ORG-10` |
| ORG-11 | `HU-ORG-11` |
| ORG-12 | `HU-ORG-12` |
| USR-01 | `HU-USR-01` |
| USR-02 | `HU-USR-02` |
| USR-03 | `HU-USR-03` |
| USR-04 | `HU-USR-04`, `HU-USR-10`, `HU-USR-11` |
| USR-05 | `HU-USR-05` |
| USR-06 | `HU-USR-06` |
| USR-07 | `HU-USR-07` |
| USR-08 | `HU-USR-08` |
| USR-09 | `HU-USR-09` |
| INV-01 | `HU-INV-01` |
| INV-02 | `HU-INV-02` |
| INV-03 | `HU-INV-03` |
| INV-04 | `HU-INV-04` |
| INV-05 | `HU-INV-05` |
| INV-06 | `HU-INV-06`, `HU-INV-18` |
| INV-07 | `HU-INV-07` |
| INV-08 | `HU-INV-08` |
| INV-09 | `HU-INV-09` |
| INV-10 | `HU-INV-10` |
| INV-11 | `HU-INV-11` |
| INV-12 | `HU-INV-12` |
| INV-13 | `HU-INV-13` |
| INV-14 | `HU-INV-14` |
| INV-15 | `HU-INV-15` |
| INV-16 | `HU-INV-16` |
| INV-17 | `HU-INV-17` |
| COM-01 | `HU-COM-01` |
| COM-02 | `HU-COM-02` |
| COM-03 | `HU-COM-03` |
| COM-04 | `HU-COM-04` |
| COM-05 | `HU-COM-05` |
| COM-06 | `HU-COM-06` |
| COM-07 | `HU-COM-07` |
| COM-08 | `HU-COM-08` |
| POS-01 | `HU-POS-01` |
| POS-02 | `HU-POS-02` |
| POS-03 | `HU-POS-03` |
| POS-04 | `HU-POS-04` |
| POS-05 | `HU-POS-05` |
| POS-06 | `HU-POS-06` |
| POS-07 | `HU-POS-07` |
| POS-08 | `HU-POS-08` |
| POS-09 | `HU-POS-09` |
| POS-10 | `HU-POS-10` |
| POS-11 | `HU-POS-11` |
| POS-12 | `HU-POS-12` |
| POS-13 | `HU-POS-13` |
| POS-14 | `HU-POS-14` |
| POS-15 | `HU-POS-15` |
| DEV-01 | `HU-DEV-01` |
| DEV-02 | `HU-DEV-02` |
| DEV-03 | `HU-DEV-03` |
| DEV-04 | `HU-DEV-04` |
| DEV-05 | `HU-DEV-05` |
| DEV-06 | `HU-DEV-06` |
| CAJ-01 | `HU-CAJ-01` |
| CAJ-02 | `HU-CAJ-02` |
| CAJ-03 | `HU-CAJ-03` |
| CAJ-04 | `HU-CAJ-04` |
| CAJ-05 | `HU-CAJ-05` |
| CAJ-06 | `HU-CAJ-06` |
| CAJ-07 | `HU-CAJ-07` |
| CAJ-08 | `HU-CAJ-08` |
| CAJ-09 | `HU-CAJ-09` |
| CAJ-10 | `HU-CAJ-10`, `HU-CAJ-11` |
| FIA-01 | `HU-FIA-01` |
| FIA-02 | `HU-FIA-02` |
| FIA-03 | `HU-FIA-03` |
| FIA-04 | `HU-FIA-04` |
| FIA-05 | `HU-FIA-05` |
| FIA-06 | `HU-FIA-06` |
| REP-01 | `HU-REP-01` |
| REP-02 | `HU-REP-02` |
| REP-03 | `HU-REP-03` |
| REP-04 | `HU-REP-04` |
| REP-05 | `HU-REP-05` |
| REP-06 | `HU-REP-06` |
| CAL-01 | `HU-CAL-01` |
| CAL-02 | `HU-CAL-02` |
| CAL-03 | `HU-CAL-03` |
| AUT-01 | `HU-AUT-01` |
| AUT-02 | `HU-AUT-02`, `HU-AUT-07` |
| AUT-03 | `HU-AUT-03` |
| AUT-04 | `HU-AUT-04` |
| AUT-05 | `HU-AUT-05` |
| AUT-06 | `HU-AUT-06` |
| CFG-01 | `HU-CFG-01` |
| CFG-02 | `HU-CFG-02` |
| SUP-01 | `HU-SUP-01` |
| SUP-02 | `HU-SUP-02` |
| SUP-03 | `HU-SUP-03` |
| SUP-04 | `REGLA-SUP-04` |
| SUP-05 | `HU-SUP-05` |
| SUP-06 | `HU-SUP-06` |
| SUP-07 | `HU-SUP-07` |
| SUP-08 | `HU-SUP-08` |
| TRV-01 | `PRUEBA-TRV-01` |
| TRV-02 | `PRUEBA-TRV-02` |
| TRV-03 | `PRUEBA-TRV-03` |
| TRV-04 | `PRUEBA-TRV-04` |
| TRV-05 | `PRUEBA-TRV-05` |
| TRV-06 | `PRUEBA-TRV-06` |
| TRV-07 | `PRUEBA-TRV-07` |

## Fuentes

- *Reporte de Almacenes*, Vicente Ignacio Lopez López, 9 de diciembre de 2026, archivo adjunto `Reporte almacenes - Vicente Lopez (9).pdf`. Se usaron las necesidades del rubro (pp. 3–4), las alternativas de integración (pp. 7–9), las entidades y roles (pp. 10–12), la matriz de permisos (pp. 13–15), el alcance funcional y los procesos transversales (pp. 16–19) y la navegación (p. 20).
- [Diagramas de flujo por rol](diagramas/DiagramasActualizados.drawio), páginas 00 a 07. Las tarjetas enlazan el viaje de origen y sus referencias a páginas o nodos.
- [Viajes de usuario y criterios de aceptación](VIAJES_USUARIO_Y_CRITERIOS_DE_ACEPTACION.md), v2.3, origen de los identificadores y de la tabla de trazabilidad.
- [Guía Scrum 2020](https://scrumguides.org/scrum-guide.html#product-backlog), Product Goal, orden y refinamiento del Product Backlog.
- [Scrum.org, formato de historias de usuario](https://www.scrum.org/resources/blog/user-story-format) y [Scrum.org, diferencia entre Definition of Done y criterios de aceptación](https://www.scrum.org/resources/blog/what-difference-between-definition-done-and-acceptance-criteria).
