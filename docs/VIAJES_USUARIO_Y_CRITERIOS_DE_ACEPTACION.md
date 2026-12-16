# Viajes de usuario y criterios de aceptación — Blueprint de Almacenes

> **Documento funcional del repositorio** · Versión: 2.1 — 16 de diciembre de 2026.  
> Estado: **especificación y trazabilidad documental comprobada contra ocho diagramas locales; no equivale a certificación funcional**.

## 1. Propósito, alcance y fuentes

Este documento define los **viajes de usuario (user journeys)** que la plantilla web debe permitir completar, desde el ingreso inicial y la configuración del almacén hasta las operaciones comerciales, aprobaciones, administración y soporte. Cada viaje incluye **actores, precondición, ruta de interfaz, pasos, criterios de aceptación verificables, comportamientos prohibidos y estado de referencia**. Funciona como contrato funcional para Codex, revisión UX y futuras pruebas manuales y automatizadas.

**Fuentes cotejadas:** `Reporte almacenes - Vicente Lopez (9).pdf` (páginas 4 y 10–20); `Blueprint_Almacenes_Flujos_Actualizados.drawio` de Descargas (lámina `00` de estructura y láminas `01`–`08` de recorridos); adjunto `VIAJES_USUARIO_Y_CRITERIOS_DE_ACEPTACION_v2.md`; código de `dev` en `src/App.tsx`, `src/domain.ts` y `src/commerce.ts`, además de sus pruebas. El enlace abreviado de los diagramas no se pudo abrir con la herramienta web; por ello el cotejo se hizo con la copia local actualizada. No se puede confirmar por esta vía que el enlace remoto conserve exactamente el mismo contenido.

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

## 5. Matriz de cobertura por rol, diagrama y decisión

Se cotejaron **los ocho diagramas de flujo locales actualizados** (láminas `01` a `08` del `.drawio`; la lámina `00` solo representa estructura). Cada fila cubre un subflujo con la rama afirmativa y la alternativa negativa. Los viajes compartidos se referencian por ID, sin duplicar su especificación. **I** = implementado en la demo; **P** = parcialmente implementado; **N** = propuesto/no implementado como recorrido completo. La clasificación se basa en lectura de código y pruebas existentes; no certifica ejecución manual de las 44 ramas.

| Diagrama · subflujo | Rol | Decisión del diagrama | Rama Sí → viajes | Rama No / excepción → viajes | Pantalla o ruta actual | Estado |
|---|---|---|---|---|---|---|
| `D01.01` | Acceso general | ¿Acceso vigente? | ACC-01, ACC-08 | ACC-06, ACC-09 | `/demo` → inicio del rol | P |
| `D01.02` | Acceso general | ¿Múltiples marcas o sucursales? | ACC-03 | ACC-02 | selector de contexto | I |
| `D01.03` | Acceso general | ¿Destino permitido? | ACC-03 | ACC-04 | selector de contexto; restricción | P |
| `D01.04` | Acceso general | ¿Permiso suficiente? | ACC-04, AUT-01, AUT-02 | ACC-04, AUT-01 | módulo → `/autorizaciones` | P |
| `D01.05` | Acceso general | ¿Operación sin terminar? | ACC-05, CAJ-09 | ACC-05 | cambio de rol `/demo` | N |
| `D02.01` | Propietario | ¿Datos y autoridad válidos? | ORG-02, ORG-05, ORG-09 | ORG-02, ACC-04 | `/app/owner/sucursales` | P |
| `D02.02` | Propietario | ¿Vínculo tributario confirmado? | ORG-03, ORG-04, ORG-08 | ORG-03 | `/app/owner/sucursales` | P |
| `D02.03` | Propietario | ¿Alcance y permisos válidos? | USR-02, USR-06 | USR-06 | `/app/owner/equipo` | N |
| `D02.04` | Propietario | ¿Datos autorizados? | REP-02, REP-03, REP-05 | REP-01, TRV-07 | `/dashboard` → `/reportes` | P |
| `D02.05` | Propietario | ¿Aprueba solicitud? | AUT-02, AUT-03 | AUT-02 | `/app/owner/autorizaciones` | P |
| `D02.06` | Propietario | ¿Permiso y contexto correctos? | ORG-06, POS-01, INV-01, CAJ-01 | ACC-04 | selector → módulo local | P |
| `D03.01` | Administrador General | ¿Sucursal asignada? | ORG-05, ORG-06, REP-02 | ACC-04 | `/app/generalAdmin/sucursales` | P |
| `D03.02` | Administrador General | ¿Rol dentro de autoridad? | USR-01, USR-03, USR-04 | USR-06 | `/app/generalAdmin/equipo` | P |
| `D03.03` | Administrador General | ¿Acción dentro de delegación? | INV-09, COM-02, COM-04 | AUT-04 | `/inventario`, `/compras`, `/autorizaciones` | P |
| `D03.04` | Administrador General | ¿Datos disponibles? | REP-02, REP-01 | TRV-07 | `/app/generalAdmin/reportes` | P |
| `D03.05` | Administrador General | ¿Puede aplicar regla comercial? | ORG-12, CFG-01, CFG-02 | AUT-04 | `/ajustes`; solicitud propuesta | N |
| `D03.06` | Administrador General | ¿Puede resolver incidencia? | AUT-06, AUT-02 | AUT-04, AUT-06 | `/autorizaciones` | N |
| `D04.01` | Administrador de Sucursal | ¿Cambio de personal autorizado? | USR-07, USR-08, USR-03 | USR-06 | `/equipo`, `/caja`, `/calendario` | P |
| `D04.02` | Administrador de Sucursal | ¿Requiere aprobación superior? | CAJ-05, DEV-02, AUT-02 | AUT-04 | `/caja`, `/ventas`, `/autorizaciones` | P |
| `D04.03` | Administrador de Sucursal | ¿Pedido permitido? | COM-02, COM-03, COM-05, COM-06 | COM-04 | `/compras` | P |
| `D04.04` | Administrador de Sucursal | ¿Ajuste o precio dentro de atribuciones? | INV-05, INV-06, INV-07, ORG-09 | AUT-01 | `/inventario`, `/autorizaciones` | P |
| `D04.05` | Administrador de Sucursal | ¿Política permite fiado o abono? | FIA-01, FIA-03, FIA-05 | FIA-05, AUT-01 | `/clientes`, `/pos` | P |
| `D04.06` | Administrador de Sucursal | ¿Alcance de reporte correcto? | REP-01, CFG-02 | ACC-04 | `/reportes`, `/ajustes` | P |
| `D05.01` | Supervisor de Caja | ¿Arqueo consistente? | CAJ-01, CAJ-04, CAJ-06, CAJ-07 | CAJ-05 | `/app/supervisor/caja` | P |
| `D05.02` | Supervisor de Caja | ¿Autoridad para descuento? | POS-06, AUT-05 | AUT-02, AUT-04 | `/autorizaciones` → `/pos` | P |
| `D05.03` | Supervisor de Caja | ¿Corrección de venta válida? | DEV-02, DEV-05, DEV-06 | DEV-02 | `/ventas` → `/autorizaciones` | P |
| `D05.04` | Supervisor de Caja | ¿Pago confirmado con evidencia? | CAJ-08, POS-04, POS-10 | CAJ-08, POS-15 | `/ventas`, `/autorizaciones` | N |
| `D05.05` | Supervisor de Caja | ¿Dentro de caja y turno asignados? | REP-01, REP-05, CAJ-06 | ACC-04 | `/caja`, `/reportes` | P |
| `D06.01` | Cajero / Vendedor | ¿Artículos y stock válidos? | POS-01, POS-02, POS-03, POS-05 | POS-08 | `/app/cashier/pos` | I |
| `D06.02` | Cajero / Vendedor | ¿Pago confirmado? | POS-04, POS-10 | POS-04, POS-15 | `/pos` → `/ventas` | P |
| `D06.03` | Cajero / Vendedor | ¿Crédito o abono autorizado? | POS-07, FIA-02, FIA-03, FIA-05 | AUT-01, FIA-05 | `/pos`, `/clientes`, `/autorizaciones` | P |
| `D06.04` | Cajero / Vendedor | ¿Supervisor aprueba modificación? | POS-06, DEV-01, DEV-04, AUT-05 | DEV-02 | `/ventas` → `/autorizaciones` | P |
| `D06.05` | Cajero / Vendedor | ¿Cuadre correcto? | CAJ-04, CAJ-10 | CAJ-05, CAJ-09 | `/app/cashier/caja` | P |
| `D07.01` | Inventario / Bodega | ¿Producto identificado por código? | INV-02, INV-03 | INV-03 | `/app/inventory/inventario` | P |
| `D07.02` | Inventario / Bodega | ¿Ya existe ficha en sucursal? | INV-17, INV-04 | INV-03, INV-17 | `/inventario` → `/compras` | N |
| `D07.03` | Inventario / Bodega | ¿Coincide con pedido? | COM-05, COM-06, INV-15 | INV-15, COM-06 | `/compras` → `/inventario` | P |
| `D07.04` | Inventario / Bodega | ¿Diferencia de conteo? | INV-06, AUT-01 | INV-05 | `/inventario` → `/autorizaciones` | P |
| `D07.05` | Inventario / Bodega | ¿Permiso y stock suficientes? | INV-07, INV-08, INV-10, INV-11, INV-12 | ACC-04, INV-10 | `/inventario`, `/autorizaciones` | P |
| `D07.06` | Inventario / Bodega | ¿Pedido autorizado? | COM-02, COM-04, COM-07 | COM-02, AUT-04 | `/compras` → `/autorizaciones` | P |
| `D08.01` | Superadministrador | ¿Acción administrativa autorizada? | SUP-01, ORG-07 | SUP-04 | `/app/superadmin/plataforma` | P |
| `D08.02` | Superadministrador | ¿Condiciones de plan verificadas? | SUP-01 | SUP-02 | `/plataforma` · Planes | P |
| `D08.03` | Superadministrador | ¿Acceso excepcional aprobado? | SUP-03 | SUP-08, SUP-04 | `/plataforma` · Soporte | N |
| `D08.04` | Superadministrador | ¿Incidencia técnica real? | SUP-05, SUP-06, SUP-02 | SUP-05 | `/plataforma` · Monitoreo | N |
| `D08.05` | Superadministrador | ¿Autorización superior vigente? | SUP-07, USR-06 | USR-06 | `/plataforma` · Seguridad propuesta | N |

**Reglas de lectura:** una ruta textual indica dónde se inicia o revisa hoy el flujo; no afirma que toda la rama esté terminada. `N` indica que el viaje es una propuesta documentada para el prototipo, no un permiso concedido. Las ramas No incluyen bloqueo, corrección, rechazo, escalamiento o ausencia de datos según el diagrama. La matriz de permisos de las páginas 13–15 del PDF prevalece sobre cualquier lectura expansiva de los diagramas.

## 6. Catálogo detallado de viajes de usuario

### A. Registro, acceso y contexto (6 viajes)

#### ACC-01 — Ingreso a la demostración y elección de perfil

**Rol principal:** Todos  
**Participantes:** Ninguno adicional  
**Precondiciones:** Aplicación disponible; datos demo cargados.  
**Ruta de navegación:** /demo → /app/:role  
**Prioridad:** Crítica

**Pasos completos del recorrido**
1. Abrir /demo.
2. Seleccionar un perfil disponible.
3. Confirmar la identidad simulada y ámbito asignado.
4. Entrar a la pantalla inicial del rol.

**Criterios de aceptación (debe hacer)**
- **ACC-01-CA01:** Se muestran los siete perfiles definidos.
- **ACC-01-CA02:** La ruta inicial coincide con el rol y el ámbito autorizado.
- **ACC-01-CA03:** El contexto activo queda visible.
- **ACC-01-CA04:** Se identifica explícitamente que es un acceso de demostración.

**Comportamientos prohibidos (no debe hacer)**
- **ACC-01-NO01:** No presentar este selector como autenticación real.
- **ACC-01-NO02:** No asumir acceso a todas las organizaciones por escoger un rol.
- **ACC-01-NO03:** No mostrar opciones o datos ajenos al ámbito activo.

**Ruta de interfaz actual:** `/demo` → `/app/:role/:module`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 01; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Se muestran los siete perfiles definidos. La ruta inicial coincide con el rol y el ámbito autorizado.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «presentar este selector como autenticación real»; «asumir acceso a todas las organizaciones por escoger un rol». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### ACC-02 — Ingreso directo al módulo principal del rol

**Rol principal:** Cajero  
**Participantes:** Supervisor; Inventario; Administradores  
**Precondiciones:** Rol y asignación válidos.  
**Ruta de navegación:** /app/:role → módulo de inicio  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Elegir perfil.
2. Resolver su única asignación o pedir selección si existen varias.
3. Abrir módulo inicial.
4. Comprobar navegación disponible.

**Criterios de aceptación (debe hacer)**
- **ACC-02-CA01:** Cajero abre POS; Supervisor abre Caja; Inventario abre Inventario.
- **ACC-02-CA02:** Administrador de Sucursal abre dashboard de establecimiento.
- **ACC-02-CA03:** Administrador General abre resumen de marca y Propietario resumen de organización.
- **ACC-02-CA04:** Superadmin abre Plataforma.

**Comportamientos prohibidos (no debe hacer)**
- **ACC-02-NO01:** No obligar a elegir organización, marca y sucursal cuando solo existe una opción.
- **ACC-02-NO02:** No mandar al cajero al dashboard corporativo.

**Ruta de interfaz actual:** `/demo` → `/app/:role/:module`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 01; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Cajero abre POS; Supervisor abre Caja; Inventario abre Inventario. Administrador de Sucursal abre dashboard de establecimiento.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «obligar a elegir organización, marca y sucursal cuando solo existe una opción»; «mandar al cajero al dashboard corporativo». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### ACC-03 — Cambio de organización, marca o sucursal

**Rol principal:** Propietario  
**Participantes:** Admin. General; Admin. Sucursal; Inventario  
**Precondiciones:** Usuario con más de una asignación.  
**Ruta de navegación:** Selector de contexto → módulo activo  
**Prioridad:** Crítica

**Pasos completos del recorrido**
1. Abrir selector.
2. Ver solo contextos autorizados.
3. Seleccionar nuevo contexto.
4. Validar permisos y resolver datos del módulo.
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

**Ruta de interfaz actual:** `/demo` → `/app/:role/:module`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 01; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Con Inventario asignado a Providencia y La Reina, el selector muestra exactamente esos dos locales; no lista Ñuñoa ni Las Condes. Si el primer producto tiene stock `8` en Providencia y `20` en La Reina, al cambiar de contexto la tabla y el encabezado muestran `20` y «La Reina» sin mutar el `8` de origen.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «conservar una sucursal incompatible con la nueva marca»; «reutilizar un permiso de la sucursal anterior». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### ACC-04 — Acceso denegado y navegación por URL directa

**Rol principal:** Todos  
**Participantes:** Ninguno adicional  
**Precondiciones:** Perfil sin permiso para cierto módulo/entidad.  
**Ruta de navegación:** URL /app/:role/:module  
**Prioridad:** Crítica

**Pasos completos del recorrido**
1. Ingresar con rol restringido.
2. Pegar URL de módulo ajeno.
3. Intentar abrir un identificador de otra entidad.
4. Volver a pantalla permitida.

**Criterios de aceptación (debe hacer)**
- **ACC-04-CA01:** El sistema bloquea tanto acceso por menú como URL.
- **ACC-04-CA02:** Informa de forma comprensible la restricción.
- **ACC-04-CA03:** No modifica datos en intentos fallidos.
- **ACC-04-CA04:** Registra incidente en simulación si corresponde.

