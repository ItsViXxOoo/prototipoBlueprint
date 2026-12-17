# Viajes de usuario y criterios de aceptación — Blueprint de Almacenes

> **Documento funcional del repositorio** · Versión: 2.3 — 17 de diciembre de 2026.
> Estado: **especificación y trazabilidad documental comprobada contra ocho diagramas locales; no equivale a certificación funcional**.

## 1. Propósito, alcance y fuentes

Este documento define los **viajes de usuario (user journeys)** que la plantilla web debe permitir completar, desde el ingreso inicial y la configuración del almacén hasta las operaciones comerciales, aprobaciones, administración y soporte. Cada viaje incluye **actores, precondición, ruta de interfaz, pasos, criterios de aceptación verificables, comportamientos prohibidos y estado de referencia**. Funciona como contrato funcional para Codex, revisión UX y futuras pruebas manuales y automatizadas.

**Fuentes cotejadas:** `docs/diagramas/DiagramasActualizados.drawio` (fuente oficial, páginas `00`–`07`); `Reporte almacenes - Vicente Lopez (9).pdf` (páginas 4 y 10–20); `docs/MATRIZ_ALCANCE_PROTOTIPO.md`; `docs/DECISIONES.md`; documento de viajes existente; código de `dev` en `src/App.tsx`, `src/domain.ts` y `src/commerce.ts` solo para comprobar implementación. La referencia remota anterior no se utiliza como evidencia de estas relaciones.

**No es un documento de backend implementado:** actualmente el sistema es una demostración frontend con operaciones simuladas. Donde aparezcan «usuario», «sesión», «documento tributario», «pago», «email» o «soporte», se especifica el comportamiento esperado de demo; no se debe insinuar conexión productiva no existente.

### Prioridades y estados

| Valor | Significado |
|---|---|
| **Crítica** | Impide completar operaciones esenciales, genera inconsistencias financieras/de inventario o permite acceso indebido. |
| **Alta** | Bloquea un recorrido documentado o reduce significativamente su utilidad. |
| **Media** | Mejora necesaria para el alcance completo, con alternativa operativa disponible. |
| **Implementado en demo** | La ruta y la mutación principal existen en el estado local; falta certificar el recorrido de UI salvo evidencia de prueba indicada. |
| **Parcialmente implementado** | La ruta o parte de las reglas existe, pero falta una rama, un dato relacionado o un criterio del viaje. |
| **Propuesto; sin flujo completo** | El recorrido requerido no tiene acción ejecutable completa en el prototipo actual. |

## 2. Criterios globales aplicables a todos los viajes

**CG-01 — Alcance:** toda lectura y escritura usa la organización, marca, sucursal, caja, bodega o turno autorizado al actor individual; cambiar el contexto no hereda permisos indebidamente.  
**CG-02 — Identidad:** la demo distingue claramente selección de perfil de autenticación real; acciones y aprobaciones conservan actor concreto, no solo rol.  
**CG-03 — Integridad:** una confirmación produce un único cambio de estado dentro de la sesión local, incluso con doble clic o reintento; fallas no dejan cambios parciales ocultos. Recargar reinicia la demo y no constituye persistencia.  
**CG-04 — Trazabilidad:** ventas, compras, recepciones, caja, fiados, transferencias y autorizaciones muestran identificador, fecha, origen, destino, responsable y estado cuando corresponda.  
**CG-05 — UX:** el usuario recibe estados de carga, vacío, error y éxito; se le advierte antes de perder cambios; las confirmaciones explican el efecto económico/operativo.  
**CG-06 — No funcionalidad falsa:** cifras ilustrativas, pagos simulados, documentos no tributarios y envíos ficticios están rotulados como tales.  
**CG-07 — Vistas y rutas:** ocultar un botón nunca sustituye validación de permisos para la acción y el acceso por URL directa.  
**CG-08 — Política y ambigüedades:** cuando la matriz v9 indica `L`, Codex debe proponer una regla explícita y confirmarla antes de implementarla; una delegación no es automática.  
**CG-09 — Fecha y dinero:** fechas calculadas respecto de la fecha real del sistema; importes en CLP; los reportes deben indicar período y nivel de agregación.  
**CG-10 — Evidencia:** un viaje solo pasa a **Validado** después de ejecutar prueba real y guardar captura/log, resultado esperado/obtenido, versión/commit y responsable.

## 3. Roles y módulos de referencia

| Rol | Inicio previsto | Ámbito principal |
|---|---|---|
| Superadministrador | `/app/superadmin/plataforma` | Servicio global, sin permisos comerciales permanentes |
| Propietario | `/app/owner/dashboard` | Organizaciones y negocios propios |
| Administrador General | `/app/generalAdmin/dashboard` | Marcas asignadas |
| Administrador de Sucursal | `/app/admin/dashboard` | Sucursales asignadas |
| Supervisor de Caja | `/app/supervisor/caja` | Sucursal y cajas asignadas |
| Cajero / Vendedor | `/app/cashier/pos` | Sucursal, terminal y turno asignados |
| Inventario / Bodega | `/app/inventory/inventario` | Sucursales/bodegas asignadas |

**Módulos de la investigación:** Dashboard; POS/Ventas; Productos e Inventario; Caja y Turnos; Clientes y Fiados; Proveedores y Compras; Calendario y Actividades; Reportes y Estadísticas; Organización, Marcas y Sucursales; Usuarios y Roles; Configuración e Integraciones. **Autorizaciones** es una capacidad transversal; **Plataforma** es un espacio global separado.

**Seis procesos transversales del PDF (páginas 18–19):**

| Proceso | Viajes reutilizados | Módulos implicados |
|---|---|---|
| Abastecimiento y recepción | COM-02/03/04/05/06, INV-15/17, TRV-02 | Compras; Inventario |
| Venta y cobro | POS-01…05/10, CAJ-01, TRV-01 | POS/Ventas; Caja; Inventario; Configuración |
| Fiados y abonos | POS-07, FIA-01…05, TRV-04 | Clientes; POS; Caja |
| Devoluciones y anulaciones | DEV-01…06, AUT-01/02, TRV-05 | Ventas; Caja; Inventario; Configuración |
| Transferencias entre sucursales | INV-10/11/12, TRV-03 | Inventario; Calendario; Reportes |
| Administración de marcas, sucursales y trabajadores | ORG-02…06/10/11, USR-01…04, TRV-06 | Organización; Usuarios; Configuración |

## 4. Cobertura y trazabilidad con los problemas del rubro

| Dolor del rubro (PDF p. 4) | Viajes que lo cubren | Resultado esperado |
|---|---|---|
| Gestión del inventario | INV-01…17; COM-05/06; POS-02/03; TRV-01/02/03/05 | Existencias coherentes, alertas y movimientos rastreables. |
| Administración financiera | CAJ-01…10; POS-03…10; FIA-03; REP-01…06; TRV-04 | Separación de ventas, cobros, egresos, retiros y cierre de caja. |
| Abastecimiento y proveedores | COM-01…08; INV-09…17; TRV-02/03 | Pedidos, aprobaciones, recepción parcial y reposición organizada. |
| Control de ventas y deudas | POS-01…15; DEV-01…06; FIA-01…06; TRV-04/05 | Ventas consistentes, historial y deuda explicable. |

## 5. Trazabilidad con los diagramas definitivos

Fuente: [`DiagramasActualizados.drawio`](diagramas/DiagramasActualizados.drawio), ocho páginas `00`–`07`. Los identificadores como `00:M` o `06:J6` son **nodos Mermaid guardados dentro de esa página**, no números de decisión inventados. «Menú» indica varias opciones; «decisión» indica ramas condicionadas. La relación puede ser **directa**, **parcial** o **sin nodo específico**. No indica que la interfaz esté terminada. Los criterios añadidos en el documento de viajes pueden detallar una rama sin que ese detalle esté dibujado.

| Viaje | Página | Proceso o decisión | Rama representada | Coincidencia | Observación y fuente del detalle adicional |
|---|---|---|---|---|---|
| ACC-01 | 00 | `K → L` / `S` destino por rol | Seis destinos comerciales más Superadmin; `/demo` no dibujado | Parcial | El selector fijo de demostración es propio del prototipo; `00:A–R` describe acceso por identidad. |
| ACC-02 | 00 | `M → N/O → P → Q → S` | Varios contextos / asignación predeterminada; alcance vigente / restricción | Directa para producto, parcial en demo | La entrada sin selección con una asignación viene de `O`. |
| ACC-03 | 00; 01; 02; 03; 04; 06 | `Z → J`; `R → B`; `V → B`; `T → B`; `R → B`; `S → B` | Cambiar contexto autorizado | Parcial | `00:Q` cubre permiso vigente; los diagramas no detallan aviso de formulario pendiente. |
| ACC-04 | 00; 02; 03; 06; 07 | `G/Q`; `U`; `S`; `R`; `C/Q` | Denegar o solicitar autorización | Parcial | Bloqueo de URL directa es criterio de seguridad documental, no nodo dibujado. |
| ACC-05 | 00; 04; 05 | `Z → AB`; `R → S`; `P → P5` | Cierre de sesión / entrega o cierre de turno | Parcial | Ninguna página decide qué hacer con un formulario o carrito sin guardar; `ACC-05` conserva esa condición como ampliación documental. |
| ACC-06 | 00; 02; 03; 04; 06; 07 | `G → H`; `C → D`; `C → D`; `C → D`; `C → D`; `C → D` | Cuenta no autorizada o sin entidad/caja/ubicación asignada | Directa para restricción | Suspensión de servicio y bloqueo de demo por persona requieren decisión de alcance. |
| ACC-07 | — | — | Alta de cuenta no representada | Sin nodo específico | Requisito de producto derivado de investigación v9/ampliación documental; fuera de demo actual. |
| ACC-08 | 00 | `B → C/D → F → G` | Sesión previa; credenciales válidas/incorrectas; cuenta autorizada/denegada | Directa para producto | No existe autenticación real en el prototipo; el diagrama sí dice «Ingresar credenciales». |
| ACC-09 | 00 | `D:No → E:Recuperar acceso → E1 → C` | Recuperar o reintentar | Parcial | Token, enlace, cambio de clave e invalidación de sesión no están dibujados; quedan como detalle de producto futuro. |
| ACC-10 | 00 | `M:Sí → N → P → Q → S`; `Z:Cambiar contexto → J` | Elegir perfil/ámbito y volver a elegir | Directa para producto, no demo | Aviso por carrito pendiente es ampliación de `ACC-05`; Bloque 3 permanece revertido. |
| ORG-01 | 01 | `G:Organización → H` | Consultar/modificar organización existente | Parcial | Alta inicial de almacén o cuenta no aparece; conservar como ampliación documental. |
| ORG-02 | 01 | `G:Marcas → I → I1:Crear marca → I2 → Q` | Datos/permisos válidos o corrección | Directa | `I1` es menú de operaciones, no decisión Sí/No. |
| ORG-03 | 01; 02 | `G:Sucursales → J → J1:Crear → J2 → J5 → Q`; `J:Sucursales → L → L1:Crear → L4 → U` | Propietario crea y vincula contribuyente; Admin. General solicita/inicia según delegación | Directa/parcial | `Q` valida datos y permiso; no hay decisión exclusiva de «vínculo tributario confirmado». |
| ORG-04 | 01 | `G:Empresas legales → L`; `J5` | Administrar contribuyentes; vincular a sucursal | Parcial | Edición y validación tributaria detalladas vienen del viaje/investigación, no del nodo. |
| ORG-05 | 01; 02; 03 | `I1:Editar → I3`; `J1:Editar → J3`; `L1:Editar → L3`; `H:Configuración → R` | Editar marca/sucursal dentro de alcance | Directa/parcial | Admin. de Sucursal solo modifica parámetros operativos autorizados. |
| ORG-06 | 01; 02; 03 | `F → G:Operaciones → N1`; `I → N1`; `G` | Organización consolidada, marca consolidada, sucursal operativa | Directa | La secuencia es contextual; no exige tres pantallas de selección al usuario operativo. |
| ORG-07 | 07 | `G:Organizaciones → H → H1:Habilitar/Suspender → H3/H4 → Q` | Operación técnica con confirmación sensible | Directa | Suspender no concede acceso comercial al Superadmin. |
| ORG-08 | 01; 04; 06 | `J:Administrar sucursales`; `B:Cajas asignadas`; `B:Bodegas asignadas` | Recursos mencionados, sin alta individual dibujada | Parcial | Múltiples cajas/bodegas y política de baja provienen de ampliación documental; falta decisión. |
| ORG-09 | 01; 02; 03 | `G:Configuración → O`; `J:Configuración → T`; `H:Configuración → R` | Políticas/integraciones y parámetros delegados/locales | Parcial | Alcances exactos dependen de matriz v9; no inferir permiso de edición universal. |
| ORG-10 | 01 | `J1:Editar sucursal → J3`; `K1:Asignar administrador → K3 → K5` | Modificar responsables / asignar alcance | Parcial | Traspaso, unicidad y fecha efectiva son detalle documental sin flujo exclusivo. |
| ORG-11 | 02 | `L1:Crear sucursal → L4 → U:No → U1/U2/U4` | Iniciar/solicitar según delegación; rechazo o aprobación | Directa para solicitud | La matriz v9 limita facultad; la aprobación concreta y vigente no equivale a permiso permanente. |
| ORG-12 | 02 | `J:Configuración → T → U → U1/U2/U4` | Parámetro delegado permitido o solicitud al Propietario | Directa | Límites editables siguen pendientes de definición. |
| USR-01 | 01; 02; 03 | `K1:Invitar → K2 → K5`; `M1:Asignar → M2`; `H:Personal → I` | Alta/invitación y asignación dentro de alcance | Parcial | Correo de invitación no implementado; Admin. de Sucursal no obtiene alta amplia por `03:I`. |
| USR-02 | 01 | `K1:Asignar administrador → K3 → K5 → Q` | Asignar Administrador General y ámbito | Directa | `Q:No` conserva datos y retorna al menú. |
| USR-03 | 01; 02; 03 | `K5`; `M1:Asignar trabajador → M2 → U`; `H:Personal → I → S` | Sucursales y trabajadores asignados; autorización local | Parcial | `03:I` solo consulta personal/turnos/tareas; no concede crear roles. |
| USR-04 | 01; 02 | `K1:Modificar permisos → K4 → K5 → Q`; `M1:Modificar acceso → M3 → U` | Cambio dentro de autoridad o solicitud/rechazo | Parcial | Revocar/desactivar específicamente es ampliación documental y del modelo; no hay nodos exclusivos. |
| USR-05 | 00; 01 | `M:Sí → N → S`; `K5` | Varias asignaciones y una función elegida | Parcial | Dos asignaciones en una identidad son del modelo/PDF; selección individual no existe en demo. |
| USR-06 | 00; 01; 02; 03; 07 | `Q:No`; `Q:No`; `U:No`; `S:No`; `C:No/Q:Sí` | Bloqueo, solicitud o confirmación según rol | Parcial | Autoconcesión y escalamiento exactos vienen de matriz v9/reglas de dominio, no de un nodo único. |
| USR-07 | 03 | `H:Personal → I`; `H:Calendario → P` | Consultar trabajadores/tareas; programar actividad | Parcial | Asignar tarea a una persona y su ciclo de estado no están representados. |
| USR-08 | 03; 04 | `H:Personal → I`; `G:Aperturas y cierres → I` | Consultar turnos y coordinar caja | Parcial | No hay nodo de reasignación de turno ni traspaso de caja activa. |
| USR-09 | 01; 02; 07 | `Q7`; `U10`; `G:Auditoría → O` | Registro de actividad; consulta global técnica | Parcial | Vista filtrable de historial por actor/delegación no está dibujada; alcance de lectura depende de matriz v9. |

### Procesos compartidos y ramas operativas de las ocho páginas

| Página | Procesos y decisiones observados | Viajes compartidos relacionados | Límite de interpretación |
|---|---|---|---|
| 00 | Sesión `B`, credencial `D`, cuenta `G`, Superadmin `K`, contextos `M/Q`, destino `S`, salida/cambio `Z` | ACC-02/03/04/06/08/09/10; SUP-01 | `S` y `Z` son menús con múltiples alternativas. |
| 01 | Organización/marca/sucursal `G/I1/J1`, personal `K1`, reportes `M1/M6`, validación `Q/Q2/Q5` | ORG-02…06/09/10, USR-01…04, REP-01…05 | `G`, `I1`, `J1`, `K1`, `M1` y `R` son menús, no Sí/No. |
| 02 | Marca asignada `C/F`, gestión `J/L1/M1`, incidencia `P2`, permiso `U/U2/U5/U8` | ORG-03/05/06/11/12, USR-01/03/04, AUT-01/02/04/06, REP-01/02 | Crear sucursal es condicional a delegación. |
| 03 | Sucursal asignada `C`, procesos `H`, caja `J1`, ventas `K1`, inventario `M1`, recepción `N2`, permiso `S/S3/U/U3` | CAJ-05, DEV-02, INV-05/06, COM-05/06, AUT-01/02/04 | Rama negativa de permiso escala al superior; el nivel superior concreto depende de alcance. |
| 04 | Caja autorizada `C`, solicitudes `J1/P`, incidencias `K2`, descuadre `I1`, POS condicionado `M1`, cierre `R` | CAJ-01…10, AUT-01/02/05, DEV-01/02, POS-01/06, FIA-01 | `J1` es menú Descuento/Anulación/Devolución/Fiado. |
| 05 | Caja/turno `C/E/G`, carrito `K2/K5`, autorización `N2/N4`, medios `Q1`, cobro `R/R2`, documento `S2/S5`, fiado `M1`, movimiento `O1`, arqueo `P2` | POS-01…15, FIA-02/03, DEV-01/02, CAJ-01…10, AUT-01/02/05 | Documento incierto no reabre una venta ya confirmada; `Q1` es menú de cinco medios. |
| 06 | Ubicación `C/F`, alta `J1/J6/J8/J10`, recepción `K2/K5`, conteo `L2`, traslado `O2`, permiso `R/R2/R5` | INV-01…17, COM-02…06, TRV-02/03, AUT-01/04 | `J1` es menú Escanear/Escribir/Sin código; no una decisión binaria. |
| 07 | Acceso `C`, organizaciones `H1`, soporte excepcional `K2/K5`, operación sensible `Q/Q3`, auditoría `O` | SUP-01…08, ORG-07, ACC-04/06 | Soporte técnico sin aprobación sigue por `K6` y no ve datos comerciales. |

**Lectura del estado:** esta matriz registra correspondencia documental. El estado de implementación se conserva en cada viaje y en `MATRIZ_ALCANCE_PROTOTIPO.md`; no se ha ejecutado manualmente cada rama. La investigación v9 y su matriz de permisos prevalecen sobre una lectura expansiva de los diagramas.

## 6. Catálogo detallado de viajes de usuario

### A. Registro, acceso y contexto (6 viajes)

#### ACC-01 — Ingreso a la demostración y elección de perfil

**Rol principal:** Todos<br>
**Participantes:** Ninguno adicional<br>
**Objetivo:** El visitante explora uno de siete perfiles fijos en su pantalla inicial, con el contexto y el carácter simulado visibles.<br>
**Precondiciones:** Aplicación disponible y datos ficticios cargados; no se requieren credenciales.<br>
**Ruta de navegación:** `/demo` → `/app/:role/:module`<br>
**Prioridad:** Crítica

**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Abrir /demo.
2. Seleccionar un perfil disponible.
3. Revisar el destino y alcance ilustrativo del perfil; esta elección no identifica a una persona real.
4. Entrar a la pantalla inicial del rol.

**Criterios de aceptación (debe hacer)**
- **ACC-01-CA01:** `/demo` presenta exactamente los siete perfiles de la sección 3, cada uno con un acceso visible.
- **ACC-01-CA02:** Al elegir un perfil, la ruta abre el módulo inicial indicado en la sección 3; Cajero llega a POS y Superadministrador a Plataforma.
- **ACC-01-CA03:** La pantalla de destino muestra el perfil y el contexto activo antes de permitir una operación.
- **ACC-01-CA04:** La pantalla de selección y el espacio de trabajo indican que se usan datos de demostración y no solicitan contraseña.

**Comportamientos prohibidos (no debe hacer)**
- **ACC-01-NO01:** No presentar este selector como autenticación real.
- **ACC-01-NO02:** No asumir acceso a todas las organizaciones por escoger un rol.
- **ACC-01-NO03:** No mostrar opciones o datos ajenos al ámbito activo.

**Ruta de interfaz actual:** `/demo` -> `/app/:role/:module` (perfil fijo)<br>
**Relación con diagrama:** 00:S (analogía de destino; `/demo` no aparece).<br>
**Ramas relevantes:** S distribuye por rol después de validar identidad y alcance. La selección de los siete perfiles fijos es una vía exclusiva del prototipo.<br>
**Estado de implementación conocido:** Implementado en demo para perfiles fijos; no hay entrada por identidad individual. Evidencia: `src/App.tsx` (Routes); `src/Landing.tsx` (RolePicker); `src/navigation.test.tsx`.<br>
**Verificación disponible:** Prueba parcial: navigation.test.tsx comprueba siete perfiles y rutas. La rama de cuenta restringida `00:G:No` no está comprobada.<br>
**Excepciones y situaciones de error:** Perfil o módulo inexistente en la URL: mostrar una salida hacia `/demo`, sin presentar datos comerciales ni crear una asignación personal.<br>
**Fuente de requisitos:** D00, V2; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### ACC-02 — Ingreso directo al módulo principal del rol

**Rol principal:** Todos los perfiles de demostración<br>
**Participantes:** Ninguno adicional<br>
**Objetivo:** Cada perfil llega a su tarea principal con el menor número de pasos que permite su alcance.<br>
**Precondiciones:** Perfil elegido; al menos un establecimiento autorizado para los roles comerciales.<br>
**Ruta de navegación:** `/app/:role` → módulo inicial del rol<br>
**Prioridad:** Alta

**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Elegir perfil.
2. Resolver el alcance disponible del perfil; si solo hay una opción, usarla directamente.
3. Abrir módulo inicial.
4. Comprobar navegación disponible.

**Criterios de aceptación (debe hacer)**
- **ACC-02-CA01:** Al entrar como Cajero, Supervisor o Inventario se abren, respectivamente, POS, Caja e Inventario sin pasar por un dashboard corporativo.
- **ACC-02-CA02:** Administrador de Sucursal abre el dashboard de una sucursal autorizada y ve su nombre.
- **ACC-02-CA03:** Administrador General abre un resumen de marca autorizada; Propietario abre el resumen de su organización.
- **ACC-02-CA04:** Superadministrador abre Plataforma y no ve el POS comercial en su navegación.

**Comportamientos prohibidos (no debe hacer)**
- **ACC-02-NO01:** No obligar a elegir organización, marca y sucursal cuando solo existe una opción.
- **ACC-02-NO02:** No mandar al cajero al dashboard corporativo.

**Ruta de interfaz actual:** `/app/:role` redirige al módulo inicial configurado del perfil<br>
**Relación con diagrama:** 00:M/N/O/P/Q/S.<br>
**Ramas relevantes:** M: varios perfiles/contextos → N; uno → O; Q: alcance no vigente → R, vigente → S. S ofrece seis destinos comerciales y el séptimo, Superadmin, sale de K → L.<br>
**Estado de implementación conocido:** Parcialmente implementado. Los siete destinos existen; resolver asignaciones personales aún no. Evidencia: `src/App.tsx` (RoleHomeRedirect); `src/domain.ts` (roles); `src/navigation.test.tsx`.<br>
**Verificación disponible:** Prueba parcial: navigation.test.tsx comprueba los siete destinos; domain.test.ts cubre contexto único y múltiple. Falta interacción completa.<br>
**Excepciones y situaciones de error:** Sin sucursal autorizada, un rol operativo ve un mensaje de restricción y no un módulo vacío; con una única sucursal no se exige selección adicional. La resolución por identidad individual sigue pendiente y se evalúa en `ACC-10`.<br>
**Fuente de requisitos:** D00, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### ACC-03 — Cambio de organización, marca o sucursal

**Rol principal:** Persona con más de una entidad autorizada<br>
**Participantes:** Propietario, Administrador General, Administrador de Sucursal o Inventario según su alcance.<br>
**Objetivo:** El contexto elegido determina la información visible sin alterar los datos de otros establecimientos.<br>
**Precondiciones:** El perfil o asignación tiene más de una organización, marca o sucursal disponible; existe un contexto activo.<br>
**Ruta de navegación:** Selector de contexto → módulo activo<br>
**Prioridad:** Crítica

**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Abrir selector.
2. Ver solo contextos autorizados.
3. Seleccionar nuevo contexto.
4. Validar el destino, actualizar contexto, datos y navegación del módulo.
5. Continuar tarea.

**Criterios de aceptación (debe hacer)**
- **ACC-03-CA01:** Con Inventario asignado a Providencia y La Reina, el selector muestra exactamente esos dos locales; no lista Ñuñoa ni Las Condes.
- **ACC-03-CA02:** Si el primer producto tiene stock `8` en Providencia y `20` en La Reina, al cambiar de contexto la tabla y el encabezado muestran `20` y «La Reina» sin mutar el `8` de origen.
- **ACC-03-CA03:** Al intentar una ruta de módulo no permitida para el rol, se muestra restricción y enlace al inicio autorizado; no se renderiza la acción restringida.
- **ACC-03-CA04:** Al volver a Providencia se conserva su stock `8`; los totales y avisos del otro local no aparecen en esta vista.

**Comportamientos prohibidos (no debe hacer)**
- **ACC-03-NO01:** No conservar una sucursal incompatible con la nueva marca.
- **ACC-03-NO02:** No reutilizar un permiso de la sucursal anterior.
- **ACC-03-NO03:** No cambiar de contexto silenciosamente con un formulario o venta pendiente.

**Ruta de interfaz actual:** selector del encabezado en `/app/:role/:module`<br>
**Relación con diagrama:** 00:Z/J/M/N/P/Q; 01:R; 02:V; 03:T; 04:R; 06:S.<br>
**Ramas relevantes:** El cambio vuelve a consultar asignaciones o entidad autorizada; Q:No conserva restricción. El aviso por tareas pendientes no está dibujado.<br>
**Estado de implementación conocido:** Parcialmente implementado. Selector por perfil; falta comprobar aislamiento por persona y aviso ante tareas pendientes. Evidencia: `src/App.tsx` (Workspace); `src/domain.ts` (resolveNavigationContext).<br>
**Verificación disponible:** Prueba parcial: domain.test.ts comprueba alcances y cambio de nivel. La salida con tarea pendiente y el selector por persona no están comprobados.<br>
**Excepciones y situaciones de error:** Si el destino queda fuera del alcance o se revoca, se conserva el contexto anterior, no se muestran sus datos y se explica la restricción. Si existe una tarea sin confirmar, aplicar la advertencia definida en `ACC-05` antes del cambio.<br>
**Fuente de requisitos:** D00, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### ACC-04 — Acceso denegado y navegación por URL directa

**Rol principal:** Todos<br>
**Participantes:** Ninguno adicional<br>
**Objetivo:** La ruta y la operación quedan bloqueadas por rol, acción y alcance, con retorno seguro a una pantalla permitida.<br>
**Precondiciones:** Perfil sin permiso para cierto módulo/entidad.<br>
**Ruta de navegación:** URL /app/:role/:module<br>
**Prioridad:** Crítica

**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Ingresar con rol restringido.
2. Pegar URL de módulo ajeno.
3. Intentar abrir un identificador de otra entidad.
4. Volver a pantalla permitida.

**Criterios de aceptación (debe hacer)**
- **ACC-04-CA01:** Un perfil sin permiso no ve la acción en su menú y, al abrir la URL directa del módulo, recibe una pantalla de acceso restringido sin controles de operación.
- **ACC-04-CA02:** La pantalla indica qué módulo está restringido y ofrece volver a un destino autorizado, sin revelar datos de la entidad ajena.
- **ACC-04-CA03:** Tras un intento denegado, ventas, stock, saldo y asignaciones conservan sus valores anteriores.
- **ACC-04-CA04:** Si la política de auditoría de la demo contempla intentos denegados, el registro incluye actor, ruta y fecha; esta política está pendiente de decisión.

**Comportamientos prohibidos (no debe hacer)**
- **ACC-04-NO01:** No basarse únicamente en ocultar botones.
- **ACC-04-NO02:** No mostrar información comercial de otras entidades.
- **ACC-04-NO03:** No permitir que cambiar el URL eleve el privilegio.

**Ruta de interfaz actual:** `/app/:role/:module` y sus acciones restringidas<br>
**Relación con diagrama:** 00:G/Q; 02:U; 03:S; 06:R; 07:C/Q.<br>
**Ramas relevantes:** Cuenta, alcance o acción inválidos llevan a restricción, solicitud o rechazo según el rol. La URL directa es un criterio documental adicional.<br>
**Estado de implementación conocido:** Parcialmente implementado. Se bloquean módulos por rol, no toda URL por asignación individual revocada. Evidencia: `src/App.tsx` (Workspace); `src/domain.ts` (canInScope); `src/navigation.test.tsx`.<br>
**Verificación disponible:** Prueba parcial: navigation.test.tsx bloquea módulo comercial del Superadministrador; domain.test.ts cubre alcance. URL por persona revocada no comprobada.<br>
**Excepciones y situaciones de error:** URL de módulo inexistente o entidad ajena: mostrar restricción sin renderizar datos ajenos. Una asignación revocada exige evaluación por identidad individual cuando ese acceso exista; ocultar el menú por sí solo no satisface el criterio.<br>
**Fuente de requisitos:** D00, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### ACC-05 — Salida segura con operaciones pendientes

**Rol principal:** Todos<br>
**Participantes:** Ninguno adicional<br>
**Objetivo:** La persona decide si continúa la tarea o sale conociendo el efecto sobre los datos pendientes.<br>
**Precondiciones:** Formulario, carrito, conteo o recepción con cambios sin confirmar.<br>
**Ruta de navegación:** Menú usuario → Salir<br>
**Prioridad:** Alta

**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Preparar cambios sin guardar.
2. Elegir cerrar sesión, cambiar rol o contexto.
3. Mostrar advertencia y opciones.
4. Confirmar salida o continuar.

**Criterios de aceptación (debe hacer)**
- **ACC-05-CA01:** Con carrito o formulario modificado sin confirmar, intentar salir o cambiar de contexto muestra una advertencia que identifica la tarea pendiente.
- **ACC-05-CA02:** Al cancelar la salida, permanecen el contexto y los valores sin guardar de la tarea.
- **ACC-05-CA03:** Al confirmar la salida, el sistema aplica y explica la política de descarte o borrador acordada; dicha política aún requiere decisión y este criterio no puede aprobarse antes.
- **ACC-05-CA04:** En modo demo, una salida confirmada regresa a `/demo` sin afirmar que se cerró una sesión real.

