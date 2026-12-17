# Historias de usuario — Blueprint de Almacenes

> **Product Backlog de producto · versión 2.1 (17 de diciembre de 2026).** Elaborado desde los 125 viajes de usuario v2.3, los ocho diagramas oficiales y la investigación de almacenes v9.
> **Enfoque:** describir el producto esperado, **sin tomar como límite el código ni el estado actual de la web**. Las reglas de negocio no definidas permanecen explícitamente pendientes.

## Cómo leer y utilizar este documento

**Revisión v2.1:** se ajustó la redacción de las historias y sus precondiciones para describir el producto completo. Las referencias a un entorno de evaluación se conservan únicamente donde son un requisito de presentación o una condición adicional de seguridad.

**Alcance de producto:** las historias describen el comportamiento esperado de la plataforma completa. Los criterios heredados que mencionan una demostración describen únicamente cómo presentar un entorno de evaluación; no limitan el requisito del producto ni sustituyen autenticación, pagos, documentos o soporte productivos. Antes de estimarlos, se refinan las políticas e integraciones pendientes señaladas en cada épica.

Las historias funcionales, reglas transversales y pruebas de integración conservan los 406 criterios positivos (CA) y las 325 restricciones (NO) del documento fuente mediante la tabla de trazabilidad. Para facilitar las conversaciones de refinamiento se añade un caso de error concreto por historia. Se mantienen los ID originales como trazabilidad. **Es una propuesta de planificación, no una asignación automática de sprints.**

**Formato:** La primera condición de cada historia usa *Dado → Cuando → Entonces*. Los demás criterios usan también redacción narrativa cuando es más legible; Scrum.org admite ambos estilos. Los criterios identificados como `Origen: ...-CA##` o `...-NO##` conservan todas las condiciones expresadas en los viajes. El ejemplo negativo añadido puede coincidir con varias restricciones y se incluye para comprobar una situación concreta.

**Precondiciones, permisos y políticas:** cuando una historia describe una condición pendiente de definición, **no presupone su aprobación**. Antes de estimarla o incluirla en un sprint deben decidirse la regla de autorización, su actor, su alcance y su efecto. Los requisitos de autenticación, pagos y emisión tributaria real pertenecen al producto objetivo; no se finge que existan integraciones reales.

**Criterios generales compartidos:** protección por usuario, rol y organización/marca/sucursal; acciones no duplicadas; trazabilidad de operaciones; dinero en CLP; fechas reales; errores y estados vacíos explicados; accesibilidad y comportamiento responsive. Umbrales no funcionales (p. ej., tiempo de carga) deben acordarse con condiciones de prueba: **no se inventa automáticamente un límite de dos segundos**. Estos criterios generales complementan, pero nunca sustituyen, los criterios de cada tarjeta.

## Índice y cobertura

| Área | Historias | IDs |
|---|---:|---|
| 01. Acceso, identidad y contextos | 11 | `HU-ACC-01` … `HU-ACC-11` |
| 02. Organización, marcas y sucursales | 13 | `HU-ORG-01` … `HU-ORG-13` |
| 03. Equipo, roles y asignaciones | 11 | `HU-USR-01` … `HU-USR-11` |
| 04. Catálogo, inventario y traslados | 18 | `HU-INV-01` … `HU-INV-18` |
| 05. Proveedores, compras y recepción | 8 | `HU-COM-01` … `HU-COM-08` |
| 06. Punto de venta y cobros | 15 | `HU-POS-01` … `HU-POS-15` |
| 07. Devoluciones y anulaciones | 7 | `HU-DEV-01` … `HU-DEV-07` |
| 08. Caja y turnos | 11 | `HU-CAJ-01` … `HU-CAJ-11` |
| 09. Clientes y fiados | 6 | `HU-FIA-01` … `HU-FIA-06` |
| 10. Reportes y estadísticas | 6 | `HU-REP-01` … `HU-REP-06` |
| 11. Calendario y actividades | 3 | `HU-CAL-01` … `HU-CAL-03` |
| 12. Autorizaciones | 7 | `HU-AUT-01` … `HU-AUT-07` |
| 13. Configuración e integraciones | 2 | `HU-CFG-01` … `HU-CFG-02` |
| 14. Administración técnica y soporte | 7 | `HU-SUP-01` … `HU-SUP-08`, excepto `HU-SUP-04` |
| 15. Integridad entre módulos | 7 pruebas | `PRUEBA-TRV-01` … `PRUEBA-TRV-07` |

**Cobertura de origen:** 125/125 viajes · 406/406 criterios CA · 325/325 restricciones NO. **Resultado:** 125 historias funcionales, siete pruebas de integración y una regla transversal. Se añadieron tres historias sustentadas en las fuentes y cinco divisiones con entrega propia.

## Catálogo de historias

### 01. Acceso, identidad y contextos

#### HU-ACC-01 — Ingreso a la demostración y elección de perfil

**Historia:** Como persona interesada en la plataforma, quiero conocer las funciones de cada rol en un entorno de evaluación, para decidir cómo se adaptarían a mi negocio.

**Criterios de aceptación:**

- **HU-ACC-01-CA01 (origen `ACC-01-CA01`, escenario principal):** Dado este estado inicial: «aplicación disponible y datos ficticios cargados; no se requieren credenciales», cuando elijo un perfil de demostración, entonces `/demo` presenta exactamente los siete perfiles de la sección 3, cada uno con un acceso visible.
- **HU-ACC-01-CA02 (origen `ACC-01-CA02`):** Al elegir un perfil, la ruta abre el módulo inicial indicado en la sección 3; Cajero llega a POS y Superadministrador a Plataforma.
- **HU-ACC-01-CA03 (origen `ACC-01-CA03`):** La pantalla de destino muestra el perfil y el contexto activo antes de permitir una operación.
- **HU-ACC-01-CA04 (origen `ACC-01-CA04`):** La pantalla de selección y el espacio de trabajo indican que se usan datos de demostración y no solicitan contraseña.
- **HU-ACC-01-EX01 (escenario alternativo):** Dado que un visitante intenta usar el selector de perfiles como si fuera un inicio de sesión real, cuando elijo un perfil de demostración, entonces la interfaz aclara que solo permite explorar datos de demostración y no crea sesión personal.
- **HU-ACC-01-NO01 (origen `ACC-01-NO01`, restricción verificable):** No presentar este selector como autenticación real.
- **HU-ACC-01-NO02 (origen `ACC-01-NO02`, restricción verificable):** No asumir acceso a todas las organizaciones por escoger un rol.
- **HU-ACC-01-NO03 (origen `ACC-01-NO03`, restricción verificable):** No mostrar opciones o datos ajenos al ámbito activo.

**Referencia funcional:** viaje `ACC-01` · **Diagrama:** 00:S (analogía de destino; `/demo` no aparece).

#### HU-ACC-02 — Ingreso directo al módulo principal del rol

**Historia:** Como persona con una función asignada, quiero llegar directamente a mi espacio de trabajo, para comenzar mis tareas sin recorrer niveles organizacionales innecesarios.

**Criterios de aceptación:**

- **HU-ACC-02-CA01 (origen `ACC-02-CA01`, escenario principal):** Dado este estado inicial: «perfil elegido; al menos un establecimiento autorizado para los roles comerciales», cuando accedo con un rol autorizado, entonces Al entrar como Cajero, Supervisor o Inventario se abren, respectivamente, POS, Caja e Inventario sin pasar por un dashboard corporativo.
- **HU-ACC-02-CA02 (origen `ACC-02-CA02`):** Administrador de Sucursal abre el dashboard de una sucursal autorizada y ve su nombre.
- **HU-ACC-02-CA03 (origen `ACC-02-CA03`):** Administrador General abre un resumen de marca autorizada; Propietario abre el resumen de su organización.
- **HU-ACC-02-CA04 (origen `ACC-02-CA04`):** Superadministrador abre Plataforma y no ve el POS comercial en su navegación.
- **HU-ACC-02-EX01 (escenario alternativo):** Dado que el perfil operativo no tiene ninguna sucursal autorizada, cuando accedo con un rol autorizado, entonces se informa la restricción y no se abre un módulo comercial con datos ajenos.
- **HU-ACC-02-NO01 (origen `ACC-02-NO01`, restricción verificable):** No obligar a elegir organización, marca y sucursal cuando solo existe una opción.
- **HU-ACC-02-NO02 (origen `ACC-02-NO02`, restricción verificable):** No mandar al cajero al dashboard corporativo.

**Referencia funcional:** viaje `ACC-02` · **Diagrama:** 00:M/N/O/P/Q/S.

#### HU-ACC-03 — Cambio de organización, marca o sucursal

**Historia:** Como persona con varios establecimientos asignados, quiero cambiar entre establecimientos autorizados, para trabajar con los datos del negocio correcto.

**Criterios de aceptación:**

- **HU-ACC-03-CA01 (origen `ACC-03-CA01`, escenario principal):** Dado este estado inicial: «el perfil o asignación tiene más de una organización, marca o sucursal disponible; existe un contexto activo», cuando selecciono otro establecimiento, entonces Con Inventario asignado a Providencia y La Reina, el selector muestra exactamente esos dos locales; no lista Ñuñoa ni Las Condes.
- **HU-ACC-03-CA02 (origen `ACC-03-CA02`):** Si el primer producto tiene stock `8` en Providencia y `20` en La Reina, al cambiar de contexto la tabla y el encabezado muestran `20` y «La Reina» sin mutar el `8` de origen.
- **HU-ACC-03-CA03 (origen `ACC-03-CA03`):** Al intentar una ruta de módulo no permitida para el rol, se muestra restricción y enlace al inicio autorizado; no se renderiza la acción restringida.
- **HU-ACC-03-CA04 (origen `ACC-03-CA04`):** Al volver a Providencia se conserva su stock `8`; los totales y avisos del otro local no aparecen en esta vista.
- **HU-ACC-03-EX01 (escenario alternativo):** Dado que se intenta cambiar a una sucursal no asignada, cuando selecciono otro establecimiento, entonces el sistema rechaza el destino y no mezcla datos ni permisos.
- **HU-ACC-03-NO01 (origen `ACC-03-NO01`, restricción verificable):** No conservar una sucursal incompatible con la nueva marca.
- **HU-ACC-03-NO02 (origen `ACC-03-NO02`, restricción verificable):** No reutilizar un permiso de la sucursal anterior.
- **HU-ACC-03-NO03 (origen `ACC-03-NO03`, restricción verificable):** No cambiar de contexto silenciosamente con un formulario o venta pendiente.

**Referencia funcional:** viaje `ACC-03` · **Diagrama:** 00:Z/J/M/N/P/Q; 01:R; 02:V; 03:T; 04:R; 06:S.

#### HU-ACC-04 — Acceso denegado y navegación por URL directa

**Historia:** Como usuario de la plataforma, quiero recibir una restricción clara cuando no tengo acceso, para proteger la información y regresar a una pantalla permitida.

**Criterios de aceptación:**

- **HU-ACC-04-CA01 (origen `ACC-04-CA01`, escenario principal):** Dado este estado inicial: «perfil sin permiso para cierto módulo/entidad», cuando intento abrir un módulo o entidad por su URL, entonces Un perfil sin permiso no ve la acción en su menú y, al abrir la URL directa del módulo, recibe una pantalla de acceso restringido sin controles de operación.
- **HU-ACC-04-CA02 (origen `ACC-04-CA02`):** La pantalla indica qué módulo está restringido y ofrece volver a un destino autorizado, sin revelar datos de la entidad ajena.
- **HU-ACC-04-CA03 (origen `ACC-04-CA03`):** Tras un intento denegado, ventas, stock, saldo y asignaciones conservan sus valores anteriores.
- **HU-ACC-04-CA04 (origen `ACC-04-CA04`):** Si la política de auditoría de la demo contempla intentos denegados, el registro incluye actor, ruta y fecha; esta política está pendiente de decisión.
- **HU-ACC-04-EX01 (escenario alternativo):** Dado que se pega una URL directa de un módulo o entidad ajenos, cuando intento abrir un módulo o entidad por su URL, entonces se bloquean datos y operaciones y se ofrece una ruta permitida.
- **HU-ACC-04-NO01 (origen `ACC-04-NO01`, restricción verificable):** No basarse únicamente en ocultar botones.
- **HU-ACC-04-NO02 (origen `ACC-04-NO02`, restricción verificable):** No mostrar información comercial de otras entidades.
- **HU-ACC-04-NO03 (origen `ACC-04-NO03`, restricción verificable):** No permitir que cambiar el URL eleve el privilegio.

**Referencia funcional:** viaje `ACC-04` · **Diagrama:** 00:G/Q; 02:U; 03:S; 06:R; 07:C/Q.

**Para refinar antes de estimar:** acordar las políticas o condiciones indicadas en los criterios; no se consideran resueltas por incluir esta tarjeta.

#### HU-ACC-05 — Salida segura con operaciones pendientes

**Historia:** Como usuario de la plataforma, quiero ser advertido antes de abandonar una tarea incompleta, para evitar perder cambios sin decidirlo.

**Criterios de aceptación:**

- **HU-ACC-05-CA01 (origen `ACC-05-CA01`, escenario principal):** Dado este estado inicial: «formulario, carrito, conteo o recepción con cambios sin confirmar», cuando intento salir o cambiar de contexto, entonces Con carrito o formulario modificado sin confirmar, intentar salir o cambiar de contexto muestra una advertencia que identifica la tarea pendiente.
- **HU-ACC-05-CA02 (origen `ACC-05-CA02`):** Al cancelar la salida, permanecen el contexto y los valores sin guardar de la tarea.
- **HU-ACC-05-CA03 (origen `ACC-05-CA03`):** Al confirmar la salida, el sistema aplica y explica la política de descarte o borrador acordada; dicha política aún requiere decisión y este criterio no puede aprobarse antes.
- **HU-ACC-05-CA04 (origen `ACC-05-CA04`):** En modo demo, una salida confirmada regresa a `/demo` sin afirmar que se cerró una sesión real.
- **HU-ACC-05-EX01 (escenario alternativo):** Dado que hay un carrito pendiente y se intenta salir, cuando intento salir o cambiar de contexto, entonces aparece una advertencia; cancelar conserva carrito y contexto; el descarte exige política acordada.
- **HU-ACC-05-NO01 (origen `ACC-05-NO01`, restricción verificable):** No descartar datos silenciosamente.
- **HU-ACC-05-NO02 (origen `ACC-05-NO02`, restricción verificable):** No marcar como completadas operaciones a medio ejecutar.
- **HU-ACC-05-NO03 (origen `ACC-05-NO03`, restricción verificable):** No simular que volver a /demo revoca sesiones reales.

**Referencia funcional:** viaje `ACC-05` · **Diagrama:** 00:Z/AB; 04:R/S; 05:P/P5/P6.

**Para refinar antes de estimar:** acordar las políticas o condiciones indicadas en los criterios; no se consideran resueltas por incluir esta tarjeta.

#### HU-ACC-06 — Cuenta sin asignaciones, desactivada o suspendida

**Historia:** Como usuario de la plataforma, quiero conocer por qué mi cuenta o asignación no permite entrar, para obtener una vía segura para recuperar el acceso.

**Criterios de aceptación:**

- **HU-ACC-06-CA01 (origen `ACC-06-CA01`, escenario principal):** Dado este estado inicial: «persona sin asignaciones activas, persona desactivada u organización suspendida; la demo actual no ofrece entrada por persona», cuando intento ingresar con una identidad restringida, entonces Una persona desactivada o sin asignación activa no abre módulos comerciales, incluso mediante una URL guardada.
- **HU-ACC-06-CA02 (origen `ACC-06-CA02`):** El mensaje diferencia «sin asignaciones activas», «persona desactivada» y «organización suspendida» sin exponer datos de otros negocios.
- **HU-ACC-06-CA03 (origen `ACC-06-CA03`):** Tras reactivación por un actor autorizado, solo se recuperan las asignaciones que sigan vigentes; no se crean permisos nuevos.
- **HU-ACC-06-CA04 (origen `ACC-06-CA04`):** Suspender una organización afecta únicamente a su cuenta vinculada y conserva ventas, stock y movimientos históricos.
- **HU-ACC-06-EX01 (escenario alternativo):** Dado que la persona está desactivada o carece de asignaciones, cuando intento ingresar con una identidad restringida, entonces el ingreso individual se deniega sin borrar historial ni afectar otras cuentas.
- **HU-ACC-06-NO01 (origen `ACC-06-NO01`, restricción verificable):** No permitir operaciones por URLs guardadas.
- **HU-ACC-06-NO02 (origen `ACC-06-NO02`, restricción verificable):** No confundir cuenta SaaS con marca o sucursal.
- **HU-ACC-06-NO03 (origen `ACC-06-NO03`, restricción verificable):** No fingir bloqueo de backend real.

**Referencia funcional:** viaje `ACC-06` · **Diagrama:** 00:G:No → H; 02:C:No; 03:C:No; 04:C:No; 06:C:No; 07:C:No.

#### HU-ACC-07 — Registro de cuenta del propietario (flujo futuro)

**Historia:** Como propietario, quiero registrar mi cuenta y negocio inicial, para comenzar a administrar el almacén.

**Criterios de aceptación:**

- **HU-ACC-07-CA01 (origen `ACC-07-CA01`, escenario principal):** Dado este estado inicial: «persona sin cuenta que solicita registro como Propietario», cuando completo el registro de propietario, entonces Con datos válidos y verificación completada, se crea una sola cuenta de propietario y se ofrece iniciar `ORG-01`.
- **HU-ACC-07-CA02 (origen `ACC-07-CA02`):** Con un identificador ya registrado, no se crea una segunda cuenta y se ofrece continuar con ingreso o recuperación sin revelar información sensible.
- **HU-ACC-07-CA03 (origen `ACC-07-CA03`):** Si se prototipa visualmente este recorrido antes del servicio real, la pantalla indica que no crea cuentas ni envía verificaciones.
- **HU-ACC-07-EX01 (escenario alternativo):** Dado que faltan datos obligatorios al registrar la cuenta, cuando completo el registro de propietario, entonces no se crea cuenta parcial y se señalan los campos por corregir.
- **HU-ACC-07-NO01 (origen `ACC-07-NO01`, restricción verificable):** No crear cuenta productiva sin autenticación implementada.
- **HU-ACC-07-NO02 (origen `ACC-07-NO02`, restricción verificable):** No solicitar datos tributarios personales para solo crear usuario.
- **HU-ACC-07-NO03 (origen `ACC-07-NO03`, restricción verificable):** No autoconceder acceso a otros negocios.

**Referencia funcional:** viaje `ACC-07` · **Diagrama:** Sin nodo de alta de cuenta en `00`–`07`.

#### HU-ACC-08 — Inicio de sesión por credenciales (flujo futuro)

**Historia:** Como usuario de la plataforma, quiero iniciar sesión con mis credenciales, para acceder solo a los establecimientos que me corresponden.

**Criterios de aceptación:**

- **HU-ACC-08-CA01 (origen `ACC-08-CA01`, escenario principal):** Dado este estado inicial: «cuenta activa con credenciales y asignaciones registradas», cuando ingreso mis credenciales, entonces Una credencial válida de persona activa carga solo sus asignaciones activas y conduce a un inicio autorizado; una cuenta sin asignación no abre módulos comerciales.
- **HU-ACC-08-CA02 (origen `ACC-08-CA02`):** Credencial incorrecta deja la sesión cerrada y muestra un error que no confirma si el identificador existe.
- **HU-ACC-08-CA03 (origen `ACC-08-CA03`):** `/demo` mantiene el rótulo de selección de perfiles ficticios y no se presenta como inicio de sesión por credenciales.
- **HU-ACC-08-EX01 (escenario alternativo):** Dado que las credenciales son incorrectas o la cuenta está bloqueada, cuando ingreso mis credenciales, entonces no se concede acceso y se informa una salida segura sin mostrar datos comerciales.
- **HU-ACC-08-NO01 (origen `ACC-08-NO01`, restricción verificable):** No guardar contraseñas en datos ficticios visibles.
- **HU-ACC-08-NO02 (origen `ACC-08-NO02`, restricción verificable):** No exponer si existe la cuenta en mensajes específicos.
- **HU-ACC-08-NO03 (origen `ACC-08-NO03`, restricción verificable):** No habilitar rutas por solo cambiar rol en la URL.

**Referencia funcional:** viaje `ACC-08` · **Diagrama:** 00:B/C/D/F/G/J.

#### HU-ACC-09 — Recuperación de acceso (flujo futuro)

**Historia:** Como usuario de la plataforma, quiero recuperar el acceso a mi cuenta, para volver a usar la plataforma cuando olvido mi contraseña.

**Criterios de aceptación:**

- **HU-ACC-09-CA01 (origen `ACC-09-CA01`, escenario principal):** Dado este estado inicial: «persona con cuenta cuya credencial puede restablecerse», cuando solicito recuperar mis credenciales, entonces La solicitud muestra una respuesta neutra tanto para un contacto registrado como para uno desconocido; no afirma envío si no hay servicio conectado.
- **HU-ACC-09-CA02 (origen `ACC-09-CA02`):** Un token vencido o utilizado no cambia la credencial y ofrece solicitar uno nuevo.
- **HU-ACC-09-CA03 (origen `ACC-09-CA03`):** La política de invalidar sesiones anteriores se define antes de producción y se prueba con sesiones existentes; no se atribuye ese efecto a `/demo`.
- **HU-ACC-09-EX01 (escenario alternativo):** Dado que el enlace de recuperación está vencido o fue utilizado, cuando solicito recuperar mis credenciales, entonces no se cambia la credencial y se ofrece solicitar un nuevo enlace.
- **HU-ACC-09-NO01 (origen `ACC-09-NO01`, restricción verificable):** No mostrar credenciales previas.
- **HU-ACC-09-NO02 (origen `ACC-09-NO02`, restricción verificable):** No revelar existencia de cuentas a terceros.
- **HU-ACC-09-NO03 (origen `ACC-09-NO03`, restricción verificable):** No declarar enviado un mensaje si no existe envío.

**Referencia funcional:** viaje `ACC-09` · **Diagrama:** 00:D:No → E:Recuperar acceso → E1 → C.

#### HU-ACC-10 — Cambio de rol activo de una misma persona

**Historia:** Como usuario multirrol, quiero elegir entre mis funciones y contextos asignados, para trabajar con un único conjunto de permisos vigente.

**Criterios de aceptación:**

- **HU-ACC-10-CA01 (origen `ACC-10-CA01`, escenario principal):** Dado este estado inicial: «una persona tiene dos asignaciones activas en establecimientos diferentes», cuando selecciono una de mis funciones asignadas, entonces Con Cajero en Providencia e Inventario en La Reina, la misma identidad puede activar una de esas asignaciones sin crear otra persona.
- **HU-ACC-10-CA02 (origen `ACC-10-CA02`):** Al pasar de Cajero a Inventario, el encabezado indica La Reina, el menú muestra Inventario y POS deja de estar disponible por navegación y URL; el cambio inverso restablece solo el alcance de Cajero.
- **HU-ACC-10-CA03 (origen `ACC-10-CA03`):** Con un carrito pendiente, intentar cambiar función muestra la advertencia de `ACC-05`; cancelarla conserva carrito y función anterior. La política al confirmar sigue por definir.
- **HU-ACC-10-EX01 (escenario alternativo):** Dado que se revoca la función activa o se intenta elegir una función ajena, cuando selecciono una de mis funciones asignadas, entonces se impide operar fuera del alcance sin sumar privilegios de otra asignación.
- **HU-ACC-10-NO01 (origen `ACC-10-NO01`, restricción verificable):** No permitir seleccionar cualquier rol de demo en nombre de la misma persona.
- **HU-ACC-10-NO02 (origen `ACC-10-NO02`, restricción verificable):** No mantener permisos del rol anterior al cambiar.
- **HU-ACC-10-NO03 (origen `ACC-10-NO03`, restricción verificable):** No abandonar carrito sin aviso.

**Referencia funcional:** viaje `ACC-10` · **Diagrama:** 00:M:Sí → N → P → Q → S; Z:Cambiar contexto → J.

**Para refinar antes de estimar:** acordar las políticas o condiciones indicadas en los criterios; no se consideran resueltas por incluir esta tarjeta.

### 02. Organización, marcas y sucursales

#### HU-ORG-01 — Registro inicial de almacén único y configuración mínima

**Historia:** Como propietario, quiero configurar mi primer almacén en un flujo simple, para empezar a operar sin administrar jerarquías innecesarias.

**Criterios de aceptación:**

- **HU-ORG-01-CA01 (origen `ORG-01-CA01`, escenario principal):** Dado este estado inicial: «persona propietaria sin organización ni establecimiento configurados», cuando confirmo la configuración inicial, entonces Con nombre comercial, dirección, horario y contribuyente válidos, una confirmación crea una organización, una marca y una sucursal vinculadas entre sí una sola vez.
- **HU-ORG-01-CA02 (origen `ORG-01-CA02`):** Si falta nombre comercial, dirección o contribuyente, se señala el campo y no se crea ninguna de las tres entidades.
- **HU-ORG-01-CA03 (origen `ORG-01-CA03`):** La persona propietaria queda asignada solo a la organización creada; otros propietarios no reciben acceso automático.
- **HU-ORG-01-CA04 (origen `ORG-01-CA04`):** Con una sola marca y sucursal, el primer ingreso abre el resumen o módulo inicial sin pedir tres selecciones sucesivas.
- **HU-ORG-01-EX01 (escenario alternativo):** Dado que falta el contribuyente requerido o los datos del primer local, cuando confirmo la configuración inicial, entonces no se crean entidades parciales y se conservan los campos corregibles.
- **HU-ORG-01-NO01 (origen `ORG-01-NO01`, restricción verificable):** No requerir múltiples marcas.
- **HU-ORG-01-NO02 (origen `ORG-01-NO02`, restricción verificable):** No emitir documentos tributarios reales.
- **HU-ORG-01-NO03 (origen `ORG-01-NO03`, restricción verificable):** No crear sucursal sin contribuyente cuando se requiera la configuración tributaria.

**Referencia funcional:** viaje `ORG-01` · **Diagrama:** 01:G:Organización → H (solo gestión existente).

#### HU-ORG-02 — Crear marca comercial

**Historia:** Como propietario, quiero crear una marca comercial dentro de mi organización, para administrar distintas marcas sin mezclar sus datos.

**Criterios de aceptación:**

- **HU-ORG-02-CA01 (origen `ORG-02-CA01`, escenario principal):** Dado este estado inicial: «organización existente y permiso de administración», cuando guardo una marca nueva, entonces Al guardar una marca nueva desde la organización A, su registro queda vinculado a A y no aparece bajo la organización B.
- **HU-ORG-02-CA02 (origen `ORG-02-CA02`):** La marca aparece en la lista y el selector de A para el propietario autorizado.
- **HU-ORG-02-CA03 (origen `ORG-02-CA03`):** El propietario de A puede consultar y administrar la nueva marca; ningún Administrador General la recibe automáticamente.
- **HU-ORG-02-EX01 (escenario alternativo):** Dado que la marca propuesta tiene nombre duplicado en la misma organización, cuando guardo una marca nueva, entonces no se crea una segunda marca y se muestra el conflicto.
- **HU-ORG-02-NO01 (origen `ORG-02-NO01`, restricción verificable):** No asignar automáticamente marcas nuevas a todos los administradores.
- **HU-ORG-02-NO02 (origen `ORG-02-NO02`, restricción verificable):** No confundir marca con razón social.
- **HU-ORG-02-NO03 (origen `ORG-02-NO03`, restricción verificable):** No sobrescribir datos de otra marca.

**Referencia funcional:** viaje `ORG-02` · **Diagrama:** 01:G:Marcas → I → I1:Crear marca → I2 → Q.

#### HU-ORG-03 — Crear sucursal y asociar contribuyente

**Historia:** Como propietario, quiero crear una sucursal y asociar su contribuyente, para operar un nuevo local con responsabilidad legal identificada.

**Criterios de aceptación:**