**Comportamientos prohibidos (no debe hacer)**
- **ACC-04-NO01:** No basarse únicamente en ocultar botones.
- **ACC-04-NO02:** No mostrar información comercial de otras entidades.
- **ACC-04-NO03:** No permitir que cambiar el URL eleve el privilegio.

**Ruta de interfaz actual:** `/demo` → `/app/:role/:module`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 01; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** El sistema bloquea tanto acceso por menú como URL. Informa de forma comprensible la restricción.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «basarse únicamente en ocultar botones»; «mostrar información comercial de otras entidades». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### ACC-05 — Salida segura con operaciones pendientes

**Rol principal:** Todos  
**Participantes:** Ninguno adicional  
**Precondiciones:** Formulario, carrito, conteo o recepción con cambios sin confirmar.  
**Ruta de navegación:** Menú usuario → Salir  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Preparar cambios sin guardar.
2. Elegir cerrar sesión, cambiar rol o contexto.
3. Mostrar advertencia y opciones.
4. Confirmar salida o continuar.

**Criterios de aceptación (debe hacer)**
- **ACC-05-CA01:** Se advierte de cambios no guardados.
- **ACC-05-CA02:** Al cancelar la salida, se mantienen los datos de la tarea.
- **ACC-05-CA03:** Al confirmar, se descarta o conserva un borrador según regla explícita.
- **ACC-05-CA04:** El destino es /demo en modo demostración.

**Comportamientos prohibidos (no debe hacer)**
- **ACC-05-NO01:** No descartar datos silenciosamente.
- **ACC-05-NO02:** No marcar como completadas operaciones a medio ejecutar.
- **ACC-05-NO03:** No simular que volver a /demo revoca sesiones reales.

**Ruta de interfaz actual:** `/demo` → `/app/:role/:module`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 01; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Se advierte de cambios no guardados. Al cancelar la salida, se mantienen los datos de la tarea.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «descartar datos silenciosamente»; «marcar como completadas operaciones a medio ejecutar». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### ACC-06 — Cuenta sin asignaciones, desactivada o suspendida

**Rol principal:** Todos  
**Participantes:** Propietario; Superadmin  
**Precondiciones:** Existe usuario o organización con estado inactivo/suspendido.  
**Ruta de navegación:** Ingreso → validación de cuenta y alcance  
**Prioridad:** Crítica

**Pasos completos del recorrido**
1. Seleccionar usuario con cuenta inactiva o ámbito revocado.
2. Intentar ingresar.
3. Consultar motivo y vías de soporte.
4. Reactivar mediante rol permitido.

**Criterios de aceptación (debe hacer)**
- **ACC-06-CA01:** No se permite entrar al negocio inactivo.
- **ACC-06-CA02:** El mensaje distingue falta de asignación de suspensión.
- **ACC-06-CA03:** Una reactivación autorizada restablece el acceso simuladamente.
- **ACC-06-CA04:** El estado de plataforma se vincula a la organización correcta.

**Comportamientos prohibidos (no debe hacer)**
- **ACC-06-NO01:** No permitir operaciones por URLs guardadas.
- **ACC-06-NO02:** No confundir cuenta SaaS con marca o sucursal.
- **ACC-06-NO03:** No fingir bloqueo de backend real.

**Ruta de interfaz actual:** `/demo` → `/app/:role/:module`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 01; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** No se permite entrar al negocio inactivo. El mensaje distingue falta de asignación de suspensión.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «permitir operaciones por URLs guardadas»; «confundir cuenta SaaS con marca o sucursal». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### B. Organización, marcas y sucursales (7 viajes)

#### ORG-01 — Registro inicial de almacén único y configuración mínima

**Rol principal:** Propietario  
**Participantes:** Ninguno adicional  
**Precondiciones:** Usuario nuevo sin negocio configurado; alta simulada.  
**Ruta de navegación:** Inicio → Configurar negocio  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Ingresar nombre comercial.
2. Definir primera sucursal, dirección y horario.
3. Registrar o asociar contribuyente responsable.
4. Confirmar datos.
5. Acceder a espacio de trabajo.

**Criterios de aceptación (debe hacer)**
- **ORG-01-CA01:** Se crea una organización y marca por defecto, además de la sucursal, sin exigir comprender la jerarquía.
- **ORG-01-CA02:** Los campos obligatorios se validan.
- **ORG-01-CA03:** El usuario queda vinculado al ámbito creado.
- **ORG-01-CA04:** El dashboard de la única sucursal se alcanza sin pasos redundantes.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-01-NO01:** No requerir múltiples marcas.
- **ORG-01-NO02:** No emitir documentos tributarios reales.
- **ORG-01-NO03:** No crear sucursal sin contribuyente cuando se requiera la configuración tributaria.

**Ruta de interfaz actual:** `/app/owner/sucursales` o resumen según ámbito; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Se crea una organización y marca por defecto, además de la sucursal, sin exigir comprender la jerarquía. Los campos obligatorios se validan.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «requerir múltiples marcas»; «emitir documentos tributarios reales». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### ORG-02 — Crear marca comercial

**Rol principal:** Propietario  
**Participantes:** Ninguno adicional  
**Precondiciones:** Organización existente y permiso de administración.  
**Ruta de navegación:** Organización → Marcas → Nueva  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Abrir marcas.
2. Ingresar nombre y datos comerciales.
3. Revisar duplicados dentro de la organización.
4. Confirmar.

**Criterios de aceptación (debe hacer)**
- **ORG-02-CA01:** La marca pertenece solo a la organización elegida.
- **ORG-02-CA02:** Aparece en el selector y ficha de marcas autorizadas.
- **ORG-02-CA03:** El propietario conserva control de su nueva marca.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-02-NO01:** No asignar automáticamente marcas nuevas a todos los administradores.
- **ORG-02-NO02:** No confundir marca con razón social.
- **ORG-02-NO03:** No sobrescribir datos de otra marca.

**Ruta de interfaz actual:** `/app/owner/sucursales` o resumen según ámbito; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** La marca pertenece solo a la organización elegida. Aparece en el selector y ficha de marcas autorizadas.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «asignar automáticamente marcas nuevas a todos los administradores»; «confundir marca con razón social». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### ORG-03 — Crear sucursal y asociar contribuyente

**Rol principal:** Propietario  
**Participantes:** Admin. General delegado  
**Precondiciones:** Marca existente; contribuyente seleccionado o creado.  
**Ruta de navegación:** Marca → Sucursales → Nueva  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Seleccionar marca.
2. Especificar nombre, dirección y horario.
3. Elegir Empresa/Contribuyente autorizado.
4. Confirmar permisos y guardar.

**Criterios de aceptación (debe hacer)**
- **ORG-03-CA01:** Sucursal pertenece a la marca correcta.
- **ORG-03-CA02:** Tiene contribuyente responsable identificado.
- **ORG-03-CA03:** Queda inicialmente sin existencias y con personal definido según configuración.
- **ORG-03-CA04:** Es visible solo para usuarios autorizados.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-03-NO01:** No asignar contribuyente de organización ajena.
- **ORG-03-NO02:** No duplicar sucursal accidentalmente.
- **ORG-03-NO03:** No asignar a Admin. General permiso de crear sucursal por defecto.

**Ruta de interfaz actual:** `/app/owner/sucursales` o resumen según ámbito; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Sucursal pertenece a la marca correcta. Tiene contribuyente responsable identificado.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «asignar contribuyente de organización ajena»; «duplicar sucursal accidentalmente». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### ORG-04 — Registrar y editar Empresa/Contribuyente

**Rol principal:** Propietario  
**Participantes:** Admin. General delegado en lectura/edición  
**Precondiciones:** Organización existente.  
**Ruta de navegación:** Administración → Datos legales y tributarios  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Abrir contribuyentes.
2. Elegir tipo persona natural o jurídica.
3. Registrar identificación y datos básicos.
4. Asociar sucursales permitidas.
5. Guardar.

**Criterios de aceptación (debe hacer)**
- **ORG-04-CA01:** La entidad legal queda separada de la marca comercial.
- **ORG-04-CA02:** Cada sucursal muestra el responsable configurado.
- **ORG-04-CA03:** Los campos requeridos se validan sin usar SII real.
- **ORG-04-CA04:** Solo el rol habilitado modifica datos sensibles.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-04-NO01:** No crear un cuarto nivel obligatorio del selector diario.
- **ORG-04-NO02:** No asumir que el nombre de fantasía es la razón social.
- **ORG-04-NO03:** No modificar datos tributarios en ventas antiguas de forma retroactiva.

**Ruta de interfaz actual:** `/app/owner/sucursales` o resumen según ámbito; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** La entidad legal queda separada de la marca comercial. Cada sucursal muestra el responsable configurado.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «crear un cuarto nivel obligatorio del selector diario»; «asumir que el nombre de fantasía es la razón social». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### ORG-05 — Editar y consultar marca o sucursal

**Rol principal:** Propietario  
**Participantes:** Admin. General; Admin. Sucursal  
**Precondiciones:** Entidades existentes y rol con alcance.  
**Ruta de navegación:** Marca/Sucursal → Información general  
**Prioridad:** Alta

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

**Ruta de interfaz actual:** `/app/owner/sucursales` o resumen según ámbito; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** El Propietario puede guardar el nombre de su marca; el Administrador General sin delegación ve el mismo dato en solo lectura y no dispone de «Guardar». Tras renombrar «La Despensa» a «Despensa Norte», el nuevo nombre aparece en selector, encabezado y lista de sucursales de esa marca, sin renombrar Almacén Don Pedro.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «permitir cambiar titularidad desde edición común»; «otorgar acceso de marca completa a un Admin. Sucursal». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### ORG-06 — Cambiar entre vistas consolidadas y operativas

**Rol principal:** Propietario  
**Participantes:** Admin. General  
**Precondiciones:** Acceso a una organización con múltiples marcas o sucursales.  
**Ruta de navegación:** Resumen organización → Marca → Sucursal  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Abrir resumen de organización.
2. Entrar al detalle de marca.
3. Elegir sucursal.
4. Abrir módulo operativo.
5. Regresar al consolidado.

**Criterios de aceptación (debe hacer)**
- **ORG-06-CA01:** Cada vista indica el nivel del dato.
- **ORG-06-CA02:** Los reportes de organización incluyen solo entidades autorizadas.
- **ORG-06-CA03:** La navegación permite volver sin perder contexto.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-06-NO01:** No sumar información de organizaciones ajenas.
- **ORG-06-NO02:** No mezclar un KPI consolidado con un indicador local sin etiquetarlo.

**Ruta de interfaz actual:** `/app/owner/sucursales` o resumen según ámbito; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Cada vista indica el nivel del dato. Los reportes de organización incluyen solo entidades autorizadas.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «sumar información de organizaciones ajenas»; «mezclar un KPI consolidado con un indicador local sin etiquetarlo». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### ORG-07 — Suspender o reactivar organización desde plataforma

**Rol principal:** Superadministrador  
**Participantes:** Ninguno adicional  
**Precondiciones:** Cuenta de servicio vinculada a organización.  
**Ruta de navegación:** Plataforma → Organizaciones → Estado  
**Prioridad:** Crítica

**Pasos completos del recorrido**
1. Buscar organización registrada.
2. Revisar estado y consecuencias.
3. Confirmar suspensión o activación.
4. Intentar entrar con un usuario de la organización.

**Criterios de aceptación (debe hacer)**
- **ORG-07-CA01:** El cambio afecta a la organización correcta y a sus marcas/sucursales según política.
- **ORG-07-CA02:** El acceso comercial simulado refleja suspensión.
- **ORG-07-CA03:** Se conserva historial de operaciones.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-07-NO01:** No confundir registro de cliente SaaS con entidad de organización.
- **ORG-07-NO02:** No borrar ventas ni inventario al suspender.
- **ORG-07-NO03:** No dar acceso comercial directo al superadmin.

**Ruta de interfaz actual:** `/app/owner/sucursales` o resumen según ámbito; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** El cambio afecta a la organización correcta y a sus marcas/sucursales según política. El acceso comercial simulado refleja suspensión.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «confundir registro de cliente SaaS con entidad de organización»; «borrar ventas ni inventario al suspender». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### C. Personas, roles y delegaciones (6 viajes)

#### USR-01 — Invitar o crear trabajador

**Rol principal:** Propietario  
**Participantes:** Admin. General; Admin. Sucursal delegado  
**Precondiciones:** Ámbito y permisos de gestión de personal.  
**Ruta de navegación:** Usuarios y Roles → Nuevo usuario  
**Prioridad:** Crítica

**Pasos completos del recorrido**
1. Ingresar datos básicos.
2. Elegir rol delegable.
3. Definir ámbito inicial.
4. Guardar invitación o ficha demo.

**Criterios de aceptación (debe hacer)**
- **USR-01-CA01:** Cada trabajador tiene identificador individual.
- **USR-01-CA02:** El acceso se limita a las entidades seleccionadas.
- **USR-01-CA03:** Se muestra estado de invitación o activo según demo.

**Comportamientos prohibidos (no debe hacer)**
- **USR-01-NO01:** No dar accesos de toda la plataforma por defecto.
- **USR-01-NO02:** No asignar rol superior al del responsable sin permiso.
- **USR-01-NO03:** No suponer envío real de correo.

**Ruta de interfaz actual:** `/app/:role/equipo`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Cada trabajador tiene identificador individual. El acceso se limita a las entidades seleccionadas.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «dar accesos de toda la plataforma por defecto»; «asignar rol superior al del responsable sin permiso». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### USR-02 — Asignar Administrador General por persona y marca

**Rol principal:** Propietario  
**Participantes:** Ninguno adicional  
**Precondiciones:** Dos marcas; usuario existente.  
**Ruta de navegación:** Usuarios y Roles → Asignar rol → Marcas  
**Prioridad:** Crítica

**Pasos completos del recorrido**
1. Seleccionar persona A.
2. Asignar Admin. General a Marca A.
3. Seleccionar persona B.
4. Asignar Admin. General a Marca B.
5. Probar ambas sesiones demo.

**Criterios de aceptación (debe hacer)**
- **USR-02-CA01:** Cada persona ve solo sus marcas.
- **USR-02-CA02:** Cambiar la asignación impacta el acceso de esa persona, no de todo el rol.
- **USR-02-CA03:** Las marcas nuevas no se heredan automáticamente.

**Comportamientos prohibidos (no debe hacer)**
- **USR-02-NO01:** No usar una sola asignación global por tipo de rol.
- **USR-02-NO02:** No permitir al Admin. General designarse otras marcas.

**Ruta de interfaz actual:** `/app/:role/equipo`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado: Equipo permite asignar Administrador General por persona y marca y el dominio aísla sus permisos. Las tarjetas fijas de `/demo` aún no abren la sesión de cada persona; queda pendiente comprobar el acceso individual por ruta.  
**Resultado esperado:** Cada persona ve solo sus marcas. Cambiar la asignación impacta el acceso de esa persona, no de todo el rol.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «usar una sola asignación global por tipo de rol»; «permitir al Admin. General designarse otras marcas». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### USR-03 — Asignar Admin. de Sucursal y colaboradores a locales

**Rol principal:** Propietario  
**Participantes:** Admin. General delegado  
**Precondiciones:** Múltiples sucursales creadas.  
**Ruta de navegación:** Usuarios y Roles → Asignaciones  
**Prioridad:** Crítica

**Pasos completos del recorrido**
1. Seleccionar trabajador.
2. Añadir una o varias sucursales.
3. Definir rol y restricciones por ámbito.
4. Guardar.
5. Cambiar sesión demo.