**Comportamientos prohibidos (no debe hacer)**
- **ACC-05-NO01:** No descartar datos silenciosamente.
- **ACC-05-NO02:** No marcar como completadas operaciones a medio ejecutar.
- **ACC-05-NO03:** No simular que volver a /demo revoca sesiones reales.

**Ruta de interfaz actual:** enlace del perfil a `/demo`; no hay aviso general de salida<br>
**Relación con diagrama:** 00:Z/AB; 04:R/S; 05:P/P5/P6.<br>
**Ramas relevantes:** Las páginas muestran cerrar sesión, entregar turno y cerrar turno. No contienen una decisión sobre carrito/formulario sin guardar ni una política de borradores.<br>
**Estado de implementación conocido:** No implementado. No hay regla acordada para conservar borradores; salir descarta estado local. Evidencia: `src/App.tsx` (Workspace).<br>
**Verificación disponible:** No comprobado: no existe aviso general de salida; `00:Z` no contiene una decisión sobre trabajo pendiente.<br>
**Excepciones y situaciones de error:** Si la operación se confirma mientras se muestra la advertencia, no debe ejecutarse un segundo descarte ni marcarse como terminada por la navegación. Cerrar la advertencia equivale a cancelar y conserva la tarea.<br>
**Fuente de requisitos:** D00, V2; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### ACC-06 — Cuenta sin asignaciones, desactivada o suspendida

**Rol principal:** Todos<br>
**Participantes:** Propietario; Superadmin<br>
**Objetivo:** El acceso simulado refleja el motivo concreto de bloqueo sin borrar operaciones ni extender la suspensión a otra organización.<br>
**Precondiciones:** Persona sin asignaciones activas, persona desactivada u organización suspendida; la demo actual no ofrece entrada por persona.<br>
**Ruta de navegación:** Ingreso → validación de cuenta y alcance<br>
**Prioridad:** Crítica

**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Intentar entrar con la identidad afectada cuando exista entrada individual.
2. Intentar ingresar.
3. Consultar motivo y vías de soporte.
4. Reactivar mediante rol permitido.

**Criterios de aceptación (debe hacer)**
- **ACC-06-CA01:** Una persona desactivada o sin asignación activa no abre módulos comerciales, incluso mediante una URL guardada.
- **ACC-06-CA02:** El mensaje diferencia «sin asignaciones activas», «persona desactivada» y «organización suspendida» sin exponer datos de otros negocios.
- **ACC-06-CA03:** Tras reactivación por un actor autorizado, solo se recuperan las asignaciones que sigan vigentes; no se crean permisos nuevos.
- **ACC-06-CA04:** Suspender una organización afecta únicamente a su cuenta vinculada y conserva ventas, stock y movimientos históricos.

**Comportamientos prohibidos (no debe hacer)**
- **ACC-06-NO01:** No permitir operaciones por URLs guardadas.
- **ACC-06-NO02:** No confundir cuenta SaaS con marca o sucursal.
- **ACC-06-NO03:** No fingir bloqueo de backend real.

**Ruta de interfaz actual:** `/demo` solo elige perfiles fijos; no hay entrada individual bloqueable<br>
**Relación con diagrama:** 00:G:No → H; 02:C:No; 03:C:No; 04:C:No; 06:C:No; 07:C:No.<br>
**Ramas relevantes:** Se niega entrada por cuenta o asignación no autorizada. Suspensión de servicio y bloqueo del perfil fijo de demo no se especifican en esos nodos.<br>
**Estado de implementación conocido:** Parcialmente implementado. Dominio conoce usuarios inactivos; perfiles fijos no bloquean acceso por identidad. Separar suspensión SaaS. Evidencia: `src/domain.ts` (getActiveAssignments); `src/Landing.tsx` (RolePicker).<br>
**Verificación disponible:** Prueba parcial: domain.test.ts cubre desactivación y asignaciones vacías. Bloqueo en ruta y suspensión SaaS no comprobados.<br>
**Excepciones y situaciones de error:** Si se revoca solo una de varias asignaciones, las restantes continúan vigentes; si se suspende una organización, las demás del mismo propietario no heredan el bloqueo. La vinculación cuenta SaaS–organización requiere decisión antes de validar este caso.<br>

### B. Organización, marcas y sucursales (7 viajes)
**Fuente de requisitos:** D00, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### ORG-01 — Registro inicial de almacén único y configuración mínima

**Rol principal:** Propietario<br>
**Participantes:** Ninguno adicional<br>
**Objetivo:** Un almacén individual queda configurado sin exponer al usuario pasos jerárquicos innecesarios; el contribuyente es un vínculo legal, no otro nivel de navegación.<br>
**Precondiciones:** Persona propietaria sin negocio configurado; el recorrido aplica al prototipo solo si se decide ofrecer alta simulada.<br>
**Ruta de navegación:** Inicio → Configurar negocio<br>
**Prioridad:** Alta

**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Ingresar nombre comercial.
2. Definir primera sucursal, dirección y horario.
3. Registrar o asociar contribuyente responsable.
4. Confirmar datos.
5. Acceder a espacio de trabajo.

**Criterios de aceptación (debe hacer)**
- **ORG-01-CA01:** Con nombre comercial, dirección, horario y contribuyente válidos, una confirmación crea una organización, una marca y una sucursal vinculadas entre sí una sola vez.
- **ORG-01-CA02:** Si falta nombre comercial, dirección o contribuyente, se señala el campo y no se crea ninguna de las tres entidades.
- **ORG-01-CA03:** La persona propietaria queda asignada solo a la organización creada; otros propietarios no reciben acceso automático.
- **ORG-01-CA04:** Con una sola marca y sucursal, el primer ingreso abre el resumen o módulo inicial sin pedir tres selecciones sucesivas.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-01-NO01:** No requerir múltiples marcas.
- **ORG-01-NO02:** No emitir documentos tributarios reales.
- **ORG-01-NO03:** No crear sucursal sin contribuyente cuando se requiera la configuración tributaria.

**Ruta de interfaz actual:** sin ruta de alta inicial; existen formularios separados de marca y sucursal<br>
**Relación con diagrama:** 01:G:Organización → H (solo gestión existente).<br>
**Ramas relevantes:** No hay flujo de registro inicial de cuenta/almacén. Conservar como ampliación de investigación/documento.<br>
**Estado de implementación conocido:** No implementado. Alta inicial no equivale a crear marcas/sucursales dentro de una cuenta cargada. Evidencia: —.<br>
**Verificación disponible:** No comprobado: no existe flujo de alta inicial ni prueba de validación atómica.<br>
**Excepciones y situaciones de error:** Nombre de marca duplicado en la misma organización o RUT sin formato aceptado: conservar entradas para corregir, sin crear entidades parciales. La demo no consulta ni emite documentos en SII.<br>
**Fuente de requisitos:** I9, V2; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### ORG-02 — Crear marca comercial

**Rol principal:** Propietario<br>
**Participantes:** Ninguno adicional<br>
**Objetivo:** La organización amplía su catálogo de marcas sin cambiar la titularidad legal ni los alcances de otros usuarios.<br>
**Precondiciones:** Organización existente y permiso de administración.<br>
**Ruta de navegación:** Organización → Marcas → Nueva<br>
**Prioridad:** Alta

**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Abrir marcas.
2. Ingresar nombre y datos comerciales.
3. Revisar duplicados dentro de la organización.
4. Confirmar.

**Criterios de aceptación (debe hacer)**
- **ORG-02-CA01:** Al guardar una marca nueva desde la organización A, su registro queda vinculado a A y no aparece bajo la organización B.
- **ORG-02-CA02:** La marca aparece en la lista y el selector de A para el propietario autorizado.
- **ORG-02-CA03:** El propietario de A puede consultar y administrar la nueva marca; ningún Administrador General la recibe automáticamente.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-02-NO01:** No asignar automáticamente marcas nuevas a todos los administradores.
- **ORG-02-NO02:** No confundir marca con razón social.
- **ORG-02-NO03:** No sobrescribir datos de otra marca.

**Ruta de interfaz actual:** `/app/owner/sucursales`<br>
**Relación con diagrama:** 01:G:Marcas → I → I1:Crear marca → I2 → Q.<br>
**Ramas relevantes:** I1 es un menú. Q:No corrige/restringe; Q:Sí pasa a confirmación/ejecución y registro.<br>
**Estado de implementación conocido:** Implementado en demo. Acción local existente; probar duplicados y alcance de organización. Evidencia: `src/App.tsx` (Branches); `src/domain.ts` (canInScope).<br>
**Verificación disponible:** Prueba parcial: domain.test.ts cubre marca nueva como contexto vacío. Alta visual y duplicados no comprobados.<br>
**Excepciones y situaciones de error:** Nombre vacío o duplicado en A: mostrar error y conservar el formulario, sin añadir otra marca. Si el propietario pierde alcance sobre A antes de guardar, bloquear la creación.<br>
**Fuente de requisitos:** D01, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### ORG-03 — Crear sucursal y asociar contribuyente

**Rol principal:** Propietario<br>
**Participantes:** Administrador General solo si recibe permiso específico para crear sucursales.<br>
**Objetivo:** El establecimiento queda ligado a una marca y a su responsable legal, sin heredar stock ni personal de otro local.<br>
**Precondiciones:** Marca autorizada y contribuyente activo de su organización; permiso de creación vigente.<br>
**Ruta de navegación:** Marca → Sucursales → Nueva<br>
**Prioridad:** Alta

**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Seleccionar marca.
2. Especificar nombre, dirección y horario.
3. Elegir Empresa/Contribuyente autorizado.
4. Confirmar permisos y guardar.

**Criterios de aceptación (debe hacer)**
- **ORG-03-CA01:** Al guardar desde la marca A, la sucursal figura solo bajo A y conserva el identificador de organización de A.
- **ORG-03-CA02:** Antes de guardar se selecciona un contribuyente de la misma organización; el detalle posterior muestra su razón social y RUT simulado.
- **ORG-03-CA03:** La sucursal nueva inicia con stock y turnos en cero; no copia existencias ni trabajadores de otra sucursal sin acción expresa.
- **ORG-03-CA04:** Solo los usuarios cuya asignación cubre la sucursal pueden verla u operar en ella; crearla no amplía asignaciones ajenas.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-03-NO01:** No asignar contribuyente de organización ajena.
- **ORG-03-NO02:** No duplicar sucursal accidentalmente.
- **ORG-03-NO03:** No asignar a Admin. General permiso de crear sucursal por defecto.

**Ruta de interfaz actual:** `/app/owner/sucursales`<br>
**Relación con diagrama:** 01:J1:Crear sucursal → J2 → J5 → Q; 02:L1:Crear sucursal → L4 → U.<br>
**Ramas relevantes:** El Propietario vincula contribuyente en J5. No existe una decisión separada de vínculo tributario; Q valida datos/permisos. El Admin. General solicita/inicia solo según delegación.<br>
**Estado de implementación conocido:** Parcialmente implementado. Alta y vínculo visibles; falta prueba integral de responsabilidad legal. Evidencia: `src/App.tsx` (Branches); `src/domain.ts` (State.legalEntities).<br>
**Verificación disponible:** No comprobado integralmente: existen controles en Branches, sin prueba de vínculo legal y rama negativa.<br>
**Excepciones y situaciones de error:** Contribuyente de otra organización, nombre duplicado o permiso revocado durante el formulario: no guardar; conservar los campos corregibles y explicar el motivo.<br>
**Fuente de requisitos:** D01, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### ORG-04 — Registrar y editar Empresa/Contribuyente

**Rol principal:** Propietario<br>
**Participantes:** Administrador General con facultad específica; Administrador de Sucursal en consulta, conforme a la matriz v9.<br>
**Objetivo:** La identidad comercial y el contribuyente permanecen separados, y cada sucursal muestra quién responde legalmente por ella.<br>
**Precondiciones:** Organización existente.<br>
**Ruta de navegación:** Administración → Datos legales y tributarios<br>
**Prioridad:** Alta

**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Abrir contribuyentes.
2. Elegir tipo persona natural o jurídica.
3. Registrar identificación y datos básicos.
4. Asociar sucursales permitidas.
5. Guardar.

**Criterios de aceptación (debe hacer)**
- **ORG-04-CA01:** Registrar una Empresa/Contribuyente crea una entidad legal de la organización sin crear marca ni cambiar el selector comercial.
- **ORG-04-CA02:** Tras vincularla a una sucursal autorizada, el detalle de esa sucursal muestra la misma razón social y RUT simulado.
- **ORG-04-CA03:** Razón social vacía o RUT con formato inválido impide guardar y señala el campo; no se consulta SII.
- **ORG-04-CA04:** Propietario autorizado puede editar; Administrador de Sucursal solo consulta; Administrador General edita únicamente si la facultad limitada se define y concede.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-04-NO01:** No crear un cuarto nivel obligatorio del selector diario.
- **ORG-04-NO02:** No asumir que el nombre de fantasía es la razón social.
- **ORG-04-NO03:** No modificar datos tributarios en ventas antiguas de forma retroactiva.

**Ruta de interfaz actual:** `/app/owner/sucursales` (datos legales)<br>
**Relación con diagrama:** 01:G:Empresas legales → L; 01:J5.<br>
**Ramas relevantes:** La página muestra administración de contribuyentes y vínculo a sucursal, sin validación tributaria detallada ni bifurcación propia.<br>
**Estado de implementación conocido:** Parcialmente implementado. Registro local; edición y validación tributaria completa no verificadas. Evidencia: `src/App.tsx` (Branches).<br>
**Verificación disponible:** No comprobado integralmente: registro local visible; edición y validación de RUT no probadas.<br>
**Excepciones y situaciones de error:** RUT duplicado en la organización o contribuyente de otra organización: no guardar ni cambiar asociaciones previas. La edición sensible por Administrador General queda pendiente de política explícita.<br>
**Fuente de requisitos:** D01, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### ORG-05 — Editar y consultar marca o sucursal

**Rol principal:** Propietario<br>
**Participantes:** Admin. General; Admin. Sucursal<br>
**Objetivo:** Un cambio permitido se refleja en todas las vistas de la entidad y se atribuye al actor, sin alterar otra marca o sucursal.<br>
**Precondiciones:** Entidades existentes y rol con alcance.<br>
**Ruta de navegación:** Marca/Sucursal → Información general<br>
**Prioridad:** Alta

**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Abrir entidad.
2. Consultar responsable y configuración.
3. Modificar solo campos permitidos.
4. Guardar y comprobar presentación.

**Criterios de aceptación (debe hacer)**
- **ORG-05-CA01:** El Propietario puede guardar el nombre de su marca; el Administrador General sin delegación ve el mismo dato en solo lectura y no dispone de «Guardar».
- **ORG-05-CA02:** Tras renombrar «La Despensa» a «Despensa Norte», el nuevo nombre aparece en selector, encabezado y lista de sucursales de esa marca, sin renombrar Almacén Don Pedro.
- **ORG-05-CA03:** El registro local de cambios incluye rol/actor simulado, marca y fecha de la edición; si falta alguno, el criterio no pasa.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-05-NO01:** No permitir cambiar titularidad desde edición común.
- **ORG-05-NO02:** No otorgar acceso de marca completa a un Admin. Sucursal.

**Ruta de interfaz actual:** `/app/:role/sucursales`<br>
**Relación con diagrama:** 01:I1:Editar → I3; J1:Editar → J3; 02:L1:Editar → L3; 03:H:Configuración → R.<br>
**Ramas relevantes:** Q/U/S verifican facultades tras la selección. El Admin. de Sucursal solo cambia parámetros operativos permitidos, no la marca.<br>
**Estado de implementación conocido:** Parcialmente implementado. Revisar propagación del nombre y solo lectura del administrador sin delegación. Evidencia: `src/App.tsx` (Branches); `src/navigation.test.tsx`.<br>
**Verificación disponible:** Prueba parcial: navigation.test.tsx verifica lectura/edición en Configuración, no propagación de nombre en todas las vistas.<br>
**Excepciones y situaciones de error:** Nombre vacío o permiso perdido antes de guardar: no modificar entidad ni bitácora de éxito. Cambiar titularidad o contribuyente exige un flujo y permiso distintos; abrir otra marca por URL no amplía alcance.<br>
**Fuente de requisitos:** D01–D02, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### ORG-06 — Cambiar entre vistas consolidadas y operativas

**Rol principal:** Propietario<br>
**Participantes:** Admin. General<br>
**Objetivo:** La persona compara niveles sin confundir cifras consolidadas con datos de un local.<br>
**Precondiciones:** Acceso a una organización con múltiples marcas o sucursales.<br>
**Ruta de navegación:** Resumen organización → Marca → Sucursal<br>
**Prioridad:** Alta

**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Abrir resumen de organización.
2. Entrar al detalle de marca.
3. Elegir sucursal.
4. Abrir módulo operativo.
5. Regresar al consolidado.

**Criterios de aceptación (debe hacer)**
- **ORG-06-CA01:** Encabezado y período identifican si cada cifra corresponde a organización, marca o sucursal.
- **ORG-06-CA02:** El consolidado de organización suma únicamente sucursales autorizadas; abrir una marca no agrega cifras de otra organización.
- **ORG-06-CA03:** Al volver desde sucursal a marca u organización, se conserva el ámbito autorizado y el período elegido cuando el módulo lo admite.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-06-NO01:** No sumar información de organizaciones ajenas.
- **ORG-06-NO02:** No mezclar un KPI consolidado con un indicador local sin etiquetarlo.

**Ruta de interfaz actual:** `/app/owner/dashboard` y selector de contexto<br>
**Relación con diagrama:** 01:F/G:Operaciones → N1; 02:I/N1; 03:G.<br>
**Ramas relevantes:** El Propietario ve organización, el Admin. General marca y el Admin. de Sucursal local. N1 selecciona marca/sucursal para operación autorizada.<br>
**Estado de implementación conocido:** Implementado en demo. La vista por nivel existe; falta certificar cada cifra multi-entidad. Evidencia: `src/App.tsx` (Dashboard); `src/domain.ts` (resolveNavigationContext); `src/navigation.test.tsx`.<br>
**Verificación disponible:** Prueba parcial: domain.test.ts cubre niveles y navigation.test.tsx sus destinos; cifras consolidadas entre organizaciones no comprobadas visualmente.<br>
**Excepciones y situaciones de error:** Marca o sucursal sin datos: mostrar estado vacío con nivel y período; destino fuera de alcance: conservar la vista anterior y no incluir sus cifras.<br>
**Fuente de requisitos:** D01–D02, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### ORG-07 — Suspender o reactivar organización desde plataforma

**Rol principal:** Superadministrador<br>
**Participantes:** Ninguno adicional<br>
**Objetivo:** La suspensión administrativa afecta solo a la cuenta vinculada, conserva los datos históricos y no concede acceso comercial al Superadministrador.<br>
**Precondiciones:** Cuenta de servicio vinculada a organización.<br>
**Ruta de navegación:** Plataforma → Organizaciones → Estado<br>
**Prioridad:** Crítica

**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Buscar organización registrada.
2. Revisar estado y consecuencias.
3. Confirmar suspensión o activación.
4. Intentar entrar con un usuario de la organización.

**Criterios de aceptación (debe hacer)**
- **ORG-07-CA01:** El control de Plataforma identifica la cuenta SaaS y la organización vinculada antes de confirmar; solo esa cuenta cambia de estado.
- **ORG-07-CA02:** Mientras la cuenta está suspendida, una entrada simulada a sus módulos comerciales muestra restricción y no ejecuta operaciones; otras organizaciones siguen disponibles.
- **ORG-07-CA03:** Suspender o reactivar no borra ventas, stock, caja ni bitácora anteriores; registra actor, fecha, estado previo y nuevo.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-07-NO01:** No confundir registro de cliente SaaS con entidad de organización.
- **ORG-07-NO02:** No borrar ventas ni inventario al suspender.
- **ORG-07-NO03:** No dar acceso comercial directo al superadmin.

**Ruta de interfaz actual:** `/app/superadmin/plataforma` (control simulado parcial)<br>
**Relación con diagrama:** 07:G:Organizaciones → H → H1:Habilitar/Suspender → H3/H4 → Q.<br>
**Ramas relevantes:** H1 es menú; Q determina confirmación adicional para acción sensible. No implica permiso comercial.<br>
**Estado de implementación conocido:** Parcialmente implementado. Control de plataforma simulado; no se probó bloqueo comercial en las rutas. Evidencia: `src/App.tsx` (Platform).<br>
**Verificación disponible:** No comprobado: el control de Plataforma no demuestra bloqueo de rutas comerciales por organización suspendida.<br>
**Excepciones y situaciones de error:** Cuenta sin vínculo inequívoco con organización: impedir el cambio hasta resolverlo. El efecto sobre usuarios con acceso a varias organizaciones y la política de reactivación requieren decisión antes de validar el recorrido.<br>

### C. Personas, roles y delegaciones (6 viajes)
**Fuente de requisitos:** D07, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### USR-01 — Invitar o crear trabajador

**Rol principal:** Propietario<br>
**Participantes:** Admin. General; Admin. Sucursal delegado<br>
**Objetivo:** El gestor incorpora una persona y una asignación acotada sin crear credenciales ni enviar mensajes reales.<br>
**Precondiciones:** Gestor con asignación y facultad de usuarios en la organización, marca o sucursal correspondiente. La demo solo crea fichas locales; no envía invitaciones.<br>
**Ruta de navegación:** Usuarios y Roles → Nuevo usuario<br>
**Prioridad:** Crítica

**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Ingresar datos básicos.
2. Elegir rol delegable.
3. Definir ámbito inicial.
4. Guardar la ficha y asignación locales; una invitación real corresponde a otro alcance.

**Criterios de aceptación (debe hacer)**
- **USR-01-CA01:** Al guardar una persona nueva, se genera un identificador individual y una asignación inicial vinculada a ella.
- **USR-01-CA02:** La asignación contiene únicamente el rol y las entidades elegidas dentro del alcance del gestor; no concede acceso a toda la marca u organización por defecto.
- **USR-01-CA03:** La interfaz confirma que la persona se agregó a la demo y no afirma que se envió una invitación o correo.

**Comportamientos prohibidos (no debe hacer)**
- **USR-01-NO01:** No dar accesos de toda la plataforma por defecto.
- **USR-01-NO02:** No asignar rol superior al del responsable sin permiso.
- **USR-01-NO03:** No suponer envío real de correo.

**Ruta de interfaz actual:** `/app/:role/equipo` (alta local, sin invitación)<br>
**Relación con diagrama:** 01:K1:Invitar → K2 → K5; 02:M1:Asignar → M2; 03:I (consulta).<br>
**Ramas relevantes:** El Propietario invita; el Admin. General gestiona trabajadores asignados. `03:I` no autoriza por sí solo alta de usuarios.<br>
**Estado de implementación conocido:** Parcialmente implementado. Alta local sí; invitación y correo no existen y deben separarse. Evidencia: `src/App.tsx` (Team); `src/domain.ts` (addUserAssignment); `src/team.test.ts`.<br>
**Verificación disponible:** Prueba parcial: domain.test.ts y team.test.ts comprueban alta/roles permitidos. Formulario completo y correo real no comprobados.<br>
**Excepciones y situaciones de error:** Nombre vacío, ámbito vacío o rol superior no concedible: señalar la entrada y no crear persona ni asignación parcial. Si el gestor pierde alcance antes de guardar, bloquear el alta.<br>
**Fuente de requisitos:** D01–D02, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### USR-02 — Asignar Administrador General por persona y marca

**Rol principal:** Propietario<br>
**Participantes:** Ninguno adicional<br>
**Objetivo:** Dos personas con el mismo rol conservan alcances de marca independientes y auditables.<br>
**Precondiciones:** Dos marcas; usuario existente.<br>
**Ruta de navegación:** Usuarios y Roles → Asignar rol → Marcas<br>
**Prioridad:** Crítica

**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Seleccionar persona A.
2. Asignar Admin. General a Marca A.
3. Seleccionar persona B.
4. Asignar Admin. General a Marca B.
5. Comprobar las dos asignaciones en Equipo; probar el acceso individual solo cuando exista una entrada por persona.

**Criterios de aceptación (debe hacer)**
- **USR-02-CA01:** La asignación de A contiene solo Marca A y la de B solo Marca B; la consulta y edición en Equipo respetan esa separación.
- **USR-02-CA02:** Editar o revocar la asignación de A no modifica la de B ni la asignación de otro Administrador General; el efecto en navegación personal se prueba cuando exista ese acceso.
- **USR-02-CA03:** Crear Marca C no la agrega a A ni B sin una asignación explícita del Propietario.

**Comportamientos prohibidos (no debe hacer)**
- **USR-02-NO01:** No usar una sola asignación global por tipo de rol.
- **USR-02-NO02:** No permitir al Admin. General designarse otras marcas.

**Ruta de interfaz actual:** `/app/owner/equipo` (asignación; sin acceso por persona)<br>
**Relación con diagrama:** 01:K1:Asignar administrador → K3 → K5 → Q.<br>
**Ramas relevantes:** El Propietario selecciona Administrador General y asigna organizaciones/marcas/sucursales. Q:No devuelve a corrección sin ejecución.<br>
**Estado de implementación conocido:** Parcialmente implementado. La asignación individual existe; `/demo` no inicia sesión de esa persona. Evidencia: `src/App.tsx` (Team); `src/domain.ts` (addUserAssignment); `src/domain.test.ts`.<br>
**Verificación disponible:** Prueba parcial: domain.test.ts comprueba dos gestores de marcas distintas. Acceso personal a la marca no comprobado.<br>
**Excepciones y situaciones de error:** Intentar asignar una marca ajena, duplicar la misma asignación o autoasignarse Marca C: rechazar sin cambiar ninguna asignación existente.<br>
**Fuente de requisitos:** D01, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### USR-03 — Asignar Admin. de Sucursal y colaboradores a locales

**Rol principal:** Propietario<br>
**Participantes:** Administrador General en sus marcas; Administrador de Sucursal solo para roles operativos y con facultad limitada.<br>
**Objetivo:** Cada persona obtiene rol y sucursales concretas; compartir cargo no comparte alcance.<br>
**Precondiciones:** Múltiples sucursales creadas.<br>
**Ruta de navegación:** Usuarios y Roles → Asignaciones<br>
**Prioridad:** Crítica

**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Seleccionar trabajador.
2. Añadir una o varias sucursales.
3. Definir rol y restricciónes por ámbito.
4. Guardar.
5. Revisar las asignaciones de la persona; comprobar su uso en navegación individual cuando esa entrada exista.

**Criterios de aceptación (debe hacer)**
- **USR-03-CA01:** Al asignar un rol operativo a Providencia y La Reina, la ficha de la persona enumera esas dos sucursales y ninguna tercera.
- **USR-03-CA02:** Una asignación de Cajero en Providencia no autoriza por sí misma Inventario en La Reina ni acceso a toda la marca.
- **USR-03-CA03:** Si se decide incluir caja, bodega o turno como alcances individuales en esta versión, cada asignación identifica el recurso concreto y bloquea los demás; esta ampliación está pendiente de decisión.

**Comportamientos prohibidos (no debe hacer)**
- **USR-03-NO01:** No propagar permiso de sucursal a toda la marca.
- **USR-03-NO02:** No compartir configuraciones individuales entre personas del mismo cargo.

**Ruta de interfaz actual:** `/app/:role/equipo` (asignaciones por sucursal)<br>
**Relación con diagrama:** 01:K5; 02:M1:Asignar trabajador → M2 → U; 03:H:Personal → I.<br>
**Ramas relevantes:** El Admin. General selecciona usuario y sucursales; U comprueba permiso. La página 03 solo indica consulta de personal, turnos y tareas.<br>
**Estado de implementación conocido:** Parcialmente implementado. Alcance por sucursal existe; caja, bodega y turno individuales requieren modelo adicional. Evidencia: `src/App.tsx` (Team); `src/domain.ts` (assignmentBranchIds); `src/domain.test.ts`.<br>
**Verificación disponible:** Prueba parcial: domain.test.ts comprueba sucursales y alcance de gestores. Caja, bodega y turno individuales no comprobados.<br>
**Discrepancia de permisos:** La matriz v9 concede gestión de usuarios y roles operativos al Administrador General dentro de su alcance; el código exige además `manageTeam`. Mantener ambos hechos separados hasta resolver la política, sin ampliar permisos por este documento.<br>
**Excepciones y situaciones de error:** Sucursal de otra marca no administrada, rol superior o lista vacía: no guardar. Si una asignación previa pertenece a una marca ajena al gestor, este no puede editarla ni usarla para ampliar su autoridad.<br>
**Fuente de requisitos:** D02–D03, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### USR-04 — Modificar, revocar o desactivar permisos

**Rol principal:** Propietario<br>
**Participantes:** Admin. General delegado<br>
**Objetivo:** Se retira únicamente la autoridad elegida y se conserva la trazabilidad de la persona y sus operaciones anteriores.<br>
**Precondiciones:** Trabajador con asignación existente.<br>
**Ruta de navegación:** Usuarios y Roles → Ficha → Accesos<br>
**Prioridad:** Crítica

**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Revisar asignaciones.
2. Elegir una asignación concreta para editar o revocar, o elegir desactivar la persona completa.
3. Confirmar y consultar la bitácora.
4. Intentar usar la asignación revocada cuando exista acceso individual por persona.

**Criterios de aceptación (debe hacer)**
- **USR-04-CA01:** Editar o revocar la asignación X cambia solo X y conserva las demás asignaciones activas de la persona.
- **USR-04-CA02:** Desactivar una persona invalida todas sus asignaciones activas; la ruta personal previamente permitida debe bloquearse cuando exista entrada individual.
- **USR-04-CA03:** La asignación revocada y la decisión aparecen en el historial con actor, fecha y alcance, sin borrar ventas o turnos anteriores.

**Comportamientos prohibidos (no debe hacer)**
- **USR-04-NO01:** No borrar registros históricos del trabajador.
- **USR-04-NO02:** No permitir que siga actuando por navegación previa.

**Ruta de interfaz actual:** `/app/:role/equipo` (edición y revocación locales)<br>
**Relación con diagrama:** 01:K1:Modificar permisos → K4 → K5 → Q; 02:M1:Modificar acceso → M3 → U.<br>
**Ramas relevantes:** Modificar acceso aparece; revocación y desactivación individual no tienen nodo propio y se sustentan en documentación/modelo.<br>
**Estado de implementación conocido:** Parcialmente implementado. Mutaciones y bitácora existen; URL previa de persona revocada no se bloquea en perfil fijo. Evidencia: `src/App.tsx` (Team); `src/domain.ts` (editUserAssignment), `revokeUserAssignment`, `setUserActive`; `src/domain.test.ts`.<br>
**Verificación disponible:** Prueba parcial: domain.test.ts cubre edición, revocación y desactivación individual. URL de sesión personal revocada no comprobada.<br>
**Excepciones y situaciones de error:** Gestor que solo controla parte de las asignaciones: puede revocar las suyas, pero no desactivar toda la persona si mantiene otra fuera de su alcance. Reabrir una URL antigua no debe restaurar permisos.<br>
**Fuente de requisitos:** D02, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### USR-05 — Usuario con dos funciones operativas