- **HU-ORG-03-CA01 (origen `ORG-03-CA01`, escenario principal):** Dado este estado inicial: «marca autorizada y contribuyente activo de su organización; permiso de creación vigente», cuando guardo una sucursal con su contribuyente, entonces Al guardar desde la marca A, la sucursal figura solo bajo A y conserva el identificador de organización de A.
- **HU-ORG-03-CA02 (origen `ORG-03-CA02`):** Antes de guardar se selecciona un contribuyente de la misma organización; el detalle posterior muestra su razón social y RUT simulado.
- **HU-ORG-03-CA03 (origen `ORG-03-CA03`):** La sucursal nueva inicia con stock y turnos en cero; no copia existencias ni trabajadores de otra sucursal sin acción expresa.
- **HU-ORG-03-CA04 (origen `ORG-03-CA04`):** Solo los usuarios cuya asignación cubre la sucursal pueden verla u operar en ella; crearla no amplía asignaciones ajenas.
- **HU-ORG-03-EX01 (escenario alternativo):** Dado que se elige un contribuyente de otra organización, cuando guardo una sucursal con su contribuyente, entonces se bloquea el alta y no se copian existencias ni asignaciones de otro local.
- **HU-ORG-03-NO01 (origen `ORG-03-NO01`, restricción verificable):** No asignar contribuyente de organización ajena.
- **HU-ORG-03-NO02 (origen `ORG-03-NO02`, restricción verificable):** No duplicar sucursal accidentalmente.
- **HU-ORG-03-NO03 (origen `ORG-03-NO03`, restricción verificable):** No asignar a Admin. General permiso de crear sucursal por defecto.

**Referencia funcional:** viaje `ORG-03` · **Diagrama:** 01:J1:Crear sucursal → J2 → J5 → Q; 02:L1:Crear sucursal → L4 → U.

#### HU-ORG-04 — Registrar y editar Empresa/Contribuyente

**Historia:** Como propietario, quiero registrar y editar los datos de un contribuyente, para separar la identidad legal del nombre comercial.

**Criterios de aceptación:**

- **HU-ORG-04-CA01 (origen `ORG-04-CA01`, escenario principal):** Dado este estado inicial: «organización existente», cuando registro o actualizo un contribuyente, entonces Registrar una Empresa/Contribuyente crea una entidad legal de la organización sin crear marca ni cambiar el selector comercial.
- **HU-ORG-04-CA02 (origen `ORG-04-CA02`):** Tras vincularla a una sucursal autorizada, el detalle de esa sucursal muestra la misma razón social y RUT simulado.
- **HU-ORG-04-CA03 (origen `ORG-04-CA03`):** Razón social vacía o RUT con formato inválido impide guardar y señala el campo; no se consulta SII.
- **HU-ORG-04-CA04 (origen `ORG-04-CA04`):** Propietario autorizado puede editar; Administrador de Sucursal solo consulta; Administrador General edita únicamente si la facultad limitada se define y concede.
- **HU-ORG-04-EX01 (escenario alternativo):** Dado que se intenta registrar RUT inválido o modificar entidad ajena, cuando registro o actualizo un contribuyente, entonces no se guarda ni se altera el vínculo legal vigente.
- **HU-ORG-04-NO01 (origen `ORG-04-NO01`, restricción verificable):** No crear un cuarto nivel obligatorio del selector diario.
- **HU-ORG-04-NO02 (origen `ORG-04-NO02`, restricción verificable):** No asumir que el nombre de fantasía es la razón social.
- **HU-ORG-04-NO03 (origen `ORG-04-NO03`, restricción verificable):** No modificar datos tributarios en ventas antiguas de forma retroactiva.

**Referencia funcional:** viaje `ORG-04` · **Diagrama:** 01:G:Empresas legales → L; 01:J5.

#### HU-ORG-05 — Editar y consultar marca o sucursal

**Historia:** Como propietario, quiero consultar y actualizar los datos autorizados de marcas y locales, para mantener sus datos comerciales correctos.

**Criterios de aceptación:**

- **HU-ORG-05-CA01 (origen `ORG-05-CA01`, escenario principal):** Dado este estado inicial: «entidades existentes y rol con alcance», cuando guardo los cambios autorizados, entonces El Propietario puede guardar el nombre de su marca; el Administrador General sin delegación ve el mismo dato en solo lectura y no dispone de «Guardar».
- **HU-ORG-05-CA02 (origen `ORG-05-CA02`):** Tras renombrar «La Despensa» a «Despensa Norte», el nuevo nombre aparece en selector, encabezado y lista de sucursales de esa marca, sin renombrar Almacén Don Pedro.
- **HU-ORG-05-CA03 (origen `ORG-05-CA03`):** El registro local de cambios incluye rol/actor simulado, marca y fecha de la edición; si falta alguno, el criterio no pasa.
- **HU-ORG-05-EX01 (escenario alternativo):** Dado que un administrador sin delegación intenta editar la marca, cuando guardo los cambios autorizados, entonces ve el dato en lectura y el sistema rechaza la modificación.
- **HU-ORG-05-NO01 (origen `ORG-05-NO01`, restricción verificable):** No permitir cambiar titularidad desde edición común.
- **HU-ORG-05-NO02 (origen `ORG-05-NO02`, restricción verificable):** No otorgar acceso de marca completa a un Admin. Sucursal.

**Referencia funcional:** viaje `ORG-05` · **Diagrama:** 01:I1:Editar → I3; J1:Editar → J3; 02:L1:Editar → L3; 03:H:Configuración → R.

#### HU-ORG-06 — Cambiar entre vistas consolidadas y operativas

**Historia:** Como propietario, quiero consultar indicadores de organización, marca o sucursal, para distinguir el consolidado de la operación de cada local.

**Criterios de aceptación:**

- **HU-ORG-06-CA01 (origen `ORG-06-CA01`, escenario principal):** Dado este estado inicial: «acceso a una organización con múltiples marcas o sucursales», cuando alterno entre niveles autorizados, entonces Encabezado y período identifican si cada cifra corresponde a organización, marca o sucursal.
- **HU-ORG-06-CA02 (origen `ORG-06-CA02`):** El consolidado de organización suma únicamente sucursales autorizadas; abrir una marca no agrega cifras de otra organización.
- **HU-ORG-06-CA03 (origen `ORG-06-CA03`):** Al volver desde sucursal a marca u organización, se conserva el ámbito autorizado y el período elegido cuando el módulo lo admite.
- **HU-ORG-06-EX01 (escenario alternativo):** Dado que una marca o sucursal está fuera del alcance activo, cuando alterno entre niveles autorizados, entonces sus cifras no se incluyen y se mantiene el nivel y período autorizado.
- **HU-ORG-06-NO01 (origen `ORG-06-NO01`, restricción verificable):** No sumar información de organizaciones ajenas.
- **HU-ORG-06-NO02 (origen `ORG-06-NO02`, restricción verificable):** No mezclar un KPI consolidado con un indicador local sin etiquetarlo.

**Referencia funcional:** viaje `ORG-06` · **Diagrama:** 01:F/G:Operaciones → N1; 02:I/N1; 03:G.

#### HU-ORG-07 — Suspender o reactivar organización desde plataforma

**Historia:** Como superadministrador, quiero suspender o reactivar una organización vinculada a una cuenta, para administrar el servicio sin borrar sus movimientos.

**Criterios de aceptación:**

- **HU-ORG-07-CA01 (origen `ORG-07-CA01`, escenario principal):** Dado este estado inicial: «cuenta de servicio vinculada a organización», cuando confirmo la suspensión o reactivación de una cuenta, entonces El control de Plataforma identifica la cuenta SaaS y la organización vinculada antes de confirmar; solo esa cuenta cambia de estado.
- **HU-ORG-07-CA02 (origen `ORG-07-CA02`):** Mientras la cuenta está suspendida, una entrada simulada a sus módulos comerciales muestra restricción y no ejecuta operaciones; otras organizaciones siguen disponibles.
- **HU-ORG-07-CA03 (origen `ORG-07-CA03`):** Suspender o reactivar no borra ventas, stock, caja ni bitácora anteriores; registra actor, fecha, estado previo y nuevo.
- **HU-ORG-07-EX01 (escenario alternativo):** Dado que se intenta suspender una cuenta sin vínculo inequívoco, cuando confirmo la suspensión o reactivación de una cuenta, entonces no se modifica el estado ni se eliminan movimientos históricos.
- **HU-ORG-07-NO01 (origen `ORG-07-NO01`, restricción verificable):** No confundir registro de cliente SaaS con entidad de organización.
- **HU-ORG-07-NO02 (origen `ORG-07-NO02`, restricción verificable):** No borrar ventas ni inventario al suspender.
- **HU-ORG-07-NO03 (origen `ORG-07-NO03`, restricción verificable):** No dar acceso comercial directo al superadmin.

**Referencia funcional:** viaje `ORG-07` · **Diagrama:** 07:G:Organizaciones → H → H1:Habilitar/Suspender → H3/H4 → Q.

#### HU-ORG-08 — Configurar cajas y bodegas de una sucursal

**Historia:** Como propietario, quiero configurar las cajas y bodegas de mi sucursal, para identificar los recursos operativos que utilizará el personal.

**Criterios de aceptación:**

- **HU-ORG-08-CA01 (origen `ORG-08-CA01`, escenario principal):** Dado este estado inicial: «sucursal autorizada con necesidad de identificar cajas o bodegas separadas», cuando guardo la caja o bodega de la sucursal, entonces Una caja o bodega nueva conserva el ID de la sucursal elegida y no aparece en otra sucursal sin asignación explícita.
- **HU-ORG-08-CA02 (origen `ORG-08-CA02`):** Dos cajas de una misma sucursal tienen identificadores distintos y movimientos/turnos consultables por separado.
- **HU-ORG-08-CA03 (origen `ORG-08-CA03`):** Si una caja tiene turno abierto, la acción de baja se bloquea y conserva caja, turno y movimientos; la política de baja definitiva queda por definir.
- **HU-ORG-08-EX01 (escenario alternativo):** Dado que se intenta asignar una caja o bodega ajena, cuando guardo la caja o bodega de la sucursal, entonces se impide la asociación y los recursos existentes permanecen intactos.
- **HU-ORG-08-NO01 (origen `ORG-08-NO01`, restricción verificable):** No confundir bodega con sucursal.
- **HU-ORG-08-NO02 (origen `ORG-08-NO02`, restricción verificable):** No dar acceso a caja a trabajador no asignado.
- **HU-ORG-08-NO03 (origen `ORG-08-NO03`, restricción verificable):** No borrar turnos históricos al desactivar caja.

**Referencia funcional:** viaje `ORG-08` · **Diagrama:** 01:J; 04:B; 06:B (mención de recursos).

#### HU-ORG-09 — Configurar políticas comerciales por marca o sucursal

**Historia:** Como Propietario, quiero definir políticas comerciales con un ámbito explícito de marca o sucursal, para que cada operación aplique la regla vigente de su establecimiento.

**Criterios de aceptación:**

- **HU-ORG-09-CA01 (origen `ORG-09-CA01`, escenario principal):** Dado este estado inicial: «marca/sucursal existente y privilegio de configuración», cuando guardo una política comercial para la marca o sucursal, entonces Cada límite visible indica si proviene de organización, marca o sucursal y cuál valor prevalece para una operación local.
- **HU-ORG-09-CA02 (origen `ORG-09-CA02`):** Al cambiar un límite, una operación nueva aplica el valor vigente; una venta o autorización ya registrada conserva el valor y resultado histórico.
- **HU-ORG-09-CA03 (origen `ORG-09-CA03`):** Administrador General con delegación específica edita solo los parámetros y marcas concedidos; sin ella consulta o solicita autorización.
- **HU-ORG-09-EX01 (escenario alternativo):** Dado que un actor sin facultad intenta cambiar una política comercial, cuando guardo una política comercial para la marca o sucursal, entonces el sistema rechaza el cambio y conserva la configuración anterior.
- **HU-ORG-09-NO01 (origen `ORG-09-NO01`, restricción verificable):** No otorgar poder de aprobar por solo modificar política.
- **HU-ORG-09-NO02 (origen `ORG-09-NO02`, restricción verificable):** No aplicar parámetros de marca A a B.
- **HU-ORG-09-NO03 (origen `ORG-09-NO03`, restricción verificable):** No reescribir ventas pasadas.

**Referencia funcional:** viaje `ORG-09` · **Diagrama:** 01:G:Configuración → O; 02:J:Configuración → T; 03:H:Configuración → R.

#### HU-ORG-10 — Revisar y cambiar responsable de sucursal

**Historia:** Como propietario, quiero cambiar el administrador responsable de un local, para mantener una responsabilidad operativa clara.

**Criterios de aceptación:**

- **HU-ORG-10-CA01 (origen `ORG-10-CA01`, escenario principal):** Dado este estado inicial: «sucursal existente con administrador asignado o vacante», cuando confirmo el cambio de responsable de sucursal, entonces Confirmar el cambio crea o modifica solo la asignación de Administrador de Sucursal de la persona elegida para ese local.
- **HU-ORG-10-CA02 (origen `ORG-10-CA02`):** Si se revoca la asignación anterior, esta queda inactiva sin borrar las demás funciones de la persona; el acceso individual debe reflejarlo cuando exista.
- **HU-ORG-10-CA03 (origen `ORG-10-CA03`):** La bitácora registra actor, fecha, sucursal, asignación anterior y nueva sin reescribir registros históricos.
- **HU-ORG-10-EX01 (escenario alternativo):** Dado que se propone un responsable sin alcance o fuera de la política vigente, cuando confirmo el cambio de responsable de sucursal, entonces no se reemplaza al responsable anterior y se informa el conflicto.
- **HU-ORG-10-NO01 (origen `ORG-10-NO01`, restricción verificable):** No dar alcance a todas las marcas por el cambio.
- **HU-ORG-10-NO02 (origen `ORG-10-NO02`, restricción verificable):** No dejar dos responsables únicos si política exige uno.
- **HU-ORG-10-NO03 (origen `ORG-10-NO03`, restricción verificable):** No perder historial del anterior.

**Referencia funcional:** viaje `ORG-10` · **Diagrama:** 01:J1:Editar → J3; K1:Asignar administrador → K3 → K5.

#### HU-ORG-11 — Administración delegada: crear sucursal con permiso excepcional

**Historia:** Como administrador general, quiero solicitar crear una sucursal usando delegación autorizada, para ampliar la operación de la marca sin exceder mis facultades.

**Criterios de aceptación:**

- **HU-ORG-11-CA01 (origen `ORG-11-CA01`, escenario principal):** Dado este estado inicial: «propietario concedió permiso expreso en marca determinada», cuando solicito crear una sucursal en la marca delegada, entonces Una delegación vigente para crear sucursales en Marca A permite guardar allí una sucursal válida, sin crearla en Marca B.
- **HU-ORG-11-CA02 (origen `ORG-11-CA02`):** Sin delegación o con ella revocada/vencida, la creación se bloquea antes de mutar datos y se explica cómo solicitar autorización si ese canal se aprueba.
- **HU-ORG-11-CA03 (origen `ORG-11-CA03`):** La concesión y revocación registran propietario otorgante, Administrador General beneficiario, acción, marca y vigencia; no modifican el rol base.
- **HU-ORG-11-EX01 (escenario alternativo):** Dado que el Administrador General carece de delegación de creación, cuando solicito crear una sucursal en la marca delegada, entonces no crea una sucursal directamente; conserva solicitud pendiente o muestra rechazo según política.
- **HU-ORG-11-NO01 (origen `ORG-11-NO01`, restricción verificable):** No asumir permiso universal por rol.
- **HU-ORG-11-NO02 (origen `ORG-11-NO02`, restricción verificable):** No poder seleccionar marca fuera de alcance.
- **HU-ORG-11-NO03 (origen `ORG-11-NO03`, restricción verificable):** No registrar contribuyente ajeno.

**Referencia funcional:** viaje `ORG-11` · **Diagrama:** 02:L1:Crear sucursal → L4 → U:No → U1/U2/U4.

#### HU-ORG-12 — Configuración comercial delegada del Administrador General

**Historia:** Como administrador general, quiero modificar parámetros comerciales delegados, para atender necesidades de la marca sin asumir permisos de propietario.

**Criterios de aceptación:**

- **HU-ORG-12-CA01 (origen `ORG-12-CA01`, escenario principal):** Dado este estado inicial: «permiso limitado concedido por propietario sobre marca definida», cuando guardo un parámetro comercial delegado, entonces Con delegación para un parámetro de Marca A, solo ese campo de A permite edición; los demás permanecen de consulta.
- **HU-ORG-12-CA02 (origen `ORG-12-CA02`):** Editar razón social, RUT o titularidad no se habilita por una delegación comercial y requiere facultad legal específica definida aparte.
- **HU-ORG-12-CA03 (origen `ORG-12-CA03`):** Revocar la delegación antes de guardar impide aplicar el cambio y conserva el valor anterior.
- **HU-ORG-12-EX01 (escenario alternativo):** Dado que el cambio solicitado supera las facultades delegadas, cuando guardo un parámetro comercial delegado, entonces no se actualiza la política y se registra solicitud o restricción.
- **HU-ORG-12-NO01 (origen `ORG-12-NO01`, restricción verificable):** No cambiar titularidad ni asignar auto-permisos.
- **HU-ORG-12-NO02 (origen `ORG-12-NO02`, restricción verificable):** No modificar organización entera desde una marca.
- **HU-ORG-12-NO03 (origen `ORG-12-NO03`, restricción verificable):** No considerar lectura permiso de escritura.

**Referencia funcional:** viaje `ORG-12` · **Diagrama:** 02:J:Configuración → T → U/U2/U4.

### 03. Equipo, roles y asignaciones

#### HU-USR-01 — Invitar o crear trabajador

**Historia:** Como propietario, quiero crear una ficha de trabajador y su primera asignación, para incorporarlo únicamente al ámbito que administrará.

**Criterios de aceptación:**

- **HU-USR-01-CA01 (origen `USR-01-CA01`, escenario principal):** Dado este estado inicial: «gestor con facultad vigente para administrar usuarios en la entidad correspondiente», cuando creo una persona y su asignación inicial, entonces Al guardar una persona nueva, se genera un identificador individual y una asignación inicial vinculada a ella.
- **HU-USR-01-CA02 (origen `USR-01-CA02`):** La asignación contiene únicamente el rol y las entidades elegidas dentro del alcance del gestor; no concede acceso a toda la marca u organización por defecto.
- **HU-USR-01-CA03 (origen `USR-01-CA03`):** La interfaz confirma que la persona se agregó a la demo y no afirma que se envió una invitación o correo.
- **HU-USR-01-EX01 (escenario alternativo):** Dado que faltan rol, nombre o un ámbito concedible, cuando creo una persona y su asignación inicial, entonces no se crea persona ni asignación parcial.
- **HU-USR-01-NO01 (origen `USR-01-NO01`, restricción verificable):** No dar accesos de toda la plataforma por defecto.
- **HU-USR-01-NO02 (origen `USR-01-NO02`, restricción verificable):** No asignar rol superior al del responsable sin permiso.
- **HU-USR-01-NO03 (origen `USR-01-NO03`, restricción verificable):** No suponer envío real de correo.

**Referencia funcional:** viaje `USR-01` · **Diagrama:** 01:K1:Invitar → K2 → K5; 02:M1:Asignar → M2; 03:I (consulta).

#### HU-USR-02 — Asignar Administrador General por persona y marca

**Historia:** Como propietario, quiero asignar administradores generales a marcas concretas, para separar las responsabilidades entre gestores.

**Criterios de aceptación:**

- **HU-USR-02-CA01 (origen `USR-02-CA01`, escenario principal):** Dado este estado inicial: «dos marcas; usuario existente», cuando asigno administradores a marcas concretas, entonces La asignación de A contiene solo Marca A y la de B solo Marca B; la consulta y edición en Equipo respetan esa separación.
- **HU-USR-02-CA02 (origen `USR-02-CA02`):** Editar o revocar la asignación de A no modifica la de B ni la asignación de otro Administrador General; el efecto en navegación personal se prueba cuando exista ese acceso.
- **HU-USR-02-CA03 (origen `USR-02-CA03`):** Crear Marca C no la agrega a A ni B sin una asignación explícita del Propietario.
- **HU-USR-02-EX01 (escenario alternativo):** Dado que se intenta asignar la marca B a un gestor de la marca A sin permiso, cuando asigno administradores a marcas concretas, entonces se deniega la asignación y los otros gestores conservan sus ámbitos.
- **HU-USR-02-NO01 (origen `USR-02-NO01`, restricción verificable):** No usar una sola asignación global por tipo de rol.
- **HU-USR-02-NO02 (origen `USR-02-NO02`, restricción verificable):** No permitir al Admin. General designarse otras marcas.

**Referencia funcional:** viaje `USR-02` · **Diagrama:** 01:K1:Asignar administrador → K3 → K5 → Q.

#### HU-USR-03 — Asignar Admin. de Sucursal y colaboradores a locales

**Historia:** Como propietario, quiero asignar trabajadores y responsables a sucursales específicas, para evitar que un cargo conceda acceso a locales ajenos.

**Criterios de aceptación:**

- **HU-USR-03-CA01 (origen `USR-03-CA01`, escenario principal):** Dado este estado inicial: «múltiples sucursales creadas», cuando asigno roles a sucursales autorizadas, entonces Al asignar un rol operativo a Providencia y La Reina, la ficha de la persona enumera esas dos sucursales y ninguna tercera.
- **HU-USR-03-CA02 (origen `USR-03-CA02`):** Una asignación de Cajero en Providencia no autoriza por sí misma Inventario en La Reina ni acceso a toda la marca.
- **HU-USR-03-CA03 (origen `USR-03-CA03`):** Si se decide incluir caja, bodega o turno como alcances individuales en esta versión, cada asignación identifica el recurso concreto y bloquea los demás; esta ampliación está pendiente de decisión.
- **HU-USR-03-EX01 (escenario alternativo):** Dado que un gestor intenta asignar un local ajeno o rol superior, cuando asigno roles a sucursales autorizadas, entonces no se guarda ni se amplían permisos de otros trabajadores.
- **HU-USR-03-NO01 (origen `USR-03-NO01`, restricción verificable):** No propagar permiso de sucursal a toda la marca.
- **HU-USR-03-NO02 (origen `USR-03-NO02`, restricción verificable):** No compartir configuraciones individuales entre personas del mismo cargo.

**Referencia funcional:** viaje `USR-03` · **Diagrama:** 01:K5; 02:M1:Asignar trabajador → M2 → U; 03:H:Personal → I.

**Para refinar antes de estimar:** acordar las políticas o condiciones indicadas en los criterios; no se consideran resueltas por incluir esta tarjeta.

#### HU-USR-04 — Editar una asignación individual

**Historia:** Como Propietario o gestor autorizado, quiero editar el rol o alcance de una asignación concreta, para corregir el acceso sin alterar otras funciones de la persona.

**Criterios de aceptación:**

- **HU-USR-04-CA01 (origen `USR-04-CA01`, escenario principal):** Dado este estado inicial: «trabajador con asignación existente», cuando edito una asignación específica, entonces Editar la asignación X cambia solo X y conserva las demás asignaciones activas de la persona.
- **HU-USR-04-EX01 (escenario alternativo):** Dado que un gestor controla solo una de las asignaciones de la persona, cuando edito una asignación específica, entonces solo puede editar la asignación que administra; no puede cambiar las demás ni desactivar a toda la persona.
- **HU-USR-04-NO01 (origen `USR-04-NO01`, restricción verificable):** No borrar registros históricos del trabajador.
- **HU-USR-04-NO02 (origen `USR-04-NO02`, restricción verificable):** No permitir que siga actuando por navegación previa.

**Referencia funcional:** viaje `USR-04` · **Diagrama:** 01:K1:Modificar permisos → K4 → K5 → Q; 02:M1:Modificar acceso → M3 → U.

#### HU-USR-11 — Desactivar una persona sin borrar su historial

**Historia:** Como Propietario o gestor con facultad expresa, quiero desactivar a una persona, para bloquear todas sus funciones conservando las operaciones históricas.

**Criterios de aceptación:**

- **HU-USR-11-CA01 (origen `USR-04-CA02`):** Dado que la persona tiene asignaciones activas, cuando la desactivo con permiso suficiente, entonces ninguna permite acceder y sus ventas, turnos y cambios anteriores siguen consultables por quien tenga permiso.
- **HU-USR-11-CA02 (origen `USR-04-CA02`):** Dado que solo puedo administrar una asignación local, cuando intento desactivar a toda la persona, entonces la acción se rechaza y todas sus asignaciones conservan su estado.

**Criterios trasladados sin pérdida:** `USR-04-CA02`. **Historia de origen:** `HU-USR-04`.

#### HU-USR-10 — Revocar una asignación concreta

**Historia:** Como Propietario o gestor autorizado, quiero revocar una asignación específica, para retirar ese acceso sin afectar las otras funciones de la persona.

**Criterios de aceptación:**

- **HU-USR-10-CA01 (origen `USR-04-CA03`):** Dado que una persona tiene dos asignaciones activas y puedo administrar solo una, cuando revoco esa asignación, entonces deja de autorizar acciones y la segunda permanece activa.
- **HU-USR-10-CA02 (origen `USR-04-CA03`):** Dado que la asignación ya fue revocada, cuando repito la revocación, entonces no se crea otra baja ni se altera el historial previo.

**Criterios trasladados sin pérdida:** `USR-04-CA03`. **Historia de origen:** `HU-USR-04`.

#### HU-USR-05 — Usuario con dos funciones operativas

**Historia:** Como propietario, quiero asignar más de una función a una persona, para evitar duplicar identidades y mantener separados los permisos.

**Criterios de aceptación:**

- **HU-USR-05-CA01 (origen `USR-05-CA01`, escenario principal):** Dado este estado inicial: «una persona tiene dos asignaciones activas de distinto rol o establecimiento; el modelo admite ambas, pero el acceso individual por función no está aprobado para esta etapa», cuando asigno dos funciones a una misma persona, entonces La ficha de una sola persona muestra dos asignaciones activas diferenciadas; si se aprueba el acceso multifunción, su selector permite activar solo una de ellas cada vez.
- **HU-USR-05-CA02 (origen `USR-05-CA02`):** Con Cajero en Providencia e Inventario en La Reina, la función Cajero no habilita Inventario en La Reina ni la función Inventario habilita POS en Providencia.
- **HU-USR-05-CA03 (origen `USR-05-CA03`):** Durante el acceso individual, nombre de persona, rol y establecimiento activos permanecen visibles; este criterio no puede aprobarse con perfiles fijos de `/demo`.
- **HU-USR-05-EX01 (escenario alternativo):** Dado que se cambia de Cajero en A a Inventario en B, cuando asigno dos funciones a una misma persona, entonces la función activa no combina permisos de ambos roles ni establecimientos.
- **HU-USR-05-NO01 (origen `USR-05-NO01`, restricción verificable):** No sumar permisos de forma insegura sin verificar alcance.
- **HU-USR-05-NO02 (origen `USR-05-NO02`, restricción verificable):** No obligar a duplicar identidad del mismo trabajador.

**Referencia funcional:** viaje `USR-05` · **Diagrama:** 00:M:Sí → N → P → Q → S; 01:K5.

**Para refinar antes de estimar:** acordar las políticas o condiciones indicadas en los criterios; no se consideran resueltas por incluir esta tarjeta.

#### HU-USR-06 — Intento de escalamiento de permisos

**Historia:** Como administrador general, quiero impedir que un gestor se conceda permisos superiores, para proteger las organizaciones frente a escalamiento indebido.

**Criterios de aceptación:**