**Criterios de aceptación (debe hacer)**
- **USR-03-CA01:** El trabajador ve solo locales asignados.
- **USR-03-CA02:** Los accesos se resuelven por persona y sucursal.
- **USR-03-CA03:** La asignación puede limitarse a caja, bodega o turno cuando corresponda.

**Comportamientos prohibidos (no debe hacer)**
- **USR-03-NO01:** No propagar permiso de sucursal a toda la marca.
- **USR-03-NO02:** No compartir configuraciones individuales entre personas del mismo cargo.

**Ruta de interfaz actual:** `/app/:role/equipo`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** El trabajador ve solo locales asignados. Los accesos se resuelven por persona y sucursal.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «propagar permiso de sucursal a toda la marca»; «compartir configuraciones individuales entre personas del mismo cargo». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### USR-04 — Modificar, revocar o desactivar permisos

**Rol principal:** Propietario  
**Participantes:** Admin. General delegado  
**Precondiciones:** Trabajador con asignación existente.  
**Ruta de navegación:** Usuarios y Roles → Ficha → Accesos  
**Prioridad:** Crítica

**Pasos completos del recorrido**
1. Revisar asignaciones.
2. Quitar una marca, sucursal o acción.
3. Confirmar.
4. Intentar abrir ruta anterior.

**Criterios de aceptación (debe hacer)**
- **USR-04-CA01:** El cambio se refleja de inmediato en demo.
- **USR-04-CA02:** La ruta revocada se bloquea.
- **USR-04-CA03:** Se preserva historial del usuario y decisiones anteriores.

**Comportamientos prohibidos (no debe hacer)**
- **USR-04-NO01:** No borrar registros históricos del trabajador.
- **USR-04-NO02:** No permitir que siga actuando por navegación previa.

**Ruta de interfaz actual:** `/app/:role/equipo`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** El cambio se refleja de inmediato en demo. La ruta revocada se bloquea.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «borrar registros históricos del trabajador»; «permitir que siga actuando por navegación previa». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### USR-05 — Usuario con dos funciones operativas

**Rol principal:** Propietario  
**Participantes:** Usuario multifunción  
**Precondiciones:** Un mismo usuario hace caja e inventario en pequeño almacén.  
**Ruta de navegación:** Usuarios y Roles → Perfiles  
**Prioridad:** Media

**Pasos completos del recorrido**
1. Asignar dos roles/funciones y ámbitos.
2. Abrir sesión demo de esa persona.
3. Cambiar función activa.
4. Acceder a módulos permitidos.

**Criterios de aceptación (debe hacer)**
- **USR-05-CA01:** Se documenta si la demo admite perfiles múltiples o una función activa.
- **USR-05-CA02:** La combinación no eleva permisos más allá de asignaciones.
- **USR-05-CA03:** Contexto visible en todo momento.

**Comportamientos prohibidos (no debe hacer)**
- **USR-05-NO01:** No sumar permisos de forma insegura sin verificar alcance.
- **USR-05-NO02:** No obligar a duplicar identidad del mismo trabajador.

**Ruta de interfaz actual:** `/app/:role/equipo`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado: una identidad admite varias asignaciones y se evalúa rol y alcance juntos. El cambio de función activa de esa persona queda pendiente (Bloque 3).  
**Resultado esperado:** Se documenta si la demo admite perfiles múltiples o una función activa. La combinación no eleva permisos más allá de asignaciones.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «sumar permisos de forma insegura sin verificar alcance»; «obligar a duplicar identidad del mismo trabajador». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### USR-06 — Intento de escalamiento de permisos

**Rol principal:** Admin. General  
**Participantes:** Admin. Sucursal; otros  
**Precondiciones:** Rol inferior con acceso a equipo.  
**Ruta de navegación:** Usuarios y Roles → Editar permisos  
**Prioridad:** Crítica

**Pasos completos del recorrido**
1. Intentar crear Propietario o asignarse marca no autorizada.
2. Intentar editar otro usuario fuera de alcance.
3. Revisar rechazo.

**Criterios de aceptación (debe hacer)**
- **USR-06-CA01:** Sistema identifica acciones no delegables.
- **USR-06-CA02:** Prohíbe cambios propios que eleven privilegios.
- **USR-06-CA03:** Conserva el estado sin modificaciones.

**Comportamientos prohibidos (no debe hacer)**
- **USR-06-NO01:** No confiar solo en controles deshabilitados.
- **USR-06-NO02:** No permitir autoconcesión de permisos ni acceso entre organizaciones.

**Ruta de interfaz actual:** `/app/:role/equipo`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Sistema identifica acciones no delegables. Prohíbe cambios propios que eleven privilegios.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «confiar solo en controles deshabilitados»; «permitir autoconcesión de permisos ni acceso entre organizaciones». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### D. Catálogo, inventario y transferencias (12 viajes)

#### INV-01 — Consultar inventario de sucursal

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal; Admin. General; Propietario  
**Precondiciones:** Productos demo y existencias asociadas a sucursales.  
**Ruta de navegación:** Inventario → Existencias  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Elegir sucursal autorizada.
2. Buscar y filtrar productos.
3. Revisar disponible, mínimo y vencimientos.
4. Abrir detalle.

**Criterios de aceptación (debe hacer)**
- **INV-01-CA01:** Stock corresponde al establecimiento activo.
- **INV-01-CA02:** Se diferencia disponibilidad de producto y cantidad física.
- **INV-01-CA03:** Los filtros cambian resultados.
- **INV-01-CA04:** Un rol de consulta no puede mutar stock.

**Comportamientos prohibidos (no debe hacer)**
- **INV-01-NO01:** No sumar el stock de otra sucursal por error.
- **INV-01-NO02:** No editar stock escribiendo directamente sobre totales sin movimiento.

**Ruta de interfaz actual:** `/app/:role/inventario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Stock corresponde al establecimiento activo. Se diferencia disponibilidad de producto y cantidad física.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «sumar el stock de otra sucursal por error»; «editar stock escribiendo directamente sobre totales sin movimiento». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### INV-02 — Buscar producto por código de barras local

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal; roles de catálogo  
**Precondiciones:** Catálogo simulado con códigos.  
**Ruta de navegación:** Inventario → Productos → Buscar  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Escanear/ingresar código.
2. Validar longitud/formato cuando aplique.
3. Buscar en catálogo local.
4. Mostrar ficha o ausencia.

**Criterios de aceptación (debe hacer)**
- **INV-02-CA01:** Código conocido lleva a producto correcto.
- **INV-02-CA02:** Se notifica si existe pero no está incorporado a esa sucursal.
- **INV-02-CA03:** Búsqueda manual alternativa siempre disponible.

**Comportamientos prohibidos (no debe hacer)**
- **INV-02-NO01:** No asumir que GTIN contiene precio o nombre.
- **INV-02-NO02:** No duplicar producto existente.
- **INV-02-NO03:** No obligar a usar hardware físico.

**Ruta de interfaz actual:** `/app/:role/inventario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Código conocido lleva a producto correcto. Se notifica si existe pero no está incorporado a esa sucursal.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «asumir que GTIN contiene precio o nombre»; «duplicar producto existente». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### INV-03 — Registro asistido de producto nuevo

**Rol principal:** Inventario limitado  
**Participantes:** Admin. Sucursal; Admin. General; Propietario  
**Precondiciones:** Código nuevo o producto sin GTIN.  
**Ruta de navegación:** Inventario → Agregar producto  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Buscar en catálogo.
2. Consultar catálogo externo simulado o autocompletar.
3. Corregir nombre, marca y presentación.
4. Solicitar precio/costo mediante permiso correspondiente.
5. Guardar o solicitar aprobación.

**Criterios de aceptación (debe hacer)**
- **INV-03-CA01:** Encargado puede iniciar alta asistida con permiso específico.
- **INV-03-CA02:** Datos externos son editables y requieren confirmación.
- **INV-03-CA03:** No se crea duplicado por mismo identificador en el catálogo definido.
- **INV-03-CA04:** Precio solo lo modifica rol autorizado.

**Comportamientos prohibidos (no debe hacer)**
- **INV-03-NO01:** No otorgar al encargado control total de precios.
- **INV-03-NO02:** No atribuir información inventada al servicio GS1.
- **INV-03-NO03:** No impedir registro manual de artículo sin código.

**Ruta de interfaz actual:** `/app/:role/inventario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Encargado puede iniciar alta asistida con permiso específico. Datos externos son editables y requieren confirmación.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «otorgar al encargado control total de precios»; «atribuir información inventada al servicio GS1». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### INV-04 — Incorporar producto existente a otra sucursal

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal; Admin. General  
**Precondiciones:** Producto ya existe en catálogo pero no en sucursal destino.  
**Ruta de navegación:** Inventario → Productos → Incorporar  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Buscar producto global de ámbito permitido.
2. Elegir sucursal destino.
3. Configurar precio autorizado y stock mínimo.
4. Confirmar.

**Criterios de aceptación (debe hacer)**
- **INV-04-CA01:** Se reutiliza ficha de producto.
- **INV-04-CA02:** No se copia stock de sucursal anterior.
- **INV-04-CA03:** La nueva sucursal empieza con cantidad correcta, normalmente cero hasta recepción.

**Comportamientos prohibidos (no debe hacer)**
- **INV-04-NO01:** No crear otra ficha global idéntica.
- **INV-04-NO02:** No transferir stock sin documento de movimiento.

**Ruta de interfaz actual:** `/app/:role/inventario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Se reutiliza ficha de producto. No se copia stock de sucursal anterior.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «crear otra ficha global idéntica»; «transferir stock sin documento de movimiento». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### INV-05 — Conteo físico sin diferencia

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal  
**Precondiciones:** Existencias disponibles y permiso de conteo.  
**Ruta de navegación:** Inventario → Conteos  
**Prioridad:** Alta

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
**Relación con diagrama:** 07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** El conteo queda registrado con fecha, responsable y alcance. La cantidad disponible se conserva si coincide.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «crear movimiento de ajuste artificial»; «alterar inventario de otra ubicación». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### INV-06 — Diferencia de conteo y ajuste autorizado

**Rol principal:** Inventario  
**Participantes:** Supervisor según política; Admin. Sucursal  
**Precondiciones:** Conteo no coincide con existencia.  
**Ruta de navegación:** Inventario → Conteo/Ajuste → Autorizaciones  
**Prioridad:** Crítica

**Pasos completos del recorrido**
1. Registrar cantidad física y motivo.
2. Enviar solicitud cuando exceda permiso.
3. Responsable revisa.
4. Aprobar o rechazar.
5. Ejecutar ajuste una vez.

**Criterios de aceptación (debe hacer)**
- **INV-06-CA01:** Solicitud contiene producto, ubicación, antes/después, motivo y solicitante.
- **INV-06-CA02:** Aprobación habilita únicamente ese ajuste.
- **INV-06-CA03:** Se registra movimiento único y trazable.
- **INV-06-CA04:** Rechazo no altera existencias.

**Comportamientos prohibidos (no debe hacer)**
- **INV-06-NO01:** No usar una autorización de otro producto o sucursal.
- **INV-06-NO02:** No duplicar ajuste al reintentar.
- **INV-06-NO03:** No modificar stock durante solicitud pendiente.

**Ruta de interfaz actual:** `/app/:role/inventario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Solicitud contiene producto, ubicación, antes/después, motivo y solicitante. Aprobación habilita únicamente ese ajuste.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «usar una autorización de otro producto o sucursal»; «duplicar ajuste al reintentar». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### INV-07 — Registrar merma por daño o pérdida

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal  
**Precondiciones:** Producto existente con stock.  
**Ruta de navegación:** Inventario → Mermas  
**Prioridad:** Alta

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
**Relación con diagrama:** 07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Se descuenta solo cantidad aprobada. Se registra tipo de merma, motivo y responsable.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «generar venta fantasma»; «permitir stock negativo fuera de la política». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### INV-08 — Registro y consulta de lote y vencimiento

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal  
**Precondiciones:** Recepción o ficha con lote y fecha de vencimiento.  
**Ruta de navegación:** Inventario → Recepciones / Lotes  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Recibir varias cantidades de mismo producto con lotes diferentes.
2. Registrar fechas.
3. Consultar existencias por lote.
4. Revisar próximos vencimientos.

**Criterios de aceptación (debe hacer)**
- **INV-08-CA01:** Cada lote conserva cantidad y fecha independientes.
- **INV-08-CA02:** El stock total equivale a suma de existencias de lotes y stock sin lote.
- **INV-08-CA03:** Se muestra alerta según fecha actual real.
- **INV-08-CA04:** La selección del lote sigue una regla visible.

**Comportamientos prohibidos (no debe hacer)**
- **INV-08-NO01:** No guardar lotes exclusivamente como texto de bitácora.
- **INV-08-NO02:** No usar fecha fija para alertas.
- **INV-08-NO03:** No descontar doble un lote por venta.

**Ruta de interfaz actual:** `/app/:role/inventario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Cada lote conserva cantidad y fecha independientes. El stock total equivale a suma de existencias de lotes y stock sin lote.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «guardar lotes exclusivamente como texto de bitácora»; «usar fecha fija para alertas». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### INV-09 — Alertas de stock bajo y vencimiento

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal; Admin. General  
**Precondiciones:** Artículos con umbral y fecha.  
**Ruta de navegación:** Inventario → Alertas  
**Prioridad:** Alta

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
**Relación con diagrama:** 07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Con mínimo `12`, stock `4` muestra alerta de reposición; al subir a `12`, la alerta desaparece sin recargar. La alerta indica producto, sucursal, stock `4`, mínimo `12` y vencimiento solo si se conoce una fecha; el umbral de «por vencer» se calcula desde la fecha actual.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «mostrar alerta de vencimiento vencida por fecha constante»; «mezclar alertas de otras marcas». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### INV-10 — Solicitar transferencia entre sucursales

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal; Admin. General  
**Precondiciones:** Dos ubicaciones autorizadas; stock suficiente.  
**Ruta de navegación:** Inventario → Transferencias → Nueva  
**Prioridad:** Alta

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
**Relación con diagrama:** 07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Se verifica stock y ámbito en ambos extremos. Se crea transferencia en estado Solicitada/Pendiente.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «disminuir stock antes de despacho aprobado»; «permitir destino no autorizado». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### INV-11 — Despachar transferencia y mantener en tránsito

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal  
**Precondiciones:** Transferencia aprobada con productos disponibles.  
**Ruta de navegación:** Transferencias → Detalle → Despachar  
**Prioridad:** Crítica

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
**Relación con diagrama:** 07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Se descuenta del disponible de origen solo lo despachado. Las unidades quedan identificadas en tránsito.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «sumar simultáneamente en destino»; «duplicar descuento por clic repetido». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### INV-12 — Recibir transferencia parcial y conciliar diferencias

**Rol principal:** Inventario destino  
**Participantes:** Admin. Sucursal; Admin. General  
**Precondiciones:** Transferencia en tránsito.  
**Ruta de navegación:** Transferencias → Pendientes → Recibir  
**Prioridad:** Crítica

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
**Relación con diagrama:** 07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** De un traslado aprobado por `10`, confirmar `6` aumenta destino en `6` y deja `4` en tránsito; no vuelve a descontar origen. La diferencia `4` conserva el ID del traslado, motivo y responsable hasta su resolución.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «aumentar stock antes de la recepción»; «ocultar pérdidas en tránsito». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### E. Proveedores, compras y recepciones (8 viajes)

#### COM-01 — Crear y editar proveedor