**Rol principal:** Propietario<br>
**Participantes:** Usuario multifunción<br>
**Objetivo:** Una sola identidad conserva varias asignaciones sin sumar privilegios entre ellas; el cambio visible de función depende de una decisión de alcance.<br>
**Precondiciones:** Una persona tiene dos asignaciones activas de distinto rol o establecimiento; el modelo admite ambas, pero el acceso individual por función no está aprobado para esta etapa.<br>
**Ruta de navegación:** Usuarios y Roles → Perfiles<br>
**Prioridad:** Media

**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Asignar dos roles/funciones y ámbitos.
2. Comprobar en Equipo que ambas asignaciones conservan su rol y alcance.
3. Si se aprueba `ACC-10`, entrar como esa persona y elegir una sola función activa.
4. Comprobar el menú, contexto y acciones de la función elegida, luego cambiar a la otra.

**Criterios de aceptación (debe hacer)**
- **USR-05-CA01:** La ficha de una sola persona muestra dos asignaciones activas diferenciadas; si se aprueba el acceso multifunción, su selector permite activar solo una de ellas cada vez.
- **USR-05-CA02:** Con Cajero en Providencia e Inventario en La Reina, la función Cajero no habilita Inventario en La Reina ni la función Inventario habilita POS en Providencia.
- **USR-05-CA03:** Durante el acceso individual, nombre de persona, rol y establecimiento activos permanecen visibles; este criterio no puede aprobarse con perfiles fijos de `/demo`.

**Comportamientos prohibidos (no debe hacer)**
- **USR-05-NO01:** No sumar permisos de forma insegura sin verificar alcance.
- **USR-05-NO02:** No obligar a duplicar identidad del mismo trabajador.

**Ruta de interfaz actual:** `/app/:role/equipo` (dos asignaciones); sin cambio de función en `/demo`<br>
**Relación con diagrama:** 00:M:Sí → N → P → Q → S; 01:K5.<br>
**Ramas relevantes:** Múltiples perfiles/contextos se seleccionan tras consultar asignaciones. Dos funciones de una persona son del modelo/investigación; `/demo` no las activa.<br>
**Estado de implementación conocido:** Parcialmente implementado. Una persona puede tener dos asignaciones en el modelo; el cambio visible de función no existe tras la reversión del Bloque 3. Evidencia: `src/domain.ts` (userAssignments); `src/domain.test.ts`.<br>
**Verificación disponible:** Prueba parcial: domain.test.ts conserva dos asignaciones sin mezclar rol/alcance. Cambio visible de función no comprobado.<br>
**Excepciones y situaciones de error:** Revocar una de las dos asignaciones la quita de una futura lista de funciones sin borrar la otra. Si la persona se desactiva, ninguna función queda disponible. No crear una segunda persona para resolver el caso.<br>
**Fuente de requisitos:** D00, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### USR-06 — Intento de escalamiento de permisos

**Rol principal:** Admin. General<br>
**Participantes:** Admin. Sucursal; otros<br>
**Objetivo:** El gestor solo administra roles inferiores dentro de sus entidades autorizadas y no puede elevarse a sí mismo.<br>
**Precondiciones:** Rol inferior con acceso a equipo.<br>
**Ruta de navegación:** Usuarios y Roles → Editar permisos<br>
**Prioridad:** Crítica

**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Intentar crear Propietario o asignarse marca no autorizada.
2. Intentar editar otro usuario fuera de alcance.
3. Revisar rechazo.

**Criterios de aceptación (debe hacer)**
- **USR-06-CA01:** Administrador General no puede asignar Propietario, Superadministrador ni una marca que el Propietario no le haya confiado.
- **USR-06-CA02:** Intentar crear o editar una asignación propia que amplíe rol, acción o alcance devuelve una restricción y no guarda cambios.
- **USR-06-CA03:** Tras cada intento denegado, los identificadores y estados de las asignaciones y delegaciónes conservan sus valores previos; no se registra un éxito ficticio.

**Comportamientos prohibidos (no debe hacer)**
- **USR-06-NO01:** No confiar solo en controles deshabilitados.
- **USR-06-NO02:** No permitir autoconcesión de permisos ni acceso entre organizaciones.

**Ruta de interfaz actual:** `/app/:role/equipo`; reglas en `src/domain.ts`<br>
**Relación con diagrama:** 00:Q:No; 01:Q:No; 02:U:No; 03:S:No; 07:C:No/Q:Sí.<br>
**Ramas relevantes:** Las ramas bloquean, solicitan o exigen confirmación según rol; autoconcesión y escalamiento exactos se rigen por matriz v9 y reglas de dominio.<br>
**Estado de implementación conocido:** Parcialmente implementado. Autoconcesión y alcance se controlan en dominio; falta cubrir todos los puntos de entrada. Evidencia: `src/domain.ts` (canManageUserAssignment), `canGrantDelegation`; `src/domain.test.ts`.<br>
**Verificación disponible:** Prueba parcial: domain.test.ts y team.test.ts rechazan autoconcesión, rol superior y marca ajena. Manipulación integral de UI no comprobada.<br>
**Excepciones y situaciones de error:** Cambiar el valor del formulario o invocar una acción con ID de otra marca debe fallar igual que un intento desde la interfaz. Una delegación revocada o vencida no puede usarse para repetir el cambio.<br>

### D. Catálogo, inventario y transferencias (12 viajes)
**Fuente de requisitos:** D01–D03, D07, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### INV-01 — Consultar inventario de sucursal

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal; Admin. General; Propietario  
**Objetivo:** Al seleccionar Providencia con 20 unidades y La Reina con 5 del mismo producto, la lista de Providencia muestra 20 y no 25. Se diferencia disponibilidad de producto y cantidad física.<br>
**Precondiciones:** Productos demo y existencias asociadas a sucursales.  
**Ruta de navegación:** Inventario → Existencias  
**Prioridad:** Alta
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Elegir sucursal autorizada.
2. Buscar y filtrar productos.
3. Revisar disponible, mínimo y vencimientos.
4. Abrir detalle.

**Criterios de aceptación (debe hacer)**
- **INV-01-CA01:** Al seleccionar Providencia con 20 unidades y La Reina con 5 del mismo producto, la lista de Providencia muestra 20 y no 25.
- **INV-01-CA02:** Para cada producto se muestran por separado existencias físicas, unidades comprometidas y cantidad disponible; si no hay reservas, físico y disponible coinciden.
- **INV-01-CA03:** Al filtrar por un producto inexistente en la sucursal activa, la tabla muestra cero filas y mantiene el nombre de la sucursal activa.
- **INV-01-CA04:** Con un perfil de solo consulta, intentar guardar un ajuste desde interfaz o URL conserva la cantidad previa y muestra acceso restringido.

**Comportamientos prohibidos (no debe hacer)**
- **INV-01-NO01:** No sumar el stock de otra sucursal por error.
- **INV-01-NO02:** No editar stock escribiendo directamente sobre totales sin movimiento.

**Ruta de interfaz actual:** `/app/:role/inventario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «sumar el stock de otra sucursal por error»; «editar stock escribiendo directamente sobre totales sin movimiento». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D06, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### INV-02 — Buscar producto por código de barras local

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal; roles de catálogo  
**Objetivo:** Al buscar un código presente en el catálogo local, se abre la ficha con ese mismo código e identificador de producto, sin crear otra ficha. Si el código existe en el catálogo de la marca pero no tiene existencias en la sucursal activa, se muestra la ficha existente y la ausencia local de stock sin crear duplicados.<br>
**Precondiciones:** Catálogo simulado con códigos.  
**Ruta de navegación:** Inventario → Productos → Buscar  
**Prioridad:** Alta
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Escanear/ingresar código.
2. Validar longitud/formato cuando aplique.
3. Buscar en catálogo local.
4. Mostrar ficha o ausencia.

**Criterios de aceptación (debe hacer)**
- **INV-02-CA01:** Al buscar un código presente en el catálogo local, se abre la ficha con ese mismo código e identificador de producto, sin crear otra ficha.
- **INV-02-CA02:** Si el código existe en el catálogo de la marca pero no tiene existencias en la sucursal activa, se muestra la ficha existente y la ausencia local de stock sin crear duplicados.
- **INV-02-CA03:** Búsqueda manual alternativa siempre disponible.

**Comportamientos prohibidos (no debe hacer)**
- **INV-02-NO01:** No asumir que GTIN contiene precio o nombre.
- **INV-02-NO02:** No duplicar producto existente.
- **INV-02-NO03:** No obligar a usar hardware físico.

**Ruta de interfaz actual:** `/app/:role/inventario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «asumir que GTIN contiene precio o nombre»; «duplicar producto existente». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D06, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### INV-03 — Registro asistido de producto nuevo

**Rol principal:** Inventario limitado  
**Participantes:** Admin. Sucursal; Admin. General; Propietario  
**Objetivo:** Encargado puede iniciar alta asistida con permiso específico. Datos externos son editables y requieren confirmación.<br>
**Precondiciones:** Código nuevo o producto sin GTIN.  
**Ruta de navegación:** Inventario → Agregar producto  
**Prioridad:** Alta
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Buscar en catálogo.
2. Consultar catálogo externo simulado o autocompletar.
3. Corregir nombre, marca y presentación.
4. Solicitar precio/costo mediante permiso correspondiente.
5. Guardar o solicitar aprobación.

**Criterios de aceptación (debe hacer)**
- **INV-03-CA01:** Encargado puede iniciar alta asistida con permiso específico.
- **INV-03-CA02:** Si la fuente simulada propone nombre, marca y presentación, los valores se muestran antes de guardar y el usuario debe confirmar o corregirlos; consultar la fuente no crea el producto.
- **INV-03-CA03:** No se crea duplicado por mismo identificador en el catálogo definido.
- **INV-03-CA04:** Precio solo lo modifica rol autorizado.

**Comportamientos prohibidos (no debe hacer)**
- **INV-03-NO01:** No otorgar al encargado control total de precios.
- **INV-03-NO02:** No atribuir información inventada al servicio GS1.
- **INV-03-NO03:** No impedir registro manual de artículo sin código.

**Ruta de interfaz actual:** `/app/:role/inventario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «otorgar al encargado control total de precios»; «atribuir información inventada al servicio GS1». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D06, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### INV-04 — Incorporar producto existente a otra sucursal

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal; Admin. General  
**Objetivo:** Se reutiliza ficha de producto. No se copia stock de sucursal anterior.<br>
**Precondiciones:** Producto ya existe en catálogo pero no en sucursal destino.  
**Ruta de navegación:** Inventario → Productos → Incorporar  
**Prioridad:** Alta
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Buscar producto global de ámbito permitido.
2. Elegir sucursal destino.
3. Configurar precio autorizado y stock mínimo.
4. Confirmar.

**Criterios de aceptación (debe hacer)**
- **INV-04-CA01:** Al incorporar a la sucursal B un producto ya existente en el catálogo de la marca, se conserva su ID de catálogo y se crea solo la relación de existencias locales.
- **INV-04-CA02:** No se copia stock de sucursal anterior.
- **INV-04-CA03:** La nueva sucursal empieza con cantidad correcta, normalmente cero hasta recepción.

**Comportamientos prohibidos (no debe hacer)**
- **INV-04-NO01:** No crear otra ficha global idéntica.
- **INV-04-NO02:** No transferir stock sin documento de movimiento.

**Ruta de interfaz actual:** `/app/:role/inventario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «crear otra ficha global idéntica»; «transferir stock sin documento de movimiento». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D06, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### INV-05 — Conteo físico sin diferencia

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal  
**Objetivo:** El conteo queda registrado con fecha, responsable y alcance. La cantidad disponible se conserva si coincide.<br>
**Precondiciones:** Existencias disponibles y permiso de conteo.  
**Ruta de navegación:** Inventario → Conteos  
**Prioridad:** Alta
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Seleccionar ubicación y productos.
2. Registrar conteo.
3. Comparar con sistema.
4. Confirmar sin ajuste.

**Criterios de aceptación (debe hacer)**
- **INV-05-CA01:** El conteo queda registrado con fecha, responsable y alcance.
- **INV-05-CA02:** La cantidad disponible se conserva si coincide.

**Comportamientos prohibidos (no debe hacer)**
- **INV-05-NO01:** No crear movimiento de ajuste artificial.
- **INV-05-NO02:** No alterar inventario de otra ubicación.

**Ruta de interfaz actual:** `/app/:role/inventario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «crear movimiento de ajuste artificial»; «alterar inventario de otra ubicación». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D03, D06, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### INV-06 — Diferencia de conteo y ajuste autorizado

**Rol principal:** Inventario  
**Participantes:** Supervisor según política; Admin. Sucursal  
**Objetivo:** Solicitud contiene producto, ubicación, antes/después, motivo y solicitante. Aprobación habilita únicamente ese ajuste.<br>
**Precondiciones:** Conteo no coincide con existencia.  
**Ruta de navegación:** Inventario → Conteo/Ajuste → Autorizaciones  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Registrar cantidad física y motivo.
2. Enviar solicitud cuando exceda permiso.
3. Responsable revisa.
4. Aprobar o rechazar.
5. Ejecutar ajuste una vez.

**Criterios de aceptación (debe hacer)**
- **INV-06-CA01:** Solicitud contiene producto, ubicación, antes/después, motivo y solicitante.
- **INV-06-CA02:** Una aprobación para producto P, sucursal S y cambio de 8 a 6 unidades permite ejecutar una vez ese cambio; otro producto, sucursal o cantidad requiere otra autorización.
- **INV-06-CA03:** Tras confirmar el ajuste autorizado, existe un único movimiento con ID, producto, sucursal, cantidad anterior, nueva cantidad, motivo, solicitante y aprobador.
- **INV-06-CA04:** Rechazo no altera existencias.

**Comportamientos prohibidos (no debe hacer)**
- **INV-06-NO01:** No usar una autorización de otro producto o sucursal.
- **INV-06-NO02:** No duplicar ajuste al reintentar.
- **INV-06-NO03:** No modificar stock durante solicitud pendiente.

**Ruta de interfaz actual:** `/app/:role/inventario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «usar una autorización de otro producto o sucursal»; «duplicar ajuste al reintentar». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D03, D06, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### INV-07 — Registrar merma por daño o pérdida

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal  
**Objetivo:** Se descuenta solo cantidad aprobada. Se registra tipo de merma, motivo y responsable.<br>
**Precondiciones:** Producto existente con stock.  
**Ruta de navegación:** Inventario → Mermas  
**Prioridad:** Alta
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Seleccionar producto/lote si aplica.
2. Indicar cantidad y motivo.
3. Solicitar aprobación si corresponde.
4. Confirmar.

**Criterios de aceptación (debe hacer)**
- **INV-07-CA01:** Se descuenta solo cantidad aprobada.
- **INV-07-CA02:** Se registra tipo de merma, motivo y responsable.
- **INV-07-CA03:** No afecta facturación ni ventas como si se hubiera vendido.

**Comportamientos prohibidos (no debe hacer)**
- **INV-07-NO01:** No generar venta fantasma.
- **INV-07-NO02:** No permitir stock negativo fuera de la política.
- **INV-07-NO03:** No perder historial de la merma.

**Ruta de interfaz actual:** `/app/:role/inventario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «generar venta fantasma»; «permitir stock negativo fuera de la política». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D03, D06, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### INV-08 — Registro y consulta de lote y vencimiento

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal  
**Objetivo:** Cada lote conserva cantidad y fecha independientes. El stock total equivale a suma de existencias de lotes y stock sin lote.<br>
**Precondiciones:** Recepción o ficha con lote y fecha de vencimiento.  
**Ruta de navegación:** Inventario → Recepciones / Lotes  
**Prioridad:** Alta
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Recibir varias cantidades de mismo producto con lotes diferentes.
2. Registrar fechas.
3. Consultar existencias por lote.
4. Revisar próximos vencimientos.

**Criterios de aceptación (debe hacer)**
- **INV-08-CA01:** Cada lote conserva cantidad y fecha independientes.
- **INV-08-CA02:** El stock total equivale a suma de existencias de lotes y stock sin lote.
- **INV-08-CA03:** Con fecha de vencimiento anterior a la fecha actual del sistema, el lote aparece vencido; con fecha posterior al umbral configurado, no aparece en la alerta de próximos vencimientos.
- **INV-08-CA04:** Antes de descontar unidades, la interfaz identifica el lote que se propone usar; si la regla de salida aún no está aprobada, el criterio queda pendiente de esa decisión y no se ejecuta una salida automática.

**Comportamientos prohibidos (no debe hacer)**
- **INV-08-NO01:** No guardar lotes exclusivamente como texto de bitácora.
- **INV-08-NO02:** No usar fecha fija para alertas.
- **INV-08-NO03:** No descontar doble un lote por venta.

**Ruta de interfaz actual:** `/app/:role/inventario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «guardar lotes exclusivamente como texto de bitácora»; «usar fecha fija para alertas». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D06, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### INV-09 — Alertas de stock bajo y vencimiento

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal; Admin. General  
**Objetivo:** Con mínimo `12`, stock `4` muestra alerta de reposición; al subir a `12`, la alerta desaparece sin recargar. La alerta indica producto, sucursal, stock `4`, mínimo `12` y vencimiento solo si se conoce una fecha; el umbral de «por vencer» se calcula desde la fecha actual.<br>
**Precondiciones:** Artículos con umbral y fecha.  
**Ruta de navegación:** Inventario → Alertas  
**Prioridad:** Alta
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Abrir panel.
2. Filtrar sucursal.
3. Revisar bajo mínimo y por vencer.
4. Abrir producto afectado.

**Criterios de aceptación (debe hacer)**
- **INV-09-CA01:** Con mínimo `12`, stock `4` muestra alerta de reposición; al subir a `12`, la alerta desaparece sin recargar.
- **INV-09-CA02:** La alerta indica producto, sucursal, stock `4`, mínimo `12` y vencimiento solo si se conoce una fecha; el umbral de «por vencer» se calcula desde la fecha actual.
- **INV-09-CA03:** Al abrir la alerta de La Reina desde otra sucursal, se cambia al contexto autorizado de La Reina y se muestra la ficha correspondiente.

**Comportamientos prohibidos (no debe hacer)**
- **INV-09-NO01:** No mostrar alerta de vencimiento vencida por fecha constante.
- **INV-09-NO02:** No mezclar alertas de otras marcas.

**Ruta de interfaz actual:** `/app/:role/inventario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «mostrar alerta de vencimiento vencida por fecha constante»; «mezclar alertas de otras marcas». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D02, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### INV-10 — Solicitar transferencia entre sucursales

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal; Admin. General  
**Objetivo:** Se verifica stock y ámbito en ambos extremos. Se crea transferencia en estado Solicitada/Pendiente.<br>
**Precondiciones:** Dos ubicaciones autorizadas; stock suficiente.  
**Ruta de navegación:** Inventario → Transferencias → Nueva  
**Prioridad:** Alta
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Seleccionar origen y destino.
2. Añadir productos y cantidades.
3. Revisar disponibilidad.
4. Solicitar autorización si corresponde.

**Criterios de aceptación (debe hacer)**
- **INV-10-CA01:** Se verifica stock y ámbito en ambos extremos.
- **INV-10-CA02:** Se crea transferencia en estado Solicitada/Pendiente.
- **INV-10-CA03:** Se identifican responsables y ubicaciones.

**Comportamientos prohibidos (no debe hacer)**
- **INV-10-NO01:** No disminuir stock antes de despacho aprobado.
- **INV-10-NO02:** No permitir destino no autorizado.
- **INV-10-NO03:** No modificar inmediatamente ambas existencias.

**Ruta de interfaz actual:** `/app/:role/inventario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «disminuir stock antes de despacho aprobado»; «permitir destino no autorizado». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D06, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### INV-11 — Despachar transferencia y mantener en tránsito

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal  
**Objetivo:** Se descuenta del disponible de origen solo lo despachado. Las unidades quedan identificadas en tránsito.<br>
**Precondiciones:** Transferencia aprobada con productos disponibles.  
**Ruta de navegación:** Transferencias → Detalle → Despachar  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Preparar unidades.
2. Confirmar cantidades efectivas.
3. Registrar despacho.
4. Consultar estado del pedido.

**Criterios de aceptación (debe hacer)**
- **INV-11-CA01:** Se descuenta del disponible de origen solo lo despachado.
- **INV-11-CA02:** Las unidades quedan identificadas en tránsito.
- **INV-11-CA03:** La transferencia no se considera recibida hasta confirmación.

**Comportamientos prohibidos (no debe hacer)**
- **INV-11-NO01:** No sumar simultáneamente en destino.
- **INV-11-NO02:** No duplicar descuento por clic repetido.
- **INV-11-NO03:** No perder relación con sucursal origen.

**Ruta de interfaz actual:** `/app/:role/inventario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «sumar simultáneamente en destino»; «duplicar descuento por clic repetido». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D06, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### INV-12 — Recibir transferencia parcial y conciliar diferencias

**Rol principal:** Inventario destino  
**Participantes:** Admin. Sucursal; Admin. General  
**Objetivo:** De un traslado aprobado por `10`, confirmar `6` aumenta destino en `6` y deja `4` en tránsito; no vuelve a descontar origen. La diferencia `4` conserva el ID del traslado, motivo y responsable hasta su resolución.<br>
**Precondiciones:** Transferencia en tránsito.  
**Ruta de navegación:** Transferencias → Pendientes → Recibir  
**Prioridad:** Crítica
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Abrir transferencia.
2. Contar lo efectivamente recibido.
3. Informar daño o faltante.
4. Confirmar recepción parcial o total.
5. Revisar historial.

**Criterios de aceptación (debe hacer)**
- **INV-12-CA01:** De un traslado aprobado por `10`, confirmar `6` aumenta destino en `6` y deja `4` en tránsito; no vuelve a descontar origen.
- **INV-12-CA02:** La diferencia `4` conserva el ID del traslado, motivo y responsable hasta su resolución.
- **INV-12-CA03:** El estado pasa de «En tránsito» a «Recepción parcial» con `4` pendientes; solo al confirmar el resto pasa a «Recibida».
- **INV-12-CA04:** Origen registra despacho `10` y destino recepción `6` + `4` bajo el mismo ID, sin crear unidades adicionales.

**Comportamientos prohibidos (no debe hacer)**
- **INV-12-NO01:** No aumentar stock antes de la recepción.
- **INV-12-NO02:** No ocultar pérdidas en tránsito.
- **INV-12-NO03:** No cerrar transferencia si faltan unidades sin resolución.

**Ruta de interfaz actual:** `/app/:role/inventario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «aumentar stock antes de la recepción»; «ocultar pérdidas en tránsito». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### E. Proveedores, compras y recepciones (8 viajes)
**Fuente de requisitos:** D06, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### COM-01 — Crear y editar proveedor

**Rol principal:** Admin. Sucursal  
**Participantes:** Admin. General; Propietario  
**Objetivo:** El proveedor queda disponible para órdenes del ámbito correcto. No se pierde historial si se desactiva.<br>
**Precondiciones:** Permiso de administración de proveedores.  
**Ruta de navegación:** Compras → Proveedores  
**Prioridad:** Alta
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Abrir listado.
2. Crear proveedor con datos mínimos.
3. Editar y desactivar ficha.
4. Consultar compras asociadas.

**Criterios de aceptación (debe hacer)**
- **COM-01-CA01:** El proveedor queda disponible para órdenes del ámbito correcto.
- **COM-01-CA02:** No se pierde historial si se desactiva.
- **COM-01-CA03:** Se detecta posible duplicación.

**Comportamientos prohibidos (no debe hacer)**
- **COM-01-NO01:** No limitar a tres nombres fijos.
- **COM-01-NO02:** No borrar órdenes históricas al desactivar proveedor.

**Ruta de interfaz actual:** `/app/:role/compras`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `03`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «limitar a tres nombres fijos»; «borrar órdenes históricas al desactivar proveedor». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### COM-02 — Generar propuesta de reposición desde mínimos

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal  
**Objetivo:** La sugerencia identifica su fórmula. No duplica cantidades ya encargadas.<br>
**Precondiciones:** Productos con stock bajo y pedidos existentes.  
**Ruta de navegación:** Inventario → Stock bajo → Preparar pedido  
**Prioridad:** Media
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Seleccionar productos sugeridos.
2. Calcular cantidades según stock, objetivo y pedidos pendientes.
3. Ajustar propuesta.
4. Elegir proveedor.
5. Enviar aprobación.

**Criterios de aceptación (debe hacer)**
- **COM-02-CA01:** Cada propuesta muestra stock disponible, mínimo, unidades ya pedidas y cantidad sugerida; cambiar cualquiera de esas entradas actualiza la propuesta antes de enviarla.
- **COM-02-CA02:** No duplica cantidades ya encargadas.
- **COM-02-CA03:** El usuario puede revisar y editar antes de enviar.

**Comportamientos prohibidos (no debe hacer)**
- **COM-02-NO01:** No emitir pedidos automáticamente a proveedores reales.
- **COM-02-NO02:** No proponer cantidades negativas.
- **COM-02-NO03:** No crear órdenes duplicadas por repetir.

**Ruta de interfaz actual:** `/app/:role/compras`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `03`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «emitir pedidos automáticamente a proveedores reales»; «proponer cantidades negativas». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D02–D03, D06, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### COM-03 — Crear orden de compra manual

**Rol principal:** Inventario permitido  
**Participantes:** Admin. Sucursal; Admin. General  
**Objetivo:** La orden tiene identificador, responsable y estado. Cada línea conserva producto, cantidad y costo esperado.<br>
**Precondiciones:** Proveedor registrado; sucursal autorizada.  
**Ruta de navegación:** Compras → Órdenes → Nueva  
**Prioridad:** Alta
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Elegir proveedor y sucursal.
2. Agregar líneas, cantidades y costos.
3. Validar totales.
4. Guardar como borrador o enviar solicitud.

**Criterios de aceptación (debe hacer)**
- **COM-03-CA01:** La orden tiene identificador, responsable y estado.
- **COM-03-CA02:** Cada línea conserva producto, cantidad y costo esperado.
- **COM-03-CA03:** Se puede editar antes de aprobación.

**Comportamientos prohibidos (no debe hacer)**
- **COM-03-NO01:** No aumentar stock por crear orden.
- **COM-03-NO02:** No generar egreso de caja por prometer compra.
- **COM-03-NO03:** No permitir productos de ámbito ajeno.

**Ruta de interfaz actual:** `/app/:role/compras`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `03`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «aumentar stock por crear orden»; «generar egreso de caja por prometer compra». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D03, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### COM-04 — Autorizar, rechazar o escalar compra

**Rol principal:** Admin. Sucursal  
**Participantes:** Admin. General; Propietario  
**Objetivo:** Una solicitud de la sucursal Providencia se ofrece solo al responsable asignado que tenga permiso sobre Providencia; otro rol o sucursal no ve «Aprobar». Rechazar la solicitud `R-01` conserva su cantidad y proveedor originales, añade motivo y decisor y no crea orden de compra.<br>
**Precondiciones:** Orden pendiente, política de límites.  
**Ruta de navegación:** Compras / Autorizaciones  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Responsable abre solicitud.
2. Revisa importe, proveedor y stock.
3. Aprueba, rechaza o escala.
4. Solicitante recibe estado.

**Criterios de aceptación (debe hacer)**
- **COM-04-CA01:** Una solicitud de la sucursal Providencia se ofrece solo al responsable asignado que tenga permiso sobre Providencia; otro rol o sucursal no ve «Aprobar».
- **COM-04-CA02:** Rechazar la solicitud `R-01` conserva su cantidad y proveedor originales, añade motivo y decisor y no crea orden de compra.
- **COM-04-CA03:** Aprobar `R-01` crea una sola orden con ID propio y referencia a `R-01`; repetir la acción no crea una segunda orden.

**Comportamientos prohibidos (no debe hacer)**
- **COM-04-NO01:** No aprobar compra fuera de marca/sucursal.
- **COM-04-NO02:** No usar aprobación para una nueva orden distinta.

**Ruta de interfaz actual:** `/app/:role/compras`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `03`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «aprobar compra fuera de marca/sucursal»; «usar aprobación para una nueva orden distinta». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D02–D03, D06, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### COM-05 — Registrar recepción completa

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal  
**Objetivo:** Se incrementa stock por cantidad realmente recibida. La orden refleja recibido/pendiente.<br>
**Precondiciones:** Orden aprobada/emitida, unidades entregadas.  
**Ruta de navegación:** Compras → Orden → Recibir  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Seleccionar orden.
2. Contar líneas y verificar productos.
3. Registrar lotes y vencimientos si aplica.
4. Confirmar recepción.

**Criterios de aceptación (debe hacer)**
- **COM-05-CA01:** Se incrementa stock por cantidad realmente recibida.
- **COM-05-CA02:** La orden refleja recibido/pendiente.
- **COM-05-CA03:** Registro de recepción incluye fecha y responsable.

**Comportamientos prohibidos (no debe hacer)**
- **COM-05-NO01:** No aumentar stock por crear la orden.
- **COM-05-NO02:** No agregar dos veces misma recepción.
- **COM-05-NO03:** No perder vínculo con proveedor.

**Ruta de interfaz actual:** `/app/:role/compras`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `03`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «aumentar stock por crear la orden»; «agregar dos veces misma recepción». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D03, D06, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### COM-06 — Registrar recepción parcial y diferencias

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal; Admin. General  
**Objetivo:** La orden conserva solicitado/recibido/pendiente por línea. Inventario aumenta solo cantidad aceptada.<br>
**Precondiciones:** Orden con productos faltantes o dañados.  
**Ruta de navegación:** Compras → Orden → Recepción parcial  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Indicar recibido por línea.
2. Registrar faltante, sobrante o daño.
3. Confirmar parte recibida.
4. Dejar pendiente saldo o abrir incidencia.

**Criterios de aceptación (debe hacer)**
- **COM-06-CA01:** La orden conserva solicitado/recibido/pendiente por línea.
- **COM-06-CA02:** Si se pidieron 10 y se aceptan 6, el stock aumenta en 6 y la orden conserva 4 pendientes; unidades dañadas no ingresan al stock vendible.
- **COM-06-CA03:** Diferencia queda ligada a orden y proveedor.
- **COM-06-CA04:** Un responsable puede revisar la incidencia.