- **HU-USR-06-CA01 (origen `USR-06-CA01`, escenario principal):** Dado este estado inicial: «rol inferior con acceso a equipo», cuando intento asignar permisos fuera de mi autoridad, entonces Administrador General no puede asignar Propietario, Superadministrador ni una marca que el Propietario no le haya confiado.
- **HU-USR-06-CA02 (origen `USR-06-CA02`):** Intentar crear o editar una asignación propia que amplíe rol, acción o alcance devuelve una restricción y no guarda cambios.
- **HU-USR-06-CA03 (origen `USR-06-CA03`):** Tras cada intento denegado, los identificadores y estados de las asignaciones y delegaciónes conservan sus valores previos; no se registra un éxito ficticio.
- **HU-USR-06-EX01 (escenario alternativo):** Dado que un gestor intenta asignarse privilegios superiores, cuando intento asignar permisos fuera de mi autoridad, entonces se rechaza la operación incluso por acceso directo y se conservan las asignaciones.
- **HU-USR-06-NO01 (origen `USR-06-NO01`, restricción verificable):** No confiar solo en controles deshabilitados.
- **HU-USR-06-NO02 (origen `USR-06-NO02`, restricción verificable):** No permitir autoconcesión de permisos ni acceso entre organizaciones.

**Referencia funcional:** viaje `USR-06` · **Diagrama:** 00:Q:No; 01:Q:No; 02:U:No; 03:S:No; 07:C:No/Q:Sí.

#### HU-USR-07 — Asignar tareas y seguimiento del personal de sucursal

**Historia:** Como administrador de sucursal, quiero asignar tareas al personal de mi sucursal, para coordinar responsabilidades y seguir su avance.

**Criterios de aceptación:**

- **HU-USR-07-CA01 (origen `USR-07-CA01`, escenario principal):** Dado este estado inicial: «trabajadores autorizados y módulo calendario disponible», cuando asigno una tarea a un trabajador de la sucursal, entonces Una tarea asignada a un trabajador de Providencia aparece en su sucursal y no en la agenda de La Reina ni a personas sin alcance allí.
- **HU-USR-07-CA02 (origen `USR-07-CA02`):** El detalle conserva creador, responsable, sucursal, fecha objetivo y fecha de creación.
- **HU-USR-07-CA03 (origen `USR-07-CA03`):** Solo una acción explícita de un actor autorizado cambia el estado de pendiente a completada y registra fecha del cambio.
- **HU-USR-07-EX01 (escenario alternativo):** Dado que se asigna una tarea a trabajador fuera de sucursal autorizada, cuando asigno una tarea a un trabajador de la sucursal, entonces se bloquea la asignación sin modificar otras tareas.
- **HU-USR-07-NO01 (origen `USR-07-NO01`, restricción verificable):** No inventar asistencia laboral ni turnos automáticos.
- **HU-USR-07-NO02 (origen `USR-07-NO02`, restricción verificable):** No asignar a empleados de otro negocio.
- **HU-USR-07-NO03 (origen `USR-07-NO03`, restricción verificable):** No completar una tarea al solo visualizarla.

**Referencia funcional:** viaje `USR-07` · **Diagrama:** 03:H:Personal → I; H:Calendario → P.

**Para refinar antes de estimar:** acordar las políticas o condiciones indicadas en los criterios; no se consideran resueltas por incluir esta tarjeta.

#### HU-USR-08 — Consultar y coordinar turnos operativos del equipo

**Historia:** Como administrador de sucursal, quiero coordinar turnos de trabajadores y cajas, para saber quién está a cargo durante cada jornada.

**Criterios de aceptación:**

- **HU-USR-08-CA01 (origen `USR-08-CA01`, escenario principal):** Dado este estado inicial: «sucursal con trabajadores, cajas y turnos registrados», cuando consulto o coordino un turno del equipo, entonces Para cada turno consultado se muestran caja, sucursal, persona responsable, apertura y estado actual.
- **HU-USR-08-CA02 (origen `USR-08-CA02`):** Si dos asignaciones de la misma caja se superponen en horario, se muestra el conflicto antes de guardar cualquier coordinación nueva.
- **HU-USR-08-CA03 (origen `USR-08-CA03`):** Mientras un turno está abierto, cambiar responsable exige cierre o traspaso registrado con actor y hora; la política de traspaso sigue por definir.
- **HU-USR-08-EX01 (escenario alternativo):** Dado que hay un turno abierto incompatible con la reasignación, cuando consulto o coordino un turno del equipo, entonces se impide el traspaso silencioso y se conserva el responsable vigente.
- **HU-USR-08-NO01 (origen `USR-08-NO01`, restricción verificable):** No tratar turno de caja como jornada laboral formal si no está modelado.
- **HU-USR-08-NO02 (origen `USR-08-NO02`, restricción verificable):** No eliminar histórico al editar responsable.
- **HU-USR-08-NO03 (origen `USR-08-NO03`, restricción verificable):** No asignar persona sin permiso de caja.

**Referencia funcional:** viaje `USR-08` · **Diagrama:** 03:H:Personal → I; 04:G:Aperturas y cierres → I.

#### HU-USR-09 — Consultar historial de acciones y delegaciones

**Historia:** Como propietario, quiero consultar los cambios de asignaciones y delegaciones, para identificar responsables y antecedentes de acceso.

**Criterios de aceptación:**

- **HU-USR-09-CA01 (origen `USR-09-CA01`, escenario principal):** Dado este estado inicial: «eventos de cambio de rol o configuración», cuando filtro el historial de asignaciones y delegaciones, entonces Cada concesión muestra otorgante, beneficiario, acción, organización/marca/sucursal, fecha y vigencia registrada.
- **HU-USR-09-CA02 (origen `USR-09-CA02`):** Revocar una delegación agrega un evento con actor y fecha sin borrar el evento de concesión.
- **HU-USR-09-CA03 (origen `USR-09-CA03`):** Filtrar por actor, tipo o período no revela eventos de una marca o sucursal fuera del alcance del espectador.
- **HU-USR-09-EX01 (escenario alternativo):** Dado que se consulta el historial de otra organización, cuando filtro el historial de asignaciones y delegaciones, entonces no se muestran registros ajenos ni se altera la bitácora.
- **HU-USR-09-NO01 (origen `USR-09-NO01`, restricción verificable):** No publicar acciones de otras organizaciones.
- **HU-USR-09-NO02 (origen `USR-09-NO02`, restricción verificable):** No permitir borrar rastro desde la ficha de usuario.
- **HU-USR-09-NO03 (origen `USR-09-NO03`, restricción verificable):** No confundir rol con identidad.

**Referencia funcional:** viaje `USR-09` · **Diagrama:** 01:Q7; 02:U10; 07:G:Auditoría → O.

### 04. Catálogo, inventario y traslados

#### HU-INV-01 — Consultar inventario de sucursal

**Historia:** Como encargado de inventario, quiero consultar las existencias de una sucursal, para conocer el stock realmente disponible en ese local.

**Criterios de aceptación:**

- **HU-INV-01-CA01 (origen `INV-01-CA01`, escenario principal):** Dado este estado inicial: «productos y existencias asociados a sucursales», cuando consulto las existencias en un establecimiento, entonces Al seleccionar Providencia con 20 unidades y La Reina con 5 del mismo producto, la lista de Providencia muestra 20 y no 25.
- **HU-INV-01-CA02 (origen `INV-01-CA02`):** Para cada producto se muestran por separado existencias físicas, unidades comprometidas y cantidad disponible; si no hay reservas, físico y disponible coinciden.
- **HU-INV-01-CA03 (origen `INV-01-CA03`):** Al filtrar por un producto inexistente en la sucursal activa, la tabla muestra cero filas y mantiene el nombre de la sucursal activa.
- **HU-INV-01-CA04 (origen `INV-01-CA04`):** Con un perfil de solo consulta, intentar guardar un ajuste desde interfaz o URL conserva la cantidad previa y muestra acceso restringido.
- **HU-INV-01-EX01 (escenario alternativo):** Dado que se consulta producto en una sucursal distinta de la asignada, cuando consulto las existencias en un establecimiento, entonces no se muestra ni modifica stock ajeno.
- **HU-INV-01-NO01 (origen `INV-01-NO01`, restricción verificable):** No sumar el stock de otra sucursal por error.
- **HU-INV-01-NO02 (origen `INV-01-NO02`, restricción verificable):** No editar stock escribiendo directamente sobre totales sin movimiento.

**Referencia funcional:** viaje `INV-01` · **Diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-INV-02 — Buscar producto por código de barras local

**Historia:** Como Encargado de Inventario, quiero identificar un producto por código o nombre, para consultar su ficha y decidir si debo incorporarlo a mi sucursal.

**Criterios de aceptación:**

- **HU-INV-02-CA01 (origen `INV-02-CA01`, escenario principal):** Dado este estado inicial: «catálogo con códigos de producto», cuando busco un artículo, entonces Al buscar un código presente en el catálogo local, se abre la ficha con ese mismo código e identificador de producto, sin crear otra ficha.
- **HU-INV-02-CA02 (origen `INV-02-CA02`):** Si el código existe en el catálogo de la marca pero no tiene existencias en la sucursal activa, se muestra la ficha existente y la ausencia local de stock sin crear duplicados.
- **HU-INV-02-CA03 (origen `INV-02-CA03`):** Búsqueda manual alternativa siempre disponible.
- **HU-INV-02-EX01 (escenario alternativo):** Dado que se ingresa un código inexistente en el catálogo local, cuando busco un artículo, entonces se informa que no hay coincidencias y no se crea una ficha automáticamente.
- **HU-INV-02-NO01 (origen `INV-02-NO01`, restricción verificable):** No asumir que GTIN contiene precio o nombre.
- **HU-INV-02-NO02 (origen `INV-02-NO02`, restricción verificable):** No duplicar producto existente.
- **HU-INV-02-NO03 (origen `INV-02-NO03`, restricción verificable):** No obligar a usar hardware físico.

**Referencia funcional:** viaje `INV-02` · **Diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-INV-03 — Registro asistido de producto nuevo

**Historia:** Como Encargado de Inventario autorizado, quiero registrar un producto nuevo con datos verificables, para incorporarlo al catálogo sin duplicarlo ni alterar precios fuera de mis facultades.

**Criterios de aceptación:**

- **HU-INV-03-CA01 (origen `INV-03-CA01`, escenario principal):** Dado este estado inicial: «código nuevo o producto sin GTIN», cuando propongo una nueva ficha de artículo, entonces Encargado puede iniciar alta asistida con permiso específico.
- **HU-INV-03-CA02 (origen `INV-03-CA02`):** Si la fuente simulada propone nombre, marca y presentación, los valores se muestran antes de guardar y el usuario debe confirmar o corregirlos; consultar la fuente no crea el producto.
- **HU-INV-03-CA03 (origen `INV-03-CA03`):** No se crea duplicado por mismo identificador en el catálogo definido.
- **HU-INV-03-CA04 (origen `INV-03-CA04`):** Precio solo lo modifica rol autorizado.
- **HU-INV-03-EX01 (escenario alternativo):** Dado que el autocompletado propone datos incorrectos, cuando propongo una nueva ficha de artículo, entonces no se crea producto hasta la confirmación; el rol sin permiso no modifica precios.
- **HU-INV-03-NO01 (origen `INV-03-NO01`, restricción verificable):** No otorgar al encargado control total de precios.
- **HU-INV-03-NO02 (origen `INV-03-NO02`, restricción verificable):** No atribuir información inventada al servicio GS1.
- **HU-INV-03-NO03 (origen `INV-03-NO03`, restricción verificable):** No impedir registro manual de artículo sin código.

**Referencia funcional:** viaje `INV-03` · **Diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-INV-04 — Incorporar producto existente a otra sucursal

**Historia:** Como encargado de inventario, quiero habilitar en mi sucursal un producto ya catalogado, para reutilizar su ficha sin inventar stock.

**Criterios de aceptación:**

- **HU-INV-04-CA01 (origen `INV-04-CA01`, escenario principal):** Dado este estado inicial: «producto ya existe en catálogo pero no en sucursal destino», cuando incorporo un artículo existente a otra sucursal, entonces Al incorporar a la sucursal B un producto ya existente en el catálogo de la marca, se conserva su ID de catálogo y se crea solo la relación de existencias locales.
- **HU-INV-04-CA02 (origen `INV-04-CA02`):** No se copia stock de sucursal anterior.
- **HU-INV-04-CA03 (origen `INV-04-CA03`):** La nueva sucursal empieza con cantidad correcta, normalmente cero hasta recepción.
- **HU-INV-04-EX01 (escenario alternativo):** Dado que el producto ya existe en catálogo compartido, cuando incorporo un artículo existente a otra sucursal, entonces se reutiliza su ID y no se copia stock desde otro local.
- **HU-INV-04-NO01 (origen `INV-04-NO01`, restricción verificable):** No crear otra ficha global idéntica.
- **HU-INV-04-NO02 (origen `INV-04-NO02`, restricción verificable):** No transferir stock sin documento de movimiento.

**Referencia funcional:** viaje `INV-04` · **Diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-INV-05 — Conteo físico sin diferencia

**Historia:** Como encargado de inventario, quiero registrar un conteo físico que coincide con el sistema, para dejar evidencia de la revisión sin ajustar existencias.

**Criterios de aceptación:**

- **HU-INV-05-CA01 (origen `INV-05-CA01`, escenario principal):** Dado este estado inicial: «existencias disponibles y permiso de conteo», cuando confirmo el conteo físico, entonces El conteo queda registrado con fecha, responsable y alcance.
- **HU-INV-05-CA02 (origen `INV-05-CA02`):** La cantidad disponible se conserva si coincide.
- **HU-INV-05-EX01 (escenario alternativo):** Dado que se intenta registrar un conteo en una ubicación no asignada, cuando confirmo el conteo físico, entonces se bloquea el registro y las existencias previas permanecen intactas.
- **HU-INV-05-NO01 (origen `INV-05-NO01`, restricción verificable):** No crear movimiento de ajuste artificial.
- **HU-INV-05-NO02 (origen `INV-05-NO02`, restricción verificable):** No alterar inventario de otra ubicación.

**Referencia funcional:** viaje `INV-05` · **Diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-INV-06 — Registrar diferencia y solicitar ajuste

**Historia:** Como Encargado de Inventario, quiero registrar una diferencia de conteo y solicitar su ajuste, para que un responsable la evalúe antes de cambiar existencias.

**Criterios de aceptación:**

- **HU-INV-06-CA01 (origen `INV-06-CA01`, escenario principal):** Dado este estado inicial: «conteo no coincide con existencia», cuando registro la diferencia y solicito el ajuste, entonces Solicitud contiene producto, ubicación, antes/después, motivo y solicitante.
- **HU-INV-06-CA04 (origen `INV-06-CA04`):** Rechazo no altera existencias.
- **HU-INV-06-EX01 (escenario alternativo):** Dado que se rechaza la solicitud o se intenta reutilizar la aprobación, cuando registro la diferencia y solicito el ajuste, entonces no se modifica stock y no se ejecuta un ajuste adicional.
- **HU-INV-06-NO01 (origen `INV-06-NO01`, restricción verificable):** No usar una autorización de otro producto o sucursal.
- **HU-INV-06-NO02 (origen `INV-06-NO02`, restricción verificable):** No duplicar ajuste al reintentar.
- **HU-INV-06-NO03 (origen `INV-06-NO03`, restricción verificable):** No modificar stock durante solicitud pendiente.

**Referencia funcional:** viaje `INV-06` · **Diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-INV-18 — Ejecutar un ajuste de inventario aprobado

**Historia:** Como Encargado de Inventario autorizado, quiero aplicar una aprobación al conteo que la originó, para corregir existencias una sola vez.

**Criterios de aceptación:**

- **HU-INV-18-CA01 (origen `INV-06-CA02`):** Dado un conteo de 8 unidades para producto P en sucursal S y una aprobación vigente para dejar 6, cuando confirmo el ajuste, entonces el stock queda en 6 y se registra un único movimiento con antes, después, motivo y actores.
- **HU-INV-18-CA02 (origen `INV-06-CA03`):** Dado que la aprobación corresponde a otro producto, sucursal o cantidad, cuando intento aplicarla, entonces el stock permanece en 8 y la solicitud no se consume.

**Criterios trasladados sin pérdida:** `INV-06-CA02`; `INV-06-CA03`. **Historia de origen:** `HU-INV-06`.

#### HU-INV-07 — Registrar merma por daño o pérdida

**Historia:** Como encargado de inventario, quiero registrar mermas de productos, para explicar pérdidas sin contabilizarlas como ventas.

**Criterios de aceptación:**

- **HU-INV-07-CA01 (origen `INV-07-CA01`, escenario principal):** Dado este estado inicial: «producto existente con stock», cuando registro una merma, entonces Se descuenta solo cantidad aprobada.
- **HU-INV-07-CA02 (origen `INV-07-CA02`):** Se registra tipo de merma, motivo y responsable.
- **HU-INV-07-CA03 (origen `INV-07-CA03`):** No afecta facturación ni ventas como si se hubiera vendido.
- **HU-INV-07-EX01 (escenario alternativo):** Dado que la cantidad de merma supera stock disponible o permiso, cuando registro una merma, entonces se bloquea el movimiento sin generar ventas ficticias.
- **HU-INV-07-NO01 (origen `INV-07-NO01`, restricción verificable):** No generar venta fantasma.
- **HU-INV-07-NO02 (origen `INV-07-NO02`, restricción verificable):** No permitir stock negativo fuera de la política.
- **HU-INV-07-NO03 (origen `INV-07-NO03`, restricción verificable):** No perder historial de la merma.

**Referencia funcional:** viaje `INV-07` · **Diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-INV-08 — Registro y consulta de lote y vencimiento

**Historia:** Como encargado de inventario, quiero registrar existencias por lote y vencimiento, para rastrear unidades y detectar productos vencidos.

**Criterios de aceptación:**

- **HU-INV-08-CA01 (origen `INV-08-CA01`, escenario principal):** Dado este estado inicial: «recepción o ficha con lote y fecha de vencimiento», cuando registro o consulto lotes, entonces Cada lote conserva cantidad y fecha independientes.
- **HU-INV-08-CA02 (origen `INV-08-CA02`):** El stock total equivale a suma de existencias de lotes y stock sin lote.
- **HU-INV-08-CA03 (origen `INV-08-CA03`):** Con fecha de vencimiento anterior a la fecha actual del sistema, el lote aparece vencido; con fecha posterior al umbral configurado, no aparece en la alerta de próximos vencimientos.
- **HU-INV-08-CA04 (origen `INV-08-CA04`):** Antes de descontar unidades, la interfaz identifica el lote que se propone usar; si la regla de salida aún no está aprobada, el criterio queda pendiente de esa decisión y no se ejecuta una salida automática.
- **HU-INV-08-EX01 (escenario alternativo):** Dado que se registra lote vencido o se intenta descontar lote equivocado, cuando registro o consulto lotes, entonces se identifica el lote y se impide una salida automática no autorizada.
- **HU-INV-08-NO01 (origen `INV-08-NO01`, restricción verificable):** No guardar lotes exclusivamente como texto de bitácora.
- **HU-INV-08-NO02 (origen `INV-08-NO02`, restricción verificable):** No usar fecha fija para alertas.
- **HU-INV-08-NO03 (origen `INV-08-NO03`, restricción verificable):** No descontar doble un lote por venta.

**Referencia funcional:** viaje `INV-08` · **Diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

**Para refinar antes de estimar:** acordar las políticas o condiciones indicadas en los criterios; no se consideran resueltas por incluir esta tarjeta.

#### HU-INV-09 — Alertas de stock bajo y vencimiento

**Historia:** Como encargado de inventario, quiero recibir alertas de mínimos y vencimientos, para reponer y revisar productos a tiempo.

**Criterios de aceptación:**

- **HU-INV-09-CA01 (origen `INV-09-CA01`, escenario principal):** Dado este estado inicial: «artículos con umbral y fecha», cuando consulto las alertas, entonces Con mínimo `12`, stock `4` muestra alerta de reposición; al subir a `12`, la alerta desaparece sin recargar.
- **HU-INV-09-CA02 (origen `INV-09-CA02`):** La alerta indica producto, sucursal, stock `4`, mínimo `12` y vencimiento solo si se conoce una fecha; el umbral de «por vencer» se calcula desde la fecha actual.
- **HU-INV-09-CA03 (origen `INV-09-CA03`):** Al abrir la alerta de La Reina desde otra sucursal, se cambia al contexto autorizado de La Reina y se muestra la ficha correspondiente.
- **HU-INV-09-EX01 (escenario alternativo):** Dado que se consulta una alerta de sucursal no autorizada, cuando consulto las alertas, entonces no se muestran sus productos ni se permite abrir la ficha ajena.
- **HU-INV-09-NO01 (origen `INV-09-NO01`, restricción verificable):** No mostrar alerta de vencimiento vencida por fecha constante.
- **HU-INV-09-NO02 (origen `INV-09-NO02`, restricción verificable):** No mezclar alertas de otras marcas.

**Referencia funcional:** viaje `INV-09` · **Diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-INV-10 — Solicitar transferencia entre sucursales

**Historia:** Como encargado de inventario, quiero solicitar una transferencia entre sucursales, para reubicar existencias sin alterar saldos prematuramente.

**Criterios de aceptación:**

- **HU-INV-10-CA01 (origen `INV-10-CA01`, escenario principal):** Dado este estado inicial: «dos ubicaciones autorizadas; stock suficiente», cuando solicito una transferencia, entonces Se verifica stock y ámbito en ambos extremos.
- **HU-INV-10-CA02 (origen `INV-10-CA02`):** Se crea transferencia en estado Solicitada/Pendiente.
- **HU-INV-10-CA03 (origen `INV-10-CA03`):** Se identifican responsables y ubicaciones.
- **HU-INV-10-EX01 (escenario alternativo):** Dado que el destino no está autorizado o falta stock de origen, cuando solicito una transferencia, entonces no se genera despacho ni cambia el inventario.
- **HU-INV-10-NO01 (origen `INV-10-NO01`, restricción verificable):** No disminuir stock antes de despacho aprobado.
- **HU-INV-10-NO02 (origen `INV-10-NO02`, restricción verificable):** No permitir destino no autorizado.
- **HU-INV-10-NO03 (origen `INV-10-NO03`, restricción verificable):** No modificar inmediatamente ambas existencias.

**Referencia funcional:** viaje `INV-10` · **Diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

**Para refinar antes de estimar:** acordar las políticas o condiciones indicadas en los criterios; no se consideran resueltas por incluir esta tarjeta.

#### HU-INV-11 — Despachar transferencia y mantener en tránsito

**Historia:** Como encargado de inventario, quiero confirmar el despacho de una transferencia, para identificar las unidades que están en tránsito.

**Criterios de aceptación:**

- **HU-INV-11-CA01 (origen `INV-11-CA01`, escenario principal):** Dado este estado inicial: «transferencia aprobada con productos disponibles», cuando confirmo un despacho, entonces Se descuenta del disponible de origen solo lo despachado.
- **HU-INV-11-CA02 (origen `INV-11-CA02`):** Las unidades quedan identificadas en tránsito.
- **HU-INV-11-CA03 (origen `INV-11-CA03`):** La transferencia no se considera recibida hasta confirmación.
- **HU-INV-11-EX01 (escenario alternativo):** Dado que se repite el comando de despacho confirmado, cuando confirmo un despacho, entonces el stock del origen se descuenta una sola vez y el destino aún no aumenta.
- **HU-INV-11-NO01 (origen `INV-11-NO01`, restricción verificable):** No sumar simultáneamente en destino.
- **HU-INV-11-NO02 (origen `INV-11-NO02`, restricción verificable):** No duplicar descuento por clic repetido.
- **HU-INV-11-NO03 (origen `INV-11-NO03`, restricción verificable):** No perder relación con sucursal origen.

**Referencia funcional:** viaje `INV-11` · **Diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-INV-12 — Recibir transferencia parcial y conciliar diferencias

**Historia:** Como encargado de inventario del local de destino, quiero recibir parcialmente una transferencia, para registrar solo lo recibido y mantener pendientes las diferencias.

**Criterios de aceptación:**

- **HU-INV-12-CA01 (origen `INV-12-CA01`, escenario principal):** Dado este estado inicial: «transferencia en tránsito», cuando registro una recepción parcial, entonces De un traslado aprobado por `10`, confirmar `6` aumenta destino en `6` y deja `4` en tránsito; no vuelve a descontar origen.
- **HU-INV-12-CA02 (origen `INV-12-CA02`):** La diferencia `4` conserva el ID del traslado, motivo y responsable hasta su resolución.
- **HU-INV-12-CA03 (origen `INV-12-CA03`):** El estado pasa de «En tránsito» a «Recepción parcial» con `4` pendientes; solo al confirmar el resto pasa a «Recibida».
- **HU-INV-12-CA04 (origen `INV-12-CA04`):** Origen registra despacho `10` y destino recepción `6` + `4` bajo el mismo ID, sin crear unidades adicionales.
- **HU-INV-12-EX01 (escenario alternativo):** Dado que se intenta dar por recibida una transferencia con 4 unidades faltantes, cuando registro una recepción parcial, entonces no se cierra como completa y se conservan los pendientes asociados.
- **HU-INV-12-NO01 (origen `INV-12-NO01`, restricción verificable):** No aumentar stock antes de la recepción.
- **HU-INV-12-NO02 (origen `INV-12-NO02`, restricción verificable):** No ocultar pérdidas en tránsito.
- **HU-INV-12-NO03 (origen `INV-12-NO03`, restricción verificable):** No cerrar transferencia si faltan unidades sin resolución.

**Referencia funcional:** viaje `INV-12` · **Diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

**Para refinar antes de estimar:** acordar las políticas o condiciones indicadas en los criterios; no se consideran resueltas por incluir esta tarjeta.

#### HU-INV-13 — Devolución de mercadería al proveedor

**Historia:** Como encargado de inventario, quiero devolver mercadería a un proveedor, para ajustar existencias conservando el motivo y la referencia de compra.

**Criterios de aceptación:**

- **HU-INV-13-CA01 (origen `INV-13-CA01`, escenario principal):** Dado este estado inicial: «productos recibidos o comprados; proveedor y movimiento identificables», cuando registro una devolución de mercadería al proveedor, entonces Se vincula al proveedor y recepción original.
- **HU-INV-13-CA02 (origen `INV-13-CA02`):** El stock se reduce solo si las unidades salen físicamente.
- **HU-INV-13-CA03 (origen `INV-13-CA03`):** La cantidad devuelta no supera unidades disponibles de la recepción/lote.
- **HU-INV-13-EX01 (escenario alternativo):** Dado que la devolución solicitada excede lo recibido del proveedor, cuando registro una devolución de mercadería al proveedor, entonces se rechaza y no se descuenta stock más allá de lo disponible.
- **HU-INV-13-NO01 (origen `INV-13-NO01`, restricción verificable):** No confundir con devolución al cliente.
- **HU-INV-13-NO02 (origen `INV-13-NO02`, restricción verificable):** No crear crédito comercial real sin confirmación.
- **HU-INV-13-NO03 (origen `INV-13-NO03`, restricción verificable):** No reducir stock antes de despacho confirmado.

**Referencia funcional:** viaje `INV-13` · **Diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-INV-14 — Encargado consulta indicadores logísticos de su ámbito

**Historia:** Como encargado de inventario, quiero consultar indicadores logísticos de mis establecimientos, para identificar faltantes, mermas y movimientos relevantes.

**Criterios de aceptación:**

- **HU-INV-14-CA01 (origen `INV-14-CA01`, escenario principal):** Dado este estado inicial: «inventario y eventos registrados en sucursal/bodega asignada», cuando consulto indicadores de inventario de mi ámbito, entonces Las métricas derivan de existencias actuales.
- **HU-INV-14-CA02 (origen `INV-14-CA02`):** El vencimiento se calcula respecto a la fecha actual.
- **HU-INV-14-CA03 (origen `INV-14-CA03`):** Puede identificar el movimiento detrás de una diferencia.
- **HU-INV-14-EX01 (escenario alternativo):** Dado que un indicador incluye datos de una bodega no asignada, cuando consulto indicadores de inventario de mi ámbito, entonces se excluyen del cálculo y se mantiene el ámbito visible.
- **HU-INV-14-NO01 (origen `INV-14-NO01`, restricción verificable):** No mostrar compras o margen financiero completo sin permiso.
- **HU-INV-14-NO02 (origen `INV-14-NO02`, restricción verificable):** No usar fecha fija para vencimiento.
- **HU-INV-14-NO03 (origen `INV-14-NO03`, restricción verificable):** No mezclar stock de sucursales.