**Rol principal:** Admin. Sucursal  
**Participantes:** Admin. General; Propietario  
**Precondiciones:** Permiso de administración de proveedores.  
**Ruta de navegación:** Compras → Proveedores  
**Prioridad:** Alta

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
**Relación con diagrama:** 04/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** El proveedor queda disponible para órdenes del ámbito correcto. No se pierde historial si se desactiva.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «limitar a tres nombres fijos»; «borrar órdenes históricas al desactivar proveedor». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### COM-02 — Generar propuesta de reposición desde mínimos

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal  
**Precondiciones:** Productos con stock bajo y pedidos existentes.  
**Ruta de navegación:** Inventario → Stock bajo → Preparar pedido  
**Prioridad:** Media

**Pasos completos del recorrido**
1. Seleccionar productos sugeridos.
2. Calcular cantidades según stock, objetivo y pedidos pendientes.
3. Ajustar propuesta.
4. Elegir proveedor.
5. Enviar aprobación.

**Criterios de aceptación (debe hacer)**
- **COM-02-CA01:** La sugerencia identifica su fórmula.
- **COM-02-CA02:** No duplica cantidades ya encargadas.
- **COM-02-CA03:** El usuario puede revisar y editar antes de enviar.

**Comportamientos prohibidos (no debe hacer)**
- **COM-02-NO01:** No emitir pedidos automáticamente a proveedores reales.
- **COM-02-NO02:** No proponer cantidades negativas.
- **COM-02-NO03:** No crear órdenes duplicadas por repetir.

**Ruta de interfaz actual:** `/app/:role/compras`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 04/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** La sugerencia identifica su fórmula. No duplica cantidades ya encargadas.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «emitir pedidos automáticamente a proveedores reales»; «proponer cantidades negativas». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### COM-03 — Crear orden de compra manual

**Rol principal:** Inventario permitido  
**Participantes:** Admin. Sucursal; Admin. General  
**Precondiciones:** Proveedor registrado; sucursal autorizada.  
**Ruta de navegación:** Compras → Órdenes → Nueva  
**Prioridad:** Alta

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
**Relación con diagrama:** 04/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** La orden tiene identificador, responsable y estado. Cada línea conserva producto, cantidad y costo esperado.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «aumentar stock por crear orden»; «generar egreso de caja por prometer compra». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### COM-04 — Autorizar, rechazar o escalar compra

**Rol principal:** Admin. Sucursal  
**Participantes:** Admin. General; Propietario  
**Precondiciones:** Orden pendiente, política de límites.  
**Ruta de navegación:** Compras / Autorizaciones  
**Prioridad:** Crítica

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
**Relación con diagrama:** 04/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Una solicitud de la sucursal Providencia se ofrece solo al responsable asignado que tenga permiso sobre Providencia; otro rol o sucursal no ve «Aprobar». Rechazar la solicitud `R-01` conserva su cantidad y proveedor originales, añade motivo y decisor y no crea orden de compra.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «aprobar compra fuera de marca/sucursal»; «usar aprobación para una nueva orden distinta». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### COM-05 — Registrar recepción completa

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal  
**Precondiciones:** Orden aprobada/emitida, unidades entregadas.  
**Ruta de navegación:** Compras → Orden → Recibir  
**Prioridad:** Crítica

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
**Relación con diagrama:** 04/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Se incrementa stock por cantidad realmente recibida. La orden refleja recibido/pendiente.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «aumentar stock por crear la orden»; «agregar dos veces misma recepción». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### COM-06 — Registrar recepción parcial y diferencias

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal; Admin. General  
**Precondiciones:** Orden con productos faltantes o dañados.  
**Ruta de navegación:** Compras → Orden → Recepción parcial  
**Prioridad:** Crítica

**Pasos completos del recorrido**
1. Indicar recibido por línea.
2. Registrar faltante, sobrante o daño.
3. Confirmar parte recibida.
4. Dejar pendiente saldo o abrir incidencia.

**Criterios de aceptación (debe hacer)**
- **COM-06-CA01:** La orden conserva solicitado/recibido/pendiente por línea.
- **COM-06-CA02:** Inventario aumenta solo cantidad aceptada.
- **COM-06-CA03:** Diferencia queda ligada a orden y proveedor.
- **COM-06-CA04:** Un responsable puede revisar la incidencia.

**Comportamientos prohibidos (no debe hacer)**
- **COM-06-NO01:** No reemplazar diferencia por texto aislado en autorizaciones.
- **COM-06-NO02:** No declarar completada orden con pendientes no resueltos.

**Ruta de interfaz actual:** `/app/:role/compras`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 04/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** La orden conserva solicitado/recibido/pendiente por línea. Inventario aumenta solo cantidad aceptada.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «reemplazar diferencia por texto aislado en autorizaciones»; «declarar completada orden con pendientes no resueltos». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### COM-07 — Seguimiento de orden y entrega atrasada

**Rol principal:** Admin. Sucursal  
**Participantes:** Admin. General; Inventario  
**Precondiciones:** Órdenes con fecha prometida.  
**Ruta de navegación:** Compras → Seguimiento  
**Prioridad:** Media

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
**Relación con diagrama:** 04/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Las fechas esperadas se conservan. El indicador de atraso compara fecha real actual.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «marcar recibida orden sin mercadería»; «perder historia de reprogramaciones». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### COM-08 — Repetir pedido anterior sin duplicar stock

**Rol principal:** Admin. Sucursal  
**Participantes:** Inventario  
**Precondiciones:** Orden histórica disponible.  
**Ruta de navegación:** Compras → Historial → Repetir  
**Prioridad:** Media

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
**Relación con diagrama:** 04/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Se genera una nueva orden con ID distinto. Se respetan permisos actuales y proveedor vigente.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «reutilizar estado Recibida de orden anterior»; «modificar la orden histórica». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### F. Punto de venta y pagos (11 viajes)

#### POS-01 — Iniciar venta en caja autorizada

**Rol principal:** Cajero  
**Participantes:** Supervisor autorizado  
**Precondiciones:** Sucursal/terminal/turno asignados.  
**Ruta de navegación:** /app/cashier/pos  
**Prioridad:** Crítica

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
**Relación con diagrama:** 06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** POS se abre directamente para cajero. Se identifica caja, turno y sucursal.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «requerir seleccionar marca corporativa»; «permitir venta en caja o turno ajeno». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### POS-02 — Añadir productos y validar stock/precio

**Rol principal:** Cajero  
**Participantes:** Ninguno adicional  
**Precondiciones:** Carrito activo, productos con existencias.  
**Ruta de navegación:** POS → Buscar/escaneo → Carrito  
**Prioridad:** Crítica

**Pasos completos del recorrido**
1. Buscar producto.
2. Agregar unidades.
3. Modificar cantidad.
4. Quitar línea.
5. Revisar total.

**Criterios de aceptación (debe hacer)**
- **POS-02-CA01:** La búsqueda admite código y nombre.
- **POS-02-CA02:** Precio corresponde a sucursal activa.
- **POS-02-CA03:** El total recalcula impuestos/descuentos simulados según regla.
- **POS-02-CA04:** Stock insuficiente muestra acción clara.

**Comportamientos prohibidos (no debe hacer)**
- **POS-02-NO01:** No modificar precios sin autorización.
- **POS-02-NO02:** No permitir productos no habilitados.
- **POS-02-NO03:** No descontar stock por añadir al carrito.

**Ruta de interfaz actual:** `/app/:role/pos` y `/app/:role/ventas`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** La búsqueda admite código y nombre. Precio corresponde a sucursal activa.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «modificar precios sin autorización»; «permitir productos no habilitados». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### POS-03 — Venta en efectivo y cálculo de vuelto

**Rol principal:** Cajero  
**Participantes:** Ninguno adicional  
**Precondiciones:** Carrito válido y caja abierta.  
**Ruta de navegación:** POS → Cobrar → Efectivo  
**Prioridad:** Crítica

**Pasos completos del recorrido**
1. Elegir efectivo.
2. Ingresar recibido.
3. Validar monto suficiente.
4. Confirmar venta.
5. Revisar vuelto y comprobante.

**Criterios de aceptación (debe hacer)**
- **POS-03-CA01:** La venta se registra una sola vez.
- **POS-03-CA02:** Stock disminuye por cantidades vendidas.
- **POS-03-CA03:** Movimiento de efectivo pertenece a turno y caja.
- **POS-03-CA04:** Vuelto correcto y cobro separado del total de venta.

**Comportamientos prohibidos (no debe hacer)**
- **POS-03-NO01:** No descontar stock al cancelar.
- **POS-03-NO02:** No aceptar efectivo insuficiente sin tratarlo como pago parcial previsto.
- **POS-03-NO03:** No duplicar venta al pulsar confirmar dos veces.

**Ruta de interfaz actual:** `/app/:role/pos` y `/app/:role/ventas`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** La venta se registra una sola vez. Stock disminuye por cantidades vendidas.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «descontar stock al cancelar»; «aceptar efectivo insuficiente sin tratarlo como pago parcial previsto». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### POS-04 — Pago con tarjeta aprobado o rechazado

**Rol principal:** Cajero  
**Participantes:** Ninguno adicional  
**Precondiciones:** Venta preparada; respuesta simulada de terminal.  
**Ruta de navegación:** POS → Cobrar → Tarjeta  
**Prioridad:** Crítica

**Pasos completos del recorrido**
1. Elegir tarjeta.
2. Simular aprobación/rechazo.
3. Revisar estado.
4. Confirmar o reintentar.

**Criterios de aceptación (debe hacer)**
- **POS-04-CA01:** Rechazo no registra cobro confirmado.
- **POS-04-CA02:** Se conserva carrito para alternativa de pago.
- **POS-04-CA03:** Una aprobación vincula transacción de pago a venta.
- **POS-04-CA04:** No se registra efectivo por pago tarjeta.

**Comportamientos prohibidos (no debe hacer)**
- **POS-04-NO01:** No marcar pagado mientras está pendiente.
- **POS-04-NO02:** No imprimir comprobante tributario como emitido sin confirmación.
- **POS-04-NO03:** No duplicar ventas por reintentos.

**Ruta de interfaz actual:** `/app/:role/pos` y `/app/:role/ventas`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Rechazo no registra cobro confirmado. Se conserva carrito para alternativa de pago.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «marcar pagado mientras está pendiente»; «imprimir comprobante tributario como emitido sin confirmación». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### POS-05 — Pago mixto o transferencia

**Rol principal:** Cajero  
**Participantes:** Supervisor si excede permiso  
**Precondiciones:** Venta con más de un componente de pago.  
**Ruta de navegación:** POS → Cobrar → Mixto/Transferencia  
**Prioridad:** Alta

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
**Relación con diagrama:** 06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Cada componente se registra con su estado. La suma confirmada cubre el importe requerido.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «aceptar sumas incongruentes»; «tratar transferencia pendiente como acreditada». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### POS-06 — Descuento autorizado vinculado al carrito

**Rol principal:** Cajero  
**Participantes:** Supervisor; Admin. Sucursal  
**Precondiciones:** Venta sin confirmar y descuento sujeto a política.  
**Ruta de navegación:** POS → Descuento → Autorizaciones  
**Prioridad:** Crítica

**Pasos completos del recorrido**
1. Solicitar descuento concreto.
2. Enviar monto, cliente, carrito y solicitante.
3. Supervisor revisa y aprueba/rechaza.
4. Aplicar sobre operación original.

**Criterios de aceptación (debe hacer)**
- **POS-06-CA01:** La aprobación se vincula a una venta/carrito identificable.
- **POS-06-CA02:** El descuento se aplica una vez y registra responsable.
- **POS-06-CA03:** Rechazo mantiene precio original.
- **POS-06-CA04:** Si cambia carrito después, autorización se invalida o recalcula.

**Comportamientos prohibidos (no debe hacer)**
- **POS-06-NO01:** No reutilizar aprobación para otra venta o cliente.
- **POS-06-NO02:** No permitir descuento fuera de límite.
- **POS-06-NO03:** No autorizar solo por tener rol superior sin ámbito.

**Ruta de interfaz actual:** `/app/:role/pos` y `/app/:role/ventas`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** La aprobación se vincula a una venta/carrito identificable. El descuento se aplica una vez y registra responsable.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «reutilizar aprobación para otra venta o cliente»; «permitir descuento fuera de límite». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### POS-07 — Venta a fiado con autorización

**Rol principal:** Cajero  
**Participantes:** Supervisor; Admin. Sucursal  
**Precondiciones:** Cliente identificado; crédito configurado.  
**Ruta de navegación:** POS → Cobrar → Fiado  
**Prioridad:** Crítica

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
**Relación con diagrama:** 06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** La venta registra crédito, no ingreso de efectivo. Se genera cargo en libro del cliente.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «sumar fiado a efectivo cobrado»; «dejar deuda sin cliente». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### POS-08 — Venta con producto sin stock

**Rol principal:** Cajero  
**Participantes:** Admin. Sucursal  
**Precondiciones:** Carrito solicita más que disponible.  
**Ruta de navegación:** POS → Carrito  
**Prioridad:** Alta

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
**Relación con diagrama:** 06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Se muestra stock disponible y explicación. No se confirma venta que viola la política vigente.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «crear stock negativo sin política y aprobación explícitas»; «ocultar error con mensaje genérico». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### POS-09 — Cancelar venta pendiente o abandonar carrito

**Rol principal:** Cajero  
**Participantes:** Ninguno adicional  
**Precondiciones:** Carrito modificado, cobro no confirmado.  
**Ruta de navegación:** POS → Cancelar / Cambiar contexto  
**Prioridad:** Alta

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
**Relación con diagrama:** 06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** La venta cancelada antes de confirmar no crea movimiento de inventario ni caja. Se advierte de cambios no guardados.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «registrar como anulación de venta inexistente»; «emitir documentos ni fiados por carrito descartado». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### POS-10 — Estados independientes de venta, cobro y documento

**Rol principal:** Cajero  
**Participantes:** Supervisor; Admin. Sucursal  
**Precondiciones:** Operación con pago y tributación simulados.  
**Ruta de navegación:** POS → Venta → Detalle  
**Prioridad:** Crítica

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
**Relación con diagrama:** 06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Se distinguen estado comercial, estado de pago y estado documental. Una falla documental no implica automáticamente ausencia de pago.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «informar documento real emitido si solo es simulación»; «repetir cobro por error de documento». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### POS-11 — Consulta de historial y detalle de venta

**Rol principal:** Cajero limitado  
**Participantes:** Supervisor; Administradores  
**Precondiciones:** Ventas históricas con fecha, actor y sucursal.  
**Ruta de navegación:** Ventas → Historial → Detalle  
**Prioridad:** Alta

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
**Relación con diagrama:** 06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** El detalle refleja operación real simulada registrada. Filtros afectan resultados.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «mostrar otras sucursales sin autorización»; «cambiar estados al consultar». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### G. Devoluciones y anulaciones (5 viajes)

#### DEV-01 — Solicitud de devolución de venta existente

**Rol principal:** Cajero  
**Participantes:** Supervisor  
**Precondiciones:** Venta histórica identificable.  
**Ruta de navegación:** Ventas → Detalle → Solicitar devolución  
**Prioridad:** Crítica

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
**Relación con diagrama:** 05/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Solicitud conserva venta, líneas, monto y solicitante. Se identifica responsable autorizado.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «permitir devolución sin referencia verificable»; «restaurar stock mientras está pendiente». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### DEV-02 — Aprobar, rechazar o escalar devolución