**Comportamientos prohibidos (no debe hacer)**
- **COM-06-NO01:** No reemplazar diferencia por texto aislado en autorizaciones.
- **COM-06-NO02:** No declarar completada orden con pendientes no resueltos.

**Ruta de interfaz actual:** `/app/:role/compras`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `03`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «reemplazar diferencia por texto aislado en autorizaciones»; «declarar completada orden con pendientes no resueltos». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D03, D06, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### COM-07 — Seguimiento de orden y entrega atrasada

**Rol principal:** Admin. Sucursal  
**Participantes:** Admin. General; Inventario  
**Objetivo:** Las fechas esperadas se conservan. El indicador de atraso compara fecha real actual.<br>
**Precondiciones:** Órdenes con fecha prometida.  
**Ruta de navegación:** Compras → Seguimiento  
**Prioridad:** Media
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Consultar órdenes por estado y proveedor.
2. Filtrar atrasadas.
3. Abrir detalle y fechas.
4. Registrar entrega o reprogramación.

**Criterios de aceptación (debe hacer)**
- **COM-07-CA01:** Las fechas esperadas se conservan.
- **COM-07-CA02:** El indicador de atraso compara fecha real actual.
- **COM-07-CA03:** Se visualiza estado coherente de cada orden.

**Comportamientos prohibidos (no debe hacer)**
- **COM-07-NO01:** No marcar recibida orden sin mercadería.
- **COM-07-NO02:** No perder historia de reprogramaciones.

**Ruta de interfaz actual:** `/app/:role/compras`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `03`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «marcar recibida orden sin mercadería»; «perder historia de reprogramaciones». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D06, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### COM-08 — Repetir pedido anterior sin duplicar stock

**Rol principal:** Admin. Sucursal  
**Participantes:** Inventario  
**Objetivo:** Se genera una nueva orden con ID distinto. Se respetan permisos actuales y proveedor vigente.<br>
**Precondiciones:** Orden histórica disponible.  
**Ruta de navegación:** Compras → Historial → Repetir  
**Prioridad:** Media
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Abrir orden anterior.
2. Elegir repetir.
3. Ajustar cantidades/precios.
4. Guardar nueva propuesta.

**Criterios de aceptación (debe hacer)**
- **COM-08-CA01:** Se genera una nueva orden con ID distinto.
- **COM-08-CA02:** Se respetan permisos actuales y proveedor vigente.
- **COM-08-CA03:** Se advierte si producto está inactivo.

**Comportamientos prohibidos (no debe hacer)**
- **COM-08-NO01:** No reutilizar estado Recibida de orden anterior.
- **COM-08-NO02:** No modificar la orden histórica.
- **COM-08-NO03:** No sumar inventario por copiar.

**Ruta de interfaz actual:** `/app/:role/compras`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `03`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «reutilizar estado Recibida de orden anterior»; «modificar la orden histórica». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### F. Punto de venta y pagos (11 viajes)
**Fuente de requisitos:** I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### POS-01 — Iniciar venta en caja autorizada

**Rol principal:** Cajero  
**Participantes:** Supervisor autorizado  
**Objetivo:** POS se abre directamente para cajero. Se identifica caja, turno y sucursal.<br>
**Precondiciones:** Sucursal/terminal/turno asignados.  
**Ruta de navegación:** /app/cashier/pos  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Entrar al POS.
2. Comprobar caja abierta.
3. Iniciar carrito.
4. Revisar productos.

**Criterios de aceptación (debe hacer)**
- **POS-01-CA01:** POS se abre directamente para cajero.
- **POS-01-CA02:** Se identifica caja, turno y sucursal.
- **POS-01-CA03:** Se impide confirmar venta cuando caja exigida no está abierta.

**Comportamientos prohibidos (no debe hacer)**
- **POS-01-NO01:** No requerir seleccionar marca corporativa.
- **POS-01-NO02:** No permitir venta en caja o turno ajeno.

**Ruta de interfaz actual:** `/app/:role/pos` y `/app/:role/ventas`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «requerir seleccionar marca corporativa»; «permitir venta en caja o turno ajeno». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D01, D05, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### POS-02 — Añadir productos y validar stock/precio

**Rol principal:** Cajero  
**Participantes:** Ninguno adicional  
**Objetivo:** La búsqueda admite código y nombre. Precio corresponde a sucursal activa.<br>
**Precondiciones:** Carrito activo, productos con existencias.  
**Ruta de navegación:** POS → Buscar/escaneo → Carrito  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Buscar producto.
2. Agregar unidades.
3. Modificar cantidad.
4. Quitar línea.
5. Revisar total.

**Criterios de aceptación (debe hacer)**
- **POS-02-CA01:** La búsqueda admite código y nombre.
- **POS-02-CA02:** Precio corresponde a sucursal activa.
- **POS-02-CA03:** Al cambiar cantidad o descuento, el total visible se recalcula desde los importes de las líneas y muestra por separado cualquier impuesto simulado configurado; no se confirma con un total anterior.
- **POS-02-CA04:** Stock insuficiente muestra acción clara.

**Comportamientos prohibidos (no debe hacer)**
- **POS-02-NO01:** No modificar precios sin autorización.
- **POS-02-NO02:** No permitir productos no habilitados.
- **POS-02-NO03:** No descontar stock por añadir al carrito.

**Ruta de interfaz actual:** `/app/:role/pos` y `/app/:role/ventas`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «modificar precios sin autorización»; «permitir productos no habilitados». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D05, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### POS-03 — Venta en efectivo y cálculo de vuelto

**Rol principal:** Cajero  
**Participantes:** Ninguno adicional  
**Objetivo:** La venta se registra una sola vez. Stock disminuye por cantidades vendidas.<br>
**Precondiciones:** Carrito válido y caja abierta.  
**Ruta de navegación:** POS → Cobrar → Efectivo  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Elegir efectivo.
2. Ingresar recibido.
3. Validar monto suficiente.
4. Confirmar venta.
5. Revisar vuelto y comprobante.

**Criterios de aceptación (debe hacer)**
- **POS-03-CA01:** Confirmar dos veces la misma operación produce un solo ID de venta, un cobro y un descuento de stock por cada línea vendida.
- **POS-03-CA02:** Stock disminuye por cantidades vendidas.
- **POS-03-CA03:** Movimiento de efectivo pertenece a turno y caja.
- **POS-03-CA04:** Vuelto correcto y cobro separado del total de venta.

**Comportamientos prohibidos (no debe hacer)**
- **POS-03-NO01:** No descontar stock al cancelar.
- **POS-03-NO02:** No aceptar efectivo insuficiente sin tratarlo como pago parcial previsto.
- **POS-03-NO03:** No duplicar venta al pulsar confirmar dos veces.

**Ruta de interfaz actual:** `/app/:role/pos` y `/app/:role/ventas`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «descontar stock al cancelar»; «aceptar efectivo insuficiente sin tratarlo como pago parcial previsto». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D05, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### POS-04 — Pago con tarjeta aprobado o rechazado

**Rol principal:** Cajero  
**Participantes:** Ninguno adicional  
**Objetivo:** Rechazo no registra cobro confirmado. Se conserva carrito para alternativa de pago.<br>
**Precondiciones:** Venta preparada; respuesta simulada de terminal.  
**Ruta de navegación:** POS → Cobrar → Tarjeta  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Elegir tarjeta.
2. Simular aprobación/rechazo.
3. Revisar estado.
4. Confirmar o reintentar.

**Criterios de aceptación (debe hacer)**
- **POS-04-CA01:** Si la terminal simulada rechaza la tarjeta, el intento queda rechazado, el cobro confirmado permanece en cero y la venta no pasa a pagada.
- **POS-04-CA02:** Se conserva carrito para alternativa de pago.
- **POS-04-CA03:** Una aprobación vincula transacción de pago a venta.
- **POS-04-CA04:** No se registra efectivo por pago tarjeta.

**Comportamientos prohibidos (no debe hacer)**
- **POS-04-NO01:** No marcar pagado mientras está pendiente.
- **POS-04-NO02:** No imprimir comprobante tributario como emitido sin confirmación.
- **POS-04-NO03:** No duplicar ventas por reintentos.

**Ruta de interfaz actual:** `/app/:role/pos` y `/app/:role/ventas`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «marcar pagado mientras está pendiente»; «imprimir comprobante tributario como emitido sin confirmación». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D04–D05, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### POS-05 — Pago mixto o transferencia

**Rol principal:** Cajero  
**Participantes:** Supervisor si excede permiso  
**Objetivo:** Cada componente se registra con su estado. La suma confirmada cubre el importe requerido.<br>
**Precondiciones:** Venta con más de un componente de pago.  
**Ruta de navegación:** POS → Cobrar → Mixto/Transferencia  
**Prioridad:** Alta
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Elegir combinación.
2. Registrar importes por medio.
3. Verificar suma y confirmación.
4. Finalizar.

**Criterios de aceptación (debe hacer)**
- **POS-05-CA01:** Cada componente se registra con su estado.
- **POS-05-CA02:** La suma confirmada cubre el importe requerido.
- **POS-05-CA03:** Caja refleja solo efectivo recibido.
- **POS-05-CA04:** Transferencia se valida por procedimiento simulado explícito.

**Comportamientos prohibidos (no debe hacer)**
- **POS-05-NO01:** No aceptar sumas incongruentes.
- **POS-05-NO02:** No tratar transferencia pendiente como acreditada.
- **POS-05-NO03:** No contabilizar cobro dos veces.

**Ruta de interfaz actual:** `/app/:role/pos` y `/app/:role/ventas`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «aceptar sumas incongruentes»; «tratar transferencia pendiente como acreditada». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D05, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### POS-06 — Descuento autorizado vinculado al carrito

**Rol principal:** Cajero  
**Participantes:** Supervisor; Admin. Sucursal  
**Objetivo:** La aprobación se vincula a una venta/carrito identificable. El descuento se aplica una vez y registra responsable.<br>
**Precondiciones:** Venta sin confirmar y descuento sujeto a política.  
**Ruta de navegación:** POS → Descuento → Autorizaciones  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Solicitar descuento concreto.
2. Enviar monto, cliente, carrito y solicitante.
3. Supervisor revisa y aprueba/rechaza.
4. Aplicar sobre operación original.

**Criterios de aceptación (debe hacer)**
- **POS-06-CA01:** La aprobación se vincula a una venta/carrito identificable.
- **POS-06-CA02:** El descuento se aplica una vez y registra responsable.
- **POS-06-CA03:** Rechazo mantiene precio original.
- **POS-06-CA04:** Al cambiar productos, cantidades o total del carrito aprobado, la aprobación anterior deja de habilitar la confirmación hasta que se vuelva a evaluar la operación; la política exacta de reenvío queda pendiente.

**Comportamientos prohibidos (no debe hacer)**
- **POS-06-NO01:** No reutilizar aprobación para otra venta o cliente.
- **POS-06-NO02:** No permitir descuento fuera de límite.
- **POS-06-NO03:** No autorizar solo por tener rol superior sin ámbito.

**Ruta de interfaz actual:** `/app/:role/pos` y `/app/:role/ventas`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «reutilizar aprobación para otra venta o cliente»; «permitir descuento fuera de límite». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D04–D05, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### POS-07 — Venta a fiado con autorización

**Rol principal:** Cajero  
**Participantes:** Supervisor; Admin. Sucursal  
**Objetivo:** La venta registra crédito, no ingreso de efectivo. Se genera cargo en libro del cliente.<br>
**Precondiciones:** Cliente identificado; crédito configurado.  
**Ruta de navegación:** POS → Cobrar → Fiado  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Seleccionar cliente.
2. Revisar deuda/límite.
3. Solicitar aprobación si supera umbral.
4. Confirmar venta a crédito.
5. Consultar deuda.

**Criterios de aceptación (debe hacer)**
- **POS-07-CA01:** La venta registra crédito, no ingreso de efectivo.
- **POS-07-CA02:** Se genera cargo en libro del cliente.
- **POS-07-CA03:** Solo el cliente autorizado queda deudor.
- **POS-07-CA04:** La aprobación corresponde a la venta y monto específicos.

**Comportamientos prohibidos (no debe hacer)**
- **POS-07-NO01:** No sumar fiado a efectivo cobrado.
- **POS-07-NO02:** No dejar deuda sin cliente.
- **POS-07-NO03:** No reutilizar autorización de crédito para otra compra.

**Ruta de interfaz actual:** `/app/:role/pos` y `/app/:role/ventas`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «sumar fiado a efectivo cobrado»; «dejar deuda sin cliente». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D05, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### POS-08 — Venta con producto sin stock

**Rol principal:** Cajero  
**Participantes:** Admin. Sucursal  
**Objetivo:** Se muestra stock disponible y explicación. No se confirma venta que viola la política vigente.<br>
**Precondiciones:** Carrito solicita más que disponible.  
**Ruta de navegación:** POS → Carrito  
**Prioridad:** Alta
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Agregar cantidad superior al stock.
2. Revisar mensaje.
3. Ajustar cantidades o solicitar procedimiento excepcional.
4. Continuar.

**Criterios de aceptación (debe hacer)**
- **POS-08-CA01:** Se muestra stock disponible y explicación.
- **POS-08-CA02:** No se confirma venta que viola la política vigente.
- **POS-08-CA03:** El usuario puede corregir carrito sin empezar de cero.

**Comportamientos prohibidos (no debe hacer)**
- **POS-08-NO01:** No crear stock negativo sin política y aprobación explícitas.
- **POS-08-NO02:** No ocultar error con mensaje genérico.

**Ruta de interfaz actual:** `/app/:role/pos` y `/app/:role/ventas`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «crear stock negativo sin política y aprobación explícitas»; «ocultar error con mensaje genérico». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D05, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### POS-09 — Cancelar venta pendiente o abandonar carrito

**Rol principal:** Cajero  
**Participantes:** Ninguno adicional  
**Objetivo:** La venta cancelada antes de confirmar no crea movimiento de inventario ni caja. Se advierte de cambios no guardados.<br>
**Precondiciones:** Carrito modificado, cobro no confirmado.  
**Ruta de navegación:** POS → Cancelar / Cambiar contexto  
**Prioridad:** Alta
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Añadir artículos.
2. Intentar salir o cancelar.
3. Elegir conservar o descartar según política.
4. Confirmar.

**Criterios de aceptación (debe hacer)**
- **POS-09-CA01:** La venta cancelada antes de confirmar no crea movimiento de inventario ni caja.
- **POS-09-CA02:** Se advierte de cambios no guardados.
- **POS-09-CA03:** Se puede seguir atendiendo sin datos residuales.

**Comportamientos prohibidos (no debe hacer)**
- **POS-09-NO01:** No registrar como anulación de venta inexistente.
- **POS-09-NO02:** No emitir documentos ni fiados por carrito descartado.

**Ruta de interfaz actual:** `/app/:role/pos` y `/app/:role/ventas`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «registrar como anulación de venta inexistente»; «emitir documentos ni fiados por carrito descartado». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### POS-10 — Estados independientes de venta, cobro y documento

**Rol principal:** Cajero  
**Participantes:** Supervisor; Admin. Sucursal  
**Objetivo:** Se distinguen estado comercial, estado de pago y estado documental. Una falla documental no implica automáticamente ausencia de pago.<br>
**Precondiciones:** Operación con pago y tributación simulados.  
**Ruta de navegación:** POS → Venta → Detalle  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Completar venta.
2. Registrar resultado del medio de pago.
3. Simular documento emitido, pendiente o fallido.
4. Consultar detalle/historial.

**Criterios de aceptación (debe hacer)**
- **POS-10-CA01:** Se distinguen estado comercial, estado de pago y estado documental.
- **POS-10-CA02:** Una falla documental no implica automáticamente ausencia de pago.
- **POS-10-CA03:** El usuario identifica siguiente acción de reconciliación.
- **POS-10-CA04:** El documento se asocia a contribuyente de sucursal.

**Comportamientos prohibidos (no debe hacer)**
- **POS-10-NO01:** No informar documento real emitido si solo es simulación.
- **POS-10-NO02:** No repetir cobro por error de documento.
- **POS-10-NO03:** No confundir pago rechazado con venta pagada.

**Ruta de interfaz actual:** `/app/:role/pos` y `/app/:role/ventas`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «informar documento real emitido si solo es simulación»; «repetir cobro por error de documento». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D04–D05, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### POS-11 — Consulta de historial y detalle de venta

**Rol principal:** Cajero limitado  
**Participantes:** Supervisor; Administradores  
**Objetivo:** El detalle refleja operación real simulada registrada. Filtros afectan resultados.<br>
**Precondiciones:** Ventas históricas con fecha, actor y sucursal.  
**Ruta de navegación:** Ventas → Historial → Detalle  
**Prioridad:** Alta
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Filtrar período/estado.
2. Abrir venta.
3. Revisar líneas, pagos, cliente y comprobante.
4. Identificar acciones autorizadas.

**Criterios de aceptación (debe hacer)**
- **POS-11-CA01:** El detalle refleja operación real simulada registrada.
- **POS-11-CA02:** Filtros afectan resultados.
- **POS-11-CA03:** Existen referencias a devoluciones/anulaciones relacionadas.

**Comportamientos prohibidos (no debe hacer)**
- **POS-11-NO01:** No mostrar otras sucursales sin autorización.
- **POS-11-NO02:** No cambiar estados al consultar.
- **POS-11-NO03:** No inventar comprobantes inexistentes.

**Ruta de interfaz actual:** `/app/:role/pos` y `/app/:role/ventas`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «mostrar otras sucursales sin autorización»; «cambiar estados al consultar». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### G. Devoluciones y anulaciones (5 viajes)
**Fuente de requisitos:** I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### DEV-01 — Solicitud de devolución de venta existente

**Rol principal:** Cajero  
**Participantes:** Supervisor  
**Objetivo:** Solicitud conserva venta, líneas, monto y solicitante. Se identifica responsable autorizado.<br>
**Precondiciones:** Venta histórica identificable.  
**Ruta de navegación:** Ventas → Detalle → Solicitar devolución  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Buscar venta original.
2. Seleccionar artículos/unidades y motivo.
3. Verificar estado y política.
4. Enviar solicitud.

**Criterios de aceptación (debe hacer)**
- **DEV-01-CA01:** Solicitud conserva venta, líneas, monto y solicitante.
- **DEV-01-CA02:** Se identifica responsable autorizado.
- **DEV-01-CA03:** Venta original permanece intacta hasta resolución.

**Comportamientos prohibidos (no debe hacer)**
- **DEV-01-NO01:** No permitir devolución sin referencia verificable.
- **DEV-01-NO02:** No restaurar stock mientras está pendiente.

**Ruta de interfaz actual:** `/app/:role/ventas` → `/app/:role/autorizaciones`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «permitir devolución sin referencia verificable»; «restaurar stock mientras está pendiente». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D05, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### DEV-02 — Aprobar, rechazar o escalar devolución

**Rol principal:** Supervisor  
**Participantes:** Admin. Sucursal; Admin. General  
**Objetivo:** La decisión registra usuario, fecha y alcance. Una aprobación no se reutiliza.<br>
**Precondiciones:** Solicitud pendiente vinculada a una venta.  
**Ruta de navegación:** Autorizaciones → Solicitud  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Abrir solicitud.
2. Revisar venta y política.
3. Aprobar/rechazar/escalar con motivo.
4. Notificar solicitante.

**Criterios de aceptación (debe hacer)**
- **DEV-02-CA01:** La decisión registra usuario, fecha y alcance.
- **DEV-02-CA02:** Una aprobación no se reutiliza.
- **DEV-02-CA03:** Rechazo no altera caja ni inventario.

**Comportamientos prohibidos (no debe hacer)**
- **DEV-02-NO01:** No permitir aprobar fuera de caja/sucursal autorizada.
- **DEV-02-NO02:** No aprobar retroactivamente sin registro.

**Ruta de interfaz actual:** `/app/:role/ventas` → `/app/:role/autorizaciones`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «permitir aprobar fuera de caja/sucursal autorizada»; «aprobar retroactivamente sin registro». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D03–D05, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### DEV-03 — Devolución total

**Rol principal:** Cajero autorizado  
**Participantes:** Supervisor  
**Objetivo:** Al confirmar una devolución total de dos unidades, el reintegro registra el importe de ambas una sola vez; solo las unidades marcadas aptas vuelven al stock vendible. La venta original conserva historial y queda relacionada.<br>
**Precondiciones:** Venta pagada y devolución aprobada.  
**Ruta de navegación:** Ventas → Devolución → Ejecutar  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Elegir devolución de todas las unidades válidas.
2. Revisar medio de reintegro.
3. Clasificar devolución a stock/merma.
4. Confirmar y consultar resultado.

**Criterios de aceptación (debe hacer)**
- **DEV-03-CA01:** Al confirmar una devolución total de dos unidades, el reintegro registra el importe de ambas una sola vez; solo las unidades marcadas aptas vuelven al stock vendible.
- **DEV-03-CA02:** La venta original conserva historial y queda relacionada.
- **DEV-03-CA03:** Se actualizan reportes netos sin borrar el original.
- **DEV-03-CA04:** Tratamiento tributario se muestra como simulado.

**Comportamientos prohibidos (no debe hacer)**
- **DEV-03-NO01:** No registrar devolución como anulación.
- **DEV-03-NO02:** No reintegrar más que lo efectivamente cobrado.
- **DEV-03-NO03:** No restituir artículos dañados como disponibles.

**Ruta de interfaz actual:** `/app/:role/ventas` → `/app/:role/autorizaciones`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «registrar devolución como anulación»; «reintegrar más que lo efectivamente cobrado». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### DEV-04 — Devolución parcial

**Rol principal:** Cajero  
**Participantes:** Supervisor  
**Objetivo:** Solo disminuyen cantidades elegidas. Se registra reintegro parcial y ajuste de inventario correspondiente.<br>
**Precondiciones:** Venta con varias unidades o productos.  
**Ruta de navegación:** Ventas → Devolución → Parcial  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Seleccionar solo líneas/cantidades.
2. Calcular importe proporcional según regla.
3. Autorizar y confirmar.
4. Revisar saldo no devuelto.

**Criterios de aceptación (debe hacer)**
- **DEV-04-CA01:** Si la venta original contiene dos unidades y se devuelve una, el saldo devolvible queda en una; el estado e importe de la otra unidad permanecen asociados a la venta.
- **DEV-04-CA02:** Se registra reintegro parcial y ajuste de inventario correspondiente.
- **DEV-04-CA03:** Otra devolución no puede exceder cantidad original restante.

**Comportamientos prohibidos (no debe hacer)**
- **DEV-04-NO01:** No devolver más unidades de las vendidas.
- **DEV-04-NO02:** No tratar devolución parcial como total.
- **DEV-04-NO03:** No duplicar devolución por doble clic.

**Ruta de interfaz actual:** `/app/:role/ventas` → `/app/:role/autorizaciones`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «devolver más unidades de las vendidas»; «tratar devolución parcial como total». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D05, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### DEV-05 — Anulación diferenciada de devolución

**Rol principal:** Supervisor  
**Participantes:** Admin. Sucursal; Propietario  
**Objetivo:** La anulación tiene tipo y registro propio. Se especifica si es previa/posterior a pago y tratamiento aplicable.<br>
**Precondiciones:** Venta elegible para anulación según regla.  
**Ruta de navegación:** Ventas → Detalle → Anular  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Consultar venta y ventana de anulación.
2. Solicitar aprobación.
3. Confirmar impacto comercial, pagos, inventario y documento.
4. Revisar estado.

**Criterios de aceptación (debe hacer)**
- **DEV-05-CA01:** La anulación tiene tipo y registro propio.
- **DEV-05-CA02:** Se especifica si es previa/posterior a pago y tratamiento aplicable.
- **DEV-05-CA03:** No reutiliza la lógica de devolución sin criterio explícito.

**Comportamientos prohibidos (no debe hacer)**
- **DEV-05-NO01:** No marcar todas las anulaciones como Devuelta.
- **DEV-05-NO02:** No borrar venta histórica.
- **DEV-05-NO03:** No modificar registro tributario como si pudiera cancelarse arbitrariamente.

**Ruta de interfaz actual:** `/app/:role/ventas` → `/app/:role/autorizaciones`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «marcar todas las anulaciones como Devuelta»; «borrar venta histórica». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### H. Caja, turnos y movimientos financieros (7 viajes)
**Fuente de requisitos:** D04, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### CAJ-01 — Apertura de caja con fondo inicial

**Rol principal:** Cajero autorizado  
**Participantes:** Supervisor; Admin. Sucursal  
**Objetivo:** Se crea turno con identificador propio. Se impide segunda apertura simultánea incompatible.<br>
**Precondiciones:** Caja asignada cerrada.  
**Ruta de navegación:** Caja y Turnos → Abrir  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Seleccionar caja asignada.
2. Ingresar fondo inicial.
3. Registrar responsable/hora.
4. Confirmar apertura.

**Criterios de aceptación (debe hacer)**
- **CAJ-01-CA01:** Se crea turno con identificador propio.
- **CAJ-01-CA02:** Se impide segunda apertura simultánea incompatible.
- **CAJ-01-CA03:** Se muestra estado abierto al POS.

**Comportamientos prohibidos (no debe hacer)**
- **CAJ-01-NO01:** No asociar movimientos de otro turno.
- **CAJ-01-NO02:** No permitir caja ajena.

**Ruta de interfaz actual:** `/app/:role/caja`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «asociar movimientos de otro turno»; «permitir caja ajena». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D01, D04, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### CAJ-02 — Registrar ingreso o retiro de efectivo

**Rol principal:** Cajero limitado  
**Participantes:** Supervisor; Admin. Sucursal  
**Objetivo:** Se registra monto, tipo, hora, caja y turno. El saldo esperado se recalcula.<br>
**Precondiciones:** Caja abierta, turno en curso.  
**Ruta de navegación:** Caja → Movimientos → Nuevo  
**Prioridad:** Alta
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Elegir tipo de movimiento.
2. Registrar monto, motivo y actor.
3. Solicitar aprobación si procede.
4. Guardar.

**Criterios de aceptación (debe hacer)**
- **CAJ-02-CA01:** Se registra monto, tipo, hora, caja y turno.
- **CAJ-02-CA02:** Con saldo esperado de $20.000, registrar un ingreso efectivo de $5.000 lo deja en $25.000; registrar después un retiro de $3.000 lo deja en $22.000, conservando ambos movimientos.
- **CAJ-02-CA03:** El historial permite consultar movimiento.

**Comportamientos prohibidos (no debe hacer)**
- **CAJ-02-NO01:** No tratar retiro como venta.
- **CAJ-02-NO02:** No permitir números negativos o sin motivo cuando aplica.
- **CAJ-02-NO03:** No mover dinero entre cajas implícitamente.

**Ruta de interfaz actual:** `/app/:role/caja`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «tratar retiro como venta»; «permitir números negativos o sin motivo cuando aplica». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### CAJ-03 — Clasificar gasto operativo y retiro personal

**Rol principal:** Propietario  
**Participantes:** Admin. Sucursal delegado; Supervisor  
**Objetivo:** Se distingue gasto de retiro personal. Ambos afectan efectivo si salen de caja.<br>
**Precondiciones:** Caja o registro financiero habilitado.  
**Ruta de navegación:** Caja → Egresos  
**Prioridad:** Alta
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Elegir gasto operativo o retiro del propietario.
2. Indicar monto, fecha y descripción.
3. Confirmar.
4. Revisar reportes.

**Criterios de aceptación (debe hacer)**
- **CAJ-03-CA01:** Se distingue gasto de retiro personal.
- **CAJ-03-CA02:** Ambos afectan efectivo si salen de caja.
- **CAJ-03-CA03:** El retiro personal no reduce utilidad como gasto operativo.
- **CAJ-03-CA04:** El gasto aparece en resumen de egresos.

**Comportamientos prohibidos (no debe hacer)**
- **CAJ-03-NO01:** No mezclar gasto con compra de inventario sin vínculo.
- **CAJ-03-NO02:** No presentar caja como contabilidad formal completa.

**Ruta de interfaz actual:** `/app/:role/caja`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «mezclar gasto con compra de inventario sin vínculo»; «presentar caja como contabilidad formal completa». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### CAJ-04 — Cierre de turno sin descuadre

**Rol principal:** Cajero  
**Participantes:** Supervisor  
**Objetivo:** Turno pasa a Cerrado con sello de fecha y responsable. Historial anterior se conserva.<br>
**Precondiciones:** Caja con turno abierto y movimientos.  
**Ruta de navegación:** Caja → Cerrar / Arqueo  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Contar efectivo.
2. Comparar con esperado.
3. Confirmar cierre.
4. Consultar resumen.

**Criterios de aceptación (debe hacer)**
- **CAJ-04-CA01:** Turno pasa a Cerrado con sello de fecha y responsable.
- **CAJ-04-CA02:** Historial anterior se conserva.
- **CAJ-04-CA03:** Se registra saldo esperado y contado.

**Comportamientos prohibidos (no debe hacer)**
- **CAJ-04-NO01:** No borrar movimientos al abrir turno siguiente.
- **CAJ-04-NO02:** No cerrar sin arqueo cuando es obligatorio.

**Ruta de interfaz actual:** `/app/:role/caja`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «borrar movimientos al abrir turno siguiente»; «cerrar sin arqueo cuando es obligatorio». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D04–D05, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### CAJ-05 — Cierre con diferencia de caja

**Rol principal:** Cajero  
**Participantes:** Supervisor; Admin. Sucursal  
**Objetivo:** Diferencia queda asociada a turno y usuario. No se oculta en reportes.<br>
**Precondiciones:** Arqueo contado diferente del esperado.  
**Ruta de navegación:** Caja → Arqueo → Incidencia  
**Prioridad:** Alta
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Registrar efectivo contado.
2. Ver diferencia.
3. Notificar supervisor.
4. Registrar motivo y resolución.
5. Cerrar o dejar pendiente.

**Criterios de aceptación (debe hacer)**
- **CAJ-05-CA01:** Diferencia queda asociada a turno y usuario.
- **CAJ-05-CA02:** No se oculta en reportes.
- **CAJ-05-CA03:** Se distingue cierre con observación de cierre normal.

**Comportamientos prohibidos (no debe hacer)**
- **CAJ-05-NO01:** No alterar histórico para forzar cuadratura.
- **CAJ-05-NO02:** No borrar evidencia al reabrir caja.

**Ruta de interfaz actual:** `/app/:role/caja`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «alterar histórico para forzar cuadratura»; «borrar evidencia al reabrir caja». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D03–D05, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### CAJ-06 — Consultar historial de múltiples turnos