**Referencia funcional:** viaje `INV-14` · **Diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-INV-15 — Recepción con discrepancias ligada a orden y lote

**Historia:** Como encargado de inventario, quiero registrar discrepancias y lotes durante una recepción, para aceptar existencias reales y dejar evidencia de diferencias.

**Criterios de aceptación:**

- **HU-INV-15-CA01 (origen `INV-15-CA01`, escenario principal):** Dado este estado inicial: «orden con 10 unidades esperadas, primera entrega 6 y 4 pendientes», cuando confirmo una recepción con diferencias, entonces Las 6 unidades aceptadas aumentan stock y 4 siguen pendientes.
- **HU-INV-15-CA02 (origen `INV-15-CA02`):** El registro identifica línea, proveedor, lote, responsable y fecha.
- **HU-INV-15-CA03 (origen `INV-15-CA03`):** Una segunda recepción de 4 cierra el pendiente sin duplicar las 6.
- **HU-INV-15-EX01 (escenario alternativo):** Dado que una recepción trae cantidad o lote diferente de la orden, cuando confirmo una recepción con diferencias, entonces solo ingresa la cantidad aceptada y se registra discrepancia vinculada.
- **HU-INV-15-NO01 (origen `INV-15-NO01`, restricción verificable):** No aplicar 10 por confundir solicitado con recibido.
- **HU-INV-15-NO02 (origen `INV-15-NO02`, restricción verificable):** No dejar diferencia solo como nota sin relación a la orden.
- **HU-INV-15-NO03 (origen `INV-15-NO03`, restricción verificable):** No actualizar inventario si recepción se cancela.

**Referencia funcional:** viaje `INV-15` · **Diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

**Para refinar antes de estimar:** acordar las políticas o condiciones indicadas en los criterios; no se consideran resueltas por incluir esta tarjeta.

#### HU-INV-16 — Conteo y ajuste por ubicación autorizada

**Historia:** Como encargado de inventario, quiero contar y ajustar stock de ubicaciones asignadas, para mantener existencias precisas por bodega.

**Criterios de aceptación:**

- **HU-INV-16-CA01 (origen `INV-16-CA01`, escenario principal):** Dado este estado inicial: «producto disponible en dos bodegas o sucursales», cuando registro un conteo en la ubicación asignada, entonces El ajuste afecta únicamente la ubicación indicada.
- **HU-INV-16-CA02 (origen `INV-16-CA02`):** El movimiento conserva antes, después, motivo y actor.
- **HU-INV-16-CA03 (origen `INV-16-CA03`):** La denegación mantiene stock inalterado.
- **HU-INV-16-EX01 (escenario alternativo):** Dado que el usuario intenta ajustar una ubicación no autorizada, cuando registro un conteo en la ubicación asignada, entonces se rechaza el ajuste y las demás ubicaciones no cambian.
- **HU-INV-16-NO01 (origen `INV-16-NO01`, restricción verificable):** No replicar conteo a otras bodegas.
- **HU-INV-16-NO02 (origen `INV-16-NO02`, restricción verificable):** No permitir stock negativo sin política.
- **HU-INV-16-NO03 (origen `INV-16-NO03`, restricción verificable):** No reusar aprobación de otro producto.

**Referencia funcional:** viaje `INV-16` · **Diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-INV-17 — Producto ya registrado: abrir ficha y recepcionar unidades

**Historia:** Como encargado de inventario / bodega, quiero abrir una ficha existente y registrar su recepción, para evitar productos duplicados al ingresar mercadería.

**Criterios de aceptación:**

- **HU-INV-17-CA01 (origen `INV-17-CA01`, escenario principal):** Dado este estado inicial: «en la sucursal autorizada existe una ficha con código `780000000001`, stock `8` y una orden de compra pendiente por `24` unidades; el encargado no tiene permiso de edición general de precios», cuando busco un producto registrado y abro su ficha, entonces La búsqueda abre la ficha existente; el número de fichas con ese código en la marca permanece en `1`.
- **HU-INV-17-CA02 (origen `INV-17-CA02`):** Antes de confirmar recepción, stock sigue en `8`; después de recibir `5`, stock de la sucursal es `13`, recibido de la orden es `5` y pendiente `19`.
- **HU-INV-17-CA03 (origen `INV-17-CA03`):** Precio y costo de la ficha no cambian por la recepción; otra sucursal conserva sus existencias.
- **HU-INV-17-EX01 (escenario alternativo):** Dado que el código ya tiene ficha en el catálogo, cuando busco un producto registrado y abro su ficha, entonces se reutiliza la ficha y la recepción se registra sin duplicarla.
- **HU-INV-17-NO01 (origen `INV-17-NO01`, restricción verificable):** No ofrecer «Nueva ficha» como acción principal cuando el código ya existe.
- **HU-INV-17-NO02 (origen `INV-17-NO02`, restricción verificable):** No aumentar stock al seleccionar el producto ni al crear una propuesta de pedido.
- **HU-INV-17-NO03 (origen `INV-17-NO03`, restricción verificable):** No otorgar edición libre de precios al Encargado.

**Referencia funcional:** viaje `INV-17` · **Diagrama:** `06:J6/J8/K2/K5` (ficha existente y recepción); comparte la recepción con `COM-05/06`, sin duplicarla.

**Para refinar antes de estimar:** acordar las políticas o condiciones indicadas en los criterios; no se consideran resueltas por incluir esta tarjeta.

### 05. Proveedores, compras y recepción

#### HU-COM-01 — Crear y editar proveedor

**Historia:** Como administrador de sucursal, quiero registrar y mantener proveedores, para organizar las compras conservando su historial.

**Criterios de aceptación:**

- **HU-COM-01-CA01 (origen `COM-01-CA01`, escenario principal):** Dado este estado inicial: «permiso de administración de proveedores», cuando guardo o desactivo un proveedor, entonces El proveedor queda disponible para órdenes del ámbito correcto.
- **HU-COM-01-CA02 (origen `COM-01-CA02`):** No se pierde historial si se desactiva.
- **HU-COM-01-CA03 (origen `COM-01-CA03`):** Se detecta posible duplicación.
- **HU-COM-01-EX01 (escenario alternativo):** Dado que se introduce un proveedor duplicado o se desactiva uno histórico, cuando guardo o desactivo un proveedor, entonces se señala el posible duplicado y no se pierden órdenes previas.
- **HU-COM-01-NO01 (origen `COM-01-NO01`, restricción verificable):** No limitar a tres nombres fijos.
- **HU-COM-01-NO02 (origen `COM-01-NO02`, restricción verificable):** No borrar órdenes históricas al desactivar proveedor.

**Referencia funcional:** viaje `COM-01` · **Diagrama:** Páginas `03`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-COM-02 — Generar propuesta de reposición desde mínimos

**Historia:** Como encargado de inventario, quiero obtener una propuesta de reposición por mínimos, para pedir solo las unidades que realmente faltan.

**Criterios de aceptación:**

- **HU-COM-02-CA01 (origen `COM-02-CA01`, escenario principal):** Dado este estado inicial: «productos con stock bajo y pedidos existentes», cuando genero la propuesta de compra, entonces Cada propuesta muestra stock disponible, mínimo, unidades ya pedidas y cantidad sugerida; cambiar cualquiera de esas entradas actualiza la propuesta antes de enviarla.
- **HU-COM-02-CA02 (origen `COM-02-CA02`):** No duplica cantidades ya encargadas.
- **HU-COM-02-CA03 (origen `COM-02-CA03`):** El usuario puede revisar y editar antes de enviar.
- **HU-COM-02-EX01 (escenario alternativo):** Dado que hay unidades pendientes de recibir que ya cubren el mínimo, cuando genero la propuesta de compra, entonces la sugerencia no vuelve a pedirlas y nunca es negativa.
- **HU-COM-02-NO01 (origen `COM-02-NO01`, restricción verificable):** No emitir pedidos automáticamente a proveedores reales.
- **HU-COM-02-NO02 (origen `COM-02-NO02`, restricción verificable):** No proponer cantidades negativas.
- **HU-COM-02-NO03 (origen `COM-02-NO03`, restricción verificable):** No crear órdenes duplicadas por repetir.

**Referencia funcional:** viaje `COM-02` · **Diagrama:** Páginas `03`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-COM-03 — Crear orden de compra manual

**Historia:** Como encargado de inventario autorizado, quiero crear una orden de compra manual, para formalizar las cantidades y costos esperados.

**Criterios de aceptación:**

- **HU-COM-03-CA01 (origen `COM-03-CA01`, escenario principal):** Dado este estado inicial: «proveedor registrado; sucursal autorizada», cuando guardo una orden de compra, entonces La orden tiene identificador, responsable y estado.
- **HU-COM-03-CA02 (origen `COM-03-CA02`):** Cada línea conserva producto, cantidad y costo esperado.
- **HU-COM-03-CA03 (origen `COM-03-CA03`):** Se puede editar antes de aprobación.
- **HU-COM-03-EX01 (escenario alternativo):** Dado que la orden incluye producto ajeno o cantidades inválidas, cuando guardo una orden de compra, entonces no se guarda ni se incrementa stock o caja.
- **HU-COM-03-NO01 (origen `COM-03-NO01`, restricción verificable):** No aumentar stock por crear orden.
- **HU-COM-03-NO02 (origen `COM-03-NO02`, restricción verificable):** No generar egreso de caja por prometer compra.
- **HU-COM-03-NO03 (origen `COM-03-NO03`, restricción verificable):** No permitir productos de ámbito ajeno.

**Referencia funcional:** viaje `COM-03` · **Diagrama:** Páginas `03`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-COM-04 — Autorizar, rechazar o escalar compra

**Historia:** Como Administrador de Sucursal, quiero decidir sobre compras dentro de mis facultades y escalar las restantes, para controlar el abastecimiento sin exceder mi alcance.

**Criterios de aceptación:**

- **HU-COM-04-CA01 (origen `COM-04-CA01`, escenario principal):** Dado este estado inicial: «orden pendiente, política de límites», cuando resuelvo una solicitud de compra, entonces Una solicitud de la sucursal Providencia se ofrece solo al responsable asignado que tenga permiso sobre Providencia; otro rol o sucursal no ve «Aprobar».
- **HU-COM-04-CA02 (origen `COM-04-CA02`):** Rechazar la solicitud `R-01` conserva su cantidad y proveedor originales, añade motivo y decisor y no crea orden de compra.
- **HU-COM-04-CA03 (origen `COM-04-CA03`):** Aprobar `R-01` crea una sola orden con ID propio y referencia a `R-01`; repetir la acción no crea una segunda orden.
- **HU-COM-04-EX01 (escenario alternativo):** Dado que se rechaza una autorización o se hace doble clic en aprobar, cuando resuelvo una solicitud de compra, entonces el rechazo no genera orden y una aprobación origina como máximo una.
- **HU-COM-04-NO01 (origen `COM-04-NO01`, restricción verificable):** No aprobar compra fuera de marca/sucursal.
- **HU-COM-04-NO02 (origen `COM-04-NO02`, restricción verificable):** No usar aprobación para una nueva orden distinta.

**Referencia funcional:** viaje `COM-04` · **Diagrama:** Páginas `03`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-COM-05 — Registrar recepción completa

**Historia:** Como encargado de inventario, quiero registrar la recepción de una compra, para incorporar a inventario solamente la mercadería recibida.

**Criterios de aceptación:**

- **HU-COM-05-CA01 (origen `COM-05-CA01`, escenario principal):** Dado este estado inicial: «orden aprobada/emitida, unidades entregadas», cuando confirmo una recepción completa, entonces Se incrementa stock por cantidad realmente recibida.
- **HU-COM-05-CA02 (origen `COM-05-CA02`):** La orden refleja recibido/pendiente.
- **HU-COM-05-CA03 (origen `COM-05-CA03`):** Registro de recepción incluye fecha y responsable.
- **HU-COM-05-EX01 (escenario alternativo):** Dado que se intenta confirmar dos veces la misma recepción, cuando confirmo una recepción completa, entonces las existencias aumentan solo una vez por las unidades recibidas.
- **HU-COM-05-NO01 (origen `COM-05-NO01`, restricción verificable):** No aumentar stock por crear la orden.
- **HU-COM-05-NO02 (origen `COM-05-NO02`, restricción verificable):** No agregar dos veces misma recepción.
- **HU-COM-05-NO03 (origen `COM-05-NO03`, restricción verificable):** No perder vínculo con proveedor.

**Referencia funcional:** viaje `COM-05` · **Diagrama:** Páginas `03`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

**Para refinar antes de estimar:** acordar las políticas o condiciones indicadas en los criterios; no se consideran resueltas por incluir esta tarjeta.

#### HU-COM-06 — Registrar recepción parcial y diferencias

**Historia:** Como encargado de inventario, quiero registrar recepciones parciales y diferencias, para mantener pendientes verificables para el proveedor.

**Criterios de aceptación:**

- **HU-COM-06-CA01 (origen `COM-06-CA01`, escenario principal):** Dado este estado inicial: «orden con productos faltantes o dañados», cuando confirmo una recepción parcial, entonces La orden conserva solicitado/recibido/pendiente por línea.
- **HU-COM-06-CA02 (origen `COM-06-CA02`):** Si se pidieron 10 y se aceptan 6, el stock aumenta en 6 y la orden conserva 4 pendientes; unidades dañadas no ingresan al stock vendible.
- **HU-COM-06-CA03 (origen `COM-06-CA03`):** Diferencia queda ligada a orden y proveedor.
- **HU-COM-06-CA04 (origen `COM-06-CA04`):** Un responsable puede revisar la incidencia.
- **HU-COM-06-EX01 (escenario alternativo):** Dado que se intenta marcar recibida una orden con 4 unidades aún pendientes, cuando confirmo una recepción parcial, entonces se conserva recepción parcial y no se cierra como completa.
- **HU-COM-06-NO01 (origen `COM-06-NO01`, restricción verificable):** No reemplazar diferencia por texto aislado en autorizaciones.
- **HU-COM-06-NO02 (origen `COM-06-NO02`, restricción verificable):** No declarar completada orden con pendientes no resueltos.

**Referencia funcional:** viaje `COM-06` · **Diagrama:** Páginas `03`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

**Para refinar antes de estimar:** acordar las políticas o condiciones indicadas en los criterios; no se consideran resueltas por incluir esta tarjeta.

#### HU-COM-07 — Seguimiento de orden y entrega atrasada

**Historia:** Como administrador de sucursal, quiero consultar órdenes de compra atrasadas, para hacer seguimiento a las entregas pendientes.

**Criterios de aceptación:**

- **HU-COM-07-CA01 (origen `COM-07-CA01`, escenario principal):** Dado este estado inicial: «órdenes con fecha prometida», cuando consulto una orden con fecha esperada vencida, entonces Las fechas esperadas se conservan.
- **HU-COM-07-CA02 (origen `COM-07-CA02`):** El indicador de atraso compara fecha real actual.
- **HU-COM-07-CA03 (origen `COM-07-CA03`):** Se visualiza estado coherente de cada orden.
- **HU-COM-07-EX01 (escenario alternativo):** Dado que la fecha prometida venció sin recepción, cuando consulto una orden con fecha esperada vencida, entonces la orden aparece atrasada pero no se marca recibida.
- **HU-COM-07-NO01 (origen `COM-07-NO01`, restricción verificable):** No marcar recibida orden sin mercadería.
- **HU-COM-07-NO02 (origen `COM-07-NO02`, restricción verificable):** No perder historia de reprogramaciones.

**Referencia funcional:** viaje `COM-07` · **Diagrama:** Páginas `03`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-COM-08 — Repetir pedido anterior sin duplicar stock

**Historia:** Como administrador de sucursal, quiero repetir una orden anterior como nueva propuesta, para agilizar un pedido sin alterar su historial.

**Criterios de aceptación:**

- **HU-COM-08-CA01 (origen `COM-08-CA01`, escenario principal):** Dado este estado inicial: «orden histórica disponible», cuando repito una orden anterior, entonces Se genera una nueva orden con ID distinto.
- **HU-COM-08-CA02 (origen `COM-08-CA02`):** Se respetan permisos actuales y proveedor vigente.
- **HU-COM-08-CA03 (origen `COM-08-CA03`):** Se advierte si producto está inactivo.
- **HU-COM-08-EX01 (escenario alternativo):** Dado que se repite una orden ya recibida, cuando repito una orden anterior, entonces se crea borrador con ID nuevo sin alterar la original ni sumar inventario.
- **HU-COM-08-NO01 (origen `COM-08-NO01`, restricción verificable):** No reutilizar estado Recibida de orden anterior.
- **HU-COM-08-NO02 (origen `COM-08-NO02`, restricción verificable):** No modificar la orden histórica.
- **HU-COM-08-NO03 (origen `COM-08-NO03`, restricción verificable):** No sumar inventario por copiar.

**Referencia funcional:** viaje `COM-08` · **Diagrama:** Páginas `03`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

### 06. Punto de venta y cobros

#### HU-POS-01 — Iniciar venta en caja autorizada

**Historia:** Como cajero, quiero abrir el punto de venta de mi caja autorizada, para atender clientes desde el turno correcto.

**Criterios de aceptación:**

- **HU-POS-01-CA01 (origen `POS-01-CA01`, escenario principal):** Dado este estado inicial: «sucursal/terminal/turno asignados», cuando inicio una venta, entonces POS se abre directamente para cajero.
- **HU-POS-01-CA02 (origen `POS-01-CA02`):** Se identifica caja, turno y sucursal.
- **HU-POS-01-CA03 (origen `POS-01-CA03`):** Se impide confirmar venta cuando caja exigida no está abierta.
- **HU-POS-01-EX01 (escenario alternativo):** Dado que la caja o el turno exigidos están cerrados o son ajenos, cuando inicio una venta, entonces no se confirma la venta y se informa la condición.
- **HU-POS-01-NO01 (origen `POS-01-NO01`, restricción verificable):** No requerir seleccionar marca corporativa.
- **HU-POS-01-NO02 (origen `POS-01-NO02`, restricción verificable):** No permitir venta en caja o turno ajeno.

**Referencia funcional:** viaje `POS-01` · **Diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-POS-02 — Añadir productos y validar stock/precio

**Historia:** Como cajero, quiero buscar productos y modificar cantidades en el carrito, para preparar una venta con precio y stock correctos.

**Criterios de aceptación:**

- **HU-POS-02-CA01 (origen `POS-02-CA01`, escenario principal):** Dado este estado inicial: «carrito activo, productos con existencias», cuando agrego artículos al carrito, entonces La búsqueda admite código y nombre.
- **HU-POS-02-CA02 (origen `POS-02-CA02`):** Precio corresponde a sucursal activa.
- **HU-POS-02-CA03 (origen `POS-02-CA03`):** Al cambiar cantidad o descuento, el total visible se recalcula desde los importes de las líneas y muestra por separado cualquier impuesto simulado configurado; no se confirma con un total anterior.
- **HU-POS-02-CA04 (origen `POS-02-CA04`):** Stock insuficiente muestra acción clara.
- **HU-POS-02-EX01 (escenario alternativo):** Dado que el carrito excede stock o incluye producto no habilitado, cuando agrego artículos al carrito, entonces se impide confirmar y se permite corregir cantidades sin descontar existencias.
- **HU-POS-02-NO01 (origen `POS-02-NO01`, restricción verificable):** No modificar precios sin autorización.
- **HU-POS-02-NO02 (origen `POS-02-NO02`, restricción verificable):** No permitir productos no habilitados.
- **HU-POS-02-NO03 (origen `POS-02-NO03`, restricción verificable):** No descontar stock por añadir al carrito.

**Referencia funcional:** viaje `POS-02` · **Diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-POS-03 — Venta en efectivo y cálculo de vuelto

**Historia:** Como cajero, quiero cobrar una venta en efectivo y calcular vuelto, para registrar venta, efectivo y descuento de stock una sola vez.

**Criterios de aceptación:**

- **HU-POS-03-CA01 (origen `POS-03-CA01`, escenario principal):** Dado este estado inicial: «carrito válido y caja abierta», cuando confirmo el cobro en efectivo, entonces Confirmar dos veces la misma operación produce un solo ID de venta, un cobro y un descuento de stock por cada línea vendida.
- **HU-POS-03-CA02 (origen `POS-03-CA02`):** Stock disminuye por cantidades vendidas.
- **HU-POS-03-CA03 (origen `POS-03-CA03`):** Movimiento de efectivo pertenece a turno y caja.
- **HU-POS-03-CA04 (origen `POS-03-CA04`):** Vuelto correcto y cobro separado del total de venta.
- **HU-POS-03-EX01 (escenario alternativo):** Dado que el efectivo recibido es insuficiente o se confirma dos veces, cuando confirmo el cobro en efectivo, entonces no se registra pago insuficiente y una venta válida solo se contabiliza una vez.
- **HU-POS-03-NO01 (origen `POS-03-NO01`, restricción verificable):** No descontar stock al cancelar.
- **HU-POS-03-NO02 (origen `POS-03-NO02`, restricción verificable):** No aceptar efectivo insuficiente sin tratarlo como pago parcial previsto.
- **HU-POS-03-NO03 (origen `POS-03-NO03`, restricción verificable):** No duplicar venta al pulsar confirmar dos veces.

**Referencia funcional:** viaje `POS-03` · **Diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-POS-04 — Pago con tarjeta aprobado o rechazado

**Historia:** Como cajero, quiero registrar el resultado de un pago con tarjeta, para evitar declarar cobrada una transacción rechazada.

**Criterios de aceptación:**

- **HU-POS-04-CA01 (origen `POS-04-CA01`, escenario principal):** Dado este estado inicial: «venta preparada y resultado del medio de pago disponible», cuando registro el resultado del pago con tarjeta, entonces Si la terminal simulada rechaza la tarjeta, el intento queda rechazado, el cobro confirmado permanece en cero y la venta no pasa a pagada.
- **HU-POS-04-CA02 (origen `POS-04-CA02`):** Se conserva carrito para alternativa de pago.
- **HU-POS-04-CA03 (origen `POS-04-CA03`):** Una aprobación vincula transacción de pago a venta.
- **HU-POS-04-CA04 (origen `POS-04-CA04`):** No se registra efectivo por pago tarjeta.
- **HU-POS-04-EX01 (escenario alternativo):** Dado que el pago con tarjeta simulado es rechazado, cuando registro el resultado del pago con tarjeta, entonces la venta no figura pagada ni se registra cobro; el carrito queda disponible.
- **HU-POS-04-NO01 (origen `POS-04-NO01`, restricción verificable):** No marcar pagado mientras está pendiente.
- **HU-POS-04-NO02 (origen `POS-04-NO02`, restricción verificable):** No imprimir comprobante tributario como emitido sin confirmación.
- **HU-POS-04-NO03 (origen `POS-04-NO03`, restricción verificable):** No duplicar ventas por reintentos.

**Referencia funcional:** viaje `POS-04` · **Diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-POS-05 — Pago mixto o transferencia

**Historia:** Como cajero, quiero combinar medios de pago en una venta, para cuadrar cada cobro sin confundirlo con efectivo.

**Criterios de aceptación:**

- **HU-POS-05-CA01 (origen `POS-05-CA01`, escenario principal):** Dado este estado inicial: «venta con más de un componente de pago», cuando registro un cobro con medios combinados, entonces Cada componente se registra con su estado.
- **HU-POS-05-CA02 (origen `POS-05-CA02`):** La suma confirmada cubre el importe requerido.
- **HU-POS-05-CA03 (origen `POS-05-CA03`):** Caja refleja solo efectivo recibido.
- **HU-POS-05-CA04 (origen `POS-05-CA04`):** Una transferencia se registra como cobro confirmado solo después de la verificación definida para ese medio; mientras falta confirmación, el pago permanece pendiente.
- **HU-POS-05-EX01 (escenario alternativo):** Dado que un componente de pago está pendiente o la suma no cuadra, cuando registro un cobro con medios combinados, entonces no se confirma una venta como cobrada ni se registra efectivo inexistente.
- **HU-POS-05-NO01 (origen `POS-05-NO01`, restricción verificable):** No aceptar sumas incongruentes.
- **HU-POS-05-NO02 (origen `POS-05-NO02`, restricción verificable):** No tratar transferencia pendiente como acreditada.
- **HU-POS-05-NO03 (origen `POS-05-NO03`, restricción verificable):** No contabilizar cobro dos veces.

**Referencia funcional:** viaje `POS-05` · **Diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-POS-06 — Descuento autorizado vinculado al carrito

**Historia:** Como cajero, quiero solicitar y aplicar un descuento autorizado, para ofrecer excepciones sin exceder los límites de mi caja.

**Criterios de aceptación:**

- **HU-POS-06-CA01 (origen `POS-06-CA01`, escenario principal):** Dado este estado inicial: «venta sin confirmar y descuento sujeto a política», cuando solicito y aplico un descuento autorizado, entonces La aprobación se vincula a una venta/carrito identificable.
- **HU-POS-06-CA02 (origen `POS-06-CA02`):** El descuento se aplica una vez y registra responsable.
- **HU-POS-06-CA03 (origen `POS-06-CA03`):** Rechazo mantiene precio original.
- **HU-POS-06-CA04 (origen `POS-06-CA04`):** Al cambiar productos, cantidades o total del carrito aprobado, la aprobación anterior deja de habilitar la confirmación hasta que se vuelva a evaluar la operación; la política exacta de reenvío queda pendiente.
- **HU-POS-06-EX01 (escenario alternativo):** Dado que cambia el carrito después de aprobar un descuento, cuando solicito y aplico un descuento autorizado, entonces la aprobación anterior no se reutiliza y el precio original permanece hasta nueva validación.
- **HU-POS-06-NO01 (origen `POS-06-NO01`, restricción verificable):** No reutilizar aprobación para otra venta o cliente.
- **HU-POS-06-NO02 (origen `POS-06-NO02`, restricción verificable):** No permitir descuento fuera de límite.
- **HU-POS-06-NO03 (origen `POS-06-NO03`, restricción verificable):** No autorizar solo por tener rol superior sin ámbito.

**Referencia funcional:** viaje `POS-06` · **Diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

**Para refinar antes de estimar:** acordar las políticas o condiciones indicadas en los criterios; no se consideran resueltas por incluir esta tarjeta.

#### HU-POS-07 — Venta a fiado con autorización

**Historia:** Como cajero, quiero vender a fiado a un cliente autorizado, para registrar deuda sin confundirla con dinero cobrado.

**Criterios de aceptación:**

- **HU-POS-07-CA01 (origen `POS-07-CA01`, escenario principal):** Dado este estado inicial: «cliente identificado; crédito configurado», cuando confirmo una venta a fiado, entonces La venta registra crédito, no ingreso de efectivo.
- **HU-POS-07-CA02 (origen `POS-07-CA02`):** Se genera cargo en libro del cliente.
- **HU-POS-07-CA03 (origen `POS-07-CA03`):** Solo el cliente autorizado queda deudor.
- **HU-POS-07-CA04 (origen `POS-07-CA04`):** La aprobación corresponde a la venta y monto específicos.
- **HU-POS-07-EX01 (escenario alternativo):** Dado que el cliente no está identificado o supera límite sin aprobación, cuando confirmo una venta a fiado, entonces no se confirma el fiado ni se acredita efectivo ficticio.
- **HU-POS-07-NO01 (origen `POS-07-NO01`, restricción verificable):** No sumar fiado a efectivo cobrado.
- **HU-POS-07-NO02 (origen `POS-07-NO02`, restricción verificable):** No dejar deuda sin cliente.
- **HU-POS-07-NO03 (origen `POS-07-NO03`, restricción verificable):** No reutilizar autorización de crédito para otra compra.