**Rol principal:** Supervisor  
**Participantes:** Admin. Sucursal; Admin. General  
**Precondiciones:** Solicitud pendiente vinculada a una venta.  
**Ruta de navegación:** Autorizaciones → Solicitud  
**Prioridad:** Crítica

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
**Relación con diagrama:** 05/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** La decisión registra usuario, fecha y alcance. Una aprobación no se reutiliza.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «permitir aprobar fuera de caja/sucursal autorizada»; «aprobar retroactivamente sin registro». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### DEV-03 — Devolución total

**Rol principal:** Cajero autorizado  
**Participantes:** Supervisor  
**Precondiciones:** Venta pagada y devolución aprobada.  
**Ruta de navegación:** Ventas → Devolución → Ejecutar  
**Prioridad:** Crítica

**Pasos completos del recorrido**
1. Elegir devolución de todas las unidades válidas.
2. Revisar medio de reintegro.
3. Clasificar devolución a stock/merma.
4. Confirmar y consultar resultado.

**Criterios de aceptación (debe hacer)**
- **DEV-03-CA01:** Se registran movimientos financieros e inventario según unidades y condición.
- **DEV-03-CA02:** La venta original conserva historial y queda relacionada.
- **DEV-03-CA03:** Se actualizan reportes netos sin borrar el original.
- **DEV-03-CA04:** Tratamiento tributario se muestra como simulado.

**Comportamientos prohibidos (no debe hacer)**
- **DEV-03-NO01:** No registrar devolución como anulación.
- **DEV-03-NO02:** No reintegrar más que lo efectivamente cobrado.
- **DEV-03-NO03:** No restituir artículos dañados como disponibles.

**Ruta de interfaz actual:** `/app/:role/ventas` → `/app/:role/autorizaciones`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 05/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Se registran movimientos financieros e inventario según unidades y condición. La venta original conserva historial y queda relacionada.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «registrar devolución como anulación»; «reintegrar más que lo efectivamente cobrado». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### DEV-04 — Devolución parcial

**Rol principal:** Cajero  
**Participantes:** Supervisor  
**Precondiciones:** Venta con varias unidades o productos.  
**Ruta de navegación:** Ventas → Devolución → Parcial  
**Prioridad:** Crítica

**Pasos completos del recorrido**
1. Seleccionar solo líneas/cantidades.
2. Calcular importe proporcional según regla.
3. Autorizar y confirmar.
4. Revisar saldo no devuelto.

**Criterios de aceptación (debe hacer)**
- **DEV-04-CA01:** Solo disminuyen cantidades elegidas.
- **DEV-04-CA02:** Se registra reintegro parcial y ajuste de inventario correspondiente.
- **DEV-04-CA03:** Otra devolución no puede exceder cantidad original restante.

**Comportamientos prohibidos (no debe hacer)**
- **DEV-04-NO01:** No devolver más unidades de las vendidas.
- **DEV-04-NO02:** No tratar devolución parcial como total.
- **DEV-04-NO03:** No duplicar devolución por doble clic.

**Ruta de interfaz actual:** `/app/:role/ventas` → `/app/:role/autorizaciones`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 05/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Solo disminuyen cantidades elegidas. Se registra reintegro parcial y ajuste de inventario correspondiente.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «devolver más unidades de las vendidas»; «tratar devolución parcial como total». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### DEV-05 — Anulación diferenciada de devolución

**Rol principal:** Supervisor  
**Participantes:** Admin. Sucursal; Propietario  
**Precondiciones:** Venta elegible para anulación según regla.  
**Ruta de navegación:** Ventas → Detalle → Anular  
**Prioridad:** Crítica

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
**Relación con diagrama:** 05/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** La anulación tiene tipo y registro propio. Se especifica si es previa/posterior a pago y tratamiento aplicable.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «marcar todas las anulaciones como Devuelta»; «borrar venta histórica». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### H. Caja, turnos y movimientos financieros (7 viajes)

#### CAJ-01 — Apertura de caja con fondo inicial

**Rol principal:** Cajero autorizado  
**Participantes:** Supervisor; Admin. Sucursal  
**Precondiciones:** Caja asignada cerrada.  
**Ruta de navegación:** Caja y Turnos → Abrir  
**Prioridad:** Crítica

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
**Relación con diagrama:** 05/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Se crea turno con identificador propio. Se impide segunda apertura simultánea incompatible.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «asociar movimientos de otro turno»; «permitir caja ajena». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### CAJ-02 — Registrar ingreso o retiro de efectivo

**Rol principal:** Cajero limitado  
**Participantes:** Supervisor; Admin. Sucursal  
**Precondiciones:** Caja abierta, turno en curso.  
**Ruta de navegación:** Caja → Movimientos → Nuevo  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Elegir tipo de movimiento.
2. Registrar monto, motivo y actor.
3. Solicitar aprobación si procede.
4. Guardar.

**Criterios de aceptación (debe hacer)**
- **CAJ-02-CA01:** Se registra monto, tipo, hora, caja y turno.
- **CAJ-02-CA02:** El saldo esperado se recalcula.
- **CAJ-02-CA03:** El historial permite consultar movimiento.

**Comportamientos prohibidos (no debe hacer)**
- **CAJ-02-NO01:** No tratar retiro como venta.
- **CAJ-02-NO02:** No permitir números negativos o sin motivo cuando aplica.
- **CAJ-02-NO03:** No mover dinero entre cajas implícitamente.

**Ruta de interfaz actual:** `/app/:role/caja`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 05/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Se registra monto, tipo, hora, caja y turno. El saldo esperado se recalcula.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «tratar retiro como venta»; «permitir números negativos o sin motivo cuando aplica». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### CAJ-03 — Clasificar gasto operativo y retiro personal

**Rol principal:** Propietario  
**Participantes:** Admin. Sucursal delegado; Supervisor  
**Precondiciones:** Caja o registro financiero habilitado.  
**Ruta de navegación:** Caja → Egresos  
**Prioridad:** Alta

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
**Relación con diagrama:** 05/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Se distingue gasto de retiro personal. Ambos afectan efectivo si salen de caja.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «mezclar gasto con compra de inventario sin vínculo»; «presentar caja como contabilidad formal completa». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### CAJ-04 — Cierre de turno sin descuadre

**Rol principal:** Cajero  
**Participantes:** Supervisor  
**Precondiciones:** Caja con turno abierto y movimientos.  
**Ruta de navegación:** Caja → Cerrar / Arqueo  
**Prioridad:** Crítica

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
**Relación con diagrama:** 05/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Turno pasa a Cerrado con sello de fecha y responsable. Historial anterior se conserva.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «borrar movimientos al abrir turno siguiente»; «cerrar sin arqueo cuando es obligatorio». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### CAJ-05 — Cierre con diferencia de caja

**Rol principal:** Cajero  
**Participantes:** Supervisor; Admin. Sucursal  
**Precondiciones:** Arqueo contado diferente del esperado.  
**Ruta de navegación:** Caja → Arqueo → Incidencia  
**Prioridad:** Alta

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
**Relación con diagrama:** 05/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Diferencia queda asociada a turno y usuario. No se oculta en reportes.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «alterar histórico para forzar cuadratura»; «borrar evidencia al reabrir caja». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### CAJ-06 — Consultar historial de múltiples turnos

**Rol principal:** Supervisor  
**Participantes:** Admin. Sucursal; Propietario  
**Precondiciones:** Dos turnos cerrados y uno abierto.  
**Ruta de navegación:** Caja → Historial  
**Prioridad:** Crítica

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
**Relación con diagrama:** 05/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Después de cerrar turnos `T1` y `T2` y abrir `T3`, se pueden consultar los tres durante la sesión; `T1` conserva su fondo, movimientos, arqueo y diferencia. Filtrar por `T1` muestra solo sus movimientos y su efectivo esperado calculado; cambiar a `T2` no altera el total de `T1`.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «reemplazar movimientos antiguos al crear turno nuevo»; «mezclar cajas de otras sucursales». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### CAJ-07 — Supervisor gestiona múltiples cajas asignadas

**Rol principal:** Supervisor  
**Participantes:** Admin. Sucursal  
**Precondiciones:** Sucursal con dos cajas simuladas y supervisor con ámbito definido.  
**Ruta de navegación:** Caja → Selector de caja  
**Prioridad:** Alta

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
**Relación con diagrama:** 05/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Los límites de cada caja se respetan. Los resultados son por caja y turno.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «utilizar Caja 01 como única caja obligatoria para todos»; «permitir autorizaciones de caja no asignada». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### I. Clientes, fiados y abonos (6 viajes)

#### FIA-01 — Crear y consultar ficha de cliente

**Rol principal:** Cajero limitado  
**Participantes:** Admin. Sucursal; Propietario  
**Precondiciones:** Permiso sobre clientes.  
**Ruta de navegación:** Clientes y Fiados → Clientes  
**Prioridad:** Alta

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
**Relación con diagrama:** 04/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** No se crean duplicados evidentes. Se muestra saldo actual y su origen.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «exigir datos innecesarios»; «exponer clientes de otras organizaciones». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### FIA-02 — Registrar cargo por venta a fiado

**Rol principal:** Cajero  
**Participantes:** Supervisor  
**Precondiciones:** Cliente y venta autorizados.  
**Ruta de navegación:** POS → Fiado → Cliente  
**Prioridad:** Crítica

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
**Relación con diagrama:** 04/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** El libro registra cargo con fecha, venta, monto y actor. El saldo se calcula desde cargos menos abonos.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «sumar el cargo como efectivo recibido»; «cambiar solo un saldo agregado sin movimiento». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### FIA-03 — Registrar abono parcial

**Rol principal:** Cajero  
**Participantes:** Supervisor  
**Precondiciones:** Cliente con deuda vigente y caja abierta si efectivo.  
**Ruta de navegación:** Clientes y Fiados → Abonar  
**Prioridad:** Crítica

**Pasos completos del recorrido**
1. Elegir cliente.
2. Indicar monto, medio de pago y referencia.
3. Validar no exceder saldo salvo regla explícita.
4. Confirmar.

**Criterios de aceptación (debe hacer)**
- **FIA-03-CA01:** Se crea movimiento de abono con fecha y responsable.
- **FIA-03-CA02:** La deuda disminuye correctamente.
- **FIA-03-CA03:** El dinero cobrado se registra en caja si corresponde.
- **FIA-03-CA04:** No se crea nueva venta.

**Comportamientos prohibidos (no debe hacer)**
- **FIA-03-NO01:** No contar abono como venta neta adicional.
- **FIA-03-NO02:** No aceptar abono negativo.
- **FIA-03-NO03:** No aplicar pago a cliente equivocado.

**Ruta de interfaz actual:** `/app/:role/clientes` y `/app/:role/pos`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 04/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Se crea movimiento de abono con fecha y responsable. La deuda disminuye correctamente.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «contar abono como venta neta adicional»; «aceptar abono negativo». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### FIA-04 — Liquidar saldo y conservar historial

**Rol principal:** Cajero  
**Participantes:** Admin. Sucursal  
**Precondiciones:** Cliente con saldo igual a importe abonado.  
**Ruta de navegación:** Clientes y Fiados → Saldo  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Registrar abono final.
2. Consultar saldo.
3. Abrir historial anterior.

**Criterios de aceptación (debe hacer)**
- **FIA-04-CA01:** Saldo resulta cero.
- **FIA-04-CA02:** La cuenta se presenta saldada.
- **FIA-04-CA03:** Cargos y abonos anteriores siguen visibles.

**Comportamientos prohibidos (no debe hacer)**
- **FIA-04-NO01:** No borrar movimientos al saldar.
- **FIA-04-NO02:** No generar saldo negativo inadvertido.

**Ruta de interfaz actual:** `/app/:role/clientes` y `/app/:role/pos`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 04/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Saldo resulta cero. La cuenta se presenta saldada.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «borrar movimientos al saldar»; «generar saldo negativo inadvertido». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### FIA-05 — Límite de fiado y aprobación extraordinaria

**Rol principal:** Cajero  
**Participantes:** Supervisor; Administradores  
**Precondiciones:** Cliente cercano o por encima del límite.  
**Ruta de navegación:** POS → Fiado → Solicitar autorización  
**Prioridad:** Crítica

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
**Relación con diagrama:** 04/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** La solicitud incluye cliente, operación, importe y plazo. La decisión se aplica una vez.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «conceder límite ilimitado al cajero»; «reutilizar permiso en otras ventas». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### FIA-06 — Seguimiento de deuda y antigüedad

**Rol principal:** Admin. Sucursal  
**Participantes:** Admin. General; Propietario  
**Precondiciones:** Libro de deuda con fechas.  
**Ruta de navegación:** Clientes y Fiados → Pendientes  
**Prioridad:** Media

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
**Relación con diagrama:** 04/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** La antigüedad se deriva de fechas reales de movimientos. El total coincide con la suma de saldos.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «inventar fechas sobre saldo agregado»; «automatizar mensajes externos sin autorización y privacidad». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### J. Reportes y estadísticas (5 viajes)

#### REP-01 — Reportes por sucursal y rango de fechas

**Rol principal:** Admin. Sucursal  
**Participantes:** Admin. General; Propietario  
**Precondiciones:** Ventas y movimientos fechados.  
**Ruta de navegación:** Reportes → Período y sucursal  
**Prioridad:** Crítica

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
**Relación con diagrama:** 02/03/04/05; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Con ventas de `$1.000` hoy y `$2.000` hace dos días, «Hoy» muestra `$1.000` y «Últimos 7 días» `$3.000` en KPI y gráfico; la sucursal ajena no aporta valores. Un abono de `$500` cambia «Cobros» según su fecha, pero deja «Ventas netas» sin cambio; una devolución posterior se descuenta en el día de la corrección.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «cambiar solo la etiqueta de período»; «mezclar ventas con cobros». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### REP-02 — Resumen consolidado por marca

**Rol principal:** Admin. General  
**Participantes:** Propietario  
**Precondiciones:** Marca con dos sucursales y acceso permitido.  
**Ruta de navegación:** Resumen marca → Reportes  
**Prioridad:** Alta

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
**Relación con diagrama:** 02/03/04/05; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** El consolidado solo suma sucursales autorizadas de esa marca. El desglose reconcilia con el total mostrado.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «incluir otra marca del mismo propietario»; «consultar sucursal fuera del alcance». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### REP-03 — Resumen consolidado por organización

**Rol principal:** Propietario  
**Participantes:** Ninguno adicional  
**Precondiciones:** Organización con varias marcas.  
**Ruta de navegación:** Dashboard organización → Reportes  
**Prioridad:** Alta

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
**Relación con diagrama:** 02/03/04/05; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** El agregado usa únicamente marcas autorizadas. Cada cifra indica qué mide: ventas, cobros, deuda, gastos o margen estimado.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «tratar cobro de fiado como nueva venta»; «comparar períodos con series inventadas sin etiqueta». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### REP-04 — Cálculo de margen estimado y movimientos

**Rol principal:** Propietario  
**Participantes:** Admin. General; Admin. Sucursal delegado  
**Precondiciones:** Ventas con costo registrado y gastos clasificados.  
**Ruta de navegación:** Reportes → Resultados  
**Prioridad:** Alta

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
**Relación con diagrama:** 02/03/04/05; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Margen estimado deriva de datos que existen. Se comunica que no sustituye contabilidad tributaria.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «presentar margen como beneficio contable exacto»; «contar retiros personales como gasto operacional». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### REP-05 — Exportación de reportes autorizados

**Rol principal:** Propietario  
**Participantes:** Admin. General; Admin. Sucursal  
**Precondiciones:** Vista de reportes filtrada, permiso de exportar.  
**Ruta de navegación:** Reportes → Exportar  
**Prioridad:** Media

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
**Relación con diagrama:** 02/03/04/05; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Exporta únicamente filas incluidas en el alcance y filtros. Se conservan fechas y unidades monetarias.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «exportar datos de clientes sin autorización»; «exportar organizaciones ajenas». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### K. Calendario y actividades (2 viajes)