**Rol principal:** Supervisor  
**Participantes:** Admin. Sucursal; Propietario  
**Objetivo:** Después de cerrar turnos `T1` y `T2` y abrir `T3`, se pueden consultar los tres durante la sesión; `T1` conserva su fondo, movimientos, arqueo y diferencia. Filtrar por `T1` muestra solo sus movimientos y su efectivo esperado calculado; cambiar a `T2` no altera el total de `T1`.<br>
**Precondiciones:** Dos turnos cerrados y uno abierto.  
**Ruta de navegación:** Caja → Historial  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Abrir historial.
2. Filtrar caja, período y responsable.
3. Consultar movimientos de turno antiguo.
4. Comparar cierres.

**Criterios de aceptación (debe hacer)**
- **CAJ-06-CA01:** Después de cerrar turnos `T1` y `T2` y abrir `T3`, se pueden consultar los tres durante la sesión; `T1` conserva su fondo, movimientos, arqueo y diferencia.
- **CAJ-06-CA02:** Filtrar por `T1` muestra solo sus movimientos y su efectivo esperado calculado; cambiar a `T2` no altera el total de `T1`.
- **CAJ-06-CA03:** Cada movimiento muestra ID de turno y sucursal/caja; ninguna venta de otra sucursal aparece en `T1`.

**Comportamientos prohibidos (no debe hacer)**
- **CAJ-06-NO01:** No reemplazar movimientos antiguos al crear turno nuevo.
- **CAJ-06-NO02:** No mezclar cajas de otras sucursales.

**Ruta de interfaz actual:** `/app/:role/caja`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «reemplazar movimientos antiguos al crear turno nuevo»; «mezclar cajas de otras sucursales». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D04, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### CAJ-07 — Supervisor gestiona múltiples cajas asignadas

**Rol principal:** Supervisor  
**Participantes:** Admin. Sucursal  
**Objetivo:** Los límites de cada caja se respetan. Los resultados son por caja y turno.<br>
**Precondiciones:** Sucursal con dos cajas simuladas y supervisor con ámbito definido.  
**Ruta de navegación:** Caja → Selector de caja  
**Prioridad:** Alta
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Consultar cajas abiertas.
2. Seleccionar caja autorizada.
3. Revisar turnos.
4. Resolver incidencia permitida.

**Criterios de aceptación (debe hacer)**
- **CAJ-07-CA01:** Los límites de cada caja se respetan.
- **CAJ-07-CA02:** Los resultados son por caja y turno.
- **CAJ-07-CA03:** Acciones registran actor supervisor.

**Comportamientos prohibidos (no debe hacer)**
- **CAJ-07-NO01:** No utilizar Caja 01 como única caja obligatoria para todos.
- **CAJ-07-NO02:** No permitir autorizaciones de caja no asignada.

**Ruta de interfaz actual:** `/app/:role/caja`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «utilizar Caja 01 como única caja obligatoria para todos»; «permitir autorizaciones de caja no asignada». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### I. Clientes, fiados y abonos (6 viajes)
**Fuente de requisitos:** D04, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### FIA-01 — Crear y consultar ficha de cliente

**Rol principal:** Cajero limitado  
**Participantes:** Admin. Sucursal; Propietario  
**Objetivo:** No se crean duplicados evidentes. Se muestra saldo actual y su origen.<br>
**Precondiciones:** Permiso sobre clientes.  
**Ruta de navegación:** Clientes y Fiados → Clientes  
**Prioridad:** Alta
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Buscar cliente.
2. Crear ficha autorizada.
3. Revisar identificación y contacto mínimos.
4. Consultar movimientos.

**Criterios de aceptación (debe hacer)**
- **FIA-01-CA01:** No se crean duplicados evidentes.
- **FIA-01-CA02:** Se muestra saldo actual y su origen.
- **FIA-01-CA03:** Los datos personales se presentan solo a roles autorizados.

**Comportamientos prohibidos (no debe hacer)**
- **FIA-01-NO01:** No exigir datos innecesarios.
- **FIA-01-NO02:** No exponer clientes de otras organizaciones.
- **FIA-01-NO03:** No enviar mensajes reales sin consentimiento.

**Ruta de interfaz actual:** `/app/:role/clientes` y `/app/:role/pos`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `03`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «exigir datos innecesarios»; «exponer clientes de otras organizaciones». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D03, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### FIA-02 — Registrar cargo por venta a fiado

**Rol principal:** Cajero  
**Participantes:** Supervisor  
**Objetivo:** El libro registra cargo con fecha, venta, monto y actor. El saldo se calcula desde cargos menos abonos.<br>
**Precondiciones:** Cliente y venta autorizados.  
**Ruta de navegación:** POS → Fiado → Cliente  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Seleccionar cliente.
2. Revisar línea de crédito.
3. Confirmar venta a crédito.
4. Abrir historial del cliente.

**Criterios de aceptación (debe hacer)**
- **FIA-02-CA01:** El libro registra cargo con fecha, venta, monto y actor.
- **FIA-02-CA02:** El saldo se calcula desde cargos menos abonos.
- **FIA-02-CA03:** Se respeta límite y autorización específica.

**Comportamientos prohibidos (no debe hacer)**
- **FIA-02-NO01:** No sumar el cargo como efectivo recibido.
- **FIA-02-NO02:** No cambiar solo un saldo agregado sin movimiento.

**Ruta de interfaz actual:** `/app/:role/clientes` y `/app/:role/pos`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `03`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «sumar el cargo como efectivo recibido»; «cambiar solo un saldo agregado sin movimiento». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D05, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### FIA-03 — Registrar abono parcial

**Rol principal:** Cajero  
**Participantes:** Supervisor  
**Objetivo:** Se crea movimiento de abono con fecha y responsable. Con saldo inicial de $10.000 y un abono confirmado de $4.000, el saldo queda en $6.000; el abono figura como cobro y no crea otra venta.<br>
**Precondiciones:** Cliente con deuda vigente y caja abierta si efectivo.  
**Ruta de navegación:** Clientes y Fiados → Abonar  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Elegir cliente.
2. Indicar monto, medio de pago y referencia.
3. Validar no exceder saldo salvo regla explícita.
4. Confirmar.

**Criterios de aceptación (debe hacer)**
- **FIA-03-CA01:** Se crea movimiento de abono con fecha y responsable.
- **FIA-03-CA02:** Con saldo inicial de $10.000 y un abono confirmado de $4.000, el saldo queda en $6.000; el abono figura como cobro y no crea otra venta.
- **FIA-03-CA03:** El dinero cobrado se registra en caja si corresponde.
- **FIA-03-CA04:** No se crea nueva venta.

**Comportamientos prohibidos (no debe hacer)**
- **FIA-03-NO01:** No contar abono como venta neta adicional.
- **FIA-03-NO02:** No aceptar abono negativo.
- **FIA-03-NO03:** No aplicar pago a cliente equivocado.

**Ruta de interfaz actual:** `/app/:role/clientes` y `/app/:role/pos`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `03`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «contar abono como venta neta adicional»; «aceptar abono negativo». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D03, D05, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### FIA-04 — Liquidar saldo y conservar historial

**Rol principal:** Cajero  
**Participantes:** Admin. Sucursal  
**Objetivo:** Saldo resulta cero. La cuenta se presenta saldada.<br>
**Precondiciones:** Cliente con saldo igual a importe abonado.  
**Ruta de navegación:** Clientes y Fiados → Saldo  
**Prioridad:** Alta
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Registrar abono final.
2. Consultar saldo.
3. Abrir historial anterior.

**Criterios de aceptación (debe hacer)**
- **FIA-04-CA01:** Si el saldo inicial es $6.000 y se confirma un abono de $6.000, la suma de cargos menos abonos queda en $0 sin crear una venta nueva.
- **FIA-04-CA02:** La cuenta se presenta saldada.
- **FIA-04-CA03:** Cargos y abonos anteriores siguen visibles.

**Comportamientos prohibidos (no debe hacer)**
- **FIA-04-NO01:** No borrar movimientos al saldar.
- **FIA-04-NO02:** No generar saldo negativo inadvertido.

**Ruta de interfaz actual:** `/app/:role/clientes` y `/app/:role/pos`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `03`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «borrar movimientos al saldar»; «generar saldo negativo inadvertido». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### FIA-05 — Límite de fiado y aprobación extraordinaria

**Rol principal:** Cajero  
**Participantes:** Supervisor; Administradores  
**Objetivo:** La solicitud incluye cliente, operación, importe y plazo. La decisión se aplica una vez.<br>
**Precondiciones:** Cliente cercano o por encima del límite.  
**Ruta de navegación:** POS → Fiado → Solicitar autorización  
**Prioridad:** Crítica
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Intentar crédito que supera límite.
2. Mostrar importe y deuda actual.
3. Solicitar aprobación concreta.
4. Autorizar o rechazar.

**Criterios de aceptación (debe hacer)**
- **FIA-05-CA01:** La solicitud incluye cliente, operación, importe y plazo.
- **FIA-05-CA02:** La decisión se aplica una vez.
- **FIA-05-CA03:** Un rechazo impide confirmar venta como fiado.

**Comportamientos prohibidos (no debe hacer)**
- **FIA-05-NO01:** No conceder límite ilimitado al cajero.
- **FIA-05-NO02:** No reutilizar permiso en otras ventas.

**Ruta de interfaz actual:** `/app/:role/clientes` y `/app/:role/pos`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `03`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «conceder límite ilimitado al cajero»; «reutilizar permiso en otras ventas». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D03, D05, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### FIA-06 — Seguimiento de deuda y antigüedad

**Rol principal:** Admin. Sucursal  
**Participantes:** Admin. General; Propietario  
**Objetivo:** La antigüedad se deriva de fechas reales de movimientos. El total coincide con la suma de saldos.<br>
**Precondiciones:** Libro de deuda con fechas.  
**Ruta de navegación:** Clientes y Fiados → Pendientes  
**Prioridad:** Media
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Filtrar clientes deudores.
2. Ordenar antigüedad del último abono.
3. Revisar detalle.
4. Definir seguimiento interno.

**Criterios de aceptación (debe hacer)**
- **FIA-06-CA01:** La antigüedad se deriva de fechas reales de movimientos.
- **FIA-06-CA02:** El total coincide con la suma de saldos.
- **FIA-06-CA03:** Se respeta ámbito de sucursal o marca.

**Comportamientos prohibidos (no debe hacer)**
- **FIA-06-NO01:** No inventar fechas sobre saldo agregado.
- **FIA-06-NO02:** No automatizar mensajes externos sin autorización y privacidad.

**Ruta de interfaz actual:** `/app/:role/clientes` y `/app/:role/pos`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `03`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «inventar fechas sobre saldo agregado»; «automatizar mensajes externos sin autorización y privacidad». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### J. Reportes y estadísticas (5 viajes)
**Fuente de requisitos:** I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### REP-01 — Reportes por sucursal y rango de fechas

**Rol principal:** Admin. Sucursal  
**Participantes:** Admin. General; Propietario  
**Objetivo:** Con ventas de `$1.000` hoy y `$2.000` hace dos días, «Hoy» muestra `$1.000` y «Últimos 7 días» `$3.000` en KPI y gráfico; la sucursal ajena no aporta valores. Un abono de `$500` cambia «Cobros» según su fecha, pero deja «Ventas netas» sin cambio; una devolución posterior se descuenta en el día de la corrección.<br>
**Precondiciones:** Ventas y movimientos fechados.  
**Ruta de navegación:** Reportes → Período y sucursal  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Abrir reportes.
2. Elegir fechas.
3. Filtrar sucursal.
4. Comparar registros que entran y salen del período.

**Criterios de aceptación (debe hacer)**
- **REP-01-CA01:** Con ventas de `$1.000` hoy y `$2.000` hace dos días, «Hoy» muestra `$1.000` y «Últimos 7 días» `$3.000` en KPI y gráfico; la sucursal ajena no aporta valores.
- **REP-01-CA02:** Un abono de `$500` cambia «Cobros» según su fecha, pero deja «Ventas netas» sin cambio; una devolución posterior se descuenta en el día de la corrección.
- **REP-01-CA03:** Para sucursal/período sin ventas, KPI vale `$0` y el gráfico muestra «Sin ventas en este período», sin barras ficticias.

**Comportamientos prohibidos (no debe hacer)**
- **REP-01-NO01:** No cambiar solo la etiqueta de período.
- **REP-01-NO02:** No mezclar ventas con cobros.
- **REP-01-NO03:** No presentar números ilustrativos sin etiquetar.

**Ruta de interfaz actual:** `/app/:role/reportes` o `/app/:role/dashboard`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `01`, `02`, `03`, `04`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «cambiar solo la etiqueta de período»; «mezclar ventas con cobros». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D01–D04, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### REP-02 — Resumen consolidado por marca

**Rol principal:** Admin. General  
**Participantes:** Propietario  
**Objetivo:** El consolidado solo suma sucursales autorizadas de esa marca. El desglose reconcilia con el total mostrado.<br>
**Precondiciones:** Marca con dos sucursales y acceso permitido.  
**Ruta de navegación:** Resumen marca → Reportes  
**Prioridad:** Alta
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Elegir marca.
2. Consultar ventas y alertas por sucursal.
3. Filtrar período.
4. Abrir sucursal desde resultado.

**Criterios de aceptación (debe hacer)**
- **REP-02-CA01:** El consolidado solo suma sucursales autorizadas de esa marca.
- **REP-02-CA02:** El desglose reconcilia con el total mostrado.
- **REP-02-CA03:** Se identifica si hay sucursales excluidas por permiso.

**Comportamientos prohibidos (no debe hacer)**
- **REP-02-NO01:** No incluir otra marca del mismo propietario.
- **REP-02-NO02:** No consultar sucursal fuera del alcance.

**Ruta de interfaz actual:** `/app/:role/reportes` o `/app/:role/dashboard`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `01`, `02`, `03`, `04`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «incluir otra marca del mismo propietario»; «consultar sucursal fuera del alcance». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D01–D02, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### REP-03 — Resumen consolidado por organización

**Rol principal:** Propietario  
**Participantes:** Ninguno adicional  
**Objetivo:** El agregado usa únicamente marcas autorizadas. Cada cifra indica qué mide: ventas, cobros, deuda, gastos o margen estimado.<br>
**Precondiciones:** Organización con varias marcas.  
**Ruta de navegación:** Dashboard organización → Reportes  
**Prioridad:** Alta
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Elegir organización.
2. Consultar marcas.
3. Filtrar período.
4. Comparar resultados.
5. Abrir marca.

**Criterios de aceptación (debe hacer)**
- **REP-03-CA01:** El agregado usa únicamente marcas autorizadas.
- **REP-03-CA02:** Cada cifra indica qué mide: ventas, cobros, deuda, gastos o margen estimado.
- **REP-03-CA03:** Se puede descender a detalle por marca.

**Comportamientos prohibidos (no debe hacer)**
- **REP-03-NO01:** No tratar cobro de fiado como nueva venta.
- **REP-03-NO02:** No comparar períodos con series inventadas sin etiqueta.

**Ruta de interfaz actual:** `/app/:role/reportes` o `/app/:role/dashboard`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `01`, `02`, `03`, `04`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «tratar cobro de fiado como nueva venta»; «comparar períodos con series inventadas sin etiqueta». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D01, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### REP-04 — Cálculo de margen estimado y movimientos

**Rol principal:** Propietario  
**Participantes:** Admin. General; Admin. Sucursal delegado  
**Objetivo:** Margen estimado deriva de datos que existen. Se comunica que no sustituye contabilidad tributaria.<br>
**Precondiciones:** Ventas con costo registrado y gastos clasificados.  
**Ruta de navegación:** Reportes → Resultados  
**Prioridad:** Alta
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Seleccionar período.
2. Revisar ventas netas, costo estimado y gastos.
3. Consultar margen estimado.
4. Abrir explicación.

**Criterios de aceptación (debe hacer)**
- **REP-04-CA01:** Margen estimado deriva de datos que existen.
- **REP-04-CA02:** Se comunica que no sustituye contabilidad tributaria.
- **REP-04-CA03:** Costos faltantes generan advertencia de calidad del dato.

**Comportamientos prohibidos (no debe hacer)**
- **REP-04-NO01:** No presentar margen como beneficio contable exacto.
- **REP-04-NO02:** No contar retiros personales como gasto operacional.

**Ruta de interfaz actual:** `/app/:role/reportes` o `/app/:role/dashboard`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `01`, `02`, `03`, `04`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «presentar margen como beneficio contable exacto»; «contar retiros personales como gasto operacional». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### REP-05 — Exportación de reportes autorizados

**Rol principal:** Propietario  
**Participantes:** Admin. General; Admin. Sucursal  
**Objetivo:** Exporta únicamente filas incluidas en el alcance y filtros. Se conservan fechas y unidades monetarias.<br>
**Precondiciones:** Vista de reportes filtrada, permiso de exportar.  
**Ruta de navegación:** Reportes → Exportar  
**Prioridad:** Media
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Aplicar filtros.
2. Elegir exportación.
3. Descargar simulación o archivo.
4. Comprobar columnas.

**Criterios de aceptación (debe hacer)**
- **REP-05-CA01:** Exporta únicamente filas incluidas en el alcance y filtros.
- **REP-05-CA02:** Se conservan fechas y unidades monetarias.
- **REP-05-CA03:** El archivo refleja valores mostrados.

**Comportamientos prohibidos (no debe hacer)**
- **REP-05-NO01:** No exportar datos de clientes sin autorización.
- **REP-05-NO02:** No exportar organizaciones ajenas.

**Ruta de interfaz actual:** `/app/:role/reportes` o `/app/:role/dashboard`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `01`, `02`, `03`, `04`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «exportar datos de clientes sin autorización»; «exportar organizaciones ajenas». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### K. Calendario y actividades (2 viajes)
**Fuente de requisitos:** D01, D04, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### CAL-01 — Crear recordatorio de entrega o actividad

**Rol principal:** Admin. Sucursal  
**Participantes:** Admin. General; Inventario limitado  
**Objetivo:** El evento aparece en fecha y ubicación correcta. Al crear una actividad desde una orden de compra existente, la actividad conserva el ID de esa orden y permite abrir su detalle; desde una actividad general no se exige asociar pedido.<br>
**Precondiciones:** Sucursal asignada y permiso de calendario.  
**Ruta de navegación:** Calendario → Nueva actividad  
**Prioridad:** Media
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Seleccionar fecha y categoría.
2. Vincular pedido o sucursal.
3. Guardar.
4. Consultar evento.

**Criterios de aceptación (debe hacer)**
- **CAL-01-CA01:** El evento aparece en fecha y ubicación correcta.
- **CAL-01-CA02:** Al crear una actividad desde una orden de compra existente, la actividad conserva el ID de esa orden y permite abrir su detalle; desde una actividad general no se exige asociar pedido.
- **CAL-01-CA03:** Se respeta permiso de edición.

**Comportamientos prohibidos (no debe hacer)**
- **CAL-01-NO01:** No crear recordatorios en otra organización.
- **CAL-01-NO02:** No marcar entrega realizada por crear recordatorio.

**Ruta de interfaz actual:** `/app/:role/calendario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `03`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «crear recordatorios en otra organización»; «marcar entrega realizada por crear recordatorio». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### CAL-02 — Vista consolidada de actividades de marca

**Rol principal:** Admin. General  
**Participantes:** Propietario  
**Objetivo:** Solo se muestran eventos de sucursales autorizadas. Se identifica sucursal responsable.<br>
**Precondiciones:** Varias sucursales con eventos.  
**Ruta de navegación:** Calendario → Filtro por marca  
**Prioridad:** Media
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Cambiar ámbito a marca.
2. Filtrar eventos.
3. Abrir actividad y origen.
4. Regresar a sucursal.

**Criterios de aceptación (debe hacer)**
- **CAL-02-CA01:** Solo se muestran eventos de sucursales autorizadas.
- **CAL-02-CA02:** Se identifica sucursal responsable.
- **CAL-02-CA03:** Filtros tienen efecto real.

**Comportamientos prohibidos (no debe hacer)**
- **CAL-02-NO01:** No permitir editar evento de local no asignado.
- **CAL-02-NO02:** No duplicar evento por ver consolidado.

**Ruta de interfaz actual:** `/app/:role/calendario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `03`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «permitir editar evento de local no asignado»; «duplicar evento por ver consolidado». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### L. Autorizaciones transversales (3 viajes)
**Fuente de requisitos:** I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### AUT-01 — Solicitar autorización vinculada a operación

**Rol principal:** Cajero  
**Participantes:** Inventario; Admin. Sucursal  
**Objetivo:** Solicitud tiene ID, tipo, operación origen, actor, fecha, ámbito y estado. Una solicitud para ajustar stock de Providencia identifica la acción y esa sucursal; aprobarla no habilita un ajuste en La Reina ni una venta.<br>
**Precondiciones:** Acción sensible pendiente.  
**Ruta de navegación:** Operación origen → Solicitar autorización  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Iniciar descuento, devolución, compra o ajuste.
2. Capturar usuario y entidad.
3. Adjuntar monto, motivo y objeto origen.
4. Enviar.

**Criterios de aceptación (debe hacer)**
- **AUT-01-CA01:** Solicitud tiene ID, tipo, operación origen, actor, fecha, ámbito y estado.
- **AUT-01-CA02:** Una solicitud para ajustar stock de Providencia identifica la acción y esa sucursal; aprobarla no habilita un ajuste en La Reina ni una venta.
- **AUT-01-CA03:** Desde el detalle de la solicitud se abre la operación identificada por su ID y se muestran tipo, importe o cantidad, entidad y estado que motivaron la petición.

**Comportamientos prohibidos (no debe hacer)**
- **AUT-01-NO01:** No crear aprobación genérica sin carrito/venta/producto/orden.
- **AUT-01-NO02:** No ejecutar acción mientras espera aprobación.

**Ruta de interfaz actual:** `/app/:role/autorizaciones`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `00`, `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «crear aprobación genérica sin carrito/venta/producto/orden»; «ejecutar acción mientras espera aprobación». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D00, D03, D05–D06, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### AUT-02 — Aprobar, rechazar y caducar una solicitud

**Rol principal:** Supervisor  
**Participantes:** Admin. Sucursal; Admin. General; Propietario  
**Objetivo:** La resolución de solicitud `R-01` guarda ID de decisor, rol, fecha/hora, sucursal y motivo; la cadena genérica «Ahora» no basta. Una aprobación de descuento para venta/cajero/sucursal identificados se consume una vez; un segundo intento sin nueva aprobación queda bloqueado.<br>
**Precondiciones:** Solicitudes con contexto y límite.  
**Ruta de navegación:** Autorizaciones → Pendientes  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Abrir solicitud autorizada.
2. Revisar monto y política.
3. Aprobar o rechazar.
4. Volver a operación origen.
5. Intentar reutilizar o aplicar vencida.

**Criterios de aceptación (debe hacer)**
- **AUT-02-CA01:** La resolución de solicitud `R-01` guarda ID de decisor, rol, fecha/hora, sucursal y motivo; la cadena genérica «Ahora» no basta.
- **AUT-02-CA02:** Una aprobación de descuento para venta/cajero/sucursal identificados se consume una vez; un segundo intento sin nueva aprobación queda bloqueado.
- **AUT-02-CA03:** Rechazar `R-01` cambia solo su estado y motivo; el stock, dinero y deuda conservan exactamente los valores anteriores.
- **AUT-02-CA04:** Una aprobación vencida o de otra sucursal no habilita la acción, incluso tras cambiar de contexto o abrir URL directa.

**Comportamientos prohibidos (no debe hacer)**
- **AUT-02-NO01:** No aprobar solicitudes de otras sucursales o cajas.
- **AUT-02-NO02:** No reutilizar aprobación.
- **AUT-02-NO03:** No permitir a solicitante aprobarse si está prohibido.

**Ruta de interfaz actual:** `/app/:role/autorizaciones`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `00`, `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «aprobar solicitudes de otras sucursales o cajas»; «reutilizar aprobación». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D00–D04, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### AUT-03 — Bandeja consolidada de autorizaciones

**Rol principal:** Propietario  
**Participantes:** Admin. General  
**Objetivo:** Se ven pendientes de todas las sucursales asignadas, no solo activa. Cada fila indica origen, prioridad y responsable.<br>
**Precondiciones:** Responsable asignado a varias sucursales.  
**Ruta de navegación:** Autorizaciones → Todas las asignadas  
**Prioridad:** Alta
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Abrir bandeja.
2. Filtrar marca/sucursal.
3. Abrir solicitud.
4. Resolver dentro de alcance.

**Criterios de aceptación (debe hacer)**
- **AUT-03-CA01:** Se ven pendientes de todas las sucursales asignadas, no solo activa.
- **AUT-03-CA02:** Cada fila indica origen, prioridad y responsable.
- **AUT-03-CA03:** No aparecen solicitudes no autorizadas.

**Comportamientos prohibidos (no debe hacer)**
- **AUT-03-NO01:** No confundir cambio de sucursal operativa con visibilidad de aprobaciones consolidadas.
- **AUT-03-NO02:** No aprobar por rol sin alcance.