**Referencia funcional:** viaje `POS-07` · **Diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-POS-08 — Venta con producto sin stock

**Historia:** Como cajero, quiero corregir un carrito con stock insuficiente, para evitar ventas de unidades inexistentes.

**Criterios de aceptación:**

- **HU-POS-08-CA01 (origen `POS-08-CA01`, escenario principal):** Dado este estado inicial: «carrito solicita más que disponible», cuando intento vender más stock del disponible, entonces Se muestra stock disponible y explicación.
- **HU-POS-08-CA02 (origen `POS-08-CA02`):** No se confirma venta que viola la política vigente.
- **HU-POS-08-CA03 (origen `POS-08-CA03`):** El usuario puede corregir carrito sin empezar de cero.
- **HU-POS-08-EX01 (escenario alternativo):** Dado que se agregan más unidades que el stock disponible, cuando intento vender más stock del disponible, entonces la venta se bloquea y el cajero puede corregir el carrito.
- **HU-POS-08-NO01 (origen `POS-08-NO01`, restricción verificable):** No crear stock negativo sin política y aprobación explícitas.
- **HU-POS-08-NO02 (origen `POS-08-NO02`, restricción verificable):** No ocultar error con mensaje genérico.

**Referencia funcional:** viaje `POS-08` · **Diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-POS-09 — Cancelar venta pendiente o abandonar carrito

**Historia:** Como Cajero, quiero cancelar una venta aún no confirmada, para dejar sin efecto su preparación sin registrar movimientos comerciales.

**Criterios de aceptación:**

- **HU-POS-09-CA01 (origen `POS-09-CA01`, escenario principal):** Dado este estado inicial: «carrito modificado, cobro no confirmado», cuando cancelo un carrito no confirmado, entonces La venta cancelada antes de confirmar no crea movimiento de inventario ni caja.
- **HU-POS-09-CA02 (origen `POS-09-CA02`):** Se advierte de cambios no guardados.
- **HU-POS-09-CA03 (origen `POS-09-CA03`):** Se puede seguir atendiendo sin datos residuales.
- **HU-POS-09-EX01 (escenario alternativo):** Dado que se descarta un carrito no confirmado, cuando cancelo un carrito no confirmado, entonces no hay movimientos de caja, inventario, fiado ni documento.
- **HU-POS-09-NO01 (origen `POS-09-NO01`, restricción verificable):** No registrar como anulación de venta inexistente.
- **HU-POS-09-NO02 (origen `POS-09-NO02`, restricción verificable):** No emitir documentos ni fiados por carrito descartado.

**Referencia funcional:** viaje `POS-09` · **Diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-POS-10 — Estados independientes de venta, cobro y documento

**Historia:** Como Cajero, quiero distinguir el estado de la venta, del pago y del documento, para saber qué acción corresponde ante una incidencia sin duplicar cobros.

**Criterios de aceptación:**

- **HU-POS-10-CA01 (origen `POS-10-CA01`, escenario principal):** Dado este estado inicial: «venta con estados comercial, de pago y documental registrados», cuando consulto una venta con estado de pago y documento, entonces Se distinguen estado comercial, estado de pago y estado documental.
- **HU-POS-10-CA02 (origen `POS-10-CA02`):** Una falla documental no implica automáticamente ausencia de pago.
- **HU-POS-10-CA03 (origen `POS-10-CA03`):** El usuario identifica siguiente acción de reconciliación.
- **HU-POS-10-CA04 (origen `POS-10-CA04`):** El documento se asocia a contribuyente de sucursal.
- **HU-POS-10-EX01 (escenario alternativo):** Dado que el documento simulado falla después de confirmar el pago, cuando consulto una venta con estado de pago y documento, entonces no se repite el cobro y los estados quedan separados.
- **HU-POS-10-NO01 (origen `POS-10-NO01`, restricción verificable):** No informar documento real emitido si solo es simulación.
- **HU-POS-10-NO02 (origen `POS-10-NO02`, restricción verificable):** No repetir cobro por error de documento.
- **HU-POS-10-NO03 (origen `POS-10-NO03`, restricción verificable):** No confundir pago rechazado con venta pagada.

**Referencia funcional:** viaje `POS-10` · **Diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-POS-11 — Consulta de historial y detalle de venta

**Historia:** Como cajero, quiero consultar el historial de ventas autorizado, para revisar operaciones y sus ajustes anteriores.

**Criterios de aceptación:**

- **HU-POS-11-CA01 (origen `POS-11-CA01`, escenario principal):** Dado este estado inicial: «ventas históricas con fecha, actor y sucursal», cuando consulto el historial de ventas, entonces El detalle refleja operación real simulada registrada.
- **HU-POS-11-CA02 (origen `POS-11-CA02`):** Filtros afectan resultados.
- **HU-POS-11-CA03 (origen `POS-11-CA03`):** Existen referencias a devoluciones/anulaciones relacionadas.
- **HU-POS-11-EX01 (escenario alternativo):** Dado que se consulta una venta ajena al alcance, cuando consulto el historial de ventas, entonces no se revela detalle ni se modifica el estado de la operación.
- **HU-POS-11-NO01 (origen `POS-11-NO01`, restricción verificable):** No mostrar otras sucursales sin autorización.
- **HU-POS-11-NO02 (origen `POS-11-NO02`, restricción verificable):** No cambiar estados al consultar.
- **HU-POS-11-NO03 (origen `POS-11-NO03`, restricción verificable):** No inventar comprobantes inexistentes.

**Referencia funcional:** viaje `POS-11` · **Diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-POS-12 — Supervisor registra venta en POS con permiso específico

**Historia:** Como supervisor de caja, quiero registrar ventas solo cuando tenga permiso específico, para apoyar la operación sin asumir automáticamente el rol de Cajero.

**Criterios de aceptación:**

- **HU-POS-12-CA01 (origen `POS-12-CA01`, escenario principal):** Dado este estado inicial: «permiso operativo POS y caja/turno asignado», cuando abro el POS con la función de Supervisor, entonces Se identifica al Supervisor como ejecutor.
- **HU-POS-12-CA02 (origen `POS-12-CA02`):** Se aplican validaciones comerciales iguales que al cajero.
- **HU-POS-12-CA03 (origen `POS-12-CA03`):** Se respeta el ámbito de caja y turno.
- **HU-POS-12-EX01 (escenario alternativo):** Dado que el Supervisor intenta operar POS sin permiso o turno, cuando abro el POS con la función de Supervisor, entonces no puede confirmar ventas ni hereda permisos de Cajero.
- **HU-POS-12-NO01 (origen `POS-12-NO01`, restricción verificable):** No habilitar POS a todo supervisor sin permiso.
- **HU-POS-12-NO02 (origen `POS-12-NO02`, restricción verificable):** No otorgarle acceso a otras cajas.
- **HU-POS-12-NO03 (origen `POS-12-NO03`, restricción verificable):** No saltarse autorización por su rol.

**Referencia funcional:** viaje `POS-12` · **Diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-POS-13 — Cajero consulta productos y precios sin iniciar venta

**Historia:** Como cajero / vendedor, quiero consultar productos y precios sin confirmar una venta, para informar al cliente sin mover inventario.

**Criterios de aceptación:**

- **HU-POS-13-CA01 (origen `POS-13-CA01`, escenario principal):** Dado este estado inicial: «sucursal activa con catálogo», cuando consulto un producto desde el POS, entonces La consulta muestra precio y stock de sucursal activa.
- **HU-POS-13-CA02 (origen `POS-13-CA02`):** La consulta no altera carrito ni existencias.
- **HU-POS-13-CA03 (origen `POS-13-CA03`):** Si no existe, se informa sin crear producto.
- **HU-POS-13-EX01 (escenario alternativo):** Dado que se consulta un producto sin existencias locales, cuando consulto un producto desde el POS, entonces la ficha informa su indisponibilidad sin iniciar venta ni descontar stock.
- **HU-POS-13-NO01 (origen `POS-13-NO01`, restricción verificable):** No exponer costo/margen sin permiso.
- **HU-POS-13-NO02 (origen `POS-13-NO02`, restricción verificable):** No agregar artículo por solo consultarlo.
- **HU-POS-13-NO03 (origen `POS-13-NO03`, restricción verificable):** No mostrar stock de otro local como disponible.

**Referencia funcional:** viaje `POS-13` · **Diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-POS-14 — Cajero consulta ventas propias autorizadas

**Historia:** Como cajero / vendedor, quiero ver mis propias ventas autorizadas, para dar seguimiento a mis operaciones sin acceder a otras personas.

**Criterios de aceptación:**

- **HU-POS-14-CA01 (origen `POS-14-CA01`, escenario principal):** Dado este estado inicial: «turno abierto/cerrado con ventas históricas», cuando abro el historial de mis ventas autorizadas, entonces El listado respeta rol, caja y ámbito permitido.
- **HU-POS-14-CA02 (origen `POS-14-CA02`):** Los pagos y estados se identifican de forma separada.
- **HU-POS-14-CA03 (origen `POS-14-CA03`):** Las consultas no modifican la transacción.
- **HU-POS-14-EX01 (escenario alternativo):** Dado que un Cajero intenta revisar ventas de otra persona, cuando abro el historial de mis ventas autorizadas, entonces solo se muestran sus ventas autorizadas según política individual.
- **HU-POS-14-NO01 (origen `POS-14-NO01`, restricción verificable):** No mostrar todas las ventas multi-organización.
- **HU-POS-14-NO02 (origen `POS-14-NO02`, restricción verificable):** No permitir devolución desde solo consulta sin permiso.
- **HU-POS-14-NO03 (origen `POS-14-NO03`, restricción verificable):** No mostrar credenciales ni datos innecesarios.

**Referencia funcional:** viaje `POS-14` · **Diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-POS-15 — Documento de venta pendiente y seguimiento

**Historia:** Como Cajero, quiero consultar y dar seguimiento a documentos de venta pendientes, para informar su estado y resolver incidencias sin repetir el cobro.

**Criterios de aceptación:**

- **HU-POS-15-CA01 (origen `POS-15-CA01`, escenario principal):** Dado este estado inicial: «venta registrada con documento sin confirmación», cuando consulto un comprobante pendiente, entonces Dado documento pendiente, cuando se consulta, se ve estado sin inventar número de folio.
- **HU-POS-15-CA02 (origen `POS-15-CA02`):** Un documento solo se presenta como emitido cuando existe confirmación de la integración correspondiente; en modo de demostración se identifica como ejemplo sin validez tributaria.
- **HU-POS-15-CA03 (origen `POS-15-CA03`):** Se registra vínculo entre comprobante, venta y revisión.
- **HU-POS-15-EX01 (escenario alternativo):** Dado que el documento queda pendiente tras cobro válido, cuando consulto un comprobante pendiente, entonces no se duplica pago ni se informa una emisión tributaria real.
- **HU-POS-15-NO01 (origen `POS-15-NO01`, restricción verificable):** No marcar documento emitido automáticamente por cobro.
- **HU-POS-15-NO02 (origen `POS-15-NO02`, restricción verificable):** No reintentar de forma que duplique documento.
- **HU-POS-15-NO03 (origen `POS-15-NO03`, restricción verificable):** No permitir enviar comprobante tributario ficticio como real.

**Referencia funcional:** viaje `POS-15` · **Diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

**Para refinar antes de estimar:** acordar las políticas o condiciones indicadas en los criterios; no se consideran resueltas por incluir esta tarjeta.

### 07. Devoluciones y anulaciones

#### HU-DEV-01 — Solicitud de devolución de venta existente

**Historia:** Como cajero, quiero solicitar devolución sobre una venta existente, para iniciar un reintegro verificable.

**Criterios de aceptación:**

- **HU-DEV-01-CA01 (origen `DEV-01-CA01`, escenario principal):** Dado este estado inicial: «venta histórica identificable», cuando solicito una devolución, entonces Solicitud conserva venta, líneas, monto y solicitante.
- **HU-DEV-01-CA02 (origen `DEV-01-CA02`):** Se identifica responsable autorizado.
- **HU-DEV-01-CA03 (origen `DEV-01-CA03`):** Venta original permanece intacta hasta resolución.
- **HU-DEV-01-EX01 (escenario alternativo):** Dado que la venta original no existe o la solicitud supera unidades vendidas, cuando solicito una devolución, entonces no se crea solicitud ejecutable ni se devuelve stock.
- **HU-DEV-01-NO01 (origen `DEV-01-NO01`, restricción verificable):** No permitir devolución sin referencia verificable.
- **HU-DEV-01-NO02 (origen `DEV-01-NO02`, restricción verificable):** No restaurar stock mientras está pendiente.

**Referencia funcional:** viaje `DEV-01` · **Diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-DEV-02 — Aprobar, rechazar o escalar devolución

**Historia:** Como Supervisor de Caja, quiero revisar solicitudes de devolución y decidir las que están dentro de mis facultades, para controlar los reintegros y escalar las excepciones.

**Criterios de aceptación:**

- **HU-DEV-02-CA01 (origen `DEV-02-CA01`, escenario principal):** Dado este estado inicial: «solicitud pendiente vinculada a una venta», cuando resuelvo la autorización de devolución, entonces La decisión registra usuario, fecha y alcance.
- **HU-DEV-02-CA02 (origen `DEV-02-CA02`):** Una aprobación no se reutiliza.
- **HU-DEV-02-CA03 (origen `DEV-02-CA03`):** Rechazo no altera caja ni inventario.
- **HU-DEV-02-EX01 (escenario alternativo):** Dado que se rechaza una devolución o aprueba alguien fuera de alcance, cuando resuelvo la autorización de devolución, entonces no cambian stock ni caja y queda estado de rechazo.
- **HU-DEV-02-NO01 (origen `DEV-02-NO01`, restricción verificable):** No permitir aprobar fuera de caja/sucursal autorizada.
- **HU-DEV-02-NO02 (origen `DEV-02-NO02`, restricción verificable):** No aprobar retroactivamente sin registro.

**Referencia funcional:** viaje `DEV-02` · **Diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-DEV-03 — Devolución total

**Historia:** Como cajero autorizado, quiero registrar una devolución total aprobada, para reintegrar lo pagado y tratar correctamente las unidades devueltas.

**Criterios de aceptación:**

- **HU-DEV-03-CA01 (origen `DEV-03-CA01`, escenario principal):** Dado este estado inicial: «venta pagada y devolución aprobada», cuando confirmo una devolución total, entonces Al confirmar una devolución total de dos unidades, el reintegro registra el importe de ambas una sola vez; solo las unidades marcadas aptas vuelven al stock vendible.
- **HU-DEV-03-CA02 (origen `DEV-03-CA02`):** La venta original conserva historial y queda relacionada.
- **HU-DEV-03-CA03 (origen `DEV-03-CA03`):** Se actualizan reportes netos sin borrar el original.
- **HU-DEV-03-CA04 (origen `DEV-03-CA04`):** Tratamiento tributario se muestra como simulado.
- **HU-DEV-03-EX01 (escenario alternativo):** Dado que un producto devuelto está dañado, cuando confirmo una devolución total, entonces no vuelve al stock vendible y el reintegro nunca excede el cobro.
- **HU-DEV-03-NO01 (origen `DEV-03-NO01`, restricción verificable):** No registrar devolución como anulación.
- **HU-DEV-03-NO02 (origen `DEV-03-NO02`, restricción verificable):** No reintegrar más que lo efectivamente cobrado.
- **HU-DEV-03-NO03 (origen `DEV-03-NO03`, restricción verificable):** No restituir artículos dañados como disponibles.

**Referencia funcional:** viaje `DEV-03` · **Diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-DEV-04 — Devolución parcial

**Historia:** Como cajero, quiero registrar una devolución parcial, para reembolsar solo las unidades aceptadas.

**Criterios de aceptación:**

- **HU-DEV-04-CA01 (origen `DEV-04-CA01`, escenario principal):** Dado este estado inicial: «venta con varias unidades o productos», cuando confirmo una devolución parcial, entonces Si la venta original contiene dos unidades y se devuelve una, el saldo devolvible queda en una; el estado e importe de la otra unidad permanecen asociados a la venta.
- **HU-DEV-04-CA02 (origen `DEV-04-CA02`):** Se registra reintegro parcial y ajuste de inventario correspondiente.
- **HU-DEV-04-CA03 (origen `DEV-04-CA03`):** Otra devolución no puede exceder cantidad original restante.
- **HU-DEV-04-EX01 (escenario alternativo):** Dado que se intenta devolver una unidad ya devuelta, cuando confirmo una devolución parcial, entonces no se repite reintegro ni reposición de stock.
- **HU-DEV-04-NO01 (origen `DEV-04-NO01`, restricción verificable):** No devolver más unidades de las vendidas.
- **HU-DEV-04-NO02 (origen `DEV-04-NO02`, restricción verificable):** No tratar devolución parcial como total.
- **HU-DEV-04-NO03 (origen `DEV-04-NO03`, restricción verificable):** No duplicar devolución por doble clic.

**Referencia funcional:** viaje `DEV-04` · **Diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-DEV-05 — Anulación diferenciada de devolución

**Historia:** Como supervisor de caja, quiero anular una venta conforme a su estado y política, para diferenciar anulación de devolución.

**Criterios de aceptación:**

- **HU-DEV-05-CA01 (origen `DEV-05-CA01`, escenario principal):** Dado este estado inicial: «venta elegible para anulación según regla», cuando registro una anulación, entonces La anulación tiene tipo y registro propio.
- **HU-DEV-05-CA02 (origen `DEV-05-CA02`):** Se especifica si es previa/posterior a pago y tratamiento aplicable.
- **HU-DEV-05-CA03 (origen `DEV-05-CA03`):** No reutiliza la lógica de devolución sin criterio explícito.
- **HU-DEV-05-EX01 (escenario alternativo):** Dado que se intenta anular una operación fuera de la ventana autorizada, cuando registro una anulación, entonces se rechaza sin borrar venta ni tratarla como devolución.
- **HU-DEV-05-NO01 (origen `DEV-05-NO01`, restricción verificable):** No marcar todas las anulaciones como Devuelta.
- **HU-DEV-05-NO02 (origen `DEV-05-NO02`, restricción verificable):** No borrar venta histórica.
- **HU-DEV-05-NO03 (origen `DEV-05-NO03`, restricción verificable):** No modificar registro tributario como si pudiera cancelarse arbitrariamente.

**Referencia funcional:** viaje `DEV-05` · **Diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-DEV-06 — Supervisor verifica venta original y reintegro

**Historia:** Como supervisor de caja, quiero verificar la venta original y el reintegro, para evitar que una devolución exceda lo cobrado.

**Criterios de aceptación:**

- **HU-DEV-06-CA01 (origen `DEV-06-CA01`, escenario principal):** Dado este estado inicial: «devolución autorizada para transacción existente», cuando reviso la venta original antes de decidir un reintegro, entonces Aprobación conserva operación/importe/autor y fecha.
- **HU-DEV-06-CA02 (origen `DEV-06-CA02`):** La ejecución se registra una sola vez.
- **HU-DEV-06-CA03 (origen `DEV-06-CA03`):** Reintegro respeta medio y política de la venta.
- **HU-DEV-06-EX01 (escenario alternativo):** Dado que el reintegro no coincide con la venta original, cuando reviso la venta original antes de decidir un reintegro, entonces se bloquea el cierre y conserva trazabilidad de pago y artículos.
- **HU-DEV-06-NO01 (origen `DEV-06-NO01`, restricción verificable):** No aprobar un monto mayor al elegible.
- **HU-DEV-06-NO02 (origen `DEV-06-NO02`, restricción verificable):** No devolver stock de producto no apto automáticamente.
- **HU-DEV-06-NO03 (origen `DEV-06-NO03`, restricción verificable):** No convertir anulación en devolución.

**Referencia funcional:** viaje `DEV-06` · **Diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

### 08. Caja y turnos

#### HU-CAJ-01 — Apertura de caja con fondo inicial

**Historia:** Como cajero autorizado, quiero abrir mi caja con un fondo inicial, para comenzar un turno con saldo identificable.

**Criterios de aceptación:**

- **HU-CAJ-01-CA01 (origen `CAJ-01-CA01`, escenario principal):** Dado este estado inicial: «caja asignada cerrada», cuando abro el turno de caja, entonces Se crea turno con identificador propio.
- **HU-CAJ-01-CA02 (origen `CAJ-01-CA02`):** Se impide segunda apertura simultánea incompatible.
- **HU-CAJ-01-CA03 (origen `CAJ-01-CA03`):** Se muestra estado abierto al POS.
- **HU-CAJ-01-EX01 (escenario alternativo):** Dado que la caja ya tiene turno incompatible abierto, cuando abro el turno de caja, entonces no se abre otro ni se mezclan movimientos.
- **HU-CAJ-01-NO01 (origen `CAJ-01-NO01`, restricción verificable):** No asociar movimientos de otro turno.
- **HU-CAJ-01-NO02 (origen `CAJ-01-NO02`, restricción verificable):** No permitir caja ajena.

**Referencia funcional:** viaje `CAJ-01` · **Diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-CAJ-02 — Registrar ingreso o retiro de efectivo

**Historia:** Como cajero, quiero registrar ingresos y retiros de efectivo, para mantener correcto el saldo esperado del turno.

**Criterios de aceptación:**

- **HU-CAJ-02-CA01 (origen `CAJ-02-CA01`, escenario principal):** Dado este estado inicial: «caja abierta, turno en curso», cuando registro un movimiento de efectivo, entonces Se registra monto, tipo, hora, caja y turno.
- **HU-CAJ-02-CA02 (origen `CAJ-02-CA02`):** Con saldo esperado de $20.000, registrar un ingreso efectivo de $5.000 lo deja en $25.000; registrar después un retiro de $3.000 lo deja en $22.000, conservando ambos movimientos.
- **HU-CAJ-02-CA03 (origen `CAJ-02-CA03`):** El historial permite consultar movimiento.
- **HU-CAJ-02-EX01 (escenario alternativo):** Dado que se ingresa monto negativo o retirada sin autorización, cuando registro un movimiento de efectivo, entonces no cambia el saldo y no se registra una venta ficticia.
- **HU-CAJ-02-NO01 (origen `CAJ-02-NO01`, restricción verificable):** No tratar retiro como venta.
- **HU-CAJ-02-NO02 (origen `CAJ-02-NO02`, restricción verificable):** No permitir números negativos o sin motivo cuando aplica.
- **HU-CAJ-02-NO03 (origen `CAJ-02-NO03`, restricción verificable):** No mover dinero entre cajas implícitamente.

**Referencia funcional:** viaje `CAJ-02` · **Diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-CAJ-03 — Clasificar gasto operativo y retiro personal

**Historia:** Como propietario, quiero separar gastos operativos de retiros del propietario, para presentar resultados financieros sin clasificaciones erróneas.

**Criterios de aceptación:**

- **HU-CAJ-03-CA01 (origen `CAJ-03-CA01`, escenario principal):** Dado este estado inicial: «caja o registro financiero habilitado», cuando clasifico un egreso, entonces Se distingue gasto de retiro personal.
- **HU-CAJ-03-CA02 (origen `CAJ-03-CA02`):** Ambos afectan efectivo si salen de caja.
- **HU-CAJ-03-CA03 (origen `CAJ-03-CA03`):** El retiro personal no reduce utilidad como gasto operativo.
- **HU-CAJ-03-CA04 (origen `CAJ-03-CA04`):** El gasto aparece en resumen de egresos.
- **HU-CAJ-03-EX01 (escenario alternativo):** Dado que se clasifica retiro del propietario como gasto operativo, cuando clasifico un egreso, entonces se rechaza la clasificación errónea o se solicita corregirla.
- **HU-CAJ-03-NO01 (origen `CAJ-03-NO01`, restricción verificable):** No mezclar gasto con compra de inventario sin vínculo.
- **HU-CAJ-03-NO02 (origen `CAJ-03-NO02`, restricción verificable):** No presentar caja como contabilidad formal completa.

**Referencia funcional:** viaje `CAJ-03` · **Diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-CAJ-04 — Cierre de turno sin descuadre

**Historia:** Como cajero, quiero cerrar un turno sin descuadre, para dejar constancia de los importes contados y esperados.

**Criterios de aceptación:**

- **HU-CAJ-04-CA01 (origen `CAJ-04-CA01`, escenario principal):** Dado este estado inicial: «caja con turno abierto y movimientos», cuando cierro un turno correctamente cuadrado, entonces Turno pasa a Cerrado con sello de fecha y responsable.
- **HU-CAJ-04-CA02 (origen `CAJ-04-CA02`):** Historial anterior se conserva.
- **HU-CAJ-04-CA03 (origen `CAJ-04-CA03`):** Se registra saldo esperado y contado.
- **HU-CAJ-04-EX01 (escenario alternativo):** Dado que el arqueo obligatorio está incompleto, cuando cierro un turno correctamente cuadrado, entonces no se cierra turno y se conservan sus movimientos.
- **HU-CAJ-04-NO01 (origen `CAJ-04-NO01`, restricción verificable):** No borrar movimientos al abrir turno siguiente.
- **HU-CAJ-04-NO02 (origen `CAJ-04-NO02`, restricción verificable):** No cerrar sin arqueo cuando es obligatorio.

**Referencia funcional:** viaje `CAJ-04` · **Diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-CAJ-05 — Cierre con diferencia de caja

**Historia:** Como cajero, quiero registrar y gestionar un descuadre, para explicar diferencias sin alterar el historial.

**Criterios de aceptación:**

- **HU-CAJ-05-CA01 (origen `CAJ-05-CA01`, escenario principal):** Dado este estado inicial: «arqueo contado diferente del esperado», cuando registro un arqueo con diferencia, entonces Diferencia queda asociada a turno y usuario.
- **HU-CAJ-05-CA02 (origen `CAJ-05-CA02`):** No se oculta en reportes.
- **HU-CAJ-05-CA03 (origen `CAJ-05-CA03`):** Se distingue cierre con observación de cierre normal.
- **HU-CAJ-05-EX01 (escenario alternativo):** Dado que se intenta corregir el descuadre sobrescribiendo el historial, cuando registro un arqueo con diferencia, entonces se impide modificar movimientos anteriores y se mantiene la diferencia documentada.
- **HU-CAJ-05-NO01 (origen `CAJ-05-NO01`, restricción verificable):** No alterar histórico para forzar cuadratura.
- **HU-CAJ-05-NO02 (origen `CAJ-05-NO02`, restricción verificable):** No borrar evidencia al reabrir caja.

**Referencia funcional:** viaje `CAJ-05` · **Diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-CAJ-06 — Consultar historial de múltiples turnos

**Historia:** Como supervisor de caja, quiero consultar el historial de turnos, para revisar movimientos de jornadas anteriores.

**Criterios de aceptación:**

- **HU-CAJ-06-CA01 (origen `CAJ-06-CA01`, escenario principal):** Dado este estado inicial: «dos turnos cerrados y uno abierto», cuando consulto turnos anteriores, entonces Después de cerrar turnos `T1` y `T2` y abrir `T3`, se pueden consultar los tres durante la sesión; `T1` conserva su fondo, movimientos, arqueo y diferencia.
- **HU-CAJ-06-CA02 (origen `CAJ-06-CA02`):** Filtrar por `T1` muestra solo sus movimientos y su efectivo esperado calculado; cambiar a `T2` no altera el total de `T1`.
- **HU-CAJ-06-CA03 (origen `CAJ-06-CA03`):** Cada movimiento muestra ID de turno y sucursal/caja; ninguna venta de otra sucursal aparece en `T1`.
- **HU-CAJ-06-EX01 (escenario alternativo):** Dado que se intenta consultar un turno de una sucursal ajena, cuando consulto turnos anteriores, entonces no se muestran los movimientos ni se mezclan importes.
- **HU-CAJ-06-NO01 (origen `CAJ-06-NO01`, restricción verificable):** No reemplazar movimientos antiguos al crear turno nuevo.
- **HU-CAJ-06-NO02 (origen `CAJ-06-NO02`, restricción verificable):** No mezclar cajas de otras sucursales.