#### CAL-01 — Crear recordatorio de entrega o actividad

**Rol principal:** Admin. Sucursal  
**Participantes:** Admin. General; Inventario limitado  
**Precondiciones:** Sucursal asignada y permiso de calendario.  
**Ruta de navegación:** Calendario → Nueva actividad  
**Prioridad:** Media

**Pasos completos del recorrido**
1. Seleccionar fecha y categoría.
2. Vincular pedido o sucursal.
3. Guardar.
4. Consultar evento.

**Criterios de aceptación (debe hacer)**
- **CAL-01-CA01:** El evento aparece en fecha y ubicación correcta.
- **CAL-01-CA02:** Puede vincularse a pedido cuando aplica.
- **CAL-01-CA03:** Se respeta permiso de edición.

**Comportamientos prohibidos (no debe hacer)**
- **CAL-01-NO01:** No crear recordatorios en otra organización.
- **CAL-01-NO02:** No marcar entrega realizada por crear recordatorio.

**Ruta de interfaz actual:** `/app/:role/calendario`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 04/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** El evento aparece en fecha y ubicación correcta. Puede vincularse a pedido cuando aplica.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «crear recordatorios en otra organización»; «marcar entrega realizada por crear recordatorio». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### CAL-02 — Vista consolidada de actividades de marca

**Rol principal:** Admin. General  
**Participantes:** Propietario  
**Precondiciones:** Varias sucursales con eventos.  
**Ruta de navegación:** Calendario → Filtro por marca  
**Prioridad:** Media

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
**Relación con diagrama:** 04/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Solo se muestran eventos de sucursales autorizadas. Se identifica sucursal responsable.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «permitir editar evento de local no asignado»; «duplicar evento por ver consolidado». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### L. Autorizaciones transversales (3 viajes)

#### AUT-01 — Solicitar autorización vinculada a operación

**Rol principal:** Cajero  
**Participantes:** Inventario; Admin. Sucursal  
**Precondiciones:** Acción sensible pendiente.  
**Ruta de navegación:** Operación origen → Solicitar autorización  
**Prioridad:** Crítica

**Pasos completos del recorrido**
1. Iniciar descuento, devolución, compra o ajuste.
2. Capturar usuario y entidad.
3. Adjuntar monto, motivo y objeto origen.
4. Enviar.

**Criterios de aceptación (debe hacer)**
- **AUT-01-CA01:** Solicitud tiene ID, tipo, operación origen, actor, fecha, ámbito y estado.
- **AUT-01-CA02:** El permiso se evalúa según acción y alcance.
- **AUT-01-CA03:** Se puede volver a operación original.

**Comportamientos prohibidos (no debe hacer)**
- **AUT-01-NO01:** No crear aprobación genérica sin carrito/venta/producto/orden.
- **AUT-01-NO02:** No ejecutar acción mientras espera aprobación.

**Ruta de interfaz actual:** `/app/:role/autorizaciones`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 01/02/03/04/05/06/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Solicitud tiene ID, tipo, operación origen, actor, fecha, ámbito y estado. El permiso se evalúa según acción y alcance.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «crear aprobación genérica sin carrito/venta/producto/orden»; «ejecutar acción mientras espera aprobación». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### AUT-02 — Aprobar, rechazar y caducar una solicitud

**Rol principal:** Supervisor  
**Participantes:** Admin. Sucursal; Admin. General; Propietario  
**Precondiciones:** Solicitudes con contexto y límite.  
**Ruta de navegación:** Autorizaciones → Pendientes  
**Prioridad:** Crítica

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
**Relación con diagrama:** 01/02/03/04/05/06/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** La resolución de solicitud `R-01` guarda ID de decisor, rol, fecha/hora, sucursal y motivo; la cadena genérica «Ahora» no basta. Una aprobación de descuento para venta/cajero/sucursal identificados se consume una vez; un segundo intento sin nueva aprobación queda bloqueado.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «aprobar solicitudes de otras sucursales o cajas»; «reutilizar aprobación». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### AUT-03 — Bandeja consolidada de autorizaciones

**Rol principal:** Propietario  
**Participantes:** Admin. General  
**Precondiciones:** Responsable asignado a varias sucursales.  
**Ruta de navegación:** Autorizaciones → Todas las asignadas  
**Prioridad:** Alta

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
**Relación con diagrama:** 01/02/03/04/05/06/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Se ven pendientes de todas las sucursales asignadas, no solo activa. Cada fila indica origen, prioridad y responsable.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «confundir cambio de sucursal operativa con visibilidad de aprobaciones consolidadas»; «aprobar por rol sin alcance». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### M. Plataforma y soporte (4 viajes)

#### SUP-01 — Superadministrador administra planes y cuentas SaaS

**Rol principal:** Superadministrador  
**Participantes:** Ninguno adicional  
**Precondiciones:** Plataforma con organizaciones demo.  
**Ruta de navegación:** /app/superadmin/plataforma  
**Prioridad:** Alta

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
**Relación con diagrama:** 08; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** El cambio afecta solo la cuenta seleccionada. Se registra evento en bitácora simulada.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «modificar ventas, inventario o caja»; «atribuir facturación real a cambio de plan simulado». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### SUP-02 — Registrar y seguir incidencia de soporte

**Rol principal:** Superadministrador  
**Participantes:** usuario solicitante  
**Precondiciones:** Organización activa y módulo de soporte.  
**Ruta de navegación:** Plataforma → Soporte  
**Prioridad:** Media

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
**Relación con diagrama:** 08; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Caso tiene identificador, estado, fechas y responsable. Se puede reabrir por nueva evidencia.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «dar por resuelto un ticket por añadir texto sin estado»; «exponer datos de otros clientes». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### SUP-03 — Acceso excepcional temporal de soporte

**Rol principal:** Superadministrador  
**Participantes:** Propietario  
**Precondiciones:** Incidencia requiere mirar información restringida.  
**Ruta de navegación:** Soporte → Solicitud de acceso excepcional  
**Prioridad:** Alta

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
**Relación con diagrama:** 08; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Se muestra alcance, motivo, autorización, inicio y fin. Acceso se revoca automáticamente al expirar.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «otorgar acceso comercial permanente»; «habilitar POS para soporte por defecto». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### SUP-04 — Superadmin no puede operar POS de clientes

**Rol principal:** Superadministrador  
**Participantes:** Ninguno adicional  
**Precondiciones:** Rol superadmin activo.  
**Ruta de navegación:** /app/superadmin/pos  
**Prioridad:** Crítica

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
**Relación con diagrama:** 08; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** La ruta comercial se bloquea. No se muestran ventas ni datos sensibles de tenant.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «heredar permisos completos de Propietario»; «permitir venta o ajuste en rol de soporte». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

### N. Pruebas integrales entre módulos (7 viajes)

#### TRV-01 — Venta afecta inventario y reportes sin duplicación

**Rol principal:** Cajero  
**Participantes:** Admin. Sucursal  
**Precondiciones:** Producto con stock, caja y período configurados.  
**Ruta de navegación:** POS → Inventario → Reportes  
**Prioridad:** Crítica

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
**Relación con diagrama:** 02/03/04/05/06/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Una venta confirmada descuenta una vez el producto correcto. El importe aparece una vez en ventas netas.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «usar resultados inventados como si fueran persistidos»; «restar stock por una venta rechazada». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### TRV-02 — Compra y recepción impactan stock y pendientes

**Rol principal:** Inventario  
**Participantes:** Admin. Sucursal  
**Precondiciones:** Orden emitida con recepción parcial.  
**Ruta de navegación:** Compras → Inventario → Reportes  
**Prioridad:** Crítica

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
**Relación con diagrama:** 02/03/04/05/06/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Stock sube 6 y luego 4, nunca 10 dos veces. Orden pasa de parcial a completa.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «cerrar orden tras primera recepción incompleta»; «perder diferencias de entrega». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### TRV-03 — Transferencia conserva unidades entre ubicaciones

**Rol principal:** Inventario origen/destino  
**Participantes:** Admin. General  
**Precondiciones:** Dos sucursales con stock.  
**Ruta de navegación:** Transferencias → Inventario origen/destino  
**Prioridad:** Crítica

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
**Relación con diagrama:** 02/03/04/05/06/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Disponible origen cae cinco al despacho. Disponible destino aumenta cuatro al recibir.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «sumar cinco en destino antes de verificar»; «duplicar stock de ninguna sucursal». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### TRV-04 — Fiado, abono y reportes distinguen ventas de cobros

**Rol principal:** Cajero  
**Participantes:** Propietario  
**Precondiciones:** Cliente sin deuda y producto vendible.  
**Ruta de navegación:** POS → Clientes → Caja → Reportes  
**Prioridad:** Crítica

**Pasos completos del recorrido**
1. Realizar venta fiada $10000.
2. Revisar deuda $10000.
3. Registrar abono $4000.
4. Revisar deuda y reporte.

**Criterios de aceptación (debe hacer)**
- **TRV-04-CA01:** Venta neta refleja $10000 una vez.
- **TRV-04-CA02:** Cobro efectivo por abono refleja $4000 cuando corresponde.
- **TRV-04-CA03:** Saldo de deuda es $6000.
- **TRV-04-CA04:** Caja y reporte no duplican venta.

**Comportamientos prohibidos (no debe hacer)**
- **TRV-04-NO01:** No contar abono como venta adicional.
- **TRV-04-NO02:** No reconocer dinero cobrado por fiado no pagado.

**Ruta de interfaz actual:** Módulos de sucursal indicados en el recorrido; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04/05/06/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Venta neta refleja $10000 una vez. Cobro efectivo por abono refleja $4000 cuando corresponde.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «contar abono como venta adicional»; «reconocer dinero cobrado por fiado no pagado». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### TRV-05 — Devolución parcial conserva integridad de todos los módulos

**Rol principal:** Cajero  
**Participantes:** Supervisor; Admin. Sucursal  
**Precondiciones:** Venta pagada dos unidades.  
**Ruta de navegación:** Ventas → Autorizar → Devolver → Caja/Inventario  
**Prioridad:** Crítica

**Pasos completos del recorrido**
1. Devolver solo una unidad.
2. Aprobar.
3. Registrar reintegro y estado de la unidad.
4. Consultar detalle e indicadores.

**Criterios de aceptación (debe hacer)**
- **TRV-05-CA01:** Solo una unidad se ajusta, según aptitud de reingreso.
- **TRV-05-CA02:** Reintegro no supera monto correspondiente.
- **TRV-05-CA03:** La venta original conserva sus dos líneas con reversa parcial.
- **TRV-05-CA04:** Reportes recalculan neto adecuadamente.

**Comportamientos prohibidos (no debe hacer)**
- **TRV-05-NO01:** No crear devolución total.
- **TRV-05-NO02:** No borrar venta original.
- **TRV-05-NO03:** No registrar doble reintegro.

**Ruta de interfaz actual:** Módulos de sucursal indicados en el recorrido; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04/05/06/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Solo una unidad se ajusta, según aptitud de reingreso. Reintegro no supera monto correspondiente.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «crear devolución total»; «borrar venta original». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### TRV-06 — Separación de datos entre organizaciones

**Rol principal:** Propietario A  
**Participantes:** Admin. General B; Cajero  
**Precondiciones:** Dos organizaciones, mismas categorías y clientes de ejemplo.  
**Ruta de navegación:** Contextos → Módulos  
**Prioridad:** Crítica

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
**Relación con diagrama:** 02/03/04/05/06/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Nada de Org A se muestra a B salvo recurso compartido explícito y seguro. Las rutas ajenas se bloquean.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «usar solo filtros de pantalla como control final»; «filtrar parcialmente saldos ni datos personales». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

#### TRV-07 — Consistencia de filtros y estados vacíos

**Rol principal:** Todos según módulo  
**Participantes:** Ninguno adicional  
**Precondiciones:** Datos distribuidos en varias fechas y sucursales.  
**Ruta de navegación:** Dashboards / Reportes / Compras / Inventario  
**Prioridad:** Alta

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
**Relación con diagrama:** 02/03/04/05/06/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** El mismo conjunto de dos ventas de `$1.000` y `$2.000` produce `$1.000` para «Hoy» y `$3.000` para «Últimos 7 días» en vista y exportación. Al filtrar un ámbito sin operaciones, se ve `$0`, texto de ausencia de datos y opción de cambiar período o contexto.  
**Excepciones y situaciones de error:** Casos negativos a verificar: «mantener cifras fijas con rótulo distinto»; «presentar un listado de otra sucursal tras cambiar ámbito». Si se intenta una acción no permitida, conservar el estado y mostrar el motivo.  

## 7. Ampliación de recorridos específicos por rol, excepciones e integraciones (base v2)

Esta ampliación mantiene los 89 viajes originales y añade recorridos diferenciados por actor o por etapa que estaban poco precisos, según el análisis del PDF v9 y la auditoría de Codex. Algunos son **futuros** (registro por credenciales, recuperación y servicios externos): se documentan como comportamientos esperados, sin presentar su implementación como existente. Las rutas a partir de la pantalla se describen funcionalmente; Codex debe mapearlas a las rutas reales de `dev` antes de modificar la aplicación.

#### ACC-07 — Registro de cuenta del propietario (flujo futuro)

**Rol principal:** Propietario  
**Participantes:** Ninguno adicional  
**Precondiciones:** Usuario sin cuenta; modo de registro de demostración o versión futura.  
**Ruta de navegación:** Registro → Datos de propietario → Verificación → Configurar negocio  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Abrir registro.
2. Ingresar datos mínimos y aceptar condiciones visibles.
3. Validar identidad o verificación simulada.
4. Confirmar creación de cuenta.
5. Comenzar ORG-01.

**Criterios de aceptación (debe hacer)**
- **ACC-07-CA01:** Dado un formulario válido, cuando confirma, entonces muestra cuenta creada y continúa a configurar negocio.
- **ACC-07-CA02:** Un correo ya registrado informa duplicidad sin crear segunda cuenta.
- **ACC-07-CA03:** Se aclara si el registro es simulado o real.

**Comportamientos prohibidos (no debe hacer)**
- **ACC-07-NO01:** No crear cuenta productiva sin autenticación implementada.
- **ACC-07-NO02:** No solicitar datos tributarios personales para solo crear usuario.
- **ACC-07-NO03:** No autoconceder acceso a otros negocios.

**Excepciones y situaciones de error:** Correo duplicado; Código inválido o caducado; Abandono antes de confirmar.

**Ruta de interfaz actual:** `/demo` → `/app/:role/:module`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 01; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Dado un formulario válido, cuando confirma, entonces muestra cuenta creada y continúa a configurar negocio. Un correo ya registrado informa duplicidad sin crear segunda cuenta.  

#### ACC-08 — Inicio de sesión por credenciales (flujo futuro)

**Rol principal:** Todos  
**Participantes:** Ninguno adicional  
**Precondiciones:** Cuenta activa; la demo mantiene acceso por selector, no es autenticación.  
**Ruta de navegación:** Inicio de sesión → Identidad → Contexto autorizado  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Ingresar usuario y credencial.
2. Validar identidad por servicio cuando exista.
3. Resolver asignaciones activas.
4. Ir al módulo inicial correspondiente.

**Criterios de aceptación (debe hacer)**
- **ACC-08-CA01:** Dado usuario válido y activo, cuando inicia sesión, entonces accede solo a recursos asignados.
- **ACC-08-CA02:** Un error de credenciales presenta mensaje neutro.
- **ACC-08-CA03:** No se llama autenticación real al selector demo.