**Ruta de interfaz actual:** `/app/:role/autorizaciones`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `00`, `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «confundir cambio de sucursal operativa con visibilidad de aprobaciones consolidadas»; «aprobar por rol sin alcance». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### M. Plataforma y soporte (4 viajes)
**Fuente de requisitos:** D01, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### SUP-01 — Superadministrador administra planes y cuentas SaaS

**Rol principal:** Superadministrador  
**Participantes:** Ninguno adicional  
**Objetivo:** El cambio afecta solo la cuenta seleccionada. Se registra evento en bitácora simulada.<br>
**Precondiciones:** Plataforma con organizaciones demo.  
**Ruta de navegación:** /app/superadmin/plataforma  
**Prioridad:** Alta
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Abrir plataforma.
2. Consultar cuentas.
3. Cambiar plan permitido.
4. Confirmar.
5. Revisar estado.

**Criterios de aceptación (debe hacer)**
- **SUP-01-CA01:** El cambio afecta solo la cuenta seleccionada.
- **SUP-01-CA02:** Se registra evento en bitácora simulada.
- **SUP-01-CA03:** Se conserva separación entre cuenta SaaS y negocio administrado.

**Comportamientos prohibidos (no debe hacer)**
- **SUP-01-NO01:** No modificar ventas, inventario o caja.
- **SUP-01-NO02:** No atribuir facturación real a cambio de plan simulado.

**Ruta de interfaz actual:** `/app/superadmin/plataforma`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `07`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «modificar ventas, inventario o caja»; «atribuir facturación real a cambio de plan simulado». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D07, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### SUP-02 — Registrar y seguir incidencia de soporte

**Rol principal:** Superadministrador  
**Participantes:** usuario solicitante  
**Objetivo:** Caso tiene identificador, estado, fechas y responsable. Se puede reabrir por nueva evidencia.<br>
**Precondiciones:** Organización activa y módulo de soporte.  
**Ruta de navegación:** Plataforma → Soporte  
**Prioridad:** Media
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Crear incidencia.
2. Asociar organización, problema y responsable.
3. Cambiar estado en progreso/resuelta.
4. Consultar historial.

**Criterios de aceptación (debe hacer)**
- **SUP-02-CA01:** Caso tiene identificador, estado, fechas y responsable.
- **SUP-02-CA02:** Se puede reabrir por nueva evidencia.
- **SUP-02-CA03:** Se muestra claramente si es solo demo.

**Comportamientos prohibidos (no debe hacer)**
- **SUP-02-NO01:** No dar por resuelto un ticket por añadir texto sin estado.
- **SUP-02-NO02:** No exponer datos de otros clientes.

**Ruta de interfaz actual:** `/app/superadmin/plataforma`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `07`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «dar por resuelto un ticket por añadir texto sin estado»; «exponer datos de otros clientes». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D07, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### SUP-03 — Acceso excepcional temporal de soporte

**Rol principal:** Superadministrador  
**Participantes:** Propietario  
**Objetivo:** Se muestra alcance, motivo, autorización, inicio y fin. Acceso se revoca automáticamente al expirar.<br>
**Precondiciones:** Incidencia requiere mirar información restringida.  
**Ruta de navegación:** Soporte → Solicitud de acceso excepcional  
**Prioridad:** Alta
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Solicitar acceso con motivo y duración.
2. Propietario/autoridad aprueba.
3. Abrir vista limitada.
4. Cerrar o caducar sesión de soporte.

**Criterios de aceptación (debe hacer)**
- **SUP-03-CA01:** Se muestra alcance, motivo, autorización, inicio y fin.
- **SUP-03-CA02:** Acceso se revoca automáticamente al expirar.
- **SUP-03-CA03:** Operaciones sensibles quedan auditadas; demo claramente etiquetada.

**Comportamientos prohibidos (no debe hacer)**
- **SUP-03-NO01:** No otorgar acceso comercial permanente.
- **SUP-03-NO02:** No habilitar POS para soporte por defecto.
- **SUP-03-NO03:** No usar esta función como bypass del sistema de roles.

**Ruta de interfaz actual:** `/app/superadmin/plataforma`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `07`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «otorgar acceso comercial permanente»; «habilitar POS para soporte por defecto». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** D07, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### SUP-04 — Superadmin no puede operar POS de clientes

**Rol principal:** Superadministrador  
**Participantes:** Ninguno adicional  
**Objetivo:** La ruta comercial se bloquea. No se muestran ventas ni datos sensibles de tenant.<br>
**Precondiciones:** Rol superadmin activo.  
**Ruta de navegación:** /app/superadmin/pos  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Ingresar como superadmin.
2. Intentar abrir POS mediante URL.
3. Revisar mensajes y menú.

**Criterios de aceptación (debe hacer)**
- **SUP-04-CA01:** La ruta comercial se bloquea.
- **SUP-04-CA02:** No se muestran ventas ni datos sensibles de tenant.
- **SUP-04-CA03:** El panel de plataforma continúa disponible.

**Comportamientos prohibidos (no debe hacer)**
- **SUP-04-NO01:** No heredar permisos completos de Propietario.
- **SUP-04-NO02:** No permitir venta o ajuste en rol de soporte.

**Ruta de interfaz actual:** `/app/superadmin/plataforma`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `07`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «heredar permisos completos de Propietario»; «permitir venta o ajuste en rol de soporte». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### N. Pruebas integrales entre módulos (7 viajes)
**Fuente de requisitos:** D07, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### TRV-01 — Venta afecta inventario y reportes sin duplicación

**Rol principal:** Cajero  
**Participantes:** Admin. Sucursal  
**Objetivo:** Una venta confirmada descuenta una vez el producto correcto. El importe aparece una vez en ventas netas.<br>
**Precondiciones:** Producto con stock, caja y período configurados.  
**Ruta de navegación:** POS → Inventario → Reportes  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Registrar una venta.
2. Consultar existencias.
3. Consultar historial de ventas.
4. Abrir reporte del día.

**Criterios de aceptación (debe hacer)**
- **TRV-01-CA01:** Una venta confirmada descuenta una vez el producto correcto.
- **TRV-01-CA02:** El importe aparece una vez en ventas netas.
- **TRV-01-CA03:** Pago y efectivo no se cuentan como otra venta.
- **TRV-01-CA04:** Todas las vistas comparten sucursal y fecha.

**Comportamientos prohibidos (no debe hacer)**
- **TRV-01-NO01:** No usar resultados inventados como si fueran persistidos.
- **TRV-01-NO02:** No restar stock por una venta rechazada.

**Ruta de interfaz actual:** Módulos de sucursal indicados en el recorrido; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «usar resultados inventados como si fueran persistidos»; «restar stock por una venta rechazada». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### TRV-02 — Compra y recepción impactan stock y pendientes

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal  
**Objetivo:** Stock sube 6 y luego 4, nunca 10 dos veces. Orden pasa de parcial a completa.<br>
**Precondiciones:** Orden emitida con recepción parcial.  
**Ruta de navegación:** Compras → Inventario → Reportes  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Crear orden 10 unidades.
2. Recibir 6.
3. Consultar stock y pendiente.
4. Recibir 4 restantes.
5. Revisar movimientos.

**Criterios de aceptación (debe hacer)**
- **TRV-02-CA01:** Stock sube 6 y luego 4, nunca 10 dos veces.
- **TRV-02-CA02:** Orden pasa de parcial a completa.
- **TRV-02-CA03:** Cada recepción conserva registro, fecha y responsable.

**Comportamientos prohibidos (no debe hacer)**
- **TRV-02-NO01:** No cerrar orden tras primera recepción incompleta.
- **TRV-02-NO02:** No perder diferencias de entrega.

**Ruta de interfaz actual:** Módulos de sucursal indicados en el recorrido; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «cerrar orden tras primera recepción incompleta»; «perder diferencias de entrega». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### TRV-03 — Transferencia conserva unidades entre ubicaciones

**Rol principal:** Inventario origen/destino  
**Participantes:** Admin. General  
**Objetivo:** Disponible origen cae cinco al despacho. Disponible destino aumenta cuatro al recibir.<br>
**Precondiciones:** Dos sucursales con stock.  
**Ruta de navegación:** Transferencias → Inventario origen/destino  
**Prioridad:** Crítica
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Solicitar cinco unidades.
2. Despachar.
3. Consultar ambas ubicaciones y tránsito.
4. Recibir cuatro.
5. Registrar faltante una.

**Criterios de aceptación (debe hacer)**
- **TRV-03-CA01:** Disponible origen cae cinco al despacho.
- **TRV-03-CA02:** Disponible destino aumenta cuatro al recibir.
- **TRV-03-CA03:** Una unidad queda en incidencia/tránsito hasta resolución.
- **TRV-03-CA04:** No se crean ni desaparecen existencias silenciosamente.

**Comportamientos prohibidos (no debe hacer)**
- **TRV-03-NO01:** No sumar cinco en destino antes de verificar.
- **TRV-03-NO02:** No duplicar stock de ninguna sucursal.

**Ruta de interfaz actual:** Módulos de sucursal indicados en el recorrido; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «sumar cinco en destino antes de verificar»; «duplicar stock de ninguna sucursal». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### TRV-04 — Fiado, abono y reportes distinguen ventas de cobros

**Rol principal:** Cajero  
**Participantes:** Propietario  
**Objetivo:** Venta neta refleja $10000 una vez. Con un abono en efectivo confirmado de $4.000 durante un turno abierto, los cobros de fiado y el movimiento de caja del turno aumentan $4.000; ventas netas no cambian.<br>
**Precondiciones:** Cliente sin deuda y producto vendible.  
**Ruta de navegación:** POS → Clientes → Caja → Reportes  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Realizar venta fiada $10000.
2. Revisar deuda $10000.
3. Registrar abono $4000.
4. Revisar deuda y reporte.

**Criterios de aceptación (debe hacer)**
- **TRV-04-CA01:** Venta neta refleja $10000 una vez.
- **TRV-04-CA02:** Con un abono en efectivo confirmado de $4.000 durante un turno abierto, los cobros de fiado y el movimiento de caja del turno aumentan $4.000; ventas netas no cambian.
- **TRV-04-CA03:** Saldo de deuda es $6000.
- **TRV-04-CA04:** Caja y reporte no duplican venta.

**Comportamientos prohibidos (no debe hacer)**
- **TRV-04-NO01:** No contar abono como venta adicional.
- **TRV-04-NO02:** No reconocer dinero cobrado por fiado no pagado.

**Ruta de interfaz actual:** Módulos de sucursal indicados en el recorrido; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «contar abono como venta adicional»; «reconocer dinero cobrado por fiado no pagado». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### TRV-05 — Devolución parcial conserva integridad de todos los módulos

**Rol principal:** Cajero  
**Participantes:** Supervisor; Admin. Sucursal  
**Objetivo:** Al devolver una de dos unidades vendidas, se registra una unidad devuelta; si está apta vuelve al stock vendible y si está dañada se registra fuera de stock vendible. Reintegro no supera monto correspondiente.<br>
**Precondiciones:** Venta pagada dos unidades.  
**Ruta de navegación:** Ventas → Autorizar → Devolver → Caja/Inventario  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Devolver solo una unidad.
2. Aprobar.
3. Registrar reintegro y estado de la unidad.
4. Consultar detalle e indicadores.

**Criterios de aceptación (debe hacer)**
- **TRV-05-CA01:** Al devolver una de dos unidades vendidas, se registra una unidad devuelta; si está apta vuelve al stock vendible y si está dañada se registra fuera de stock vendible.
- **TRV-05-CA02:** Reintegro no supera monto correspondiente.
- **TRV-05-CA03:** La venta original conserva sus dos líneas con reversa parcial.
- **TRV-05-CA04:** Con una venta de dos unidades a $1.000 cada una y devolución confirmada de una unidad, el reporte del período de la corrección descuenta $1.000 de ventas netas y no registra una segunda venta.

**Comportamientos prohibidos (no debe hacer)**
- **TRV-05-NO01:** No crear devolución total.
- **TRV-05-NO02:** No borrar venta original.
- **TRV-05-NO03:** No registrar doble reintegro.

**Ruta de interfaz actual:** Módulos de sucursal indicados en el recorrido; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «crear devolución total»; «borrar venta original». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### TRV-06 — Separación de datos entre organizaciones

**Rol principal:** Propietario A  
**Participantes:** Admin. General B; Cajero  
**Objetivo:** Nada de Org A se muestra a B salvo recurso compartido explícito y seguro. Las rutas ajenas se bloquean.<br>
**Precondiciones:** Dos organizaciones, mismas categorías y clientes de ejemplo.  
**Ruta de navegación:** Contextos → Módulos  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Crear producto y venta en Org A.
2. Cambiar a usuario de Org B.
3. Consultar listados, reportes y URL directa.
4. Intentar referencia ajena.

**Criterios de aceptación (debe hacer)**
- **TRV-06-CA01:** Nada de Org A se muestra a B salvo recurso compartido explícito y seguro.
- **TRV-06-CA02:** Las rutas ajenas se bloquean.
- **TRV-06-CA03:** Identificadores internos resuelven el ámbito.

**Comportamientos prohibidos (no debe hacer)**
- **TRV-06-NO01:** No usar solo filtros de pantalla como control final.
- **TRV-06-NO02:** No filtrar parcialmente saldos ni datos personales.

**Ruta de interfaz actual:** Módulos de sucursal indicados en el recorrido; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «usar solo filtros de pantalla como control final»; «filtrar parcialmente saldos ni datos personales». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.
**Fuente de requisitos:** I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### TRV-07 — Consistencia de filtros y estados vacíos

**Rol principal:** Todos según módulo  
**Participantes:** Ninguno adicional  
**Objetivo:** El mismo conjunto de dos ventas de `$1.000` y `$2.000` produce `$1.000` para «Hoy» y `$3.000` para «Últimos 7 días» en vista y exportación. Al filtrar un ámbito sin operaciones, se ve `$0`, texto de ausencia de datos y opción de cambiar período o contexto.<br>
**Precondiciones:** Datos distribuidos en varias fechas y sucursales.  
**Ruta de navegación:** Dashboards / Reportes / Compras / Inventario  
**Prioridad:** Alta
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Filtrar contexto y rango.
2. Aplicar un filtro sin coincidencias.
3. Limpiar filtro.
4. Comparar conteos con registros.

**Criterios de aceptación (debe hacer)**
- **TRV-07-CA01:** El mismo conjunto de dos ventas de `$1.000` y `$2.000` produce `$1.000` para «Hoy» y `$3.000` para «Últimos 7 días» en vista y exportación.
- **TRV-07-CA02:** Al filtrar un ámbito sin operaciones, se ve `$0`, texto de ausencia de datos y opción de cambiar período o contexto.
- **TRV-07-CA03:** No se inventan registros para llenar pantalla.
- **TRV-07-CA04:** Muestra fechas y formato CLP coherentes.

**Comportamientos prohibidos (no debe hacer)**
- **TRV-07-NO01:** No mantener cifras fijas con rótulo distinto.
- **TRV-07-NO02:** No presentar un listado de otra sucursal tras cambiar ámbito.

**Ruta de interfaz actual:** Módulos de sucursal indicados en el recorrido; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Excepciones y situaciones de error:** Casos negativos a verificar: «mantener cifras fijas con rótulo distinto»; «presentar un listado de otra sucursal tras cambiar ámbito». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

## 7. Ampliación de recorridos específicos por rol, excepciones e integraciones (base v2)

Esta ampliación mantiene los 89 viajes originales y añade recorridos diferenciados por actor o por etapa que estaban poco precisos, según el análisis del PDF v9 y la auditoría de Codex. Algunos son **futuros** (registro por credenciales, recuperación y servicios externos): se documentan como comportamientos esperados, sin presentar su implementación como existente. Las rutas a partir de la pantalla se describen funcionalmente; Codex debe mapearlas a las rutas reales de `dev` antes de modificar la aplicación.
**Fuente de requisitos:** D01–D02, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### ACC-07 — Registro de cuenta del propietario (flujo futuro)

**Rol principal:** Propietario<br>
**Participantes:** Ninguno adicional<br>
**Objetivo:** Una cuenta verificada puede iniciar la configuración de su negocio sin recibir acceso a negocios ajenos.<br>
**Precondiciones:** Persona sin cuenta en un producto con registro y verificación reales; ese servicio no existe en el prototipo.<br>
**Ruta de navegación:** Registro → Datos de propietario → Verificación → Configurar negocio<br>
**Prioridad:** Alta

**Alcance de planificación:** Producción.<br>

**Pasos completos del recorrido**
1. Abrir registro.
2. Ingresar datos mínimos y aceptar condiciones visibles.
3. Completar la verificación definida por el servicio de identidad futuro.
4. Confirmar creación de cuenta.
5. Comenzar ORG-01.

**Criterios de aceptación (debe hacer)**
- **ACC-07-CA01:** Con datos válidos y verificación completada, se crea una sola cuenta de propietario y se ofrece iniciar `ORG-01`.
- **ACC-07-CA02:** Con un identificador ya registrado, no se crea una segunda cuenta y se ofrece continuar con ingreso o recuperación sin revelar información sensible.
- **ACC-07-CA03:** Si se prototipa visualmente este recorrido antes del servicio real, la pantalla indica que no crea cuentas ni envía verificaciones.

**Comportamientos prohibidos (no debe hacer)**
- **ACC-07-NO01:** No crear cuenta productiva sin autenticación implementada.
- **ACC-07-NO02:** No solicitar datos tributarios personales para solo crear usuario.
- **ACC-07-NO03:** No autoconceder acceso a otros negocios.

**Excepciones y situaciones de error:** Código inválido o caducado: no crear cuenta; abandono antes de confirmar: no dejar un propietario activo a medias. La política de verificación es de producción y no se infiere del selector demo.

**Ruta de interfaz actual:** sin ruta de registro; `/demo` no crea cuentas<br>
**Relación con diagrama:** Sin nodo de alta de cuenta en `00`–`07`.<br>
**Ramas relevantes:** `00` comienza al abrir la plataforma con sesión o credenciales; el registro inicial proviene de investigación/ampliación documental.<br>
**Estado de implementación conocido:** No implementado. Alta de cuenta/credenciales no forma parte del prototipo frontend. Evidencia: `src/Landing.tsx` (RolePicker).<br>
**Verificación disponible:** No comprobado: registro productivo fuera del prototipo; la página `00` no contiene alta de cuenta.<br>
**Fuente de requisitos:** V2; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### ACC-08 — Inicio de sesión por credenciales (flujo futuro)

**Rol principal:** Todos<br>
**Participantes:** Ninguno adicional<br>
**Objetivo:** La autenticación futura identifica a la persona y aplica sus asignaciones sin confundirse con el acceso de demostración.<br>
**Precondiciones:** Cuenta activa; la demo mantiene acceso por selector, no es autenticación.<br>
**Ruta de navegación:** Inicio de sesión → Identidad → Contexto autorizado<br>
**Prioridad:** Alta

**Alcance de planificación:** Producción.<br>

**Pasos completos del recorrido**
1. Ingresar usuario y credencial.
2. Validar identidad por servicio cuando exista.
3. Resolver asignaciones activas.
4. Ir al módulo inicial correspondiente.

**Criterios de aceptación (debe hacer)**
- **ACC-08-CA01:** Una credencial válida de persona activa carga solo sus asignaciones activas y conduce a un inicio autorizado; una cuenta sin asignación no abre módulos comerciales.
- **ACC-08-CA02:** Credencial incorrecta deja la sesión cerrada y muestra un error que no confirma si el identificador existe.
- **ACC-08-CA03:** `/demo` mantiene el rótulo de selección de perfiles ficticios y no se presenta como inicio de sesión por credenciales.

**Comportamientos prohibidos (no debe hacer)**
- **ACC-08-NO01:** No guardar contraseñas en datos ficticios visibles.
- **ACC-08-NO02:** No exponer si existe la cuenta en mensajes específicos.
- **ACC-08-NO03:** No habilitar rutas por solo cambiar rol en la URL.

**Excepciones y situaciones de error:** Cuenta desactivada o sin asignaciones: no emitir acceso comercial. La recuperación corresponde a `ACC-09`; el bloqueo simulado en demo, si se aprueba, se especifica en `ACC-06`.

**Ruta de interfaz actual:** sin ruta de credenciales; `/demo` es selector ficticio<br>
**Relación con diagrama:** 00:B/C/D/F/G/J.<br>
**Ramas relevantes:** B: sin sesión → credenciales; D:No → reintento o recuperación; D:Sí → verificar sesión/permisos; G:No → restricción, G:Sí → asignaciones. El diagrama describe acceso por credenciales para el producto.<br>
**Estado de implementación conocido:** No implementado. El diagrama definitivo describe ingreso mediante credenciales; sigue fuera del prototipo actual. Evidencia: `src/Landing.tsx` (RolePicker).<br>
**Verificación disponible:** No comprobado: no existe servicio de credenciales; la página `00` describe credenciales y validación, sin implementación en el prototipo.<br>
**Fuente de requisitos:** D00, V2; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### ACC-09 — Recuperación de acceso (flujo futuro)

**Rol principal:** Todos<br>
**Participantes:** Ninguno adicional<br>
**Objetivo:** Solo una solicitud válida y verificada restablece la credencial en el producto futuro.<br>
**Precondiciones:** Existe un servicio de identidad productivo y una cuenta cuya credencial puede restablecerse; no existe en la demo.<br>
**Ruta de navegación:** Inicio de sesión → Recuperar acceso<br>
**Prioridad:** Media

**Alcance de planificación:** Producción.<br>

**Pasos completos del recorrido**
1. Seleccionar recuperación.
2. Ingresar contacto.
3. Solicitar enlace o código.
4. Validar token.
5. Establecer nueva credencial.
6. Regresar a ingreso.

**Criterios de aceptación (debe hacer)**
- **ACC-09-CA01:** La solicitud muestra una respuesta neutra tanto para un contacto registrado como para uno desconocido; no afirma envío si no hay servicio conectado.
- **ACC-09-CA02:** Un token vencido o utilizado no cambia la credencial y ofrece solicitar uno nuevo.
- **ACC-09-CA03:** La política de invalidar sesiones anteriores se define antes de producción y se prueba con sesiones existentes; no se atribuye ese efecto a `/demo`.

**Comportamientos prohibidos (no debe hacer)**
- **ACC-09-NO01:** No mostrar credenciales previas.
- **ACC-09-NO02:** No revelar existencia de cuentas a terceros.
- **ACC-09-NO03:** No declarar enviado un mensaje si no existe envío.

**Excepciones y situaciones de error:** Token incorrecto, vencido o repetido: conservar credencial previa; reintentos repetidos siguen la política de seguridad futura sin confirmar existencia de la cuenta.

**Ruta de interfaz actual:** sin ruta de recuperación<br>
**Relación con diagrama:** 00:D:No → E:Recuperar acceso → E1 → C.<br>
**Ramas relevantes:** E también ofrece reintentar. El diagrama solo pide recuperación y retorno al ingreso; token, cambio de clave e invalidación de sesiones son detalle de producto futuro.<br>
**Estado de implementación conocido:** No implementado. Tokens, correo y recuperación reales quedan fuera del prototipo. Evidencia: —.<br>
**Verificación disponible:** No comprobado: no hay token ni servicio de recuperación; `00:E1` solo indica solicitar recuperación y volver al ingreso.<br>
**Fuente de requisitos:** D00, V2; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### ACC-10 — Cambio de rol activo de una misma persona

**Rol principal:** Usuario multirrol<br>
**Participantes:** Ninguno adicional<br>
**Objetivo:** Si se aprueba este alcance, una persona alterna asignaciones sin acumular permisos ni perder una operación pendiente sin aviso.<br>
**Precondiciones:** Una persona tiene dos asignaciones activas; se ha decidido incorporar acceso individual y función activa a la demo. Esta decisión sigue pendiente.<br>
**Ruta de navegación:** Menú de usuario → Cambiar función<br>
**Prioridad:** Alta

**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Abrir menú de identidad.
2. Listar solo asignaciones activas de esa persona, con rol y establecimiento.
3. Seleccionar función y alcance.
4. Validar contexto y redirigir.

**Criterios de aceptación (debe hacer)**
- **ACC-10-CA01:** Con Cajero en Providencia e Inventario en La Reina, la misma identidad puede activar una de esas asignaciones sin crear otra persona.
- **ACC-10-CA02:** Al pasar de Cajero a Inventario, el encabezado indica La Reina, el menú muestra Inventario y POS deja de estar disponible por navegación y URL; el cambio inverso restablece solo el alcance de Cajero.
- **ACC-10-CA03:** Con un carrito pendiente, intentar cambiar función muestra la advertencia de `ACC-05`; cancelarla conserva carrito y función anterior. La política al confirmar sigue por definir.

**Comportamientos prohibidos (no debe hacer)**
- **ACC-10-NO01:** No permitir seleccionar cualquier rol de demo en nombre de la misma persona.
- **ACC-10-NO02:** No mantener permisos del rol anterior al cambiar.
- **ACC-10-NO03:** No abandonar carrito sin aviso.

**Excepciones y situaciones de error:** Sin segunda asignación activa: no mostrar una función adicional; asignación revocada o persona desactivada: impedir selección y URL antigua. Una venta pendiente no se confirma ni descarta silenciosamente.

**Ruta de interfaz actual:** sin selector de función; `/demo` conserva perfiles fijos<br>
**Relación con diagrama:** 00:M:Sí → N → P → Q → S; Z:Cambiar contexto → J.<br>
**Ramas relevantes:** La selección de perfil y ámbito autorizado, y volver a consultar roles, están representados. No se dibuja advertencia por carrito pendiente; la función individual no existe en demo.<br>
**Estado de implementación conocido:** No implementado. Bloque 3 revertido; asignación múltiple no implica selector de función. Evidencia: `src/domain.ts` (userAssignments); `src/Landing.tsx` (RolePicker); `src/App.tsx` (Workspace).<br>
**Verificación disponible:** No comprobado: selector de función revertido; domain.test.ts solo prueba asignaciones múltiples.<br>
**Fuente de requisitos:** D00, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### ORG-08 — Configurar cajas y bodegas de una sucursal

**Rol principal:** Propietario<br>
**Participantes:** Admin. General delegado; Admin. Sucursal delegado<br>
**Objetivo:** Si se aprueba modelar recursos múltiples, cada caja o bodega queda identificada y acotada a su sucursal.<br>
**Precondiciones:** Sucursal autorizada y decisión de modelar varias cajas o bodegas identificadas; la demo actual no cubre ambos recursos por separado.<br>
**Ruta de navegación:** Sucursales → Detalle → Recursos de operación<br>
**Prioridad:** Alta

**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Seleccionar sucursal.
2. Abrir recursos.
3. Crear o editar caja/bodega identificada.
4. Asociar responsables permitidos.
5. Guardar y revisar disponibilidad.

**Criterios de aceptación (debe hacer)**
- **ORG-08-CA01:** Una caja o bodega nueva conserva el ID de la sucursal elegida y no aparece en otra sucursal sin asignación explícita.
- **ORG-08-CA02:** Dos cajas de una misma sucursal tienen identificadores distintos y movimientos/turnos consultables por separado.
- **ORG-08-CA03:** Si una caja tiene turno abierto, la acción de baja se bloquea y conserva caja, turno y movimientos; la política de baja definitiva queda por definir.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-08-NO01:** No confundir bodega con sucursal.
- **ORG-08-NO02:** No dar acceso a caja a trabajador no asignado.
- **ORG-08-NO03:** No borrar turnos históricos al desactivar caja.

**Excepciones y situaciones de error:** Identificador duplicado en la sucursal o responsable sin asignación allí: no guardar. Caja con turno abierto: bloquear baja y explicar qué turno debe resolverse.

**Ruta de interfaz actual:** `/app/owner/sucursales` y `/app/:role/caja` (sin recursos múltiples)<br>
**Relación con diagrama:** 01:J; 04:B; 06:B (mención de recursos).<br>
**Ramas relevantes:** Los diagramas mencionan sucursales, cajas y bodegas asignadas, pero no alta/edición de varias cajas o bodegas ni política de baja.<br>
**Estado de implementación conocido:** Parcialmente implementado. Caja simulada por sucursal; bodega y asignación a persona no modeladas. Evidencia: `src/App.tsx` (Branches), `Cash`.<br>
**Verificación disponible:** No comprobado integralmente: no existen dos cajas y dos bodegas configurables en la misma sucursal.<br>
**Fuente de requisitos:** D01, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### ORG-09 — Configurar políticas comerciales por marca o sucursal

**Rol principal:** Propietario<br>
**Participantes:** Admin. General delegado<br>
**Objetivo:** Las reglas comerciales muestran su origen y solo cambian operaciones futuras dentro del alcance autorizado.<br>
**Precondiciones:** Marca/sucursal existente y privilegio de configuración.<br>
**Ruta de navegación:** Configuración → Políticas comerciales<br>
**Prioridad:** Alta

**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Elegir entidad.
2. Editar máximos de descuento, fiado y autorizaciónes.
3. Revisar herencia y excepciones.
4. Guardar.
5. Probar solicitud sobre y bajo el límite.

**Criterios de aceptación (debe hacer)**
- **ORG-09-CA01:** Cada límite visible indica si proviene de organización, marca o sucursal y cuál valor prevalece para una operación local.
- **ORG-09-CA02:** Al cambiar un límite, una operación nueva aplica el valor vigente; una venta o autorización ya registrada conserva el valor y resultado histórico.
- **ORG-09-CA03:** Administrador General con delegación específica edita solo los parámetros y marcas concedidos; sin ella consulta o solicita autorización.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-09-NO01:** No otorgar poder de aprobar por solo modificar política.
- **ORG-09-NO02:** No aplicar parámetros de marca A a B.
- **ORG-09-NO03:** No reescribir ventas pasadas.

**Excepciones y situaciones de error:** Límite negativo, valor incompatible con política superior o delegación revocada: no guardar y mantener el valor previo. La regla de herencia y quién aprueba excepciones requieren decisión.

**Ruta de interfaz actual:** `/app/owner/ajustes` (lectura limitada en otros roles)<br>
**Relación con diagrama:** 01:G:Configuración → O; 02:J:Configuración → T; 03:H:Configuración → R.<br>
**Ramas relevantes:** El alcance delegado/local se comprueba por Q/U/S; políticas específicas requieren la matriz v9 y decisión.<br>
**Estado de implementación conocido:** Parcialmente implementado. Parámetros locales existen; alcance marca/sucursal y cambios delegados incompletos. Evidencia: `src/App.tsx` (SettingsPage).<br>
**Verificación disponible:** Prueba parcial: navigation.test.tsx cubre quién edita Configuración. Herencia y límites comerciales no comprobados.<br>
**Fuente de requisitos:** D01, D03, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### ORG-10 — Revisar y cambiar responsable de sucursal

**Rol principal:** Propietario<br>
**Participantes:** Admin. General delegado<br>
**Objetivo:** La responsabilidad de una sucursal cambia de forma trazable sin alterar otros establecimientos ni asignaciones personales.<br>
**Precondiciones:** Sucursal existente con administrador asignado o vacante.<br>
**Ruta de navegación:** Sucursal → Responsables<br>
**Prioridad:** Alta

**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Abrir detalle.
2. Consultar responsables.
3. Seleccionar nuevo administrador elegible.
4. Definir alcance y fecha efectiva.
5. Confirmar.

**Criterios de aceptación (debe hacer)**
- **ORG-10-CA01:** Confirmar el cambio crea o modifica solo la asignación de Administrador de Sucursal de la persona elegida para ese local.
- **ORG-10-CA02:** Si se revoca la asignación anterior, esta queda inactiva sin borrar las demás funciones de la persona; el acceso individual debe reflejarlo cuando exista.
- **ORG-10-CA03:** La bitácora registra actor, fecha, sucursal, asignación anterior y nueva sin reescribir registros históricos.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-10-NO01:** No dar alcance a todas las marcas por el cambio.
- **ORG-10-NO02:** No dejar dos responsables únicos si política exige uno.
- **ORG-10-NO03:** No perder historial del anterior.

**Excepciones y situaciones de error:** Persona inactiva o fuera de organización: no confirmar. Si el cambio requiere aceptación o deja el local sin responsable, aplicar una política explícita todavía pendiente de decisión.

**Ruta de interfaz actual:** `/app/owner/equipo` (asignaciones; sin traspaso dedicado)<br>
**Relación con diagrama:** 01:J1:Editar → J3; K1:Asignar administrador → K3 → K5.<br>
**Ramas relevantes:** El cambio de responsables y la asignación de ámbito aparecen; unicidad, fecha efectiva y traspaso son detalles documentales.<br>
**Estado de implementación conocido:** Parcialmente implementado. Se asignan roles, pero no hay flujo único de traspaso de responsable. Evidencia: `src/App.tsx` (Branches), `Team`.<br>
**Verificación disponible:** Prueba parcial: domain.test.ts cubre cambio de asignación. Traspaso de responsable y acceso personal no comprobados.<br>
**Fuente de requisitos:** I9, V2; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### ORG-11 — Administración delegada: crear sucursal con permiso excepcional

**Rol principal:** Administrador General<br>
**Participantes:** Propietario<br>
**Objetivo:** Una excepción explícita habilita una creación concreta dentro de la marca autorizada, sin facultad general sobre la organización.<br>
**Precondiciones:** Propietario concedió permiso expreso en marca determinada.<br>
**Ruta de navegación:** Marca → Sucursales → Nueva sucursal<br>
**Prioridad:** Alta

**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Revisar permiso delegado.
2. Elegir marca dentro de alcance.
3. Completar datos y contribuyente.
4. Guardar.
5. Revisar marca y datos creados.

**Criterios de aceptación (debe hacer)**
- **ORG-11-CA01:** Una delegación vigente para crear sucursales en Marca A permite guardar allí una sucursal válida, sin crearla en Marca B.
- **ORG-11-CA02:** Sin delegación o con ella revocada/vencida, la creación se bloquea antes de mutar datos y se explica cómo solicitar autorización si ese canal se aprueba.
- **ORG-11-CA03:** La concesión y revocación registran propietario otorgante, Administrador General beneficiario, acción, marca y vigencia; no modifican el rol base.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-11-NO01:** No asumir permiso universal por rol.
- **ORG-11-NO02:** No poder seleccionar marca fuera de alcance.
- **ORG-11-NO03:** No registrar contribuyente ajeno.

**Excepciones y situaciones de error:** Delegación que vence o marca que cambia durante el formulario: revalidar al guardar y no crear la sucursal si ya no está autorizada. Datos o contribuyente inválidos mantienen formulario corregible.

**Ruta de interfaz actual:** `/app/generalAdmin/sucursales` (sin creación delegada)<br>
**Relación con diagrama:** 02:L1:Crear sucursal → L4 → U:No → U1/U2/U4.<br>
**Ramas relevantes:** El diagrama permite solicitar o iniciar según delegación; si se rechaza, U3 conserva estado. No concede facultad permanente.<br>
**Estado de implementación conocido:** No implementado. Matriz v9 marca acceso limitado; falta decisión sobre delegador, acción y alcance. Evidencia: `src/domain.ts` (grantDelegation); `src/App.tsx` (Branches).<br>
**Verificación disponible:** No comprobado: crear sucursal por delegación excepcional no tiene flujo ejecutable.<br>
**Fuente de requisitos:** D02, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### ORG-12 — Configuración comercial delegada del Administrador General

**Rol principal:** Administrador General<br>
**Participantes:** Ninguno adicional<br>
**Objetivo:** El Administrador General modifica únicamente reglas comerciales autorizadas de su marca sin adquirir control legal o de titularidad.<br>
**Precondiciones:** Permiso limitado concedido por propietario sobre marca definida.<br>
**Ruta de navegación:** Marca → Configuración → Parámetros delegados<br>
**Prioridad:** Alta

**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Abrir parámetros.
2. Ver campos permitidos y campos de consulta.
3. Editar valor delegado.
4. Confirmar.
5. Revisar auditoría.

**Criterios de aceptación (debe hacer)**
- **ORG-12-CA01:** Con delegación para un parámetro de Marca A, solo ese campo de A permite edición; los demás permanecen de consulta.
- **ORG-12-CA02:** Editar razón social, RUT o titularidad no se habilita por una delegación comercial y requiere facultad legal específica definida aparte.
- **ORG-12-CA03:** Revocar la delegación antes de guardar impide aplicar el cambio y conserva el valor anterior.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-12-NO01:** No cambiar titularidad ni asignar auto-permisos.
- **ORG-12-NO02:** No modificar organización entera desde una marca.
- **ORG-12-NO03:** No considerar lectura permiso de escritura.

**Excepciones y situaciones de error:** Valor inválido, marca ajena o suspendida, permiso vencido o revocado: no guardar y mostrar el motivo. Los parámetros delegables exactos requieren acuerdo del Propietario.

**Ruta de interfaz actual:** `/app/generalAdmin/ajustes` (consulta, sin edición delegada)<br>
**Relación con diagrama:** 02:J:Configuración → T → U/U2/U4.<br>
**Ramas relevantes:** U:Sí ejecuta; U:No solicita al Propietario y solo sigue con aprobación. Límites concretos de edición no están definidos.<br>
**Estado de implementación conocido:** No implementado. Lectura existe; facultades editables y límites no acordados. Evidencia: `src/App.tsx` (SettingsPage); `src/domain.ts` (grantDelegation).<br>
**Verificación disponible:** Prueba parcial: navigation.test.tsx muestra Configuración de solo lectura. Edición delegada no comprobada.<br>
**Fuente de requisitos:** D02, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### USR-07 — Asignar tareas y seguimiento del personal de sucursal

**Rol principal:** Administrador de Sucursal<br>
**Participantes:** Admin. General<br>
**Objetivo:** El equipo puede saber quién debe hacer una tarea, dónde y si fue completada, dentro del alcance autorizado.<br>
**Precondiciones:** Trabajadores autorizados y módulo calendario disponible.<br>
**Ruta de navegación:** Sucursal → Equipo/Calendario → Tareas<br>
**Prioridad:** Media

**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Seleccionar trabajador de la sucursal.
2. Crear actividad con responsable y fecha.
3. Guardar.
4. Consultar estado.
5. Registrar cumplimiento.

**Criterios de aceptación (debe hacer)**
- **USR-07-CA01:** Una tarea asignada a un trabajador de Providencia aparece en su sucursal y no en la agenda de La Reina ni a personas sin alcance allí.
- **USR-07-CA02:** El detalle conserva creador, responsable, sucursal, fecha objetivo y fecha de creación.
- **USR-07-CA03:** Solo una acción explícita de un actor autorizado cambia el estado de pendiente a completada y registra fecha del cambio.

**Comportamientos prohibidos (no debe hacer)**
- **USR-07-NO01:** No inventar asistencia laboral ni turnos automáticos.
- **USR-07-NO02:** No asignar a empleados de otro negocio.
- **USR-07-NO03:** No completar una tarea al solo visualizarla.

**Excepciones y situaciones de error:** Trabajador desactivado o de otra sucursal: no asignar. Actividad vencida sigue visible con estado de atraso; no se marca completada automáticamente.

**Ruta de interfaz actual:** `/app/admin/calendario` (actividad, sin responsable asignado)<br>
**Relación con diagrama:** 03:H:Personal → I; H:Calendario → P.<br>
**Ramas relevantes:** Se consultan tareas y se programan actividades; asignación de tarea a trabajador y ciclo de estados no están dibujados.<br>
**Estado de implementación conocido:** No implementado. Hay actividades, no asignación a trabajador ni ciclo de tarea. Evidencia: `src/App.tsx` (Calendar).<br>
**Verificación disponible:** No comprobado: Calendar permite actividades, no asignación y finalización de tareas personales.<br>
**Fuente de requisitos:** D03, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### USR-08 — Consultar y coordinar turnos operativos del equipo

**Rol principal:** Administrador de Sucursal<br>
**Participantes:** Supervisor de Caja<br>
**Objetivo:** La coordinación de turnos conserva responsables y evita cambios invisibles en una caja activa.<br>
**Precondiciones:** Sucursal con personal y cajas simuladas.<br>
**Ruta de navegación:** Equipo → Turnos / Caja<br>
**Prioridad:** Alta

**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Consultar trabajadores y cajas asignados.
2. Seleccionar turno.
3. Revisar responsable y horario.
4. Solicitar o efectuar ajuste autorizado.
5. Confirmar.

**Criterios de aceptación (debe hacer)**
- **USR-08-CA01:** Para cada turno consultado se muestran caja, sucursal, persona responsable, apertura y estado actual.
- **USR-08-CA02:** Si dos asignaciones de la misma caja se superponen en horario, se muestra el conflicto antes de guardar cualquier coordinación nueva.
- **USR-08-CA03:** Mientras un turno está abierto, cambiar responsable exige cierre o traspaso registrado con actor y hora; la política de traspaso sigue por definir.

**Comportamientos prohibidos (no debe hacer)**
- **USR-08-NO01:** No tratar turno de caja como jornada laboral formal si no está modelado.
- **USR-08-NO02:** No eliminar histórico al editar responsable.
- **USR-08-NO03:** No asignar persona sin permiso de caja.

**Excepciones y situaciones de error:** Caja en arqueo o turno activo sin supervisor exigido por política: no aplicar cambio silencioso. Un solapamiento mantiene el turno anterior y señala los dos horarios en conflicto.

**Ruta de interfaz actual:** `/app/admin/caja` y `/app/admin/equipo` (sin planificación de turnos)<br>
**Relación con diagrama:** 03:H:Personal → I; 04:G:Aperturas y cierres → I.<br>
**Ramas relevantes:** Los turnos se consultan; reasignación y traspaso de caja activa no aparecen.<br>
**Estado de implementación conocido:** Parcialmente implementado. Turnos de caja existen; planificación/asignación personal no. Evidencia: `src/App.tsx` (Cash), `Team`.<br>
**Verificación disponible:** No comprobado: turnos de caja existen, sin prueba de planificación o traspaso de responsable.<br>
**Fuente de requisitos:** D03, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### USR-09 — Consultar historial de acciones y delegaciones

**Rol principal:** Propietario<br>
**Participantes:** Admin. General delegado; Admin. Sucursal limitado<br>
**Objetivo:** Un gestor autorizado reconstruye quién concedió, cambió o revocó cada acceso sin perder el historial de personas desactivadas.<br>
**Precondiciones:** Eventos de cambio de rol o configuración.<br>
**Ruta de navegación:** Usuarios y Roles → Actividad<br>
**Prioridad:** Media

**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Seleccionar ámbito autorizado.
2. Filtrar tipo, actor y fecha.
3. Abrir detalle.
4. Consultar valores previos y nuevos permitidos.

**Criterios de aceptación (debe hacer)**
- **USR-09-CA01:** Cada concesión muestra otorgante, beneficiario, acción, organización/marca/sucursal, fecha y vigencia registrada.
- **USR-09-CA02:** Revocar una delegación agrega un evento con actor y fecha sin borrar el evento de concesión.
- **USR-09-CA03:** Filtrar por actor, tipo o período no revela eventos de una marca o sucursal fuera del alcance del espectador.

**Comportamientos prohibidos (no debe hacer)**
- **USR-09-NO01:** No publicar acciones de otras organizaciones.
- **USR-09-NO02:** No permitir borrar rastro desde la ficha de usuario.
- **USR-09-NO03:** No confundir rol con identidad.

**Excepciones y situaciones de error:** Sin eventos en el filtro: estado vacío sin mezclar datos de otra entidad. Si una persona está desactivada, sus eventos anteriores permanecen consultables por un gestor autorizado; un evento incompleto se identifica como tal.

**Ruta de interfaz actual:** `/app/owner/equipo` y bitácora local (sin historial filtrable completo)<br>
**Relación con diagrama:** 01:Q7; 02:U10; 07:G:Auditoría → O.<br>
**Ramas relevantes:** Los cambios se registran y la plataforma consulta auditoría técnica. Una vista filtrable por actor/delegación no está dibujada.<br>
**Estado de implementación conocido:** Parcialmente implementado. Bitácora local existe; actor/fecha estructurados e historial por persona incompletos. Evidencia: `src/App.tsx` (Team), `DelegationsPanel`; `src/domain.ts` (State.audit).<br>
**Verificación disponible:** Prueba parcial: domain.test.ts cubre revocaciónes; historial filtrable por actor y alcance no comprobado.<br>
**Fuente de requisitos:** D01–D02, I9, V2; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### CAJ-08 — Supervisor gestiona incidencia de pago rechazado o incierto

**Rol principal:** Supervisor de Caja  
**Participantes:** Cajero; Admin. Sucursal  
**Objetivo:** Un pago incierto no se registra dos veces. La incidencia conserva referencia de caja, venta, actor y fecha.<br>
**Precondiciones:** Intento de pago no confirmado; venta en estado pendiente.  
**Ruta de navegación:** Caja → Incidencias → Detalle de pago  
**Prioridad:** Crítica
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Abrir caso desde POS.
2. Revisar referencia y estado.
3. Comprobar si existe cobro confirmado.
4. Seleccionar reintentar, cancelar o escalar.
5. Cerrar caso documentando resultado.

**Criterios de aceptación (debe hacer)**
- **CAJ-08-CA01:** Un pago incierto no se registra dos veces.
- **CAJ-08-CA02:** La incidencia conserva referencia de caja, venta, actor y fecha.
- **CAJ-08-CA03:** La resolución requiere evidencia de resultado antes de cerrar.

**Comportamientos prohibidos (no debe hacer)**
- **CAJ-08-NO01:** No asumir pago aprobado por tiempo transcurrido.
- **CAJ-08-NO02:** No ejecutar dos cobros por botón doble.
- **CAJ-08-NO03:** No borrar la venta pendiente sin dejar motivo.

**Excepciones y situaciones de error:** Confirmación tardía; Dos señales contradictorias; Sin autoridad para resolver.

**Ruta de interfaz actual:** `/app/:role/caja`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).
**Fuente de requisitos:** D04, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### CAJ-09 — Entrega de turno con incidencias pendientes

**Rol principal:** Supervisor de Caja  
**Participantes:** Cajero; Admin. Sucursal  
**Objetivo:** La nueva persona ve incidencias pendientes. El historial distingue entrega de cierre.<br>
**Precondiciones:** Caja abierta o turno por cerrar con solicitudes pendientes.  
**Ruta de navegación:** Caja → Turno → Entregar  
**Prioridad:** Alta
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Abrir turno.
2. Listar pendientes.
3. Asignar responsable siguiente según permiso.
4. Registrar saldo/estado y observaciones.
5. Confirmar entrega.

**Criterios de aceptación (debe hacer)**
- **CAJ-09-CA01:** La nueva persona ve incidencias pendientes.
- **CAJ-09-CA02:** El historial distingue entrega de cierre.
- **CAJ-09-CA03:** No se pierden movimientos ni pendientes durante traspaso.

**Comportamientos prohibidos (no debe hacer)**
- **CAJ-09-NO01:** No borrar diferencias ni solicitudes al entregar.
- **CAJ-09-NO02:** No atribuir movimientos anteriores al receptor.
- **CAJ-09-NO03:** No cerrar automáticamente casos sin resolución.

**Excepciones y situaciones de error:** Receptor no disponible; Pendiente bloqueante; Diferencia de efectivo.

**Ruta de interfaz actual:** `/app/:role/caja`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).
**Fuente de requisitos:** D00, D05, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### POS-12 — Supervisor registra venta en POS con permiso específico

**Rol principal:** Supervisor de Caja  
**Participantes:** Ninguno adicional  
**Objetivo:** Se identifica al Supervisor como ejecutor. Se aplican validaciones comerciales iguales que al cajero.<br>
**Precondiciones:** Permiso operativo POS y caja/turno asignado.  
**Ruta de navegación:** Supervisor → POS / Ventas  
**Prioridad:** Alta
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Abrir POS desde supervisión.
2. Comprobar caja activa.
3. Escanear productos.
4. Cobrar de forma simulada.
5. Revisar venta.

**Criterios de aceptación (debe hacer)**
- **POS-12-CA01:** Se identifica al Supervisor como ejecutor.
- **POS-12-CA02:** Se aplican validaciones comerciales iguales que al cajero.
- **POS-12-CA03:** Se respeta el ámbito de caja y turno.

**Comportamientos prohibidos (no debe hacer)**
- **POS-12-NO01:** No habilitar POS a todo supervisor sin permiso.
- **POS-12-NO02:** No otorgarle acceso a otras cajas.
- **POS-12-NO03:** No saltarse autorización por su rol.

**Excepciones y situaciones de error:** Caja cerrada; Sin permisos; Pago rechazado.

**Ruta de interfaz actual:** `/app/:role/pos` y `/app/:role/ventas`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).
**Fuente de requisitos:** I9, V2; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### POS-13 — Cajero consulta productos y precios sin iniciar venta

**Rol principal:** Cajero / Vendedor  
**Participantes:** Supervisor  
**Objetivo:** La consulta muestra precio y stock de sucursal activa. La consulta no altera carrito ni existencias.<br>
**Precondiciones:** Sucursal activa con catálogo.  
**Ruta de navegación:** POS → Buscar producto / Consultar  
**Prioridad:** Media
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Abrir búsqueda.
2. Ingresar nombre o GTIN.
3. Ver precio local y disponibilidad.
4. Cerrar consulta.

**Criterios de aceptación (debe hacer)**
- **POS-13-CA01:** La consulta muestra precio y stock de sucursal activa.
- **POS-13-CA02:** La consulta no altera carrito ni existencias.
- **POS-13-CA03:** Si no existe, se informa sin crear producto.

**Comportamientos prohibidos (no debe hacer)**
- **POS-13-NO01:** No exponer costo/margen sin permiso.
- **POS-13-NO02:** No agregar artículo por solo consultarlo.
- **POS-13-NO03:** No mostrar stock de otro local como disponible.

**Excepciones y situaciones de error:** Código inexistente; Stock en cero; Producto inactivo.

**Ruta de interfaz actual:** `/app/:role/pos` y `/app/:role/ventas`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).
**Fuente de requisitos:** I9, V2; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### POS-14 — Cajero consulta ventas propias autorizadas

**Rol principal:** Cajero / Vendedor  
**Participantes:** Ninguno adicional  
**Objetivo:** El listado respeta rol, caja y ámbito permitido. Los pagos y estados se identifican de forma separada.<br>
**Precondiciones:** Turno abierto/cerrado con ventas históricas.  
**Ruta de navegación:** POS → Historial / Mis ventas  
**Prioridad:** Media
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Abrir historial.
2. Filtrar fecha y turno permitido.
3. Abrir detalle.
4. Solicitar corrección si aplica.

**Criterios de aceptación (debe hacer)**
- **POS-14-CA01:** El listado respeta rol, caja y ámbito permitido.
- **POS-14-CA02:** Los pagos y estados se identifican de forma separada.
- **POS-14-CA03:** Las consultas no modifican la transacción.

**Comportamientos prohibidos (no debe hacer)**
- **POS-14-NO01:** No mostrar todas las ventas multi-organización.
- **POS-14-NO02:** No permitir devolución desde solo consulta sin permiso.
- **POS-14-NO03:** No mostrar credenciales ni datos innecesarios.

**Excepciones y situaciones de error:** Venta no hallada; Turno viejo; Consulta de otra sucursal.

**Ruta de interfaz actual:** `/app/:role/pos` y `/app/:role/ventas`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).
**Fuente de requisitos:** I9, V2; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### POS-15 — Comprobante pendiente y regularización simulada

**Rol principal:** Cajero  
**Participantes:** Supervisor de Caja; Administrador de Sucursal  
**Objetivo:** Dado documento pendiente, cuando se consulta, se ve estado sin inventar número de folio. La emisión simulada no implica emisión SII real.<br>
**Precondiciones:** Venta registrada con documento sin confirmación.  
**Ruta de navegación:** POS → Detalle venta → Documento  
**Prioridad:** Alta
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Abrir transacción.
2. Ver pago y documento por separado.
3. Registrar incidencia.
4. Escalar regularización.
5. Consultar resultado.

**Criterios de aceptación (debe hacer)**
- **POS-15-CA01:** Dado documento pendiente, cuando se consulta, se ve estado sin inventar número de folio.
- **POS-15-CA02:** La emisión simulada no implica emisión SII real.
- **POS-15-CA03:** Se registra vínculo entre comprobante, venta y revisión.

**Comportamientos prohibidos (no debe hacer)**
- **POS-15-NO01:** No marcar documento emitido automáticamente por cobro.
- **POS-15-NO02:** No reintentar de forma que duplique documento.
- **POS-15-NO03:** No permitir enviar comprobante tributario ficticio como real.

**Excepciones y situaciones de error:** Servicio externo no disponible; Estado incierto; Solicitud duplicada.

**Ruta de interfaz actual:** `/app/:role/pos` y `/app/:role/ventas`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).
**Fuente de requisitos:** D04–D05, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### INV-13 — Devolución de mercadería al proveedor

**Rol principal:** Encargado de Inventario  
**Participantes:** Administrador de Sucursal  
**Objetivo:** Se vincula al proveedor y recepción original. El stock se reduce solo si las unidades salen físicamente.<br>
**Precondiciones:** Productos recibidos o comprados; proveedor y movimiento identificables.  
**Ruta de navegación:** Compras → Orden → Devolución a proveedor  
**Prioridad:** Alta
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Seleccionar orden o recepción.
2. Elegir productos/cantidades y motivo.
3. Solicitar autorización según política.
4. Registrar salida y documento de devolución simulado.
5. Consultar estado.

**Criterios de aceptación (debe hacer)**
- **INV-13-CA01:** Se vincula al proveedor y recepción original.
- **INV-13-CA02:** El stock se reduce solo si las unidades salen físicamente.
- **INV-13-CA03:** La cantidad devuelta no supera unidades disponibles de la recepción/lote.

**Comportamientos prohibidos (no debe hacer)**
- **INV-13-NO01:** No confundir con devolución al cliente.
- **INV-13-NO02:** No crear crédito comercial real sin confirmación.
- **INV-13-NO03:** No reducir stock antes de despacho confirmado.

**Excepciones y situaciones de error:** Mercadería dañada; Producto ya vendido; Devolución parcial.

**Ruta de interfaz actual:** `/app/:role/inventario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).
**Fuente de requisitos:** I9, V2; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### INV-14 — Encargado consulta indicadores logísticos de su ámbito