**Referencia funcional:** viaje `CAJ-06` · **Diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-CAJ-07 — Supervisor gestiona múltiples cajas asignadas

**Historia:** Como supervisor de caja, quiero supervisar varias cajas asignadas, para resolver incidencias sin mezclar turnos.

**Criterios de aceptación:**

- **HU-CAJ-07-CA01 (origen `CAJ-07-CA01`, escenario principal):** Dado este estado inicial: «sucursal con dos cajas simuladas y supervisor con ámbito definido», cuando consulto las cajas bajo mi supervisión, entonces Los límites de cada caja se respetan.
- **HU-CAJ-07-CA02 (origen `CAJ-07-CA02`):** Los resultados son por caja y turno.
- **HU-CAJ-07-CA03 (origen `CAJ-07-CA03`):** Acciones registran actor supervisor.
- **HU-CAJ-07-EX01 (escenario alternativo):** Dado que el Supervisor accede a caja no asignada, cuando consulto las cajas bajo mi supervisión, entonces no ve movimientos ni ejecuta autorizaciones de ella.
- **HU-CAJ-07-NO01 (origen `CAJ-07-NO01`, restricción verificable):** No utilizar Caja 01 como única caja obligatoria para todos.
- **HU-CAJ-07-NO02 (origen `CAJ-07-NO02`, restricción verificable):** No permitir autorizaciones de caja no asignada.

**Referencia funcional:** viaje `CAJ-07` · **Diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-CAJ-08 — Supervisor gestiona incidencia de pago rechazado o incierto

**Historia:** Como supervisor de caja, quiero gestionar un cobro rechazado o incierto, para evitar duplicar ingresos durante la conciliación.

**Criterios de aceptación:**

- **HU-CAJ-08-CA01 (origen `CAJ-08-CA01`, escenario principal):** Dado este estado inicial: «intento de pago no confirmado; venta en estado pendiente», cuando reviso una incidencia de pago, entonces Un pago incierto no se registra dos veces.
- **HU-CAJ-08-CA02 (origen `CAJ-08-CA02`):** La incidencia conserva referencia de caja, venta, actor y fecha.
- **HU-CAJ-08-CA03 (origen `CAJ-08-CA03`):** La resolución requiere evidencia de resultado antes de cerrar.
- **HU-CAJ-08-EX01 (escenario alternativo):** Dado que un pago tiene estado incierto, cuando reviso una incidencia de pago, entonces no se marca cobrado ni se duplica cobro hasta conciliación.
- **HU-CAJ-08-NO01 (origen `CAJ-08-NO01`, restricción verificable):** No asumir pago aprobado por tiempo transcurrido.
- **HU-CAJ-08-NO02 (origen `CAJ-08-NO02`, restricción verificable):** No ejecutar dos cobros por botón doble.
- **HU-CAJ-08-NO03 (origen `CAJ-08-NO03`, restricción verificable):** No borrar la venta pendiente sin dejar motivo.

**Referencia funcional:** viaje `CAJ-08` · **Diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-CAJ-09 — Entrega de turno con incidencias pendientes

**Historia:** Como supervisor de caja, quiero entregar el turno con incidencias registradas, para permitir continuidad y seguimiento del siguiente responsable.

**Criterios de aceptación:**

- **HU-CAJ-09-CA01 (origen `CAJ-09-CA01`, escenario principal):** Dado este estado inicial: «caja abierta o turno por cerrar con solicitudes pendientes», cuando entrego el turno con incidencias registradas, entonces La nueva persona ve incidencias pendientes.
- **HU-CAJ-09-CA02 (origen `CAJ-09-CA02`):** El historial distingue entrega de cierre.
- **HU-CAJ-09-CA03 (origen `CAJ-09-CA03`):** No se pierden movimientos ni pendientes durante traspaso.
- **HU-CAJ-09-EX01 (escenario alternativo):** Dado que hay incidencias pendientes al entregar el turno, cuando entrego el turno con incidencias registradas, entonces se registran y se impide cerrar como conciliado sin decisión.
- **HU-CAJ-09-NO01 (origen `CAJ-09-NO01`, restricción verificable):** No borrar diferencias ni solicitudes al entregar.
- **HU-CAJ-09-NO02 (origen `CAJ-09-NO02`, restricción verificable):** No atribuir movimientos anteriores al receptor.
- **HU-CAJ-09-NO03 (origen `CAJ-09-NO03`, restricción verificable):** No cerrar automáticamente casos sin resolución.

**Referencia funcional:** viaje `CAJ-09` · **Diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

**Para refinar antes de estimar:** acordar las políticas o condiciones indicadas en los criterios; no se consideran resueltas por incluir esta tarjeta.

#### HU-CAJ-10 — Cajero realiza arqueo y solicita cierre supervisor

**Historia:** Como cajero, quiero realizar el arqueo y solicitar cierre al supervisor, para cerrar la jornada con control de diferencias.

**Criterios de aceptación:**

- **HU-CAJ-10-CA01 (origen `CAJ-10-CA01`, escenario principal):** Dado este estado inicial: «caja y turno activos; autorización de cierre según política», cuando registro el arqueo y solicito cierre, entonces El cajero puede registrar conteo aun cuando supervisor deba autorizar cierre.
- **HU-CAJ-10-EX01 (escenario alternativo):** Dado que el arqueo presenta diferencia pendiente de supervisor, cuando registro el arqueo y solicito cierre, entonces la solicitud queda abierta y no se simula aprobación automática.
- **HU-CAJ-10-NO01 (origen `CAJ-10-NO01`, restricción verificable):** No cerrar sin autorización cuando política lo requiere.
- **HU-CAJ-10-NO02 (origen `CAJ-10-NO02`, restricción verificable):** No borrar descuadre.
- **HU-CAJ-10-NO03 (origen `CAJ-10-NO03`, restricción verificable):** No atribuir conteo del cajero al supervisor.

**Referencia funcional:** viaje `CAJ-10` · **Diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-CAJ-11 — Resolver una solicitud de cierre de turno

**Historia:** Como Supervisor de Caja, quiero aprobar o rechazar el arqueo presentado por un Cajero, para cerrar el turno solo con una decisión atribuible.

**Criterios de aceptación:**

- **HU-CAJ-11-CA01 (origen `CAJ-10-CA02`):** Dado que existe una solicitud de cierre con arqueo registrado, cuando la apruebo dentro de mi caja asignada, entonces el turno queda cerrado y el historial distingue al Cajero que contó del Supervisor que aprobó.
- **HU-CAJ-11-CA02 (origen `CAJ-10-CA03`):** Dado que rechazo el arqueo, cuando registro motivo y decisión, entonces el turno sigue abierto, sus movimientos permanecen y el arqueo rechazado queda consultable.

**Criterios trasladados sin pérdida:** `CAJ-10-CA02`; `CAJ-10-CA03`. **Historia de origen:** `HU-CAJ-10`.

### 09. Clientes y fiados

#### HU-FIA-01 — Crear y consultar ficha de cliente

**Historia:** Como cajero, quiero crear y consultar fichas de clientes, para asociar cada deuda a una persona correcta.

**Criterios de aceptación:**

- **HU-FIA-01-CA01 (origen `FIA-01-CA01`, escenario principal):** Dado este estado inicial: «permiso sobre clientes», cuando registro o consulto un cliente, entonces No se crean duplicados evidentes.
- **HU-FIA-01-CA02 (origen `FIA-01-CA02`):** Se muestra saldo actual y su origen.
- **HU-FIA-01-CA03 (origen `FIA-01-CA03`):** Los datos personales se presentan solo a roles autorizados.
- **HU-FIA-01-EX01 (escenario alternativo):** Dado que se intenta duplicar cliente de la misma organización, cuando registro o consulto un cliente, entonces se advierte coincidencia y no se mezclan saldos de personas distintas.
- **HU-FIA-01-NO01 (origen `FIA-01-NO01`, restricción verificable):** No exigir datos innecesarios.
- **HU-FIA-01-NO02 (origen `FIA-01-NO02`, restricción verificable):** No exponer clientes de otras organizaciones.
- **HU-FIA-01-NO03 (origen `FIA-01-NO03`, restricción verificable):** No enviar mensajes reales sin consentimiento.

**Referencia funcional:** viaje `FIA-01` · **Diagrama:** Páginas `03`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-FIA-02 — Registrar cargo por venta a fiado

**Historia:** Como Cajero, quiero que una venta a fiado genere un cargo en la cuenta del cliente, para conocer la deuda pendiente sin registrarla como efectivo cobrado.

**Criterios de aceptación:**

- **HU-FIA-02-CA01 (origen `FIA-02-CA01`, escenario principal):** Dado este estado inicial: «cliente y venta autorizados», cuando confirmo una venta a crédito, entonces El libro registra cargo con fecha, venta, monto y actor.
- **HU-FIA-02-CA02 (origen `FIA-02-CA02`):** El saldo se calcula desde cargos menos abonos.
- **HU-FIA-02-CA03 (origen `FIA-02-CA03`):** Se respeta límite y autorización específica.
- **HU-FIA-02-EX01 (escenario alternativo):** Dado que el crédito no tiene cliente válido o autorización vigente, cuando confirmo una venta a crédito, entonces no se crea deuda ni se registra efectivo.
- **HU-FIA-02-NO01 (origen `FIA-02-NO01`, restricción verificable):** No sumar el cargo como efectivo recibido.
- **HU-FIA-02-NO02 (origen `FIA-02-NO02`, restricción verificable):** No cambiar solo un saldo agregado sin movimiento.

**Referencia funcional:** viaje `FIA-02` · **Diagrama:** Páginas `03`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-FIA-03 — Registrar abono parcial

**Historia:** Como cajero, quiero registrar abonos parciales a una deuda, para reducir el saldo y registrar el cobro una sola vez.

**Criterios de aceptación:**

- **HU-FIA-03-CA01 (origen `FIA-03-CA01`, escenario principal):** Dado este estado inicial: «cliente con deuda vigente y caja abierta si efectivo», cuando registro un abono, entonces Se crea movimiento de abono con fecha y responsable.
- **HU-FIA-03-CA02 (origen `FIA-03-CA02`):** Con saldo inicial de $10.000 y un abono confirmado de $4.000, el saldo queda en $6.000; el abono figura como cobro y no crea otra venta.
- **HU-FIA-03-CA03 (origen `FIA-03-CA03`):** El dinero cobrado se registra en caja si corresponde.
- **HU-FIA-03-CA04 (origen `FIA-03-CA04`):** No se crea nueva venta.
- **HU-FIA-03-EX01 (escenario alternativo):** Dado que se intenta abonar más que la deuda o un monto negativo, cuando registro un abono, entonces no se registra el movimiento y el saldo permanece igual.
- **HU-FIA-03-NO01 (origen `FIA-03-NO01`, restricción verificable):** No contar abono como venta neta adicional.
- **HU-FIA-03-NO02 (origen `FIA-03-NO02`, restricción verificable):** No aceptar abono negativo.
- **HU-FIA-03-NO03 (origen `FIA-03-NO03`, restricción verificable):** No aplicar pago a cliente equivocado.

**Referencia funcional:** viaje `FIA-03` · **Diagrama:** Páginas `03`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

**Para refinar antes de estimar:** acordar las políticas o condiciones indicadas en los criterios; no se consideran resueltas por incluir esta tarjeta.

#### HU-FIA-04 — Liquidar saldo y conservar historial

**Historia:** Como cajero, quiero liquidar una deuda y consultar su historial, para mostrar saldo cero conservando los movimientos.

**Criterios de aceptación:**

- **HU-FIA-04-CA01 (origen `FIA-04-CA01`, escenario principal):** Dado este estado inicial: «cliente con saldo igual a importe abonado», cuando liquido una deuda, entonces Si el saldo inicial es $6.000 y se confirma un abono de $6.000, la suma de cargos menos abonos queda en $0 sin crear una venta nueva.
- **HU-FIA-04-CA02 (origen `FIA-04-CA02`):** La cuenta se presenta saldada.
- **HU-FIA-04-CA03 (origen `FIA-04-CA03`):** Cargos y abonos anteriores siguen visibles.
- **HU-FIA-04-EX01 (escenario alternativo):** Dado que se intenta abonar más que el saldo pendiente, cuando liquido una deuda, entonces el sistema rechaza el exceso según la política vigente y conserva el historial.
- **HU-FIA-04-NO01 (origen `FIA-04-NO01`, restricción verificable):** No borrar movimientos al saldar.
- **HU-FIA-04-NO02 (origen `FIA-04-NO02`, restricción verificable):** No generar saldo negativo inadvertido.

**Referencia funcional:** viaje `FIA-04` · **Diagrama:** Páginas `03`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-FIA-05 — Límite de fiado y aprobación extraordinaria

**Historia:** Como cajero, quiero solicitar autorización para exceder un límite de fiado, para ofrecer una excepción controlada al cliente.

**Criterios de aceptación:**

- **HU-FIA-05-CA01 (origen `FIA-05-CA01`, escenario principal):** Dado este estado inicial: «cliente cercano o por encima del límite», cuando solicito exceder un límite de crédito, entonces La solicitud incluye cliente, operación, importe y plazo.
- **HU-FIA-05-CA02 (origen `FIA-05-CA02`):** La decisión se aplica una vez.
- **HU-FIA-05-CA03 (origen `FIA-05-CA03`):** Un rechazo impide confirmar venta como fiado.
- **HU-FIA-05-EX01 (escenario alternativo):** Dado que el crédito supera el límite y el supervisor rechaza, cuando solicito exceder un límite de crédito, entonces no se confirma venta a fiado ni se reutiliza permiso.
- **HU-FIA-05-NO01 (origen `FIA-05-NO01`, restricción verificable):** No conceder límite ilimitado al cajero.
- **HU-FIA-05-NO02 (origen `FIA-05-NO02`, restricción verificable):** No reutilizar permiso en otras ventas.

**Referencia funcional:** viaje `FIA-05` · **Diagrama:** Páginas `03`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-FIA-06 — Seguimiento de deuda y antigüedad

**Historia:** Como administrador de sucursal, quiero consultar la antigüedad de las deudas, para priorizar el seguimiento de clientes pendientes.

**Criterios de aceptación:**

- **HU-FIA-06-CA01 (origen `FIA-06-CA01`, escenario principal):** Dado este estado inicial: «libro de deuda con fechas», cuando consulto la antigüedad de deuda, entonces La antigüedad se deriva de fechas reales de movimientos.
- **HU-FIA-06-CA02 (origen `FIA-06-CA02`):** El total coincide con la suma de saldos.
- **HU-FIA-06-CA03 (origen `FIA-06-CA03`):** Se respeta ámbito de sucursal o marca.
- **HU-FIA-06-EX01 (escenario alternativo):** Dado que se consulta cartera ajena o sin fecha de vencimiento acordada, cuando consulto la antigüedad de deuda, entonces no se revelan otros clientes ni se inventa antigüedad.
- **HU-FIA-06-NO01 (origen `FIA-06-NO01`, restricción verificable):** No inventar fechas sobre saldo agregado.
- **HU-FIA-06-NO02 (origen `FIA-06-NO02`, restricción verificable):** No automatizar mensajes externos sin autorización y privacidad.

**Referencia funcional:** viaje `FIA-06` · **Diagrama:** Páginas `03`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

### 10. Reportes y estadísticas

#### HU-REP-01 — Reportes por sucursal y rango de fechas

**Historia:** Como administrador de sucursal, quiero filtrar reportes por sucursal y período, para analizar ventas y cobros del intervalo correcto.

**Criterios de aceptación:**

- **HU-REP-01-CA01 (origen `REP-01-CA01`, escenario principal):** Dado este estado inicial: «ventas y movimientos fechados», cuando filtro el reporte de una sucursal por período, entonces Con ventas de `$1.000` hoy y `$2.000` hace dos días, «Hoy» muestra `$1.000` y «Últimos 7 días» `$3.000` en KPI y gráfico; la sucursal ajena no aporta valores.
- **HU-REP-01-CA02 (origen `REP-01-CA02`):** Un abono de `$500` cambia «Cobros» según su fecha, pero deja «Ventas netas» sin cambio; una devolución posterior se descuenta en el día de la corrección.
- **HU-REP-01-CA03 (origen `REP-01-CA03`):** Para sucursal/período sin ventas, KPI vale `$0` y el gráfico muestra «Sin ventas en este período», sin barras ficticias.
- **HU-REP-01-EX01 (escenario alternativo):** Dado que se filtra período sin ventas o con cobros de fiados, cuando filtro el reporte de una sucursal por período, entonces se muestra estado vacío cuando aplica y no se duplica venta neta por abonos.
- **HU-REP-01-NO01 (origen `REP-01-NO01`, restricción verificable):** No cambiar solo la etiqueta de período.
- **HU-REP-01-NO02 (origen `REP-01-NO02`, restricción verificable):** No mezclar ventas con cobros.
- **HU-REP-01-NO03 (origen `REP-01-NO03`, restricción verificable):** No presentar números ilustrativos sin etiquetar.

**Referencia funcional:** viaje `REP-01` · **Diagrama:** Páginas `01`, `02`, `03`, `04`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-REP-02 — Resumen consolidado por marca

**Historia:** Como administrador general, quiero ver cifras consolidadas de mis marcas, para comparar establecimientos autorizados.

**Criterios de aceptación:**

- **HU-REP-02-CA01 (origen `REP-02-CA01`, escenario principal):** Dado este estado inicial: «marca con dos sucursales y acceso permitido», cuando consulto el resumen de una marca, entonces El consolidado solo suma sucursales autorizadas de esa marca.
- **HU-REP-02-CA02 (origen `REP-02-CA02`):** El desglose reconcilia con el total mostrado.
- **HU-REP-02-CA03 (origen `REP-02-CA03`):** Se identifica si hay sucursales excluidas por permiso.
- **HU-REP-02-EX01 (escenario alternativo):** Dado que una sucursal pertenece a marca diferente, cuando consulto el resumen de una marca, entonces sus ventas no se agregan al consolidado de marca.
- **HU-REP-02-NO01 (origen `REP-02-NO01`, restricción verificable):** No incluir otra marca del mismo propietario.
- **HU-REP-02-NO02 (origen `REP-02-NO02`, restricción verificable):** No consultar sucursal fuera del alcance.

**Referencia funcional:** viaje `REP-02` · **Diagrama:** Páginas `01`, `02`, `03`, `04`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-REP-03 — Resumen consolidado por organización

**Historia:** Como propietario, quiero consultar resultados de mi organización, para conocer la operación conjunta del negocio.

**Criterios de aceptación:**

- **HU-REP-03-CA01 (origen `REP-03-CA01`, escenario principal):** Dado este estado inicial: «organización con varias marcas», cuando consulto el resumen de una organización, entonces El agregado usa únicamente marcas autorizadas.
- **HU-REP-03-CA02 (origen `REP-03-CA02`):** Cada cifra indica qué mide: ventas, cobros, deuda, gastos o margen estimado.
- **HU-REP-03-CA03 (origen `REP-03-CA03`):** Se puede descender a detalle por marca.
- **HU-REP-03-EX01 (escenario alternativo):** Dado que un usuario consulta otra organización, cuando consulto el resumen de una organización, entonces el consolidado excluye sus ventas y no expone datos ajenos.
- **HU-REP-03-NO01 (origen `REP-03-NO01`, restricción verificable):** No tratar cobro de fiado como nueva venta.
- **HU-REP-03-NO02 (origen `REP-03-NO02`, restricción verificable):** No comparar períodos con series inventadas sin etiqueta.

**Referencia funcional:** viaje `REP-03` · **Diagrama:** Páginas `01`, `02`, `03`, `04`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-REP-04 — Cálculo de margen estimado y movimientos

**Historia:** Como propietario, quiero consultar márgenes estimados y movimientos, para distinguir ventas, costos y retiros.

**Criterios de aceptación:**

- **HU-REP-04-CA01 (origen `REP-04-CA01`, escenario principal):** Dado este estado inicial: «ventas con costo registrado y gastos clasificados», cuando consulto el margen estimado, entonces Margen estimado deriva de datos que existen.
- **HU-REP-04-CA02 (origen `REP-04-CA02`):** Se comunica que no sustituye contabilidad tributaria.
- **HU-REP-04-CA03 (origen `REP-04-CA03`):** Costos faltantes generan advertencia de calidad del dato.
- **HU-REP-04-EX01 (escenario alternativo):** Dado que faltan costos para calcular un margen, cuando consulto el margen estimado, entonces se indica margen no disponible/estimado y no se presenta utilidad inventada.
- **HU-REP-04-NO01 (origen `REP-04-NO01`, restricción verificable):** No presentar margen como beneficio contable exacto.
- **HU-REP-04-NO02 (origen `REP-04-NO02`, restricción verificable):** No contar retiros personales como gasto operacional.

**Referencia funcional:** viaje `REP-04` · **Diagrama:** Páginas `01`, `02`, `03`, `04`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-REP-05 — Exportación de reportes autorizados

**Historia:** Como propietario, quiero exportar reportes de mi ámbito, para compartir información sin exponer otros negocios.

**Criterios de aceptación:**

- **HU-REP-05-CA01 (origen `REP-05-CA01`, escenario principal):** Dado este estado inicial: «vista de reportes filtrada, permiso de exportar», cuando exporto un reporte filtrado, entonces Exporta únicamente filas incluidas en el alcance y filtros.
- **HU-REP-05-CA02 (origen `REP-05-CA02`):** Se conservan fechas y unidades monetarias.
- **HU-REP-05-CA03 (origen `REP-05-CA03`):** El archivo refleja valores mostrados.
- **HU-REP-05-EX01 (escenario alternativo):** Dado que un usuario sin permiso intenta exportar una sucursal ajena, cuando exporto un reporte filtrado, entonces se bloquea la descarga y no se filtran datos sensibles.
- **HU-REP-05-NO01 (origen `REP-05-NO01`, restricción verificable):** No exportar datos de clientes sin autorización.
- **HU-REP-05-NO02 (origen `REP-05-NO02`, restricción verificable):** No exportar organizaciones ajenas.

**Referencia funcional:** viaje `REP-05` · **Diagrama:** Páginas `01`, `02`, `03`, `04`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-REP-06 — Comparar ventas y cobros por período sin doble contabilización

**Historia:** Como propietario, quiero comparar ventas y cobros por período, para evitar duplicar abonos y devoluciones en los indicadores.

**Criterios de aceptación:**

- **HU-REP-06-CA01 (origen `REP-06-CA01`, escenario principal):** Dado este estado inicial: «venta contado 10000, venta fiado 5000, abono posterior 2000», cuando comparo ventas y cobros de un período, entonces Las ventas reflejan 15000 de operaciones confirmadas.
- **HU-REP-06-CA02 (origen `REP-06-CA02`):** Los cobros reflejan 12000 si todo ocurre en el período, separados de ventas.
- **HU-REP-06-CA03 (origen `REP-06-CA03`):** La deuda remanente es 3000.
- **HU-REP-06-CA04 (origen `REP-06-CA04`):** Los filtros aplican sobre fechas de eventos correctos.
- **HU-REP-06-EX01 (escenario alternativo):** Dado que un fiado se abona después de la fecha de venta, cuando comparo ventas y cobros de un período, entonces el cobro aparece en su fecha sin volver a aumentar ventas.
- **HU-REP-06-NO01 (origen `REP-06-NO01`, restricción verificable):** No sumar abono como nueva venta.
- **HU-REP-06-NO02 (origen `REP-06-NO02`, restricción verificable):** No llamar utilidad a cobros netos.
- **HU-REP-06-NO03 (origen `REP-06-NO03`, restricción verificable):** No contar retiro personal como gasto operacional.

**Referencia funcional:** viaje `REP-06` · **Diagrama:** Páginas `01`, `02`, `03`, `04`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

### 11. Calendario y actividades

#### HU-CAL-01 — Crear recordatorio de entrega o actividad

**Historia:** Como administrador de sucursal, quiero crear recordatorios y actividades de la sucursal, para organizar entregas y tareas próximas.

**Criterios de aceptación:**

- **HU-CAL-01-CA01 (origen `CAL-01-CA01`, escenario principal):** Dado este estado inicial: «sucursal asignada y permiso de calendario», cuando guardo un recordatorio de entrega, entonces El evento aparece en fecha y ubicación correcta.
- **HU-CAL-01-CA02 (origen `CAL-01-CA02`):** Al crear una actividad desde una orden de compra existente, la actividad conserva el ID de esa orden y permite abrir su detalle; desde una actividad general no se exige asociar pedido.
- **HU-CAL-01-CA03 (origen `CAL-01-CA03`):** Se respeta permiso de edición.
- **HU-CAL-01-EX01 (escenario alternativo):** Dado que el recordatorio se programa sin fecha o fuera de ámbito, cuando guardo un recordatorio de entrega, entonces se señala el dato faltante o se bloquea, sin crear evento ajeno.
- **HU-CAL-01-NO01 (origen `CAL-01-NO01`, restricción verificable):** No crear recordatorios en otra organización.
- **HU-CAL-01-NO02 (origen `CAL-01-NO02`, restricción verificable):** No marcar entrega realizada por crear recordatorio.

**Referencia funcional:** viaje `CAL-01` · **Diagrama:** Páginas `03`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-CAL-02 — Vista consolidada de actividades de marca

**Historia:** Como administrador general, quiero ver un calendario consolidado de la marca, para coordinar actividades de varias sucursales.

**Criterios de aceptación:**

- **HU-CAL-02-CA01 (origen `CAL-02-CA01`, escenario principal):** Dado este estado inicial: «varias sucursales con eventos», cuando consulto actividades de una marca, entonces Solo se muestran eventos de sucursales autorizadas.
- **HU-CAL-02-CA02 (origen `CAL-02-CA02`):** Se identifica sucursal responsable.
- **HU-CAL-02-CA03 (origen `CAL-02-CA03`):** Filtros tienen efecto real.
- **HU-CAL-02-EX01 (escenario alternativo):** Dado que el Administrador General abre actividades de marca, cuando consulto actividades de una marca, entonces solo ve las sucursales asignadas, sin eventos ajenos.
- **HU-CAL-02-NO01 (origen `CAL-02-NO01`, restricción verificable):** No permitir editar evento de local no asignado.
- **HU-CAL-02-NO02 (origen `CAL-02-NO02`, restricción verificable):** No duplicar evento por ver consolidado.

**Referencia funcional:** viaje `CAL-02` · **Diagrama:** Páginas `03`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-CAL-03 — Consultar y marcar actividad de calendario de sucursal

**Historia:** Como administrador de sucursal, quiero consultar y marcar el estado de mis actividades, para seguir compromisos sin cambiar los de otras sucursales.

**Criterios de aceptación:**

- **HU-CAL-03-CA01 (origen `CAL-03-CA01`, escenario principal):** Dado este estado inicial: «actividades registradas y asignadas», cuando marco una actividad de sucursal, entonces Los cambios de estado son explícitos.
- **HU-CAL-03-CA02 (origen `CAL-03-CA02`):** El evento conserva ámbito y responsable.
- **HU-CAL-03-CA03 (origen `CAL-03-CA03`):** El cajero solo puede consultar si su rol es C.
- **HU-CAL-03-EX01 (escenario alternativo):** Dado que un usuario intenta completar actividad de otra sucursal, cuando marco una actividad de sucursal, entonces se impide el cambio y se conserva el estado original.
- **HU-CAL-03-NO01 (origen `CAL-03-NO01`, restricción verificable):** No cambiar tareas ajenas.
- **HU-CAL-03-NO02 (origen `CAL-03-NO02`, restricción verificable):** No confirmar entrega de mercadería por marcar calendario.
- **HU-CAL-03-NO03 (origen `CAL-03-NO03`, restricción verificable):** No filtrar datos de otra marca.

**Referencia funcional:** viaje `CAL-03` · **Diagrama:** Páginas `03`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

### 12. Autorizaciones

#### HU-AUT-01 — Solicitar autorización vinculada a operación