**Comportamientos prohibidos (no debe hacer)**
- **ACC-08-NO01:** No guardar contraseñas en datos ficticios visibles.
- **ACC-08-NO02:** No exponer si existe la cuenta en mensajes específicos.
- **ACC-08-NO03:** No habilitar rutas por solo cambiar rol en la URL.

**Excepciones y situaciones de error:** Credencial errónea; Cuenta desactivada; Sin asignaciones.

**Ruta de interfaz actual:** `/demo` → `/app/:role/:module`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 01; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Dado usuario válido y activo, cuando inicia sesión, entonces accede solo a recursos asignados. Un error de credenciales presenta mensaje neutro.  

#### ACC-09 — Recuperación de acceso (flujo futuro)

**Rol principal:** Todos  
**Participantes:** Ninguno adicional  
**Precondiciones:** Existe identificador del usuario; recuperación simulada o backend futuro.  
**Ruta de navegación:** Inicio de sesión → Recuperar acceso  
**Prioridad:** Media

**Pasos completos del recorrido**
1. Seleccionar recuperación.
2. Ingresar contacto.
3. Solicitar enlace o código.
4. Validar token.
5. Establecer nueva credencial.
6. Regresar a ingreso.

**Criterios de aceptación (debe hacer)**
- **ACC-09-CA01:** El proceso declara si es una simulación.
- **ACC-09-CA02:** Token caducado o usado se rechaza.
- **ACC-09-CA03:** La sesión anterior se invalida cuando exista backend y la política lo exija.

**Comportamientos prohibidos (no debe hacer)**
- **ACC-09-NO01:** No mostrar credenciales previas.
- **ACC-09-NO02:** No revelar existencia de cuentas a terceros.
- **ACC-09-NO03:** No declarar enviado un mensaje si no existe envío.

**Excepciones y situaciones de error:** Token caducado; Cuenta inexistente; Reintentos repetidos.

**Ruta de interfaz actual:** `/demo` → `/app/:role/:module`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 01; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** El proceso declara si es una simulación. Token caducado o usado se rechaza.  

#### ACC-10 — Cambio de rol activo de una misma persona

**Rol principal:** Usuario multirrol  
**Participantes:** Ninguno adicional  
**Precondiciones:** Identidad demo individual con dos roles asignados.  
**Ruta de navegación:** Menú de usuario → Cambiar función  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Abrir menú de identidad.
2. Listar solo roles asignados a esa persona.
3. Seleccionar función y alcance.
4. Validar contexto y redirigir.

**Criterios de aceptación (debe hacer)**
- **ACC-10-CA01:** Un usuario cajero+inventario puede cambiar función sin convertirse en dos personas.
- **ACC-10-CA02:** El nuevo menú y permisos se recalculan.
- **ACC-10-CA03:** Las tareas abiertas solicitan confirmar salida o conservar borrador.

**Comportamientos prohibidos (no debe hacer)**
- **ACC-10-NO01:** No permitir seleccionar cualquier rol de demo en nombre de la misma persona.
- **ACC-10-NO02:** No mantener permisos del rol anterior al cambiar.
- **ACC-10-NO03:** No abandonar carrito sin aviso.

**Excepciones y situaciones de error:** Sin segundo rol; Rol revocado; Venta pendiente.

**Ruta de interfaz actual:** `/demo` → `/app/:role/:module`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 01; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Un usuario cajero+inventario puede cambiar función sin convertirse en dos personas. El nuevo menú y permisos se recalculan.  

#### ORG-08 — Configurar cajas y bodegas de una sucursal

**Rol principal:** Propietario  
**Participantes:** Admin. General delegado; Admin. Sucursal delegado  
**Precondiciones:** Sucursal existente con permisos de configuración.  
**Ruta de navegación:** Sucursales → Detalle → Recursos de operación  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Seleccionar sucursal.
2. Abrir recursos.
3. Crear o editar caja/bodega identificada.
4. Asociar responsables permitidos.
5. Guardar y revisar disponibilidad.

**Criterios de aceptación (debe hacer)**
- **ORG-08-CA01:** La caja/bodega pertenece a la sucursal seleccionada.
- **ORG-08-CA02:** Se pueden distinguir dos cajas con identificadores diferentes.
- **ORG-08-CA03:** Una caja en uso no se elimina sin procedimiento de baja.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-08-NO01:** No confundir bodega con sucursal.
- **ORG-08-NO02:** No dar acceso a caja a trabajador no asignado.
- **ORG-08-NO03:** No borrar turnos históricos al desactivar caja.

**Excepciones y situaciones de error:** Caja con turno abierto; Nombre duplicado; Responsable fuera de alcance.

**Ruta de interfaz actual:** `/app/owner/sucursales` o resumen según ámbito; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** La caja/bodega pertenece a la sucursal seleccionada. Se pueden distinguir dos cajas con identificadores diferentes.  

#### ORG-09 — Configurar políticas comerciales por marca o sucursal

**Rol principal:** Propietario  
**Participantes:** Admin. General delegado  
**Precondiciones:** Marca/sucursal existente y privilegio de configuración.  
**Ruta de navegación:** Configuración → Políticas comerciales  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Elegir entidad.
2. Editar máximos de descuento, fiado y autorizaciones.
3. Revisar herencia y excepciones.
4. Guardar.
5. Probar solicitud sobre y bajo el límite.

**Criterios de aceptación (debe hacer)**
- **ORG-09-CA01:** Las políticas muestran el nivel en que se aplican.
- **ORG-09-CA02:** El cambio afecta operaciones posteriores y no altera transacciones históricas.
- **ORG-09-CA03:** Un usuario delegado edita solo parámetros expresamente concedidos.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-09-NO01:** No otorgar poder de aprobar por solo modificar política.
- **ORG-09-NO02:** No aplicar parámetros de marca A a B.
- **ORG-09-NO03:** No reescribir ventas pasadas.

**Excepciones y situaciones de error:** Límite incoherente; Política sin responsable aprobador; Delegación revocada.

**Ruta de interfaz actual:** `/app/owner/sucursales` o resumen según ámbito; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Las políticas muestran el nivel en que se aplican. El cambio afecta operaciones posteriores y no altera transacciones históricas.  

#### ORG-10 — Revisar y cambiar responsable de sucursal

**Rol principal:** Propietario  
**Participantes:** Admin. General delegado  
**Precondiciones:** Sucursal existente con administrador asignado o vacante.  
**Ruta de navegación:** Sucursal → Responsables  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Abrir detalle.
2. Consultar responsables.
3. Seleccionar nuevo administrador elegible.
4. Definir alcance y fecha efectiva.
5. Confirmar.

**Criterios de aceptación (debe hacer)**
- **ORG-10-CA01:** El nuevo administrador puede acceder al ámbito asignado.
- **ORG-10-CA02:** El anterior deja de acceder si se revoca.
- **ORG-10-CA03:** Se registra quién y cuándo cambió la asignación.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-10-NO01:** No dar alcance a todas las marcas por el cambio.
- **ORG-10-NO02:** No dejar dos responsables únicos si política exige uno.
- **ORG-10-NO03:** No perder historial del anterior.

**Excepciones y situaciones de error:** Usuario inactivo; Cambio pendiente de aceptación; Sucursal sin responsable.

**Ruta de interfaz actual:** `/app/owner/sucursales` o resumen según ámbito; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** El nuevo administrador puede acceder al ámbito asignado. El anterior deja de acceder si se revoca.  

#### ORG-11 — Administración delegada: crear sucursal con permiso excepcional

**Rol principal:** Administrador General  
**Participantes:** Propietario  
**Precondiciones:** Propietario concedió permiso expreso en marca determinada.  
**Ruta de navegación:** Marca → Sucursales → Nueva sucursal  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Revisar permiso delegado.
2. Elegir marca dentro de alcance.
3. Completar datos y contribuyente.
4. Guardar.
5. Revisar marca y datos creados.

**Criterios de aceptación (debe hacer)**
- **ORG-11-CA01:** Dado permiso válido, al crear una sucursal, queda en la marca autorizada.
- **ORG-11-CA02:** Sin permiso, se ofrece solicitud o bloqueo explícito.
- **ORG-11-CA03:** La concesión/revocación se mantiene a nivel de usuario y marca.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-11-NO01:** No asumir permiso universal por rol.
- **ORG-11-NO02:** No poder seleccionar marca fuera de alcance.
- **ORG-11-NO03:** No registrar contribuyente ajeno.

**Excepciones y situaciones de error:** Permiso expiró; Datos incompletos; Marca cambiada durante formulario.

**Ruta de interfaz actual:** `/app/owner/sucursales` o resumen según ámbito; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Dado permiso válido, al crear una sucursal, queda en la marca autorizada. Sin permiso, se ofrece solicitud o bloqueo explícito.  

#### ORG-12 — Configuración comercial delegada del Administrador General

**Rol principal:** Administrador General  
**Participantes:** Ninguno adicional  
**Precondiciones:** Permiso limitado concedido por propietario sobre marca definida.  
**Ruta de navegación:** Marca → Configuración → Parámetros delegados  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Abrir parámetros.
2. Ver campos permitidos y campos de consulta.
3. Editar valor delegado.
4. Confirmar.
5. Revisar auditoría.

**Criterios de aceptación (debe hacer)**
- **ORG-12-CA01:** Solo son editables las propiedades concedidas.
- **ORG-12-CA02:** Los datos tributarios sensibles requieren facultad específica.
- **ORG-12-CA03:** La revocación bloquea nuevas ediciones.

**Comportamientos prohibidos (no debe hacer)**
- **ORG-12-NO01:** No cambiar titularidad ni asignar auto-permisos.
- **ORG-12-NO02:** No modificar organización entera desde una marca.
- **ORG-12-NO03:** No considerar lectura permiso de escritura.

**Excepciones y situaciones de error:** Sin delegación; Valor inválido; Marca suspendida.

**Ruta de interfaz actual:** `/app/owner/sucursales` o resumen según ámbito; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Solo son editables las propiedades concedidas. Los datos tributarios sensibles requieren facultad específica.  

#### USR-07 — Asignar tareas y seguimiento del personal de sucursal

**Rol principal:** Administrador de Sucursal  
**Participantes:** Admin. General  
**Precondiciones:** Trabajadores autorizados y módulo calendario disponible.  
**Ruta de navegación:** Sucursal → Equipo/Calendario → Tareas  
**Prioridad:** Media

**Pasos completos del recorrido**
1. Seleccionar trabajador de la sucursal.
2. Crear actividad con responsable y fecha.
3. Guardar.
4. Consultar estado.
5. Registrar cumplimiento.

**Criterios de aceptación (debe hacer)**
- **USR-07-CA01:** La tarea se muestra solo a usuarios autorizados.
- **USR-07-CA02:** Se conserva autor y fecha de creación.
- **USR-07-CA03:** El estado cambia de pendiente a completado al ejecutar una acción explícita.

**Comportamientos prohibidos (no debe hacer)**
- **USR-07-NO01:** No inventar asistencia laboral ni turnos automáticos.
- **USR-07-NO02:** No asignar a empleados de otro negocio.
- **USR-07-NO03:** No completar una tarea al solo visualizarla.

**Excepciones y situaciones de error:** Trabajador desactivado; Actividad vencida; Sin permiso para asignar.

**Ruta de interfaz actual:** `/app/:role/equipo`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** La tarea se muestra solo a usuarios autorizados. Se conserva autor y fecha de creación.  

#### USR-08 — Consultar y coordinar turnos operativos del equipo

**Rol principal:** Administrador de Sucursal  
**Participantes:** Supervisor de Caja  
**Precondiciones:** Sucursal con personal y cajas simuladas.  
**Ruta de navegación:** Equipo → Turnos / Caja  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Consultar trabajadores y cajas asignados.
2. Seleccionar turno.
3. Revisar responsable y horario.
4. Solicitar o efectuar ajuste autorizado.
5. Confirmar.

**Criterios de aceptación (debe hacer)**
- **USR-08-CA01:** Cada caja tiene responsable y turno identificable.
- **USR-08-CA02:** El encargado ve conflictos de superposición.
- **USR-08-CA03:** La caja activa no cambia de responsable sin cierre o traspaso trazable.

**Comportamientos prohibidos (no debe hacer)**
- **USR-08-NO01:** No tratar turno de caja como jornada laboral formal si no está modelado.
- **USR-08-NO02:** No eliminar histórico al editar responsable.
- **USR-08-NO03:** No asignar persona sin permiso de caja.

**Excepciones y situaciones de error:** Solapamiento; Ausencia de supervisor; Caja en arqueo.

**Ruta de interfaz actual:** `/app/:role/equipo`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Cada caja tiene responsable y turno identificable. El encargado ve conflictos de superposición.  

#### USR-09 — Consultar historial de acciones y delegaciones

**Rol principal:** Propietario  
**Participantes:** Admin. General delegado; Admin. Sucursal limitado  
**Precondiciones:** Eventos de cambio de rol o configuración.  
**Ruta de navegación:** Usuarios y Roles → Actividad  
**Prioridad:** Media

**Pasos completos del recorrido**
1. Seleccionar ámbito autorizado.
2. Filtrar tipo, actor y fecha.
3. Abrir detalle.
4. Consultar valores previos y nuevos permitidos.

**Criterios de aceptación (debe hacer)**
- **USR-09-CA01:** Las delegaciones muestran actor, destinatario, ámbito y fecha.
- **USR-09-CA02:** La revocación es visible en el historial.
- **USR-09-CA03:** Los filtros respetan permiso del espectador.

**Comportamientos prohibidos (no debe hacer)**
- **USR-09-NO01:** No publicar acciones de otras organizaciones.
- **USR-09-NO02:** No permitir borrar rastro desde la ficha de usuario.
- **USR-09-NO03:** No confundir rol con identidad.

**Excepciones y situaciones de error:** Sin eventos; Usuario eliminado de la organización; Falta detalle.

**Ruta de interfaz actual:** `/app/:role/equipo`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 02/03/04; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Las delegaciones muestran actor, destinatario, ámbito y fecha. La revocación es visible en el historial.  

#### CAJ-08 — Supervisor gestiona incidencia de pago rechazado o incierto

**Rol principal:** Supervisor de Caja  
**Participantes:** Cajero; Admin. Sucursal  
**Precondiciones:** Intento de pago no confirmado; venta en estado pendiente.  
**Ruta de navegación:** Caja → Incidencias → Detalle de pago  
**Prioridad:** Crítica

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
**Relación con diagrama:** 05/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Un pago incierto no se registra dos veces. La incidencia conserva referencia de caja, venta, actor y fecha.  

#### CAJ-09 — Entrega de turno con incidencias pendientes

**Rol principal:** Supervisor de Caja  
**Participantes:** Cajero; Admin. Sucursal  
**Precondiciones:** Caja abierta o turno por cerrar con solicitudes pendientes.  
**Ruta de navegación:** Caja → Turno → Entregar  
**Prioridad:** Alta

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
**Relación con diagrama:** 05/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** La nueva persona ve incidencias pendientes. El historial distingue entrega de cierre.  

#### POS-12 — Supervisor registra venta en POS con permiso específico

**Rol principal:** Supervisor de Caja  
**Participantes:** Ninguno adicional  
**Precondiciones:** Permiso operativo POS y caja/turno asignado.  
**Ruta de navegación:** Supervisor → POS / Ventas  
**Prioridad:** Alta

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
**Relación con diagrama:** 06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Se identifica al Supervisor como ejecutor. Se aplican validaciones comerciales iguales que al cajero.  

#### POS-13 — Cajero consulta productos y precios sin iniciar venta