**Rol principal:** Encargado de Inventario  
**Participantes:** Ninguno adicional  
**Objetivo:** Las métricas derivan de existencias actuales. El vencimiento se calcula respecto a la fecha actual.<br>
**Precondiciones:** Inventario y eventos registrados en sucursal/bodega asignada.  
**Ruta de navegación:** Inventario → Resumen / Alertas  
**Prioridad:** Alta
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Abrir resumen.
2. Filtrar sucursal autorizada.
3. Revisar stock bajo y vencimientos.
4. Abrir productos o movimientos.
5. Regresar.

**Criterios de aceptación (debe hacer)**
- **INV-14-CA01:** Las métricas derivan de existencias actuales.
- **INV-14-CA02:** El vencimiento se calcula respecto a la fecha actual.
- **INV-14-CA03:** Puede identificar el movimiento detrás de una diferencia.

**Comportamientos prohibidos (no debe hacer)**
- **INV-14-NO01:** No mostrar compras o margen financiero completo sin permiso.
- **INV-14-NO02:** No usar fecha fija para vencimiento.
- **INV-14-NO03:** No mezclar stock de sucursales.

**Excepciones y situaciones de error:** Sin datos; Producto sin fecha; Otro lote con vencimiento distinto.

**Ruta de interfaz actual:** `/app/:role/inventario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).
**Fuente de requisitos:** I9, V2; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### INV-15 — Recepción con discrepancias ligada a orden y lote

**Rol principal:** Encargado de Inventario  
**Participantes:** Administrador de Sucursal  
**Objetivo:** Las 6 unidades aceptadas aumentan stock y 4 siguen pendientes. El registro identifica línea, proveedor, lote, responsable y fecha.<br>
**Precondiciones:** Orden con 10 unidades esperadas, primera entrega 6 y 4 pendientes.  
**Ruta de navegación:** Compras → Orden → Recepciones → Discrepancia  
**Prioridad:** Crítica
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Abrir orden.
2. Registrar cantidades y lote por línea.
3. Indicar faltante, daño o excedente.
4. Solicitar decisión.
5. Confirmar cantidades aceptadas.

**Criterios de aceptación (debe hacer)**
- **INV-15-CA01:** Las 6 unidades aceptadas aumentan stock y 4 siguen pendientes.
- **INV-15-CA02:** El registro identifica línea, proveedor, lote, responsable y fecha.
- **INV-15-CA03:** Una segunda recepción de 4 cierra el pendiente sin duplicar las 6.

**Comportamientos prohibidos (no debe hacer)**
- **INV-15-NO01:** No aplicar 10 por confundir solicitado con recibido.
- **INV-15-NO02:** No dejar diferencia solo como nota sin relación a la orden.
- **INV-15-NO03:** No actualizar inventario si recepción se cancela.

**Excepciones y situaciones de error:** Diferencia por daño; Excedente; Producto desconocido.

**Ruta de interfaz actual:** `/app/:role/inventario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).
**Fuente de requisitos:** D06, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### INV-16 — Conteo y ajuste por ubicación autorizada

**Rol principal:** Encargado de Inventario  
**Participantes:** Administrador de Sucursal  
**Objetivo:** El ajuste afecta únicamente la ubicación indicada. El movimiento conserva antes, después, motivo y actor.<br>
**Precondiciones:** Producto disponible en dos bodegas o sucursales.  
**Ruta de navegación:** Inventario → Conteos → Ubicación  
**Prioridad:** Alta
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Seleccionar ubicación.
2. Contar unidades.
3. Registrar diferencia.
4. Enviar solicitud cuando corresponde.
5. Confirmar aprobación.

**Criterios de aceptación (debe hacer)**
- **INV-16-CA01:** El ajuste afecta únicamente la ubicación indicada.
- **INV-16-CA02:** El movimiento conserva antes, después, motivo y actor.
- **INV-16-CA03:** La denegación mantiene stock inalterado.

**Comportamientos prohibidos (no debe hacer)**
- **INV-16-NO01:** No replicar conteo a otras bodegas.
- **INV-16-NO02:** No permitir stock negativo sin política.
- **INV-16-NO03:** No reusar aprobación de otro producto.

**Excepciones y situaciones de error:** Ubicación cerrada; Conteo concurrente; Permiso revocado.

**Ruta de interfaz actual:** `/app/:role/inventario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).
**Fuente de requisitos:** I9, V2; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### SUP-05 — Consultar métricas de disponibilidad y alertas técnicas

**Rol principal:** Superadministrador  
**Participantes:** Ninguno adicional  
**Objetivo:** Cada indicador técnico de ejemplo lleva la etiqueta «Simulación» y no se describe como lectura de una conexión real. En Monitoreo no aparecen nombres de clientes finales, ventas ni saldos; una URL comercial directa sigue bloqueada.<br>
**Precondiciones:** Datos técnicos simulados o métricas disponibles.  
**Ruta de navegación:** Plataforma → Monitoreo  
**Prioridad:** Media
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Abrir monitoreo.
2. Filtrar servicio/período.
3. Revisar alerta y estado.
4. Consultar detalle técnico.

**Criterios de aceptación (debe hacer)**
- **SUP-05-CA01:** Cada indicador técnico de ejemplo lleva la etiqueta «Simulación» y no se describe como lectura de una conexión real.
- **SUP-05-CA02:** En Monitoreo no aparecen nombres de clientes finales, ventas ni saldos; una URL comercial directa sigue bloqueada.
- **SUP-05-CA03:** Cada incidencia técnica presenta fecha/hora de actualización y estado; si el dato es fijo, se identifica como ejemplo sin frescura simulada.

**Comportamientos prohibidos (no debe hacer)**
- **SUP-05-NO01:** No presentar indicadores inventados como telemetría real.
- **SUP-05-NO02:** No acceder a fiados por monitoreo.
- **SUP-05-NO03:** No confundir alerta técnica con venta.

**Excepciones y situaciones de error:** Métrica no disponible; Alerta sin resolver; Servicio degradado.

**Ruta de interfaz actual:** `/app/superadmin/plataforma`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `07`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).
**Fuente de requisitos:** D07, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### SUP-06 — Gestionar integración global o incidencia técnica

**Rol principal:** Superadministrador  
**Participantes:** Ninguno adicional  
**Objetivo:** El ajuste global no altera impuestos ni pagos de cliente sin autorización. Se registra operador y momento.<br>
**Precondiciones:** Servicio de demostración con configuración técnica restringida.  
**Ruta de navegación:** Plataforma → Servicios/Integraciones  
**Prioridad:** Media
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Consultar servicios habilitados.
2. Seleccionar parámetro técnico autorizado.
3. Confirmar cambio.
4. Registrar evento y resultado.

**Criterios de aceptación (debe hacer)**
- **SUP-06-CA01:** El ajuste global no altera impuestos ni pagos de cliente sin autorización.
- **SUP-06-CA02:** Se registra operador y momento.
- **SUP-06-CA03:** Se muestra claramente si la integración es simulada.

**Comportamientos prohibidos (no debe hacer)**
- **SUP-06-NO01:** No manejar claves reales en frontend.
- **SUP-06-NO02:** No cambiar datos legales de sucursal desde configuración global.
- **SUP-06-NO03:** No simular certificación tributaria.

**Excepciones y situaciones de error:** Configuración inválida; Servicio externo caído; Requiere aprobación.

**Ruta de interfaz actual:** `/app/superadmin/plataforma`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `07`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).
**Fuente de requisitos:** D07, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### SUP-07 — Gestión administrativa de usuario global sin acceso comercial

**Rol principal:** Superadministrador  
**Participantes:** Ninguno adicional  
**Objetivo:** Los cambios afectan al usuario correcto. Se preserva su historial de auditoría.<br>
**Precondiciones:** Cuenta de servicio existente.  
**Ruta de navegación:** Plataforma → Usuarios globales  
**Prioridad:** Alta
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Buscar usuario de plataforma.
2. Ver estado y ámbito.
3. Suspender, activar o gestionar acceso técnico autorizado.
4. Confirmar.

**Criterios de aceptación (debe hacer)**
- **SUP-07-CA01:** Los cambios afectan al usuario correcto.
- **SUP-07-CA02:** Se preserva su historial de auditoría.
- **SUP-07-CA03:** El operador no adquiere permiso para vender por gestionar la cuenta.

**Comportamientos prohibidos (no debe hacer)**
- **SUP-07-NO01:** No editar ventas o stock del cliente.
- **SUP-07-NO02:** No acceder a datos comerciales sin modo de soporte autorizado.
- **SUP-07-NO03:** No convertir cuenta de servicio en propietario.

**Excepciones y situaciones de error:** Usuario inexistente; Cuenta en revisión; Solicitud de soporte.

**Ruta de interfaz actual:** `/app/superadmin/plataforma`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `07`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).
**Fuente de requisitos:** D07, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### CFG-01 — Configurar medios de pago simulados por sucursal

**Rol principal:** Propietario  
**Participantes:** Admin. General delegado  
**Objetivo:** El POS muestra solo métodos habilitados. Se informa claramente que la transacción es simulada.<br>
**Precondiciones:** Sucursal y contribuyente configurados.  
**Ruta de navegación:** Configuración → Medios de pago  
**Prioridad:** Alta
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Elegir sucursal.
2. Habilitar medios simulados.
3. Definir terminal o modalidad permitida.
4. Confirmar.
5. Comprobar POS.

**Criterios de aceptación (debe hacer)**
- **CFG-01-CA01:** El POS muestra solo métodos habilitados.
- **CFG-01-CA02:** Se informa claramente que la transacción es simulada.
- **CFG-01-CA03:** Los cambios aplican al ámbito seleccionado.

**Comportamientos prohibidos (no debe hacer)**
- **CFG-01-NO01:** No solicitar credenciales reales de proveedor en demo.
- **CFG-01-NO02:** No habilitar métodos a todas las sucursales por defecto.
- **CFG-01-NO03:** No declarar pago autorizado por solo seleccionar método.

**Excepciones y situaciones de error:** Método desactivado; Terminal no configurado; Cambio durante venta abierta.

**Ruta de interfaz actual:** `/app/:role/ajustes`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `01`, `02`, `03`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).
**Fuente de requisitos:** D02, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### CFG-02 — Configurar servicio de documentos tributarios simulado

**Rol principal:** Propietario  
**Participantes:** Admin. General excepcional  
**Objetivo:** La UI distingue modo demo de emisión real. La configuración se asocia a contribuyente/sucursal.<br>
**Precondiciones:** Sucursal con Empresa/Contribuyente.  
**Ruta de navegación:** Configuración → Documentos tributarios  
**Prioridad:** Alta
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Abrir configuración.
2. Revisar contribuyente vinculado.
3. Elegir modo demo e identificación.
4. Guardar.
5. Comprobar simulación de venta.

**Criterios de aceptación (debe hacer)**
- **CFG-02-CA01:** La UI distingue modo demo de emisión real.
- **CFG-02-CA02:** La configuración se asocia a contribuyente/sucursal.
- **CFG-02-CA03:** Los estados y referencias quedan separados de pago.

**Comportamientos prohibidos (no debe hacer)**
- **CFG-02-NO01:** No emitir folios inventados como oficiales.
- **CFG-02-NO02:** No alterar documentos anteriores silenciosamente.
- **CFG-02-NO03:** No presentar integración SII como activa sin conexión.

**Excepciones y situaciones de error:** Contribuyente faltante; Configuración inválida; Intento de emisión duplicada.

**Ruta de interfaz actual:** `/app/:role/ajustes`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `01`, `02`, `03`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).
**Fuente de requisitos:** D02–D03, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### CAL-03 — Consultar y marcar actividad de calendario de sucursal

**Rol principal:** Administrador de Sucursal  
**Participantes:** Inventario limitado; Cajero consulta  
**Objetivo:** Los cambios de estado son explícitos. El evento conserva ámbito y responsable.<br>
**Precondiciones:** Actividades registradas y asignadas.  
**Ruta de navegación:** Sucursal → Calendario → Actividad  
**Prioridad:** Media
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Abrir calendario.
2. Filtrar tareas permitidas.
3. Consultar responsable y fecha.
4. Registrar avance si puede.
5. Marcar completada bajo permiso.

**Criterios de aceptación (debe hacer)**
- **CAL-03-CA01:** Los cambios de estado son explícitos.
- **CAL-03-CA02:** El evento conserva ámbito y responsable.
- **CAL-03-CA03:** El cajero solo puede consultar si su rol es C.

**Comportamientos prohibidos (no debe hacer)**
- **CAL-03-NO01:** No cambiar tareas ajenas.
- **CAL-03-NO02:** No confirmar entrega de mercadería por marcar calendario.
- **CAL-03-NO03:** No filtrar datos de otra marca.

**Excepciones y situaciones de error:** Tarea vencida; Sin permisos; Actividad cancelada.

**Ruta de interfaz actual:** `/app/:role/calendario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `03`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).
**Fuente de requisitos:** I9, V2; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### DEV-06 — Supervisor verifica venta original y reintegro