**Historia:** Como cajero, quiero solicitar autorización vinculada a una operación, para obtener aprobación sin permisos generales permanentes.

**Criterios de aceptación:**

- **HU-AUT-01-CA01 (origen `AUT-01-CA01`, escenario principal):** Dado este estado inicial: «acción sensible pendiente», cuando genero una solicitud para una operación, entonces Solicitud tiene ID, tipo, operación origen, actor, fecha, ámbito y estado.
- **HU-AUT-01-CA02 (origen `AUT-01-CA02`):** Una solicitud para ajustar stock de Providencia identifica la acción y esa sucursal; aprobarla no habilita un ajuste en La Reina ni una venta.
- **HU-AUT-01-CA03 (origen `AUT-01-CA03`):** Desde el detalle de la solicitud se abre la operación identificada por su ID y se muestran tipo, importe o cantidad, entidad y estado que motivaron la petición.
- **HU-AUT-01-EX01 (escenario alternativo):** Dado que una aprobación está asociada a otra operación o persona, cuando genero una solicitud para una operación, entonces no habilita la operación solicitada ni se altera su estado.
- **HU-AUT-01-NO01 (origen `AUT-01-NO01`, restricción verificable):** No crear aprobación genérica sin carrito/venta/producto/orden.
- **HU-AUT-01-NO02 (origen `AUT-01-NO02`, restricción verificable):** No ejecutar acción mientras espera aprobación.

**Referencia funcional:** viaje `AUT-01` · **Diagrama:** Páginas `00`, `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-AUT-02 — Aprobar o rechazar una solicitud

**Historia:** Como Supervisor de Caja, quiero aprobar o rechazar solicitudes dentro de mi alcance, para que cada excepción tenga una decisión atribuible y aplicable a su operación.

**Criterios de aceptación:**

- **HU-AUT-02-CA01 (origen `AUT-02-CA01`, escenario principal):** Dado este estado inicial: «solicitudes con contexto y límite», cuando resuelvo una solicitud, entonces La resolución de solicitud `R-01` guarda ID de decisor, rol, fecha/hora, sucursal y motivo; la cadena genérica «Ahora» no basta.
- **HU-AUT-02-CA02 (origen `AUT-02-CA02`):** Una aprobación de descuento para venta/cajero/sucursal identificados se consume una vez; un segundo intento sin nueva aprobación queda bloqueado.
- **HU-AUT-02-CA03 (origen `AUT-02-CA03`):** Rechazar `R-01` cambia solo su estado y motivo; el stock, dinero y deuda conservan exactamente los valores anteriores.
- **HU-AUT-02-EX01 (escenario alternativo):** Dado que la solicitud está rechazada, vencida o ya consumida, cuando resuelvo una solicitud, entonces no se reutiliza y quedan registrados decisor y motivo.
- **HU-AUT-02-NO01 (origen `AUT-02-NO01`, restricción verificable):** No aprobar solicitudes de otras sucursales o cajas.
- **HU-AUT-02-NO02 (origen `AUT-02-NO02`, restricción verificable):** No reutilizar aprobación.
- **HU-AUT-02-NO03 (origen `AUT-02-NO03`, restricción verificable):** No permitir a solicitante aprobarse si está prohibido.

**Referencia funcional:** viaje `AUT-02` · **Diagrama:** Páginas `00`, `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-AUT-07 — Impedir uso de una autorización vencida

**Historia:** Como responsable de una operación, quiero comprobar la vigencia de su autorización al ejecutarla, para evitar aplicar decisiones caducadas.

**Criterios de aceptación:**

- **HU-AUT-07-CA01 (origen `AUT-02-CA04`):** Dado que una autorización aprobada venció, cuando intento ejecutar la operación vinculada, entonces la operación no cambia datos comerciales y la autorización queda identificada como no vigente.
- **HU-AUT-07-CA02 (origen `AUT-02-CA04`):** Dado que una autorización pertenece a otra sucursal, cuando cambio el contexto e intento aplicarla, entonces se rechaza sin consumirla ni alterar el estado de la operación.

**Criterios trasladados sin pérdida:** `AUT-02-CA04`. **Historia de origen:** `HU-AUT-02`.

#### HU-AUT-03 — Bandeja consolidada de autorizaciones

**Historia:** Como propietario, quiero consultar una bandeja consolidada de solicitudes, para atender pendientes de todos mis ámbitos autorizados.

**Criterios de aceptación:**

- **HU-AUT-03-CA01 (origen `AUT-03-CA01`, escenario principal):** Dado este estado inicial: «responsable asignado a varias sucursales», cuando consulto solicitudes de mis sucursales, entonces Se ven pendientes de todas las sucursales asignadas, no solo activa.
- **HU-AUT-03-CA02 (origen `AUT-03-CA02`):** Cada fila indica origen, prioridad y responsable.
- **HU-AUT-03-CA03 (origen `AUT-03-CA03`):** No aparecen solicitudes no autorizadas.
- **HU-AUT-03-EX01 (escenario alternativo):** Dado que el responsable cambia filtros de sucursal y estado, cuando consulto solicitudes de mis sucursales, entonces solo ve solicitudes de entidades autorizadas; ninguna ajena puede resolverse.
- **HU-AUT-03-NO01 (origen `AUT-03-NO01`, restricción verificable):** No confundir cambio de sucursal operativa con visibilidad de aprobaciones consolidadas.
- **HU-AUT-03-NO02 (origen `AUT-03-NO02`, restricción verificable):** No aprobar por rol sin alcance.

**Referencia funcional:** viaje `AUT-03` · **Diagrama:** Páginas `00`, `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

**Para refinar antes de estimar:** acordar las políticas o condiciones indicadas en los criterios; no se consideran resueltas por incluir esta tarjeta.

#### HU-AUT-04 — Escalar solicitud al responsable siguiente dentro del alcance

**Historia:** Como cajero, quiero escalar una solicitud al responsable adecuado, para resolver una excepción que excede mi autoridad.

**Criterios de aceptación:**

- **HU-AUT-04-CA01 (origen `AUT-04-CA01`, escenario principal):** Dado este estado inicial: «solicitud abierta que supera el límite del primer aprobador», cuando escalo una solicitud, entonces El escalamiento conserva identidad y referencia de operación.
- **HU-AUT-04-CA02 (origen `AUT-04-CA02`):** Un usuario sin autoridad no puede aprobar.
- **HU-AUT-04-CA03 (origen `AUT-04-CA03`):** El solicitante ve el estado y el responsable actual.
- **HU-AUT-04-EX01 (escenario alternativo):** Dado que el responsable carece de autoridad para resolver, cuando escalo una solicitud, entonces la solicitud se escala conforme a política, sin conceder permiso permanente.
- **HU-AUT-04-NO01 (origen `AUT-04-NO01`, restricción verificable):** No escalar a persona de otra organización.
- **HU-AUT-04-NO02 (origen `AUT-04-NO02`, restricción verificable):** No marcar aprobado por solo cambiar responsable.
- **HU-AUT-04-NO03 (origen `AUT-04-NO03`, restricción verificable):** No reiniciar historial al escalar.

**Referencia funcional:** viaje `AUT-04` · **Diagrama:** Páginas `00`, `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-AUT-05 — Autorizar descuento o fiado y consumir aprobación una sola vez

**Historia:** Como cajero, quiero consumir una autorización para un descuento o fiado específico, para evitar reutilizar permisos entre operaciones.

**Criterios de aceptación:**

- **HU-AUT-05-CA01 (origen `AUT-05-CA01`, escenario principal):** Dado este estado inicial: «carrito y cliente identificados; operación pendiente», cuando aplico una autorización a la operación original, entonces Dado una autorización de venta X, solo X puede consumirla.
- **HU-AUT-05-CA02 (origen `AUT-05-CA02`):** La autorización guarda solicitante, aprobador y límites.
- **HU-AUT-05-CA03 (origen `AUT-05-CA03`):** Tras usarla cambia a consumida.
- **HU-AUT-05-EX01 (escenario alternativo):** Dado que se modifica el carrito tras aprobar descuento o fiado, cuando aplico una autorización a la operación original, entonces la autorización deja de aplicar a esa operación modificada.
- **HU-AUT-05-NO01 (origen `AUT-05-NO01`, restricción verificable):** No servir para venta Y.
- **HU-AUT-05-NO02 (origen `AUT-05-NO02`, restricción verificable):** No ampliar importe sin nueva aprobación.
- **HU-AUT-05-NO03 (origen `AUT-05-NO03`, restricción verificable):** No persistir aprobaciones abiertas por tiempo indefinido.

**Referencia funcional:** viaje `AUT-05` · **Diagrama:** Páginas `00`, `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-AUT-06 — Resolver o escalar una incidencia operativa con cierre verificable

**Historia:** Como administrador general, quiero resolver incidencias con evidencia de cierre, para asegurar seguimiento de cada excepción.

**Criterios de aceptación:**

- **HU-AUT-06-CA01 (origen `AUT-06-CA01`, escenario principal):** Dado este estado inicial: «existe incidencia pendiente `INC-01` en una sucursal de la marca asignada, con motivo y responsable; el Administrador General puede ver esa marca, sin permiso para titularidad ni sucursales ajenas», cuando resuelvo una incidencia, entonces Resolver cambia `INC-01` de «Pendiente» a «Resuelta» una sola vez y registra actor, fecha, motivo y sucursal.
- **HU-AUT-06-CA02 (origen `AUT-06-CA02`):** Escalar cambia a «Escalada», conserva el motivo original y asigna el caso al Propietario; no ejecuta la operación restringida.
- **HU-AUT-06-CA03 (origen `AUT-06-CA03`):** El solicitante ve el estado y la decisión en su ámbito; una segunda confirmación no duplica efectos.
- **HU-AUT-06-EX01 (escenario alternativo):** Dado que la incidencia se cierra sin evidencia o por actor ajeno, cuando resuelvo una incidencia, entonces se impide cierre y se conserva el caso pendiente.
- **HU-AUT-06-NO01 (origen `AUT-06-NO01`, restricción verificable):** No cerrar ni ejecutar una incidencia de otra marca.
- **HU-AUT-06-NO02 (origen `AUT-06-NO02`, restricción verificable):** No convertir la escalada en aprobación automática ni conceder privilegios superiores.

**Referencia funcional:** viaje `AUT-06` · **Diagrama:** `02:P2/U/U2` y `03:K1/S/S3`; reutiliza `AUT-01/02/04` para solicitar, decidir y escalar.

**Para refinar antes de estimar:** acordar las políticas o condiciones indicadas en los criterios; no se consideran resueltas por incluir esta tarjeta.

### 13. Configuración e integraciones

#### HU-CFG-01 — Configurar medios de pago por sucursal

**Historia:** Como Propietario, quiero definir los medios de pago permitidos por sucursal, para que cada venta use opciones habilitadas para ese establecimiento.

**Criterios de aceptación:**

- **HU-CFG-01-CA01 (origen `CFG-01-CA01`, escenario principal):** Dado este estado inicial: «sucursal y contribuyente configurados», cuando guardo medios de pago de una sucursal, entonces El POS muestra solo métodos habilitados.
- **HU-CFG-01-CA02 (origen `CFG-01-CA02`):** Cada medio de pago indica si procesa transacciones reales o funciona en modo de demostración antes de que se confirme el cobro.
- **HU-CFG-01-CA03 (origen `CFG-01-CA03`):** Los cambios aplican al ámbito seleccionado.
- **HU-CFG-01-EX01 (escenario alternativo):** Dado que un usuario intenta habilitar un medio de pago no permitido en su sucursal, cuando guardo medios de pago de una sucursal, entonces no se guarda la política ni se altera la configuración de otros locales.
- **HU-CFG-01-NO01 (origen `CFG-01-NO01`, restricción verificable):** No solicitar credenciales reales de proveedor en demo.
- **HU-CFG-01-NO02 (origen `CFG-01-NO02`, restricción verificable):** No habilitar métodos a todas las sucursales por defecto.
- **HU-CFG-01-NO03 (origen `CFG-01-NO03`, restricción verificable):** No declarar pago autorizado por solo seleccionar método.

**Referencia funcional:** viaje `CFG-01` · **Diagrama:** Páginas `01`, `02`, `03`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-CFG-02 — Configurar documentos de venta por sucursal

**Historia:** Como Propietario, quiero configurar el tratamiento de documentos de venta para cada sucursal y contribuyente, para identificar el documento esperado y conocer su estado.

**Criterios de aceptación:**

- **HU-CFG-02-CA01 (origen `CFG-02-CA01`, escenario principal):** Dado este estado inicial: «sucursal con Empresa/Contribuyente», cuando guardo la configuración documental de una sucursal, entonces La configuración indica el contribuyente, la sucursal, el tipo de documento y el estado de la integración; en un entorno de demostración identifica expresamente la ausencia de emisión tributaria real.
- **HU-CFG-02-CA02 (origen `CFG-02-CA02`):** La configuración se asocia a contribuyente/sucursal.
- **HU-CFG-02-CA03 (origen `CFG-02-CA03`):** Los estados y referencias quedan separados de pago.
- **HU-CFG-02-EX01 (escenario alternativo):** Dado que un documento simulado presenta error o el servicio externo no está conectado, cuando guardo la configuración documental de una sucursal, entonces se marca pendiente o fallido sin afirmar emisión real ni duplicar venta.
- **HU-CFG-02-NO01 (origen `CFG-02-NO01`, restricción verificable):** No emitir folios inventados como oficiales.
- **HU-CFG-02-NO02 (origen `CFG-02-NO02`, restricción verificable):** No alterar documentos anteriores silenciosamente.
- **HU-CFG-02-NO03 (origen `CFG-02-NO03`, restricción verificable):** No presentar integración SII como activa sin conexión.

**Referencia funcional:** viaje `CFG-02` · **Diagrama:** Páginas `01`, `02`, `03`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

### 14. Administración técnica y soporte

#### HU-SUP-01 — Superadministrador administra planes y cuentas SaaS

**Historia:** Como Superadministrador, quiero administrar cuentas y planes de las organizaciones clientes, para mantener el servicio contratado sin intervenir en sus operaciones comerciales.

**Criterios de aceptación:**

- **HU-SUP-01-CA01 (origen `SUP-01-CA01`, escenario principal):** Dado este estado inicial: «plataforma con organizaciones registradas», cuando cambio el estado o plan de una cuenta SaaS, entonces El cambio afecta solo la cuenta seleccionada.
- **HU-SUP-01-CA02 (origen `SUP-01-CA02`):** Se registra evento en bitácora simulada.
- **HU-SUP-01-CA03 (origen `SUP-01-CA03`):** Se conserva separación entre cuenta SaaS y negocio administrado.
- **HU-SUP-01-EX01 (escenario alternativo):** Dado que el plan se cambia para una cuenta distinta, cuando cambio el estado o plan de una cuenta SaaS, entonces no se modifica una organización ajena ni se accede a POS.
- **HU-SUP-01-NO01 (origen `SUP-01-NO01`, restricción verificable):** No modificar ventas, inventario o caja.
- **HU-SUP-01-NO02 (origen `SUP-01-NO02`, restricción verificable):** No atribuir facturación real a cambio de plan simulado.

**Referencia funcional:** viaje `SUP-01` · **Diagrama:** Páginas `07`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-SUP-02 — Registrar y seguir incidencia de soporte

**Historia:** Como superadministrador, quiero crear y seguir tickets de soporte, para atender incidencias de manera trazable.

**Criterios de aceptación:**

- **HU-SUP-02-CA01 (origen `SUP-02-CA01`, escenario principal):** Dado este estado inicial: «organización activa y módulo de soporte», cuando registro una incidencia de soporte, entonces Caso tiene identificador, estado, fechas y responsable.
- **HU-SUP-02-CA02 (origen `SUP-02-CA02`):** Se puede reabrir por nueva evidencia.
- **HU-SUP-02-CA03 (origen `SUP-02-CA03`):** Se muestra claramente si es solo demo.
- **HU-SUP-02-EX01 (escenario alternativo):** Dado que se abre ticket sin asunto o se intenta borrar su historial, cuando registro una incidencia de soporte, entonces no se crea ticket incompleto y se mantiene trazabilidad.
- **HU-SUP-02-NO01 (origen `SUP-02-NO01`, restricción verificable):** No dar por resuelto un ticket por añadir texto sin estado.
- **HU-SUP-02-NO02 (origen `SUP-02-NO02`, restricción verificable):** No exponer datos de otros clientes.

**Referencia funcional:** viaje `SUP-02` · **Diagrama:** Páginas `07`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-SUP-03 — Acceso excepcional temporal de soporte

**Historia:** Como superadministrador, quiero solicitar acceso excepcional temporal de soporte, para resolver problemas con consentimiento y límites.

**Criterios de aceptación:**

- **HU-SUP-03-CA01 (origen `SUP-03-CA01`, escenario principal):** Dado este estado inicial: «incidencia requiere mirar información restringida», cuando solicito acceso excepcional de soporte, entonces Se muestra alcance, motivo, autorización, inicio y fin.
- **HU-SUP-03-CA02 (origen `SUP-03-CA02`):** Acceso se revoca automáticamente al expirar.
- **HU-SUP-03-CA03 (origen `SUP-03-CA03`):** Operaciones sensibles quedan auditadas; demo claramente etiquetada.
- **HU-SUP-03-EX01 (escenario alternativo):** Dado que no existe aprobación excepcional vigente, cuando solicito acceso excepcional de soporte, entonces el soporte técnico no puede abrir datos comerciales.
- **HU-SUP-03-NO01 (origen `SUP-03-NO01`, restricción verificable):** No otorgar acceso comercial permanente.
- **HU-SUP-03-NO02 (origen `SUP-03-NO02`, restricción verificable):** No habilitar POS para soporte por defecto.
- **HU-SUP-03-NO03 (origen `SUP-03-NO03`, restricción verificable):** No usar esta función como bypass del sistema de roles.

**Referencia funcional:** viaje `SUP-03` · **Diagrama:** Páginas `07`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-SUP-05 — Consultar métricas de disponibilidad y alertas técnicas

**Historia:** Como Superadministrador, quiero consultar indicadores técnicos y alertas del servicio, para detectar incidentes y priorizar su atención.

**Criterios de aceptación:**

- **HU-SUP-05-CA01 (origen `SUP-05-CA01`, escenario principal):** Dado este estado inicial: «datos técnicos simulados o métricas disponibles», cuando consulto métricas técnicas y alertas, entonces Cada indicador indica fuente y fecha de actualización; los datos de ejemplo, si se muestran, se etiquetan como tales y no se confunden con mediciones del servicio.
- **HU-SUP-05-CA02 (origen `SUP-05-CA02`):** En Monitoreo no aparecen nombres de clientes finales, ventas ni saldos; una URL comercial directa sigue bloqueada.
- **HU-SUP-05-CA03 (origen `SUP-05-CA03`):** Cada incidencia técnica presenta fecha/hora de actualización y estado; si el dato es fijo, se identifica como ejemplo sin frescura simulada.
- **HU-SUP-05-EX01 (escenario alternativo):** Dado que una métrica es simulada o carece de dato real, cuando consulto métricas técnicas y alertas, entonces se etiqueta como ilustrativa y no como disponibilidad certificada.
- **HU-SUP-05-NO01 (origen `SUP-05-NO01`, restricción verificable):** No presentar indicadores inventados como telemetría real.
- **HU-SUP-05-NO02 (origen `SUP-05-NO02`, restricción verificable):** No acceder a fiados por monitoreo.
- **HU-SUP-05-NO03 (origen `SUP-05-NO03`, restricción verificable):** No confundir alerta técnica con venta.

**Referencia funcional:** viaje `SUP-05` · **Diagrama:** Páginas `07`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-SUP-06 — Gestionar integración global o incidencia técnica

**Historia:** Como superadministrador, quiero gestionar incidencias e integraciones globales, para mantener servicios comunes sin asumir funciones comerciales.

**Criterios de aceptación:**

- **HU-SUP-06-CA01 (origen `SUP-06-CA01`, escenario principal):** Dado este estado inicial: «servicio con configuración técnica restringida», cuando registro una incidencia de integración global, entonces El ajuste global no altera impuestos ni pagos de cliente sin autorización.
- **HU-SUP-06-CA02 (origen `SUP-06-CA02`):** Se registra operador y momento.
- **HU-SUP-06-CA03 (origen `SUP-06-CA03`):** Se muestra claramente si la integración es simulada.
- **HU-SUP-06-EX01 (escenario alternativo):** Dado que una integración real no está conectada, cuando registro una incidencia de integración global, entonces no se comunica éxito productivo ni se ejecutan operaciones comerciales.
- **HU-SUP-06-NO01 (origen `SUP-06-NO01`, restricción verificable):** No manejar claves reales en frontend.
- **HU-SUP-06-NO02 (origen `SUP-06-NO02`, restricción verificable):** No cambiar datos legales de sucursal desde configuración global.
- **HU-SUP-06-NO03 (origen `SUP-06-NO03`, restricción verificable):** No simular certificación tributaria.

**Referencia funcional:** viaje `SUP-06` · **Diagrama:** Páginas `07`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-SUP-07 — Gestión administrativa de usuario global sin acceso comercial

**Historia:** Como superadministrador, quiero administrar cuentas globales sin asumir roles comerciales, para gestionar usuarios del servicio con separación de funciones.

**Criterios de aceptación:**

- **HU-SUP-07-CA01 (origen `SUP-07-CA01`, escenario principal):** Dado este estado inicial: «cuenta de servicio existente», cuando modifico una cuenta de usuario global, entonces Los cambios afectan al usuario correcto.
- **HU-SUP-07-CA02 (origen `SUP-07-CA02`):** Se preserva su historial de auditoría.
- **HU-SUP-07-CA03 (origen `SUP-07-CA03`):** El operador no adquiere permiso para vender por gestionar la cuenta.
- **HU-SUP-07-EX01 (escenario alternativo):** Dado que un administrador global intenta asignarse rol comercial, cuando modifico una cuenta de usuario global, entonces se rechaza sin crear privilegio permanente.
- **HU-SUP-07-NO01 (origen `SUP-07-NO01`, restricción verificable):** No editar ventas o stock del cliente.
- **HU-SUP-07-NO02 (origen `SUP-07-NO02`, restricción verificable):** No acceder a datos comerciales sin modo de soporte autorizado.
- **HU-SUP-07-NO03 (origen `SUP-07-NO03`, restricción verificable):** No convertir cuenta de servicio en propietario.

**Referencia funcional:** viaje `SUP-07` · **Diagrama:** Páginas `07`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### HU-SUP-08 — Atender soporte por metadatos cuando no hay acceso excepcional

**Historia:** Como superadministrador, quiero consultar metadatos de soporte sin acceso excepcional, para diagnosticar incidencias respetando datos comerciales.

**Criterios de aceptación:**

- **HU-SUP-08-CA01 (origen `SUP-08-CA01`, escenario principal):** Dado este estado inicial: «existe ticket `SOP-01` asociado a una organización; no existe autorización excepcional vigente para consultar ventas, clientes, inventario ni caja», cuando abro un caso de soporte sin acceso excepcional, entonces Sin aprobación vigente, Soporte muestra metadatos técnicos y bloquea POS, caja, inventario, clientes y reportes comerciales por navegación y URL directa.
- **HU-SUP-08-CA02 (origen `SUP-08-CA02`):** Pedir acceso registra alcance, motivo y duración solicitada; el pedido por sí solo no concede permiso.
- **HU-SUP-08-CA03 (origen `SUP-08-CA03`):** La respuesta técnica queda vinculada a `SOP-01` con fecha y actor, sin alterar datos comerciales.
- **HU-SUP-08-EX01 (escenario alternativo):** Dado que soporte carece de permiso excepcional para ver datos comerciales, cuando abro un caso de soporte sin acceso excepcional, entonces solo accede a metadatos permitidos y conserva auditoría.
- **HU-SUP-08-NO01 (origen `SUP-08-NO01`, restricción verificable):** No tratar el rol global como Propietario de todas las organizaciones.
- **HU-SUP-08-NO02 (origen `SUP-08-NO02`, restricción verificable):** No abrir una vista comercial por cambiar el estado del ticket.

**Referencia funcional:** viaje `SUP-08` · **Diagrama:** `07:K2/K5`, rama No; se complementa con `SUP-03` para la rama Sí.

### 16. Historias respaldadas por fuentes y pendientes de decisión

#### HU-ORG-13 — Crear una marca mediante delegación específica

**Historia:** Como Administrador General, quiero crear una marca cuando el Propietario me delegue expresamente esa acción, para organizar negocios bajo la organización autorizada.

**Criterios de aceptación:**

- **HU-ORG-13-CA01:** Dado que existe una delegación vigente para crear marcas en la organización O, cuando confirmo una marca con datos válidos, entonces la marca queda vinculada a O y la acción registra otorgante, ejecutor y fecha.
- **HU-ORG-13-CA02:** Dado que la delegación falta, venció o pertenece a otra organización, cuando intento crear la marca, entonces no se guarda ninguna entidad y se informa que requiere autorización del Propietario.
- **HU-ORG-13-CA03:** Dado que puedo crear una marca, cuando consulto empresas legales o titularidad, entonces esta delegación no me concede edición de esos datos.

**Dependencias:** `HU-ORG-02`, `HU-USR-02/06`, reglas de delegación. **Decisión pendiente:** quién concede, vigencia y alcance exacto de la facultad `L`. **Fuentes:** matriz v9, p. 13 (creación de marcas `L` para Administrador General); página `01` del diagrama para gestión de marcas; la página `02` no dibuja este recorrido concreto. **Estado de refinamiento:** requiere decisión.

#### HU-DEV-07 — Resolver autorización de anulación

**Historia:** Como Supervisor de Caja, quiero revisar la venta y el motivo de una anulación solicitada, para aprobarla o rechazarla dentro de mis facultades sin confundirla con una devolución.

**Criterios de aceptación:**

- **HU-DEV-07-CA01:** Dado que recibo una solicitud de anulación vinculada a una venta, cuando abro su detalle, entonces veo venta original, motivo, solicitante, sucursal, caja y estado del pago antes de decidir.
- **HU-DEV-07-CA02:** Dado que la solicitud está dentro de mi alcance y de la política aplicable, cuando la apruebo, entonces la autorización queda ligada solo a esa anulación y registra decisor y fecha; la ejecución se rige por `HU-DEV-05`.
- **HU-DEV-07-CA03:** Dado que rechazo la solicitud o no tengo facultad para resolverla, cuando registro la decisión o intento aprobarla, entonces la venta, el stock y la caja conservan sus valores y queda trazado el rechazo o escalamiento.

**Dependencias:** `HU-DEV-05`, `HU-AUT-01/02`, `HU-POS-10`. **Decisión pendiente:** estados de venta y documento que admiten anulación. **Fuentes:** diagrama `04:J1` (Anulación → revisar transacción y motivo), matriz v9 pp. 14–15. **Estado de refinamiento:** requiere política.

#### HU-ACC-11 — Reanudar una sesión vigente con permisos actuales

**Historia:** Como persona con una sesión vigente, quiero volver a mi función autorizada, para continuar mi trabajo sin ingresar credenciales de nuevo mientras mi acceso siga activo.

**Criterios de aceptación:**

- **HU-ACC-11-CA01:** Dado que la sesión sigue vigente, cuando abro la plataforma, entonces se verifican la cuenta y las asignaciones actuales antes de abrir el destino del rol activo.
- **HU-ACC-11-CA02:** Dado que mi asignación fue revocada o la cuenta desactivada, cuando intento reanudar la sesión, entonces no se muestran datos comerciales ni se conserva el privilegio anterior; se ofrece una salida o un contexto aún autorizado.
- **HU-ACC-11-CA03:** Dado que tengo más de un contexto activo, cuando se reanuda la sesión, entonces solo puedo elegir entre los ámbitos vigentes; con uno solo se usa ese ámbito sin selección adicional.

**Dependencias:** `HU-ACC-06/08/10`, asignaciones individuales. **Decisión pendiente:** vigencia y revocación de sesiones del producto; no se fija tiempo de expiración. **Fuentes:** diagrama `00:B:Sí → F → G → J → M`; investigación v9 pp. 11–15. **Estado de refinamiento:** requiere política de sesión.

## Reglas transversales y pruebas de integración

### Restricción de seguridad

`HU-SUP-04` se conserva como regla exigible en acceso, soporte y todas las rutas comerciales. Es una restricción del rol técnico, no una entrega comercial independiente. Sus criterios originales siguen a continuación.

#### REGLA-SUP-04 — Superadmin no puede operar POS de clientes

**Historia:** Como superadministrador, quiero mantener separadas mis facultades técnicas de las comerciales, para evitar operar cajas de clientes.

**Criterios de aceptación:**

- **HU-SUP-04-CA01 (origen `SUP-04-CA01`, escenario principal):** Dado este estado inicial: «rol superadmin activo», cuando abro por URL directa el POS de un cliente, entonces La ruta comercial se bloquea.
- **HU-SUP-04-CA02 (origen `SUP-04-CA02`):** No se muestran ventas ni datos sensibles de tenant.
- **HU-SUP-04-CA03 (origen `SUP-04-CA03`):** El panel de plataforma continúa disponible.
- **HU-SUP-04-EX01 (escenario alternativo):** Dado que el Superadministrador pega una URL de POS de cliente, cuando abro por URL directa el POS de un cliente, entonces se deniega acceso y se mantiene separación técnica/comercial.
- **HU-SUP-04-NO01 (origen `SUP-04-NO01`, restricción verificable):** No heredar permisos completos de Propietario.
- **HU-SUP-04-NO02 (origen `SUP-04-NO02`, restricción verificable):** No permitir venta o ajuste en rol de soporte.

**Referencia funcional:** viaje `SUP-04` · **Diagrama:** Páginas `07`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

### Escenarios de integración

`HU-TRV-01`–`07` se ejecutan como pruebas de aceptación vinculadas a historias funcionales. No representan siete funciones nuevas. Se mantienen todos sus CA, NO y escenarios alternativos.

#### PRUEBA-TRV-01 — Venta afecta inventario y reportes sin duplicación

**Historia:** Como cajero, quiero ver una venta reflejada en stock y reportes una sola vez, para confiar en la consistencia de los módulos.

**Criterios de aceptación:**

- **HU-TRV-01-CA01 (origen `TRV-01-CA01`, escenario principal):** Dado este estado inicial: «producto con stock, caja y período configurados», cuando confirmo una venta y consulto sus efectos, entonces Una venta confirmada descuenta una vez el producto correcto.
- **HU-TRV-01-CA02 (origen `TRV-01-CA02`):** El importe aparece una vez en ventas netas.
- **HU-TRV-01-CA03 (origen `TRV-01-CA03`):** Pago y efectivo no se cuentan como otra venta.
- **HU-TRV-01-CA04 (origen `TRV-01-CA04`):** Todas las vistas comparten sucursal y fecha.
- **HU-TRV-01-EX01 (escenario alternativo):** Dado que el cajero confirma dos veces una misma venta, cuando confirmo una venta y consulto sus efectos, entonces se descuentan existencias y se actualizan reportes solo una vez.
- **HU-TRV-01-NO01 (origen `TRV-01-NO01`, restricción verificable):** No usar resultados inventados como si fueran persistidos.
- **HU-TRV-01-NO02 (origen `TRV-01-NO02`, restricción verificable):** No restar stock por una venta rechazada.

**Referencia funcional:** viaje `TRV-01` · **Diagrama:** Páginas `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### PRUEBA-TRV-02 — Compra y recepción impactan stock y pendientes