**Rol principal:** Cajero / Vendedor  
**Participantes:** Supervisor  
**Precondiciones:** Sucursal activa con catálogo.  
**Ruta de navegación:** POS → Buscar producto / Consultar  
**Prioridad:** Media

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
**Relación con diagrama:** 06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** La consulta muestra precio y stock de sucursal activa. La consulta no altera carrito ni existencias.  

#### POS-14 — Cajero consulta ventas propias autorizadas

**Rol principal:** Cajero / Vendedor  
**Participantes:** Ninguno adicional  
**Precondiciones:** Turno abierto/cerrado con ventas históricas.  
**Ruta de navegación:** POS → Historial / Mis ventas  
**Prioridad:** Media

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
**Relación con diagrama:** 06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Implementado en demo (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** El listado respeta rol, caja y ámbito permitido. Los pagos y estados se identifican de forma separada.  

#### POS-15 — Comprobante pendiente y regularización simulada

**Rol principal:** Cajero  
**Participantes:** Supervisor de Caja; Administrador de Sucursal  
**Precondiciones:** Venta registrada con documento sin confirmación.  
**Ruta de navegación:** POS → Detalle venta → Documento  
**Prioridad:** Alta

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
**Relación con diagrama:** 06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Dado documento pendiente, cuando se consulta, se ve estado sin inventar número de folio. La emisión simulada no implica emisión SII real.  

#### INV-13 — Devolución de mercadería al proveedor

**Rol principal:** Encargado de Inventario  
**Participantes:** Administrador de Sucursal  
**Precondiciones:** Productos recibidos o comprados; proveedor y movimiento identificables.  
**Ruta de navegación:** Compras → Orden → Devolución a proveedor  
**Prioridad:** Alta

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
**Relación con diagrama:** 07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Se vincula al proveedor y recepción original. El stock se reduce solo si las unidades salen físicamente.  

#### INV-14 — Encargado consulta indicadores logísticos de su ámbito

**Rol principal:** Encargado de Inventario  
**Participantes:** Ninguno adicional  
**Precondiciones:** Inventario y eventos registrados en sucursal/bodega asignada.  
**Ruta de navegación:** Inventario → Resumen / Alertas  
**Prioridad:** Alta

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
**Relación con diagrama:** 07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Las métricas derivan de existencias actuales. El vencimiento se calcula respecto a la fecha actual.  

#### INV-15 — Recepción con discrepancias ligada a orden y lote

**Rol principal:** Encargado de Inventario  
**Participantes:** Administrador de Sucursal  
**Precondiciones:** Orden con 10 unidades esperadas, primera entrega 6 y 4 pendientes.  
**Ruta de navegación:** Compras → Orden → Recepciones → Discrepancia  
**Prioridad:** Crítica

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
**Relación con diagrama:** 07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Las 6 unidades aceptadas aumentan stock y 4 siguen pendientes. El registro identifica línea, proveedor, lote, responsable y fecha.  

#### INV-16 — Conteo y ajuste por ubicación autorizada

**Rol principal:** Encargado de Inventario  
**Participantes:** Administrador de Sucursal  
**Precondiciones:** Producto disponible en dos bodegas o sucursales.  
**Ruta de navegación:** Inventario → Conteos → Ubicación  
**Prioridad:** Alta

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
**Relación con diagrama:** 07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** El ajuste afecta únicamente la ubicación indicada. El movimiento conserva antes, después, motivo y actor.  

#### SUP-05 — Consultar métricas de disponibilidad y alertas técnicas

**Rol principal:** Superadministrador  
**Participantes:** Ninguno adicional  
**Precondiciones:** Datos técnicos simulados o métricas disponibles.  
**Ruta de navegación:** Plataforma → Monitoreo  
**Prioridad:** Media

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
**Relación con diagrama:** 08; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Cada indicador técnico de ejemplo lleva la etiqueta «Simulación» y no se describe como lectura de una conexión real. En Monitoreo no aparecen nombres de clientes finales, ventas ni saldos; una URL comercial directa sigue bloqueada.  

#### SUP-06 — Gestionar integración global o incidencia técnica

**Rol principal:** Superadministrador  
**Participantes:** Ninguno adicional  
**Precondiciones:** Servicio de demostración con configuración técnica restringida.  
**Ruta de navegación:** Plataforma → Servicios/Integraciones  
**Prioridad:** Media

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
**Relación con diagrama:** 08; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** El ajuste global no altera impuestos ni pagos de cliente sin autorización. Se registra operador y momento.  

#### SUP-07 — Gestión administrativa de usuario global sin acceso comercial

**Rol principal:** Superadministrador  
**Participantes:** Ninguno adicional  
**Precondiciones:** Cuenta de servicio existente.  
**Ruta de navegación:** Plataforma → Usuarios globales  
**Prioridad:** Alta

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
**Relación con diagrama:** 08; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Los cambios afectan al usuario correcto. Se preserva su historial de auditoría.  

#### CFG-01 — Configurar medios de pago simulados por sucursal

**Rol principal:** Propietario  
**Participantes:** Admin. General delegado  
**Precondiciones:** Sucursal y contribuyente configurados.  
**Ruta de navegación:** Configuración → Medios de pago  
**Prioridad:** Alta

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
**Relación con diagrama:** 02/03/04/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** El POS muestra solo métodos habilitados. Se informa claramente que la transacción es simulada.  

#### CFG-02 — Configurar servicio de documentos tributarios simulado

**Rol principal:** Propietario  
**Participantes:** Admin. General excepcional  
**Precondiciones:** Sucursal con Empresa/Contribuyente.  
**Ruta de navegación:** Configuración → Documentos tributarios  
**Prioridad:** Alta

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
**Relación con diagrama:** 02/03/04/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** La UI distingue modo demo de emisión real. La configuración se asocia a contribuyente/sucursal.  

#### CAL-03 — Consultar y marcar actividad de calendario de sucursal

**Rol principal:** Administrador de Sucursal  
**Participantes:** Inventario limitado; Cajero consulta  
**Precondiciones:** Actividades registradas y asignadas.  
**Ruta de navegación:** Sucursal → Calendario → Actividad  
**Prioridad:** Media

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
**Relación con diagrama:** 04/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Los cambios de estado son explícitos. El evento conserva ámbito y responsable.  

#### DEV-06 — Supervisor verifica venta original y reintegro

**Rol principal:** Supervisor de Caja  
**Participantes:** Cajero  
**Precondiciones:** Devolución autorizada para transacción existente.  
**Ruta de navegación:** Autorizaciones → Devolución → Venta original  
**Prioridad:** Crítica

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
**Relación con diagrama:** 05/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Aprobación conserva operación/importe/autor y fecha. La ejecución se registra una sola vez.  

#### CAJ-10 — Cajero realiza arqueo y solicita cierre supervisor

**Rol principal:** Cajero  
**Participantes:** Supervisor de Caja  
**Precondiciones:** Caja y turno activos; autorización de cierre según política.  
**Ruta de navegación:** Caja → Arqueo → Solicitar cierre  
**Prioridad:** Alta

**Pasos completos del recorrido**
1. Contar efectivo.
2. Confirmar importe.
3. Revisar diferencia.
4. Solicitar supervisión cuando corresponda.
5. Ver resultado y resumen.

**Criterios de aceptación (debe hacer)**
- **CAJ-10-CA01:** El cajero puede registrar conteo aun cuando supervisor deba autorizar cierre.
- **CAJ-10-CA02:** El historial registra ejecutor y aprobador.
- **CAJ-10-CA03:** Al rechazar, la caja permanece en estado coherente.

**Comportamientos prohibidos (no debe hacer)**
- **CAJ-10-NO01:** No cerrar sin autorización cuando política lo requiere.
- **CAJ-10-NO02:** No borrar descuadre.
- **CAJ-10-NO03:** No atribuir conteo del cajero al supervisor.

**Excepciones y situaciones de error:** Monto incongruente; Supervisor ausente; Operación POS pendiente.

**Ruta de interfaz actual:** `/app/:role/caja`; una sección indicada en el recorrido puede seguir siendo propuesta.  
**Relación con diagrama:** 05/06; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** El cajero puede registrar conteo aun cuando supervisor deba autorizar cierre. El historial registra ejecutor y aprobador.  

#### REP-06 — Comparar ventas y cobros por período sin doble contabilización

**Rol principal:** Propietario  
**Participantes:** Admin. General; Admin. Sucursal  
**Precondiciones:** Venta contado 10000, venta fiado 5000, abono posterior 2000.  
**Ruta de navegación:** Reportes → Resultados → Comparar  
**Prioridad:** Crítica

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
**Relación con diagrama:** 02/03/04/05; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Las ventas reflejan 15000 de operaciones confirmadas. Los cobros reflejan 12000 si todo ocurre en el período, separados de ventas.  

#### AUT-04 — Escalar solicitud al responsable siguiente dentro del alcance

**Rol principal:** Cajero  
**Participantes:** Supervisor de Caja; Administradores  
**Precondiciones:** Solicitud abierta que supera el límite del primer aprobador.  
**Ruta de navegación:** Autorizaciones → Pendiente → Escalar  
**Prioridad:** Alta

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
**Relación con diagrama:** 01/02/03/04/05/06/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Propuesto; sin flujo completo en el código (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** El escalamiento conserva identidad y referencia de operación. Un usuario sin autoridad no puede aprobar.  

#### AUT-05 — Autorizar descuento o fiado y consumir aprobación una sola vez

**Rol principal:** Cajero  
**Participantes:** Supervisor de Caja  
**Precondiciones:** Carrito y cliente identificados; operación pendiente.  
**Ruta de navegación:** POS → Solicitud → Autorización  
**Prioridad:** Crítica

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
**Relación con diagrama:** 01/02/03/04/05/06/07; la matriz de la sección 5 especifica el subflujo y ambas ramas de decisión.  
**Estado de implementación conocido:** Parcialmente implementado (revisión estática de `src/App.tsx`, `src/domain.ts` y, para operaciones comerciales, `src/commerce.ts` en `dev`; no equivale a prueba integral de UI).  
**Resultado esperado:** Dado una autorización de venta X, solo X puede consumirla. La autorización guarda solicitante, aprobador y límites.  

## 7A. Viajes añadidos tras cotejar los diagramas actualizados

#### INV-17 — Producto ya registrado: abrir ficha y recepcionar unidades

**Rol principal:** Encargado de Inventario / Bodega  
**Participantes:** Administrador de Sucursal, si debe aprobar o crear el pedido.  
**Precondiciones:** En la sucursal autorizada existe una ficha con código `780000000001`, stock `8` y una orden de compra pendiente por `24` unidades; el encargado no tiene permiso de edición general de precios.  
**Ruta de navegación:** `/app/inventory/inventario` → búsqueda por código → ficha existente → `/app/inventory/compras` → recepción de orden.  
**Prioridad:** Alta  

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
**Resultado esperado:** Una única ficha conserva identidad y precio; la recepción confirmada incrementa solo las unidades de la sucursal y la orden vinculada.  
**Relación con diagrama:** `D07.02` (ramas Sí y No) y `D07.03`; comparte la recepción con `COM-05/06`, sin duplicarla.  
**Estado de implementación conocido:** Propuesto como recorrido completo. El código actual permite buscar por código y recibir desde Compras, pero no ofrece el enlace contextual desde ficha existente; ver `src/App.tsx` (Inventario, Compras).  

#### AUT-06 — Resolver o escalar una incidencia operativa con cierre verificable

**Rol principal:** Administrador General  
**Participantes:** Administrador de Sucursal; Propietario si la decisión excede la delegación.  
**Precondiciones:** Existe incidencia pendiente `INC-01` en una sucursal de la marca asignada, con motivo y responsable; el Administrador General puede ver esa marca, sin permiso para titularidad ni sucursales ajenas.  
**Ruta de navegación:** `/app/generalAdmin/autorizaciones` → incidencia de la sucursal → resolver o escalar.  
**Prioridad:** Alta  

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
**Resultado esperado:** El incidente termina resuelto o escalado con trazabilidad y sin efecto comercial indebido.  
**Relación con diagrama:** `D03.06` y `D04.02`; reutiliza `AUT-01/02/04` para solicitar, decidir y escalar.  
**Estado de implementación conocido:** Propuesto. La bandeja actual admite solicitudes y aprobación/rechazo, pero no tiene caso de incidencia con evidencia, escalada y cierre estructurados; ver `src/App.tsx` (Autorizaciones).  

#### SUP-08 — Atender soporte por metadatos cuando no hay acceso excepcional

**Rol principal:** Superadministrador  
**Participantes:** Propietario o responsable autorizado del cliente, solo si se solicita acceso excepcional mediante `SUP-03`.  
**Precondiciones:** Existe ticket `SOP-01` asociado a una organización; no existe autorización excepcional vigente para consultar ventas, clientes, inventario ni caja.  
**Ruta de navegación:** `/app/superadmin/plataforma` → Soporte → ticket.  
**Prioridad:** Alta  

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
**Resultado esperado:** El soporte avanza mediante datos técnicos y solicitud explícita sin acceso comercial ordinario.  
**Relación con diagrama:** `D08.03`, rama No; se complementa con `SUP-03` para la rama Sí.  
**Estado de implementación conocido:** Propuesto. La ruta global bloquea módulos comerciales, pero el panel de Soporte no modela tickets ni permisos temporales; ver `src/App.tsx` (Plataforma).  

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
8. **Registro real:** el PDF solicita registro/login, pero `dev` muestra selector demo según Codex. Debe decidirse si el entregable continúa como prototipo o si se preparará autenticación productiva en otra fase.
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

## 14. Comprobación de cobertura y calidad de criterios

- **Diagrama 01 — acceso:** `D01.01…05` cubre ingreso, contexto único/múltiple, cambio permitido/denegado, acción sensible y salida con/sin tarea pendiente.
- **Diagramas 02–04 — administración comercial:** `D02.01…06`, `D03.01…06` y `D04.01…06` cubren las seis decisiones de cada rol, con alternativa negativa y referencia a viajes existentes o `AUT-06`.
- **Diagramas 05–06 — caja y venta:** `D05.01…05` y `D06.01…05` cubren caja, descuentos, correcciones, pago incierto, fiados, POS y cierre, incluidas ramas de rechazo.
- **Diagramas 07–08 — logística y servicio:** `D07.01…06` y `D08.01…05` cubren alta/duplicado de ficha, recepción, conteo, traslado, reposición, planes, soporte, monitoreo y seguridad. `INV-17` y `SUP-08` documentan ramas negativas que faltaban.
- Se reforzaron con entradas y resultados numéricos los criterios de contexto (`ACC-03`), edición (`ORG-05`), alertas (`INV-09`), traslado parcial (`INV-12`), autorización de pedido (`COM-04`), turnos (`CAJ-06`), reportes (`REP-01`, `TRV-07`), autorizaciones (`AUT-02`) y monitoreo (`SUP-05`). Los demás CA del adjunto se conservan y deben ejecutarse contra las precondiciones y datos de prueba de la sección 8; **no se marcan aprobados solo por existir aquí**.
- La matriz documenta todas las decisiones y rutas materiales identificadas en el `.drawio` local. Su correspondencia con el enlace remoto y la ejecución manual de cada rama siguen **sin verificar**. Por tanto, se declara cobertura **documental local**, no cumplimiento funcional total.

---
**Historial:** v1.0 — primera especificación integral. v2.0 — ampliación por rol y matriz provisional. v2.1 — cotejo de las 44 decisiones de los ocho diagramas locales, normalización de campos y estados, tres viajes nuevos y lista de brechas. Revisar el documento cuando cambien diagramas, permisos o flujos del código.