**Rol principal:** Supervisor de Caja  
**Participantes:** Cajero  
**Objetivo:** Aprobación conserva operación/importe/autor y fecha. La ejecución se registra una sola vez.<br>
**Precondiciones:** Devolución autorizada para transacción existente.  
**Ruta de navegación:** Autorizaciones → Devolución → Venta original  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Abrir solicitud.
2. Examinar venta, productos y pago.
3. Comprobar cantidad retornable y estado tributario.
4. Autorizar o escalar.
5. Registrar ejecución independiente.

**Criterios de aceptación (debe hacer)**
- **DEV-06-CA01:** Aprobación conserva operación/importe/autor y fecha.
- **DEV-06-CA02:** La ejecución se registra una sola vez.
- **DEV-06-CA03:** Reintegro respeta medio y política de la venta.

**Comportamientos prohibidos (no debe hacer)**
- **DEV-06-NO01:** No aprobar un monto mayor al elegible.
- **DEV-06-NO02:** No devolver stock de producto no apto automáticamente.
- **DEV-06-NO03:** No convertir anulación en devolución.

**Excepciones y situaciones de error:** Venta no encontrada; Documento pendiente; Venta de otra sucursal.

**Ruta de interfaz actual:** `/app/:role/ventas` → `/app/:role/autorizaciones`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).
**Fuente de requisitos:** D04, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### CAJ-10 — Cajero realiza arqueo y solicita cierre supervisor

**Rol principal:** Cajero  
**Participantes:** Supervisor de Caja  
**Objetivo:** El cajero puede registrar conteo aun cuando supervisor deba autorizar cierre. El historial registra ejecutor y aprobador.<br>
**Precondiciones:** Caja y turno activos; autorización de cierre según política.  
**Ruta de navegación:** Caja → Arqueo → Solicitar cierre  
**Prioridad:** Alta
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Contar efectivo.
2. Confirmar importe.
3. Revisar diferencia.
4. Solicitar supervisión cuando corresponda.
5. Ver resultado y resumen.

**Criterios de aceptación (debe hacer)**
- **CAJ-10-CA01:** El cajero puede registrar conteo aun cuando supervisor deba autorizar cierre.
- **CAJ-10-CA02:** El historial registra ejecutor y aprobador.
- **CAJ-10-CA03:** Si el supervisor rechaza la solicitud de cierre, el turno continúa abierto, conserva sus movimientos y el arqueo rechazado permanece en el historial con motivo y responsable.

**Comportamientos prohibidos (no debe hacer)**
- **CAJ-10-NO01:** No cerrar sin autorización cuando política lo requiere.
- **CAJ-10-NO02:** No borrar descuadre.
- **CAJ-10-NO03:** No atribuir conteo del cajero al supervisor.

**Excepciones y situaciones de error:** Monto incongruente; Supervisor ausente; Operación POS pendiente.

**Ruta de interfaz actual:** `/app/:role/caja`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `04`, `05`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).
**Fuente de requisitos:** D05, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### REP-06 — Comparar ventas y cobros por período sin doble contabilización

**Rol principal:** Propietario  
**Participantes:** Admin. General; Admin. Sucursal  
**Objetivo:** Las ventas reflejan 15000 de operaciones confirmadas. Los cobros reflejan 12000 si todo ocurre en el período, separados de ventas.<br>
**Precondiciones:** Venta contado 10000, venta fiado 5000, abono posterior 2000.  
**Ruta de navegación:** Reportes → Resultados → Comparar  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Registrar operaciones de ejemplo.
2. Consultar ventas período.
3. Consultar cobros período.
4. Consultar deuda final.
5. Filtrar fechas y sucursales.

**Criterios de aceptación (debe hacer)**
- **REP-06-CA01:** Las ventas reflejan 15000 de operaciones confirmadas.
- **REP-06-CA02:** Los cobros reflejan 12000 si todo ocurre en el período, separados de ventas.
- **REP-06-CA03:** La deuda remanente es 3000.
- **REP-06-CA04:** Los filtros aplican sobre fechas de eventos correctos.

**Comportamientos prohibidos (no debe hacer)**
- **REP-06-NO01:** No sumar abono como nueva venta.
- **REP-06-NO02:** No llamar utilidad a cobros netos.
- **REP-06-NO03:** No contar retiro personal como gasto operacional.

**Excepciones y situaciones de error:** Abono fuera del período; Devolución parcial; Costo desconocido.

**Ruta de interfaz actual:** `/app/:role/reportes` o `/app/:role/dashboard`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `01`, `02`, `03`, `04`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).
**Fuente de requisitos:** I9, V2; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### AUT-04 — Escalar solicitud al responsable siguiente dentro del alcance

**Rol principal:** Cajero  
**Participantes:** Supervisor de Caja; Administradores  
**Objetivo:** El escalamiento conserva identidad y referencia de operación. Un usuario sin autoridad no puede aprobar.<br>
**Precondiciones:** Solicitud abierta que supera el límite del primer aprobador.  
**Ruta de navegación:** Autorizaciones → Pendiente → Escalar  
**Prioridad:** Alta
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Abrir solicitud.
2. Evaluar autoridad y límite.
3. Elegir escalamiento.
4. Notificar responsable permitido.
5. Resolver y devolver resultado a solicitante.

**Criterios de aceptación (debe hacer)**
- **AUT-04-CA01:** El escalamiento conserva identidad y referencia de operación.
- **AUT-04-CA02:** Un usuario sin autoridad no puede aprobar.
- **AUT-04-CA03:** El solicitante ve el estado y el responsable actual.

**Comportamientos prohibidos (no debe hacer)**
- **AUT-04-NO01:** No escalar a persona de otra organización.
- **AUT-04-NO02:** No marcar aprobado por solo cambiar responsable.
- **AUT-04-NO03:** No reiniciar historial al escalar.

**Excepciones y situaciones de error:** Sin responsable disponible; Permiso revocado; Solicitud caducada.

**Ruta de interfaz actual:** `/app/:role/autorizaciones`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `00`, `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).
**Fuente de requisitos:** D02–D04, D06, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### AUT-05 — Autorizar descuento o fiado y consumir aprobación una sola vez

**Rol principal:** Cajero  
**Participantes:** Supervisor de Caja  
**Objetivo:** Dado una autorización de venta X, solo X puede consumirla. La autorización guarda solicitante, aprobador y límites.<br>
**Precondiciones:** Carrito y cliente identificados; operación pendiente.  
**Ruta de navegación:** POS → Solicitud → Autorización  
**Prioridad:** Crítica
**Alcance de planificación:** Prototipo actual.<br>

**Pasos completos del recorrido**
1. Solicitar con id de operación.
2. Revisar monto y alcance.
3. Aprobar.
4. Aplicar a la operación.
5. Intentar reutilizar en otro carrito.

**Criterios de aceptación (debe hacer)**
- **AUT-05-CA01:** Dado una autorización de venta X, solo X puede consumirla.
- **AUT-05-CA02:** La autorización guarda solicitante, aprobador y límites.
- **AUT-05-CA03:** Tras usarla cambia a consumida.

**Comportamientos prohibidos (no debe hacer)**
- **AUT-05-NO01:** No servir para venta Y.
- **AUT-05-NO02:** No ampliar importe sin nueva aprobación.
- **AUT-05-NO03:** No persistir aprobaciones abiertas por tiempo indefinido.

**Excepciones y situaciones de error:** Carrito modificado; Monto cambiado; Aprobación caducada.

**Ruta de interfaz actual:** `/app/:role/autorizaciones`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** Páginas `00`, `01`, `02`, `03`, `04`, `05`, `06`; relación temática, consultar la matriz de la sección 5 para nodos comprobados.<br>
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  

## 7A. Viajes añadidos tras cotejar los diagramas actualizados
**Fuente de requisitos:** D04–D05, I9; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### INV-17 — Producto ya registrado: abrir ficha y recepcionar unidades

**Rol principal:** Encargado de Inventario / Bodega  
**Participantes:** Administrador de Sucursal, si debe aprobar o crear el pedido.  
**Objetivo:** Una única ficha conserva identidad y precio; la recepción confirmada incrementa solo las unidades de la sucursal y la orden vinculada.<br>
**Precondiciones:** En la sucursal autorizada existe una ficha con código `780000000001`, stock `8` y una orden de compra pendiente por `24` unidades; el encargado no tiene permiso de edición general de precios.  
**Ruta de navegación:** `/app/inventory/inventario` → búsqueda por código → ficha existente → `/app/inventory/compras` → recepción de orden.  
**Prioridad:** Alta  
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Ingresar el código de la ficha existente en la sucursal activa.
2. Abrir la ficha encontrada y consultar stock actual y orden pendiente.
3. Elegir «Recepcionar unidades» y seleccionar la orden asociada; si no existe, proponer reposición sin crear existencias.
4. Registrar `5` unidades recibidas con lote y vencimiento y confirmar.
5. Volver a inventario y al pedido.

**Criterios de aceptación (debe hacer)**
- **INV-17-CA01:** La búsqueda abre la ficha existente; el número de fichas con ese código en la marca permanece en `1`.
- **INV-17-CA02:** Antes de confirmar recepción, stock sigue en `8`; después de recibir `5`, stock de la sucursal es `13`, recibido de la orden es `5` y pendiente `19`.
- **INV-17-CA03:** Precio y costo de la ficha no cambian por la recepción; otra sucursal conserva sus existencias.

**Comportamientos prohibidos (no debe hacer)**
- **INV-17-NO01:** No ofrecer «Nueva ficha» como acción principal cuando el código ya existe.
- **INV-17-NO02:** No aumentar stock al seleccionar el producto ni al crear una propuesta de pedido.
- **INV-17-NO03:** No otorgar edición libre de precios al Encargado.

**Excepciones y situaciones de error:** Sin orden pendiente, ofrecer solicitud de reposición; con cantidad `0`, negativa o mayor que el saldo de la orden, bloquear recepción y conservar stock; con código desconocido, enlazar a `INV-03` sin inventar datos de catálogo externo.  
**Relación con diagrama:** `06:J6/J8/K2/K5` (ficha existente y recepción); comparte la recepción con `COM-05/06`, sin duplicarla.
**Estado de implementación conocido:** Propuesto como recorrido completo. El código actual permite buscar por código y recibir desde Compras, pero no ofrece el enlace contextual desde ficha existente; ver `src/App.tsx` (Inventario, Compras).
**Fuente de requisitos:** D06; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### AUT-06 — Resolver o escalar una incidencia operativa con cierre verificable

**Rol principal:** Administrador General  
**Participantes:** Administrador de Sucursal; Propietario si la decisión excede la delegación.  
**Objetivo:** El incidente termina resuelto o escalado con trazabilidad y sin efecto comercial indebido.<br>
**Precondiciones:** Existe incidencia pendiente `INC-01` en una sucursal de la marca asignada, con motivo y responsable; el Administrador General puede ver esa marca, sin permiso para titularidad ni sucursales ajenas.  
**Ruta de navegación:** `/app/generalAdmin/autorizaciones` → incidencia de la sucursal → resolver o escalar.  
**Prioridad:** Alta  
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Abrir la bandeja de la marca y seleccionar `INC-01`.
2. Revisar sucursal, solicitante, motivo, evidencia e impacto.
3. Elegir resolver dentro de la autoridad delegada o escalar al Propietario con motivo.
4. Registrar decisión y consultar el estado desde la sucursal solicitante.

**Criterios de aceptación (debe hacer)**
- **AUT-06-CA01:** Resolver cambia `INC-01` de «Pendiente» a «Resuelta» una sola vez y registra actor, fecha, motivo y sucursal.
- **AUT-06-CA02:** Escalar cambia a «Escalada», conserva el motivo original y asigna el caso al Propietario; no ejecuta la operación restringida.
- **AUT-06-CA03:** El solicitante ve el estado y la decisión en su ámbito; una segunda confirmación no duplica efectos.

**Comportamientos prohibidos (no debe hacer)**
- **AUT-06-NO01:** No cerrar ni ejecutar una incidencia de otra marca.
- **AUT-06-NO02:** No convertir la escalada en aprobación automática ni conceder privilegios superiores.

**Excepciones y situaciones de error:** Si se revoca la asignación antes de decidir, conservar la incidencia pendiente y mostrar restricción; si ya fue resuelta por otro responsable, mostrar su resultado y bloquear una segunda resolución.  
**Relación con diagrama:** `02:P2/U/U2` y `03:K1/S/S3`; reutiliza `AUT-01/02/04` para solicitar, decidir y escalar.
**Estado de implementación conocido:** Propuesto. La bandeja actual admite solicitudes y aprobación/rechazo, pero no tiene caso de incidencia con evidencia, escalada y cierre estructurados; ver `src/App.tsx` (Autorizaciones).
**Fuente de requisitos:** D02; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

#### SUP-08 — Atender soporte por metadatos cuando no hay acceso excepcional

**Rol principal:** Superadministrador  
**Participantes:** Propietario o responsable autorizado del cliente, solo si se solicita acceso excepcional mediante `SUP-03`.  
**Objetivo:** El soporte avanza mediante datos técnicos y solicitud explícita sin acceso comercial ordinario.<br>
**Precondiciones:** Existe ticket `SOP-01` asociado a una organización; no existe autorización excepcional vigente para consultar ventas, clientes, inventario ni caja.  
**Ruta de navegación:** `/app/superadmin/plataforma` → Soporte → ticket.  
**Prioridad:** Alta  
**Alcance de planificación:** Por definir.<br>

**Pasos completos del recorrido**
1. Abrir `SOP-01` y consultar identificador de cuenta, plan, estado técnico y descripción del problema.
2. Intentar consultar datos comerciales del cliente sin autorización.
3. Mantener el acceso denegado y registrar una respuesta o pedir aprobación específica mediante `SUP-03`.
4. Cerrar o seguir el ticket con su historial técnico.

**Criterios de aceptación (debe hacer)**
- **SUP-08-CA01:** Sin aprobación vigente, Soporte muestra metadatos técnicos y bloquea POS, caja, inventario, clientes y reportes comerciales por navegación y URL directa.
- **SUP-08-CA02:** Pedir acceso registra alcance, motivo y duración solicitada; el pedido por sí solo no concede permiso.
- **SUP-08-CA03:** La respuesta técnica queda vinculada a `SOP-01` con fecha y actor, sin alterar datos comerciales.

**Comportamientos prohibidos (no debe hacer)**
- **SUP-08-NO01:** No tratar el rol global como Propietario de todas las organizaciones.
- **SUP-08-NO02:** No abrir una vista comercial por cambiar el estado del ticket.

**Excepciones y situaciones de error:** Ticket de otra organización con identificador inexistente muestra estado vacío o error; aprobación denegada o vencida mantiene bloqueo y ofrece continuar por metadatos.  
**Relación con diagrama:** `07:K2/K5`, rama No; se complementa con `SUP-03` para la rama Sí.
**Estado de implementación conocido:** Propuesto. La ruta global bloquea módulos comerciales, pero el panel de Soporte no modela tickets ni permisos temporales; ver `src/App.tsx` (Plataforma).
**Fuente de requisitos:** D07; la sección 5 precisa el vínculo con los diagramas. La clasificación de alcance no concede permisos.<br>

## 8. Datos de prueba mínimos recomendados

| Conjunto | Preparación | Prueba habilitada |
|---|---|---|
| Organizaciones | Org A y Org B con propietarios distintos | Aislamiento entre organizaciones |
| Marcas | Org A con Marca 1 y Marca 2 | Delegación por marca; reportes consolidados |
| Sucursales | Marca 1 con sucursales S1 y S2; Marca 2 con S3 | Transferencias, contexto y reportes |
| Personas | Dos Administradores Generales con marcas distintas; un administrador de sucursal, supervisor, cajero e inventario | Identidad, ámbito, permisos y aprobaciones |
| Cajas | Dos cajas simuladas en S1, al menos dos turnos | Historial, descuadre, supervisión |
| Productos | Producto A con stock 20 en S1 y 5 en S2; lote L1 vence pronto y L2 más adelante; otro producto sin GTIN | Catálogo compartido, alertas, ajustes |
| Compras | Orden de 10 unidades, recepción inicial de 6, 4 pendientes | Recepción parcial y conciliación |
| Fiados | Cliente con crédito límite y saldo inicial 0; cargo de $10.000; abono $4.000 | Saldo final de $6.000; ventas vs cobros |
| Ventas | Efectivo, tarjeta aprobada y rechazada, pago mixto, devolución parcial | Estados, caja, inventario, reportes |
| Períodos | Operaciones en fechas de meses distintos | Filtros reales, comparación y estados vacíos |

## 9. Orden recomendado de implementación y validación con Codex

| Fase | Qué se valida o corrige | Viajes prioritarios | Resultado mínimo |
|---|---|---|---|
| **0 — Línea base** | Conservar estado de `dev`, ejecutar pruebas existentes y registrar revisión | Todos | La última comprobación local ejecutó 59 pruebas; esto no equivale a pruebas E2E. |
| **1 — Integridad comercial** | Verificar por UI los estados de venta/pago/documento; devoluciones vs anulaciones; libro de fiados; caja histórica ya presentes en reglas locales | POS-03…10; DEV-01…05; CAJ-01…06; FIA-02…05; TRV-04/05 | Flujos completos y trazables, no solo reglas unitarias. |
| **2 — Personas y autorización** | Asignaciones individuales y solicitudes ligadas a operaciones | ACC-03/04; USR-01…06; AUT-01…03; SUP-04 | Sin elevaciones ni aprobaciones reutilizables. |
| **3 — Inventario y compras** | Lotes, recepciones parciales, transferencias y catálogo asistido | INV-02…12; COM-01…08; TRV-02/03 | Stock explicable por movimientos. |
| **4 — Métricas y UX** | Reportes reales, filtros y recorridos rápidos | REP-01…05; ACC-02/05; ORG-06; TRV-07 | Sin cifras ficticias no etiquetadas. |
| **5 — Gestión y soporte** | Vinculación SaaS-organización y tickets | ORG-07; SUP-01…03 | Estados y permisos coherentes en la demo. |

## 10. Protocolo de ejecución y evidencia

Para cada viaje, crear un caso de prueba o una fila en la matriz con: `ID`, `commit`, `fecha`, `rol/persona`, `organización/marca/sucursal`, `datos iniciales`, `pasos ejecutados`, `resultado esperado`, `resultado obtenido`, `criterios CA/NO aprobados`, `captura/log`, `incidencia vinculada` y `estado` (**No probado / Aprobado / Fallido / Bloqueado / No aplicable**).

Las pruebas automatizadas deben cubrir **operaciones positivas, errores y fronteras de permisos**, no solo renderizado. En frontend de demostración pueden emplearse pruebas de lógica y automatización de navegador; cuando exista backend, replicar autorización e integridad de datos en el servidor. Los criterios sobre pagos/tributación siempre requieren diferenciar simulación de integración real.

## 11. Contradicciones y decisiones por validar con maestro guía

1. **Alta de productos:** la matriz del PDF v9 otorga `L` al Encargado de Inventario para Productos/Precios, mientras su viaje exige crear ficha por código. Propuesta: habilitar *alta asistida* pero reservar edición de precios a quien tenga delegación.
2. **Delegación del Administrador General:** la matriz contempla `L` para crear sucursales y configuración comercial. Debe existir una pantalla y asignación individual de esa autorización; no equivale a permiso por defecto.
3. **Fiados:** precisar si el límite es por sucursal, marca o cliente compartido. Hasta decidir, no consolidar deudas de sucursales distintas sin mostrar ámbito.
4. **Anulación vs devolución:** definir reglas por estado de venta, medio de pago y documento tributario; el prototipo solo muestra efecto simulado, no anula documentos reales.
5. **Caja y gastos:** decidir si se registran gastos solo desde caja o también fuera de caja; en ambos casos diferenciar retiros personales, venta y cobro.
6. **Inventario/lotes:** decidir método de salida de mercadería (p. ej. próximo vencimiento primero) y política de stock negativo. No inventar decisiones durante implementación.
7. **Múltiples personas:** separar persona real, rol y ámbitos; un selector de demo por rol no comprueba asignación individual.
8. **Registro real:** la página oficial `00` muestra credenciales y recuperación, mientras `dev` utiliza el selector demo. Un servicio productivo de autenticación requiere otra fase; esta corrección documental no lo autoriza.
9. **Superadmin:** el soporte excepcional debe ser temporal, aprobado y auditable; no habilitar privilegios comerciales por defecto.

## 12. Definición de terminado (DoD)

Un viaje se considera **terminado en el prototipo** solo si (a) existe la ruta o acción; (b) se respetan rol, persona y alcance; (c) al ejecutarlo se actualizan correctamente todos los módulos relacionados; (d) las rutas negativas bloquean la operación sin cambios parciales; (e) hay estados UX claros; (f) existe prueba automatizada o caso manual con evidencia; y (g) las integraciones inexistentes están identificadas como simuladas. **Terminado en prototipo no significa listo para producción.**

### Reglas de revisión para esta versión

1. **Primero comparar diagramas:** importar y enumerar las ramas del `.drawio` actualizado, no inferirlas desde los títulos ni desde la copia antigua.
2. **Primero comprobar, luego modificar:** no marcar `Validado` por presencia de botón ni por pasar pruebas unitarias sin escenario comercial real.
3. **La matriz v9 prevalece en facultades:** ante `L`, documentar quién delega, a quién, entidad y duración; no transformar permisos limitados en acceso total.
4. **Cualquier nuevo viaje** debe generar ID único sin reemplazar uno existente, CA/NO verificables, casos límite, evidencia y referencia al diagrama.
5. **No crear páginas solo por decisiones del diagrama:** un error o confirmación puede resolverse en la misma pantalla; la navegación debe conservar el patrón contextual de la rama `dev`.
6. **Preservar el prototipo:** pago, SII, recuperación de acceso, correos y soporte deben rotularse como simulados hasta conectarse servicios reales.
7. **Aislamiento de datos:** toda prueba multi-organización debe incluir intentos por URL directa y manipulación de contexto, aunque en `dev` solo exista seguridad de simulación.

## 13. Funcionalidades pendientes de implementación

La clasificación siguiente se refiere al **prototipo frontend**. «Propuesto» no autoriza por sí mismo una facultad de rol: deben cumplirse los alcances de la matriz del PDF y una delegación explícita cuando la matriz indica `L`.

| Prioridad | Funcionalidad y viajes | Evidencia actual en `dev` | Condición mínima para completarla |
|---|---|---|---|
| Crítica | Sesión demo por persona y función activa (`USR-02/04/05`, `ACC-10`) | `userAssignments` y Equipo ya gestionan identidad, rol y alcance por persona; `/demo` todavía usa tarjetas fijas por rol y `Workspace` resuelve el contexto desde `assignments[role]`. | Entrar como persona, seleccionar solo una función activa autorizada, bloquear URL directa tras revocar esa asignación sin afectar las demás. Corresponde a Bloques 3 y 6; no implementado en esta etapa. |
| Crítica | Aprobación ligada a operación y con vigencia (`POS-06/07`, `AUT-01/02/05`) | Las solicitudes de descuento/fiado se consumen una vez, pero se buscan por rol y sucursal, sin ID de carrito, cliente o usuario. | Una aprobación para venta A no habilita venta B ni otra persona; vencimiento y rechazo no mutan A. |
| Alta | Registro asistido y ficha existente → recepción (`INV-03/17`) | Inventario busca código y Compras recibe por orden; el Encargado no puede iniciar alta limitada ni saltar de ficha existente a recepción. | `INV-17-CA01…03` pasa sin dar control libre de precios. |
| Alta | Lotes, vencimientos y ubicación (`INV-08/09/15/16`) | `Product.expiry` guarda una fecha y el lote de recepción solo va a bitácora; «Por vencer» usa umbral fijo en `src/App.tsx`. | Dos lotes con vencimientos distintos se consultan y descuentan conforme a regla definida; la alerta usa fecha actual. |
| Alta | Recepción parcial de traslado (`INV-12`, `TRV-03`) | Traslado despacha y recibe cantidad completa; no guarda saldo en tránsito tras recepción parcial. | Trasladar `10`, recibir `6`, mantener `4` en tránsito sin alterar dos veces el origen. |
| Alta | Proveedores y seguimiento (`COM-01/07/08`) | «Proveedores» es listado fijo en `src/App.tsx`; no existen edición, atraso ni repetir pedido. | Alta local de proveedor, pedido asociado, fecha esperada y repetición que no incremente stock. |
| Alta | Varias cajas y cierre supervisado (`CAJ-07/09/10`) | Caja modela `Caja 01` por sucursal; conserva turnos, pero no caja asignada ni aceptación del cierre por supervisor. | Dos cajas del mismo local conservan fondos/turnos separados; un cierre pendiente no se marca cerrado antes de la decisión cuando la política lo exige. |
| Alta | Pago incierto y documento pendiente (`CAJ-08`, `POS-15`) | `src/commerce.ts` separa venta, pago y documento simulado y registra rechazo, pero no modela conciliación de pago incierto ni documento pendiente. | Un intento incierto permanece pendiente sin duplicar venta/cobro; el documento muestra estado propio y siguiente acción, sin afirmar emisión SII. |
| Alta | Incidencias, escalamiento y bandeja consolidada (`AUT-03/04/06`) | Autorizaciones filtra la sucursal activa y permite aprobar/rechazar; no tiene estado «Escalada» ni cierre con evidencia. | Responsable de marca ve sus sucursales asignadas, escala sin ejecutar y el solicitante observa la resolución. |
| Alta | Cuenta técnica vinculada a organización y soporte limitado (`ORG-07`, `SUP-01/02/03/08`) | `stores` del panel global no está vinculado a `organizations`; Soporte solo añade texto a bitácora. | Suspensión afecta únicamente cuenta vinculada; ticket y permiso excepcional muestran alcance, vigencia y auditoría; sin aprobación solo metadatos. |
| Media | Configuración delegada (`ORG-11/12`, `CFG-01/02`) | Propietario edita, Administrador General ve consulta; no hay delegación de creación de sucursal ni parámetros limitados. | Delegación explícita por marca y acción habilita únicamente el control acordado, sin cambiar titularidad o contribuyente. |
| Media | Reporte de margen, rangos y deuda vencida (`REP-01/04/06`, `FIA-06`) | Reportes ya calculan Hoy/Últimos 7 días, ventas, cobros, gastos y retiros; faltan rango libre, margen y antigüedad de deuda. | Costos faltantes se señalan; un abono no suma venta; el rango elegido filtra eventos por su propia fecha. |
| Media | Calendario consolidado y tareas de personal (`CAL-02/03`, `USR-07/08`) | Actividades se guardan por sucursal; no hay consolidado de marca ni asignación/completado de tareas del equipo. | Una tarea se ve solo en ámbitos autorizados, tiene responsable y cambio de estado verificable. |
| Fuera de esta etapa | Autenticación, recuperación y correo real (`ACC-06…09`, `USR-01`) | `/demo` elige perfiles fijos; no existe autenticación, correo ni persistencia al recargar. | Mantener estas rutas como propuesta de producto; cualquier desarrollo productivo requiere una etapa distinta. |

## 14. Resultado de la comprobación y límites

- Se inspeccionaron las ocho páginas `00`–`07` del archivo oficial, incluidos sus nodos y conexiones. La sección 5 documenta los 31 viajes de acceso, organización y usuarios, y los principales recorridos operativos compartidos.
- Las referencias anteriores `D01.01…D08.05` describían otro archivo y quedan retiradas. Los nodos de esta versión son identificadores internos Mermaid de cada página, como `05:Q1`.
- `00` sí contiene credenciales, recuperación, múltiples perfiles/contextos y cambio posterior de contexto. `/demo` con siete tarjetas es una adaptación del prototipo y no reemplaza ese comportamiento esperado del producto.
- `01:J5` vincula contribuyente a sucursal, sin una bifurcación tributaria propia. `02:L4` menciona crear sucursal según delegación. `05:Q1` y `06:J1` son selecciones de varias alternativas.
- Las advertencias por trabajo sin guardar, los detalles de tokens de recuperación, la política de traspaso de responsable y el alta de cajas/bodegas múltiples no tienen rama propia en los diagramas. Se conservan como ampliaciones documentales o decisiones pendientes, sin atribuirles origen gráfico.
- La correspondencia documental no certifica ejecución funcional. Las clasificaciones de implementación y alcance se conservan hasta nueva validación del producto; no se ha implementado el Bloque 3.

## 15. Revisión transversal por grupos funcionales

| Grupo | Viajes revisados | Coherencia exigida entre viajes | Decisión pendiente que no concede permisos |
|---|---|---|---|
| 1 · Acceso, organización, usuarios y plataforma | ACC-01…10; ORG-01…12; USR-01…09; SUP-01…08 | Una asignación identifica persona, rol y entidad; solo una función activa determina navegación; contribuyente es vínculo legal de la sucursal; soporte técnico conserva límites excepcionales. | Definir alcance del acceso individual de demo, recuperación productiva, traspaso de responsable y vigencia de soporte. |
| 2 · Inventario, compras y transferencias | INV-01…17; COM-01…08; TRV-02/03 | Pedido no aumenta stock; recepción aceptada lo aumenta una vez; despacho resta origen y deja tránsito; recepción en destino consume tránsito sin crear unidades. | Fijar regla de salida por lote, stock negativo, bodega individual y tratamiento de diferencias de traslado. |
| 3 · POS, devoluciones, caja y fiados | POS-01…15; DEV-01…06; CAJ-01…10; FIA-01…06; TRV-01/04/05 | Venta confirmada, cobro y documento conservan estados separados; abono reduce deuda y no crea venta; devolución conserva original, registra reintegro y repone solo unidades aptas; movimientos pertenecen a caja y turno. | Definir política de pago incierto, documento pendiente, varias cajas y aceptación de cierres. |
| 4 · Reportes, calendario, configuración y autorizaciones | REP-01…06; CAL-01…03; CFG-01/02; AUT-01…06; TRV-06/07 | Reporte usa fechas de eventos y ámbito autorizado; calendario conserva sucursal; configuración aplicada tiene entidad de origen; aprobación se liga a operación, actor y vigencia. | Definir límites de permisos `L`, reglas de escalamiento y políticas comerciales delegadas. |

Los ejemplos numéricos de los CA son datos de prueba, no políticas comerciales. Un criterio dependiente de una política pendiente no puede marcarse aprobado hasta fijar esa política. La fuente gráfica respalda los procesos indicados en la sección 5; los detalles adicionales permanecen atribuidos a investigación v9 o ampliación documental.

---
**Historial:** v1.0 — primera especificación integral. v2.0 — ampliación por rol y matriz provisional. v2.1 — cotejo con diagramas previos, normalización de campos y tres viajes nuevos. v2.2 — fuente oficial `docs/diagramas/DiagramasActualizados.drawio`, trazabilidad reconstruida para páginas `00`–`07`. v2.3 — objetivos y alcance explícitos en los 125 viajes y precisión de criterios ambiguos sin cambiar identificadores. Revisar el documento cuando cambien diagramas, permisos o flujos del código.