**Historia:** Como encargado de inventario, quiero comprobar que una recepción actualiza compra e inventario, para evitar existencias creadas por pedidos no recibidos.

**Criterios de aceptación:**

- **HU-TRV-02-CA01 (origen `TRV-02-CA01`, escenario principal):** Dado este estado inicial: «orden emitida con recepción parcial», cuando recibo productos de una orden, entonces Stock sube 6 y luego 4, nunca 10 dos veces.
- **HU-TRV-02-CA02 (origen `TRV-02-CA02`):** Orden pasa de parcial a completa.
- **HU-TRV-02-CA03 (origen `TRV-02-CA03`):** Cada recepción conserva registro, fecha y responsable.
- **HU-TRV-02-EX01 (escenario alternativo):** Dado que se crea una orden sin recibir mercadería, cuando recibo productos de una orden, entonces el stock permanece igual y se actualiza únicamente al confirmar recepción.
- **HU-TRV-02-NO01 (origen `TRV-02-NO01`, restricción verificable):** No cerrar orden tras primera recepción incompleta.
- **HU-TRV-02-NO02 (origen `TRV-02-NO02`, restricción verificable):** No perder diferencias de entrega.

**Referencia funcional:** viaje `TRV-02` · **Diagrama:** Páginas `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### PRUEBA-TRV-03 — Transferencia conserva unidades entre ubicaciones

**Historia:** Como inventario origen/destino, quiero seguir el stock durante una transferencia entre sucursales, para conciliar origen, tránsito y destino.

**Criterios de aceptación:**

- **HU-TRV-03-CA01 (origen `TRV-03-CA01`, escenario principal):** Dado este estado inicial: «dos sucursales con stock», cuando despacho y recibo un traslado, entonces Disponible origen cae cinco al despacho.
- **HU-TRV-03-CA02 (origen `TRV-03-CA02`):** Disponible destino aumenta cuatro al recibir.
- **HU-TRV-03-CA03 (origen `TRV-03-CA03`):** Una unidad queda en incidencia/tránsito hasta resolución.
- **HU-TRV-03-CA04 (origen `TRV-03-CA04`):** No se crean ni desaparecen existencias silenciosamente.
- **HU-TRV-03-EX01 (escenario alternativo):** Dado que se intenta marcar como recibido todo el envío faltando unidades, cuando despacho y recibo un traslado, entonces no se cierra el traslado y la diferencia permanece rastreable.
- **HU-TRV-03-NO01 (origen `TRV-03-NO01`, restricción verificable):** No sumar cinco en destino antes de verificar.
- **HU-TRV-03-NO02 (origen `TRV-03-NO02`, restricción verificable):** No duplicar stock de ninguna sucursal.

**Referencia funcional:** viaje `TRV-03` · **Diagrama:** Páginas `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### PRUEBA-TRV-04 — Fiado, abono y reportes distinguen ventas de cobros

**Historia:** Como cajero, quiero revisar venta fiada, abonos y reportes, para distinguir ventas de cobros.

**Criterios de aceptación:**

- **HU-TRV-04-CA01 (origen `TRV-04-CA01`, escenario principal):** Dado este estado inicial: «cliente sin deuda y producto vendible», cuando registro una venta fiada y su abono, entonces Venta neta refleja $10000 una vez.
- **HU-TRV-04-CA02 (origen `TRV-04-CA02`):** Con un abono en efectivo confirmado de $4.000 durante un turno abierto, los cobros de fiado y el movimiento de caja del turno aumentan $4.000; ventas netas no cambian.
- **HU-TRV-04-CA03 (origen `TRV-04-CA03`):** Saldo de deuda es $6000.
- **HU-TRV-04-CA04 (origen `TRV-04-CA04`):** Caja y reporte no duplican venta.
- **HU-TRV-04-EX01 (escenario alternativo):** Dado que el cliente abona parte de una venta a fiado, cuando registro una venta fiada y su abono, entonces baja la deuda y suben cobros sin registrar otra venta.
- **HU-TRV-04-NO01 (origen `TRV-04-NO01`, restricción verificable):** No contar abono como venta adicional.
- **HU-TRV-04-NO02 (origen `TRV-04-NO02`, restricción verificable):** No reconocer dinero cobrado por fiado no pagado.

**Referencia funcional:** viaje `TRV-04` · **Diagrama:** Páginas `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### PRUEBA-TRV-05 — Devolución parcial conserva integridad de todos los módulos

**Historia:** Como cajero, quiero consultar una devolución parcial en todos los módulos, para ver resultados netos y stock coherentes.

**Criterios de aceptación:**

- **HU-TRV-05-CA01 (origen `TRV-05-CA01`, escenario principal):** Dado este estado inicial: «venta pagada dos unidades», cuando realizo una devolución parcial, entonces Al devolver una de dos unidades vendidas, se registra una unidad devuelta; si está apta vuelve al stock vendible y si está dañada se registra fuera de stock vendible.
- **HU-TRV-05-CA02 (origen `TRV-05-CA02`):** Reintegro no supera monto correspondiente.
- **HU-TRV-05-CA03 (origen `TRV-05-CA03`):** La venta original conserva sus dos líneas con reversa parcial.
- **HU-TRV-05-CA04 (origen `TRV-05-CA04`):** Con una venta de dos unidades a $1.000 cada una y devolución confirmada de una unidad, el reporte del período de la corrección descuenta $1.000 de ventas netas y no registra una segunda venta.
- **HU-TRV-05-EX01 (escenario alternativo):** Dado que se devuelve una de dos unidades vendidas, cuando realizo una devolución parcial, entonces el reembolso y stock se ajustan una sola vez manteniendo venta original.
- **HU-TRV-05-NO01 (origen `TRV-05-NO01`, restricción verificable):** No crear devolución total.
- **HU-TRV-05-NO02 (origen `TRV-05-NO02`, restricción verificable):** No borrar venta original.
- **HU-TRV-05-NO03 (origen `TRV-05-NO03`, restricción verificable):** No registrar doble reintegro.

**Referencia funcional:** viaje `TRV-05` · **Diagrama:** Páginas `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### PRUEBA-TRV-06 — Separación de datos entre organizaciones

**Historia:** Como propietario a, quiero trabajar únicamente con datos de mi organización, para proteger información y operaciones comerciales.

**Criterios de aceptación:**

- **HU-TRV-06-CA01 (origen `TRV-06-CA01`, escenario principal):** Dado este estado inicial: «dos organizaciones, mismas categorías y clientes de ejemplo», cuando accedo a una entidad de mi organización, entonces Nada de Org A se muestra a B salvo recurso compartido explícito y seguro.
- **HU-TRV-06-CA02 (origen `TRV-06-CA02`):** Las rutas ajenas se bloquean.
- **HU-TRV-06-CA03 (origen `TRV-06-CA03`):** Identificadores internos resuelven el ámbito.
- **HU-TRV-06-EX01 (escenario alternativo):** Dado que una URL o filtro intenta abrir datos de otra organización, cuando accedo a una entidad de mi organización, entonces se bloquea la lectura y escritura sin cambiar datos.
- **HU-TRV-06-NO01 (origen `TRV-06-NO01`, restricción verificable):** No usar solo filtros de pantalla como control final.
- **HU-TRV-06-NO02 (origen `TRV-06-NO02`, restricción verificable):** No filtrar parcialmente saldos ni datos personales.

**Referencia funcional:** viaje `TRV-06` · **Diagrama:** Páginas `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

#### PRUEBA-TRV-07 — Consistencia de filtros y estados vacíos

**Historia:** Como todos según módulo, quiero usar filtros y estados vacíos consistentes, para interpretar resultados sin confundir contextos.

**Criterios de aceptación:**

- **HU-TRV-07-CA01 (origen `TRV-07-CA01`, escenario principal):** Dado este estado inicial: «datos distribuidos en varias fechas y sucursales», cuando aplico filtros y consulto resultados, entonces El mismo conjunto de dos ventas de `$1.000` y `$2.000` produce `$1.000` para «Hoy» y `$3.000` para «Últimos 7 días» en vista y exportación.
- **HU-TRV-07-CA02 (origen `TRV-07-CA02`):** Al filtrar un ámbito sin operaciones, se ve `$0`, texto de ausencia de datos y opción de cambiar período o contexto.
- **HU-TRV-07-CA03 (origen `TRV-07-CA03`):** No se inventan registros para llenar pantalla.
- **HU-TRV-07-CA04 (origen `TRV-07-CA04`):** Muestra fechas y formato CLP coherentes.
- **HU-TRV-07-EX01 (escenario alternativo):** Dado que un filtro no produce resultados, cuando aplico filtros y consulto resultados, entonces se muestra estado vacío con período y ámbito visibles y opción de limpiar filtros.
- **HU-TRV-07-NO01 (origen `TRV-07-NO01`, restricción verificable):** No mantener cifras fijas con rótulo distinto.
- **HU-TRV-07-NO02 (origen `TRV-07-NO02`, restricción verificable):** No presentar un listado de otra sucursal tras cambiar ámbito.

**Referencia funcional:** viaje `TRV-07` · **Diagrama:** Páginas `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.

## Decisiones de refinamiento aplicadas

| Origen | Resultado | Razón |
|---|---|---|
| `HU-USR-04` | `HU-USR-04`, `HU-USR-10`, `HU-USR-11` | Editar, revocar y desactivar tienen efectos y autoridad distintos. |
| `HU-INV-06` | `HU-INV-06` y `HU-INV-18` | Solicitar una corrección no altera stock; ejecutarla consume una aprobación concreta. |
| `HU-AUT-02` | `HU-AUT-02` y `HU-AUT-07` | Resolver una solicitud y comprobar la vigencia al ejecutar ocurren en momentos distintos. |
| `HU-CAJ-10` | `HU-CAJ-10` y `HU-CAJ-11` | El Cajero presenta el arqueo; el Supervisor decide sobre el cierre. |
| `HU-ORG-01/03`, `HU-INV-10/11/12`, `HU-COM-04`, `HU-DEV-02`, `HU-CAJ-04/05/09` | Se conservan como historias vinculadas por dependencias. | La creación inicial necesita estructura y vínculo legal en un resultado usable; la transferencia y la caja ya tienen fases independientes; aprobar o rechazar una misma solicitud son alternativas de una decisión. Separarlas más produciría tarjetas sin resultado autónomo o dependería de una política pendiente. |
| `HU-POS-07` y `HU-FIA-02` | Se conservan con dependencia explícita. | La venta a crédito es una operación comercial; el cargo es el asiento visible en la cuenta del cliente. Deben confirmarse juntos y comprobarse desde ambos módulos. |
| `HU-INV-02` y `HU-INV-17` | Se conservan con dependencia explícita. | Buscar por código produce identificación; la ficha existente conduce a recepción sin duplicarla. Son resultados distintos del flujo `06:J5–J8`. |
| `HU-TRV-01`–`07`; `HU-SUP-04` | Pasan a pruebas de integración y regla transversal. | Sus CA/NO siguen exigibles y están trazados abajo; no se cuentan como funciones nuevas. |

No se eliminó ningún requisito por redundancia. Los identificadores anteriores permanecen en la tabla de equivalencia. Las tres historias nuevas tienen respaldo y decisión pendiente explícitos en sus tarjetas.

## Backlog listo para ordenar por dependencias

Las prioridades siguientes expresan valor y riesgo del producto completo, sin considerar la implementación existente. Una historia marcada «Requiere decisión» no entra a un sprint hasta fijar la política indicada; «Candidata» requiere estimación y revisión final con el equipo. Ninguna fila asigna un sprint definitivo.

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

### Secuencia candidata de incrementos

1. Resolver políticas bloqueantes y fijar datos de prueba de organización, marcas, sucursales y personas.
2. Entregar identidad, asignaciones, estructura comercial y restricciones de acceso como un recorrido verificable.
3. Entregar catálogo, existencias, caja y venta confirmada con `PRUEBA-TRV-01`.
4. Añadir fiados/abonos, compras/recepción y sus pruebas `TRV-02/04`.
5. Añadir transferencias, devoluciones y anulaciones con `TRV-03/05`.
6. Consolidar reportes, calendario, configuración y soporte; comprobar `TRV-06/07`.

**Listas para estimar:** tarjetas sin política pendiente explícita después de revisar su dependencia y criterios con el equipo. **Requieren refinamiento adicional:** `HU-ACC-11`, `HU-ORG-13`, `HU-DEV-07` y toda tarjeta cuyo texto pide definir delegación, vigencia, límite, tránsito, pago incierto, documento o cierre. La prioridad no concede permisos.

## Trazabilidad de los 125 identificadores originales

Cada fila conserva el ID de origen y muestra dónde quedaron sus criterios. `PRUEBA` indica un escenario de integración y `REGLA` una restricción transversal. Los nuevos criterios de las historias añadidas tienen fuente propia indicada en su tarjeta.

| ID original | Destino en backlog | CA trasladados | NO conservados | Tratamiento |
|---|---|---:|---:|---|
| `ACC-01` | `HU-ACC-01` | 4 | 3 | Historia funcional |
| `ACC-02` | `HU-ACC-02` | 4 | 2 | Historia funcional |
| `ACC-03` | `HU-ACC-03` | 4 | 3 | Historia funcional |
| `ACC-04` | `HU-ACC-04` | 4 | 3 | Historia funcional |
| `ACC-05` | `HU-ACC-05` | 4 | 3 | Historia funcional |
| `ACC-06` | `HU-ACC-06` | 4 | 3 | Historia funcional |
| `ACC-07` | `HU-ACC-07` | 3 | 3 | Historia funcional |
| `ACC-08` | `HU-ACC-08` | 3 | 3 | Historia funcional |
| `ACC-09` | `HU-ACC-09` | 3 | 3 | Historia funcional |
| `ACC-10` | `HU-ACC-10` | 3 | 3 | Historia funcional |
| `ORG-01` | `HU-ORG-01` | 4 | 3 | Historia funcional |
| `ORG-02` | `HU-ORG-02` | 3 | 3 | Historia funcional |
| `ORG-03` | `HU-ORG-03` | 4 | 3 | Historia funcional |
| `ORG-04` | `HU-ORG-04` | 4 | 3 | Historia funcional |
| `ORG-05` | `HU-ORG-05` | 3 | 2 | Historia funcional |
| `ORG-06` | `HU-ORG-06` | 3 | 2 | Historia funcional |
| `ORG-07` | `HU-ORG-07` | 3 | 3 | Historia funcional |
| `ORG-08` | `HU-ORG-08` | 3 | 3 | Historia funcional |
| `ORG-09` | `HU-ORG-09` | 3 | 3 | Historia funcional |
| `ORG-10` | `HU-ORG-10` | 3 | 3 | Historia funcional |
| `ORG-11` | `HU-ORG-11` | 3 | 3 | Historia funcional |
| `ORG-12` | `HU-ORG-12` | 3 | 3 | Historia funcional |
| `USR-01` | `HU-USR-01` | 3 | 3 | Historia funcional |
| `USR-02` | `HU-USR-02` | 3 | 2 | Historia funcional |
| `USR-03` | `HU-USR-03` | 3 | 2 | Historia funcional |
| `USR-04` | `HU-USR-04`, `HU-USR-10`, `HU-USR-11` | 3 | 2 | Historia funcional |
| `USR-05` | `HU-USR-05` | 3 | 2 | Historia funcional |
| `USR-06` | `HU-USR-06` | 3 | 2 | Historia funcional |
| `USR-07` | `HU-USR-07` | 3 | 3 | Historia funcional |
| `USR-08` | `HU-USR-08` | 3 | 3 | Historia funcional |
| `USR-09` | `HU-USR-09` | 3 | 3 | Historia funcional |
| `INV-01` | `HU-INV-01` | 4 | 2 | Historia funcional |
| `INV-02` | `HU-INV-02` | 3 | 3 | Historia funcional |
| `INV-03` | `HU-INV-03` | 4 | 3 | Historia funcional |
| `INV-04` | `HU-INV-04` | 3 | 2 | Historia funcional |
| `INV-05` | `HU-INV-05` | 2 | 2 | Historia funcional |
| `INV-06` | `HU-INV-06`, `HU-INV-18` | 4 | 3 | Historia funcional |
| `INV-07` | `HU-INV-07` | 3 | 3 | Historia funcional |
| `INV-08` | `HU-INV-08` | 4 | 3 | Historia funcional |
| `INV-09` | `HU-INV-09` | 3 | 2 | Historia funcional |
| `INV-10` | `HU-INV-10` | 3 | 3 | Historia funcional |
| `INV-11` | `HU-INV-11` | 3 | 3 | Historia funcional |
| `INV-12` | `HU-INV-12` | 4 | 3 | Historia funcional |
| `INV-13` | `HU-INV-13` | 3 | 3 | Historia funcional |
| `INV-14` | `HU-INV-14` | 3 | 3 | Historia funcional |
| `INV-15` | `HU-INV-15` | 3 | 3 | Historia funcional |
| `INV-16` | `HU-INV-16` | 3 | 3 | Historia funcional |
| `INV-17` | `HU-INV-17` | 3 | 3 | Historia funcional |
| `COM-01` | `HU-COM-01` | 3 | 2 | Historia funcional |
| `COM-02` | `HU-COM-02` | 3 | 3 | Historia funcional |
| `COM-03` | `HU-COM-03` | 3 | 3 | Historia funcional |
| `COM-04` | `HU-COM-04` | 3 | 2 | Historia funcional |
| `COM-05` | `HU-COM-05` | 3 | 3 | Historia funcional |
| `COM-06` | `HU-COM-06` | 4 | 2 | Historia funcional |
| `COM-07` | `HU-COM-07` | 3 | 2 | Historia funcional |
| `COM-08` | `HU-COM-08` | 3 | 3 | Historia funcional |
| `POS-01` | `HU-POS-01` | 3 | 2 | Historia funcional |
| `POS-02` | `HU-POS-02` | 4 | 3 | Historia funcional |
| `POS-03` | `HU-POS-03` | 4 | 3 | Historia funcional |
| `POS-04` | `HU-POS-04` | 4 | 3 | Historia funcional |
| `POS-05` | `HU-POS-05` | 4 | 3 | Historia funcional |
| `POS-06` | `HU-POS-06` | 4 | 3 | Historia funcional |
| `POS-07` | `HU-POS-07` | 4 | 3 | Historia funcional |
| `POS-08` | `HU-POS-08` | 3 | 2 | Historia funcional |
| `POS-09` | `HU-POS-09` | 3 | 2 | Historia funcional |
| `POS-10` | `HU-POS-10` | 4 | 3 | Historia funcional |
| `POS-11` | `HU-POS-11` | 3 | 3 | Historia funcional |
| `POS-12` | `HU-POS-12` | 3 | 3 | Historia funcional |
| `POS-13` | `HU-POS-13` | 3 | 3 | Historia funcional |
| `POS-14` | `HU-POS-14` | 3 | 3 | Historia funcional |
| `POS-15` | `HU-POS-15` | 3 | 3 | Historia funcional |
| `DEV-01` | `HU-DEV-01` | 3 | 2 | Historia funcional |
| `DEV-02` | `HU-DEV-02` | 3 | 2 | Historia funcional |
| `DEV-03` | `HU-DEV-03` | 4 | 3 | Historia funcional |
| `DEV-04` | `HU-DEV-04` | 3 | 3 | Historia funcional |
| `DEV-05` | `HU-DEV-05` | 3 | 3 | Historia funcional |
| `DEV-06` | `HU-DEV-06` | 3 | 3 | Historia funcional |
| `CAJ-01` | `HU-CAJ-01` | 3 | 2 | Historia funcional |
| `CAJ-02` | `HU-CAJ-02` | 3 | 3 | Historia funcional |
| `CAJ-03` | `HU-CAJ-03` | 4 | 2 | Historia funcional |
| `CAJ-04` | `HU-CAJ-04` | 3 | 2 | Historia funcional |
| `CAJ-05` | `HU-CAJ-05` | 3 | 2 | Historia funcional |
| `CAJ-06` | `HU-CAJ-06` | 3 | 2 | Historia funcional |
| `CAJ-07` | `HU-CAJ-07` | 3 | 2 | Historia funcional |
| `CAJ-08` | `HU-CAJ-08` | 3 | 3 | Historia funcional |
| `CAJ-09` | `HU-CAJ-09` | 3 | 3 | Historia funcional |
| `CAJ-10` | `HU-CAJ-10`, `HU-CAJ-11` | 3 | 3 | Historia funcional |
| `FIA-01` | `HU-FIA-01` | 3 | 3 | Historia funcional |
| `FIA-02` | `HU-FIA-02` | 3 | 2 | Historia funcional |
| `FIA-03` | `HU-FIA-03` | 4 | 3 | Historia funcional |
| `FIA-04` | `HU-FIA-04` | 3 | 2 | Historia funcional |
| `FIA-05` | `HU-FIA-05` | 3 | 2 | Historia funcional |
| `FIA-06` | `HU-FIA-06` | 3 | 2 | Historia funcional |
| `REP-01` | `HU-REP-01` | 3 | 3 | Historia funcional |
| `REP-02` | `HU-REP-02` | 3 | 2 | Historia funcional |
| `REP-03` | `HU-REP-03` | 3 | 2 | Historia funcional |
| `REP-04` | `HU-REP-04` | 3 | 2 | Historia funcional |
| `REP-05` | `HU-REP-05` | 3 | 2 | Historia funcional |
| `REP-06` | `HU-REP-06` | 4 | 3 | Historia funcional |
| `CAL-01` | `HU-CAL-01` | 3 | 2 | Historia funcional |
| `CAL-02` | `HU-CAL-02` | 3 | 2 | Historia funcional |
| `CAL-03` | `HU-CAL-03` | 3 | 3 | Historia funcional |
| `AUT-01` | `HU-AUT-01` | 3 | 2 | Historia funcional |
| `AUT-02` | `HU-AUT-02`, `HU-AUT-07` | 4 | 3 | Historia funcional |
| `AUT-03` | `HU-AUT-03` | 3 | 2 | Historia funcional |
| `AUT-04` | `HU-AUT-04` | 3 | 3 | Historia funcional |
| `AUT-05` | `HU-AUT-05` | 3 | 3 | Historia funcional |
| `AUT-06` | `HU-AUT-06` | 3 | 2 | Historia funcional |
| `CFG-01` | `HU-CFG-01` | 3 | 3 | Historia funcional |
| `CFG-02` | `HU-CFG-02` | 3 | 3 | Historia funcional |
| `SUP-01` | `HU-SUP-01` | 3 | 2 | Historia funcional |
| `SUP-02` | `HU-SUP-02` | 3 | 2 | Historia funcional |
| `SUP-03` | `HU-SUP-03` | 3 | 3 | Historia funcional |
| `SUP-04` | `REGLA-SUP-04` | 3 | 2 | Regla transversal |
| `SUP-05` | `HU-SUP-05` | 3 | 3 | Historia funcional |
| `SUP-06` | `HU-SUP-06` | 3 | 3 | Historia funcional |
| `SUP-07` | `HU-SUP-07` | 3 | 3 | Historia funcional |
| `SUP-08` | `HU-SUP-08` | 3 | 2 | Historia funcional |
| `TRV-01` | `PRUEBA-TRV-01` | 4 | 2 | Prueba de integración |
| `TRV-02` | `PRUEBA-TRV-02` | 3 | 2 | Prueba de integración |
| `TRV-03` | `PRUEBA-TRV-03` | 4 | 2 | Prueba de integración |
| `TRV-04` | `PRUEBA-TRV-04` | 4 | 2 | Prueba de integración |
| `TRV-05` | `PRUEBA-TRV-05` | 4 | 3 | Prueba de integración |
| `TRV-06` | `PRUEBA-TRV-06` | 3 | 2 | Prueba de integración |
| `TRV-07` | `PRUEBA-TRV-07` | 4 | 2 | Prueba de integración |

## Fuentes

- `Reporte almacenes - Vicente Lopez (9).pdf`: necesidades del rubro, jerarquía, matriz de permisos y procesos transversales.
- `DiagramasActualizados.drawio`: páginas `00`–`07`, procesos/decisiones y alternativas.
- `docs/VIAJES_USUARIO_Y_CRITERIOS_DE_ACEPTACION.md`: documento funcional v2.3, 125 viajes; origen de los 406 CA y 325 NO preservados en las tarjetas.
- Referencia metodológica: Scrum.org, «Escribe buenos criterios de aceptación para historias de usuario» (2025).

---

*Backlog de producto para planificación. Los criterios de demostración conservados por trazabilidad se distinguen de los requisitos del producto completo.*
