# Blueprint de Almacenes · Plan de sprints y cierre de la investigación

> **Propuesta de planificación para validación del Scrum Team.** La previsión cubre las 126 historias, sus 355 criterios de aceptación y 56 historias con decisiones abiertas registradas. El [Product Backlog vigente](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md) conserva las historias, criterios y dependencias.

[Sprint 1](#sprint-1--borrador-para-sprint-planning) · [Investigación e informe](#investigación-e-informe) · [Condiciones que cambian el orden](#condiciones-que-pueden-cambiar-el-orden) · [Mapa de cortes](#mapa-de-cortes-candidatos)

## Resumen para decidir

El Product Goal es que un almacén de barrio en Chile pueda gestionar ventas, caja, inventario, compras y clientes desde un mismo lugar, con acceso por sucursal y operaciones que sus responsables puedan verificar.

- La primera entrega candidata permite que un Propietario entre con su identidad, configure su primer almacén y trabaje dentro de un ámbito protegido. Se propone revisar el alcance del informe y las decisiones de identidad con la misma entrega.
- Los 22 cortes representan una previsión de orden que el equipo ajustará con lo aprendido. Cada corte puede tomar parte de un Sprint, ocuparlo o refinarse en varios. La cantidad de historias y criterios sirve para comprobar cobertura. La estimación corresponde a los Developers y se basa en el trabajo y la capacidad disponible.
- Se propone evaluar una cadencia de dos semanas. El Scrum Team acuerda una duración fija de un mes o menos. El plan queda sin fechas, estimaciones ni asignaciones personales hasta disponer de esa información.
- El informe se redacta desde el primer Sprint. Su cierre puede adelantarse a la entrega de todo el producto si las secciones y evidencias exigidas están completas y el texto identifica con claridad los pendientes de implementación o de investigación.

## Retroalimentación al plan original

| Hallazgo | Ajuste aplicado |
|---|---|
| Los Backlogs anticipados podían interpretarse como compromisos o como una duración total. | Se conservan 22 cortes candidatos. Solo el Sprint Planning del Sprint que comienza determina su objetivo, ítems seleccionados y plan de entrega. |
| El control de acceso aparecía después de las primeras historias de identidad y administración de datos. | [HU-ACC-04](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-acc-04--acceso-restringido-a-recursos-fuera-del-ámbito) pasa al corte 01. [HU-USR-06](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-usr-06--proteger-las-asignaciones-frente-a-concesiones-indebidas) se incorpora a la entrega de administración de asignaciones y [HU-SUP-07](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-sup-07--gestión-administrativa-de-usuario-global-sin-acceso-comercial) se revisa con plataforma. Los controles de acceso que apliquen se verifican desde que hay datos protegidos. |
| Algunos cortes juntaban trabajo sin un resultado común. | El alta asistida se integra con catálogo, los lotes con recepción, el conteo sin diferencia con inventario y el uso de una aprobación se revisa junto al primer flujo de fiado que lo necesite. |
| La primera venta, la compra y el fiado podían adelantarse a decisiones operativas de cierre, aprobación o conciliación. | Se explicitan las condiciones que obligan a reordenar trabajo antes de usar un flujo en operación. |
| El informe carecía de entregas intermedias. | Cada corte identifica una pieza de investigación o redacción que aporta a su objetivo, con una propuesta de cierre independiente del horizonte de implementación. |

## Acuerdos Scrum para usar el plan

- **Product Owner.** Responde por el Product Goal y el orden del Product Backlog. Lleva a refinamiento las decisiones de negocio y obtiene aportes de personas interesadas, como el almacenero, usuarios operativos o quien evalúa el informe.
- **Developers.** Dimensionan los ítems, seleccionan con el Product Owner lo que cabe y elaboran el plan para alcanzar el Sprint Goal. La validación y la documentación necesarias forman parte de su trabajo.
- **Scrum Master.** Ayuda al equipo a aplicar Scrum, facilitar el aprendizaje y atender impedimentos. El equipo acuerda quién asume estas responsabilidades al organizar el trabajo.
- **Durante el Sprint.** En el Daily Scrum los Developers revisan el avance hacia el objetivo y adaptan su plan. El refinamiento ocurre de forma continua. Si cambia lo aprendido, los Developers y el Product Owner renegocian el alcance con el objetivo y la calidad como referencia.
- **Al final del Sprint.** En la Sprint Review se inspeccionan el Incremento y sus evidencias con las personas interesadas, y se ajusta el Product Backlog. En la Retrospectiva el Scrum Team acuerda mejoras a su forma de trabajar.

**Selección y calidad.** Usar la [Definition of Ready y la Definition of Done del proyecto](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#definition-of-ready-y-definition-of-done). La primera ayuda al refinamiento. La segunda determina cuándo el trabajo forma parte del Incremento. Las historias incompletas vuelven al Product Backlog. Los objetivos de desempeño, accesibilidad y móvil que siguen propuestos se acuerdan antes de convertirlos en medidas de calidad. [Guía Scrum 2020](https://scrumguides.org/scrum-guide.html#scrum-artifacts)

## Sprint 1 · Borrador para Sprint Planning

**Por qué.** Que un Propietario autorizado pueda entrar y configurar su primer almacén, con la seguridad de que los datos de su negocio se mantienen dentro de su ámbito.

**Qué puede entrar.** Evaluar primero [HU-ACC-08](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-acc-08--inicio-de-sesión-por-credenciales), [HU-ACC-04](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-acc-04--acceso-restringido-a-recursos-fuera-del-ámbito) y [HU-ORG-01](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-org-01--registro-inicial-de-almacén-único-y-configuración-mínima). El escenario básico puede usar una cuenta que ya está habilitada. Incorporar [HU-ACC-07](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-acc-07--registro-de-cuenta-del-propietario) solo si el objetivo necesita autorregistro y el equipo resuelve el identificador, la verificación y el canal de alta. Evaluar [HU-ORG-02](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-org-02--crear-marca-comercial) y [HU-ORG-04](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-org-04--registrar-y-editar-empresacontribuyente) si la gestión separada de marca y contribuyente aporta al alcance elegido y cabe en la capacidad. Los criterios de cada historia seleccionada se consultan en el Product Backlog.

**Cómo podría organizarse.** Preparar un caso de propietario con acceso y otro de identidad sin permiso sobre la organización. Entregar el recorrido de autenticación y configuración con datos guardados, comprobar credenciales inválidas y acceso directo fuera del ámbito, y registrar el resultado de los criterios seleccionados. Los Developers ajustan este desglose durante Planning y a lo largo del Sprint.

**Decisiones para preparar Planning.** Precisar los datos mínimos de alta del almacén y resolver qué intentos denegados quedan en la bitácora si se selecciona HU-ACC-04. Consultar DEC-T01 y, si se incluye autorregistro, DEC-T09. Si alguna política impide completar un ítem, el equipo redefine la selección antes de fijar el objetivo. Un alcance menor candidato consiste en ingresar con una cuenta existente y comprobar acceso autorizado y denegado, dejando la configuración inicial para el siguiente corte.

**Evidencia para la Review.** Mostrar el recorrido que cumpla la Definition of Done, el resultado de las comprobaciones y la sección de alcance del informe con sus fuentes y supuestos. Preguntar si el primer acceso y la configuración representan la necesidad del comercio. Registrar la respuesta y su impacto en el orden del Product Backlog.

| Completar durante Sprint Planning | Registro |
|---|---|
| Duración y capacidad disponible, incluida la investigación |  |
| Sprint Goal acordado |  |
| Ítems seleccionados y criterios enlazados |  |
| Plan de los Developers y decisiones necesarias |  |
| Evidencia que el equipo podrá inspeccionar |  |

## Investigación e informe

El informe parte del Reporte de Almacenes de Vicente Ignacio Lopez López y de los [viajes de usuario](VIAJES_USUARIO_Y_CRITERIOS_DE_ACEPTACION.md) y [diagramas](diagramas/DiagramasActualizados.drawio) vigentes. El trabajo de investigación que reduce incertidumbre del producto se refina junto a los ítems que habilita. La edición y entrega académica se incorporan a la previsión de capacidad del equipo. El trabajo del informe que se seleccione para el Sprint debe aportar al mismo objetivo o servir como evidencia para inspeccionarlo. Se registra evidencia como comprobada, propuesta o pendiente, según su fuente y estado.

| Entrega del informe | Contenido y evidencia de cierre | Momento propuesto |
|---|---|---|
| Índice comentado y alcance | Problema de los almacenes, objetivo, alcance, usuarios, método y fuentes usadas. Identificar qué afirmaciones están respaldadas y cuáles requieren contraste. | Primer Sprint |
| Reglas y recorrido de referencia | Matriz de roles y permisos, modelo de organización y sucursal y recorridos de acceso, caja, inventario y compras. Vincular cada decisión importante con su fuente y sus historias. | Desde los cortes 02–06, empezando por las reglas que condicionan el próximo Sprint |
| Validación funcional y alternativas | Casos de venta, caja, stock y conciliación con resultados comprobables. Comparar alternativas de pago y emisión, indicando evidencia, costos o restricciones solo si pueden verificarse. | En los cortes que abordan cada operación e integración |
| Borrador integral para revisión | Introducción, método, hallazgos, propuesta, validación disponible, riesgos, limitaciones, bibliografía y anexos. Revisar coherencia entre funciones, permisos, diagramas y backlog. | En cuanto exista evidencia suficiente para evaluar el documento, según la fecha académica |
| Versión final del informe | Incorporar observaciones del revisor, revisar enlaces y citas, fechar la versión y registrar funciones comprobadas y pendientes en el anexo. | Acordar la fecha de entrega con la persona responsable del informe |

**Registro por evidencia.** Para cada hallazgo o prueba, anotar fuente o referencia del criterio, fecha, escenario, resultado, enlace al respaldo e impacto en el informe o backlog. Si una validación con usuarios o con un proveedor aún no se realizó, dejarla como propuesta o limitación. Si hay una fecha académica anterior a los últimos cortes, cerrar el informe con la evidencia disponible y actualizar el anexo cuando se obtengan nuevos resultados.

## Condiciones que pueden cambiar el orden

| Flujo | Decisión que condiciona la entrega | Ajuste de planificación |
|---|---|---|
| Arqueo y cierre de caja | DEC-T05 define cuándo se exige aprobación supervisora. | Si aplica al primer uso operativo de la caja, adelantar [HU-CAJ-10](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-caj-10--cajero-realiza-arqueo-y-solicita-cierre-supervisor) y [HU-CAJ-11](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-caj-11--resolver-una-solicitud-de-cierre-de-turno) y el cierre correspondiente al corte de primera venta. La venta en entorno de verificación se puede inspeccionar con el alcance acordado de ese entorno. |
| Abastecimiento | DEC-T03 y [HU-COM-04](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-com-04--autorizar-rechazar-o-escalar-compra) definen qué orden necesita aprobación. | Si se exige aprobar antes de recibir la orden del caso, integrar la decisión de compra antes de la recepción. Reutilizar el flujo de escalamiento si esa política lo exige. |
| Fiado, descuento y excepciones | DEC-T06 define límites, aprobadores, alcance y vigencia. | Verificar la venta y el cargo de [HU-POS-07](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-pos-07--venta-a-fiado-con-autorización) y [HU-FIA-02](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-fia-02--registrar-cargo-por-venta-a-fiado) juntos. Usar [HU-AUT-05](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-aut-05--autorizar-descuento-o-fiado-y-consumir-aprobación-una-sola-vez) con el flujo que consume la autorización y adelantar [HU-FIA-05](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-fia-05--límite-de-fiado-y-aprobación-extraordinaria) si la excepción forma parte del fiado seleccionado. |
| Pagos y documentos | DEC-T04 y DEC-T07 definen confirmaciones, conciliación y modalidad de emisión por contribuyente. | Resolver el medio de cobro, la evidencia y el tratamiento documental aplicable antes de poner el flujo en operación real. El corte de venta en efectivo verifica consistencia funcional. La salida a operación queda sujeta a las decisiones y comprobaciones correspondientes. |
| Devolución y anulación | DEC-T06 y DEC-T07 definen elegibilidad y efectos de cada ajuste. | Ejecutar [HU-DEV-05](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-dev-05--anulación-diferenciada-de-devolución) después de [HU-DEV-07](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-dev-07--resolver-autorización-de-anulación) en los casos que requieren autorización. Conservar el estado y la referencia del reintegro y del documento. |

## Mapa de cortes candidatos

La numeración identifica el orden de referencia. Antes de seleccionar un corte, revisar su objetivo, sus decisiones y las capacidades de las que depende. Cada enlace lleva a la historia vigente. El rango indica los criterios que deben comprobarse si se selecciona la historia.

| Corte | Resultado | Historias | CA | Con decisión abierta |
|---:|---|---:|---:|---:|
| 01 | [Identidad y primer almacén](#corte-01--identidad-y-primer-almacén) | 6 | 18 | 2 |
| 02 | [Sucursales y catálogo inicial](#corte-02--sucursales-y-catálogo-inicial) | 7 | 18 | 1 |
| 03 | [Cajas y accesos del personal](#corte-03--cajas-y-accesos-del-personal) | 9 | 27 | 2 |
| 04 | [Seguridad operativa entre locales](#corte-04--seguridad-operativa-entre-locales) | 5 | 14 | 0 |
| 05 | [Continuidad de acceso y trabajo](#corte-05--continuidad-de-acceso-y-trabajo) | 5 | 13 | 4 |
| 06 | [Apertura y movimientos de caja](#corte-06--apertura-y-movimientos-de-caja) | 5 | 14 | 1 |
| 07 | [Preparación de la venta](#corte-07--preparación-de-la-venta) | 5 | 16 | 3 |
| 08 | [Primera venta en efectivo](#corte-08--primera-venta-en-efectivo) | 6 | 17 | 0 |
| 09 | [Arqueo y cierre supervisado](#corte-09--arqueo-y-cierre-supervisado) | 5 | 14 | 5 |
| 10 | [Conteo y ajustes autorizados](#corte-10--conteo-y-ajustes-autorizados) | 7 | 19 | 1 |
| 11 | [Pedidos y recepción de proveedores](#corte-11--pedidos-y-recepción-de-proveedores) | 6 | 16 | 3 |
| 12 | [Reposición y discrepancias de compra](#corte-12--reposición-y-discrepancias-de-compra) | 6 | 18 | 3 |
| 13 | [Transferencias, mermas y alertas](#corte-13--transferencias-mermas-y-alertas) | 6 | 17 | 4 |
| 14 | [Pagos electrónicos y conciliación](#corte-14--pagos-electrónicos-y-conciliación) | 5 | 15 | 5 |
| 15 | [Fiados y abonos](#corte-15--fiados-y-abonos) | 7 | 19 | 2 |
| 16 | [Autorización de excepciones comerciales](#corte-16--autorización-de-excepciones-comerciales) | 5 | 14 | 5 |
| 17 | [Documentos de venta y evidencia para correcciones](#corte-17--documentos-de-venta-y-evidencia-para-correcciones) | 5 | 14 | 3 |
| 18 | [Devoluciones y anulaciones](#corte-18--devoluciones-y-anulaciones) | 4 | 13 | 2 |
| 19 | [Reportes comerciales consolidados](#corte-19--reportes-comerciales-consolidados) | 7 | 18 | 4 |
| 20 | [Delegación y responsables de sucursal](#corte-20--delegación-y-responsables-de-sucursal) | 4 | 10 | 4 |
| 21 | [Calendario y coordinación del personal](#corte-21--calendario-y-coordinación-del-personal) | 4 | 12 | 1 |
| 22 | [Administración de plataforma y soporte](#corte-22--administración-de-plataforma-y-soporte) | 7 | 19 | 1 |
| **Total** | Cobertura del Product Backlog | **126** | **355** | **56** |

### Corte 01 · Identidad y primer almacén

**Objetivo candidato.** El Propietario puede entrar con su identidad y configurar su primer almacén con un ámbito protegido.

**Resultado para inspeccionar.** En un entorno de verificación, ingresar con una cuenta autorizada, vincular organización, marca, sucursal y contribuyente y comprobar que otra cuenta no puede acceder a esos datos.

**Aporte al informe.** Contrastar el problema, el objetivo, los usuarios y el alcance del informe con la investigación existente. Dejar lista la matriz fuente–decisión y documentar la modalidad de alta que el equipo valide.

**Pregunta para la Review.** ¿La primera configuración deja claro qué negocio se está administrando?

| Orden | Ítem candidato | Prioridad | Criterios | Decisión abierta |
|---:|---|---|---|---|
| 1 | [HU-ACC-07](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-acc-07--registro-de-cuenta-del-propietario) · Registro de cuenta del propietario | Must | CA-01 a CA-03 | Sí |
| 2 | [HU-ACC-08](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-acc-08--inicio-de-sesión-por-credenciales) · Inicio de sesión por credenciales | Must | CA-01 a CA-03 | — |
| 3 | [HU-ORG-01](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-org-01--registro-inicial-de-almacén-único-y-configuración-mínima) · Registro inicial de almacén único y configuración mínima | Must | CA-01 a CA-02 | — |
| 4 | [HU-ORG-02](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-org-02--crear-marca-comercial) · Crear marca comercial | Must | CA-01 a CA-03 | — |
| 5 | [HU-ORG-04](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-org-04--registrar-y-editar-empresacontribuyente) · Registrar y editar Empresa/Contribuyente | Must | CA-01 a CA-03 | — |
| 6 | [HU-ACC-04](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-acc-04--acceso-restringido-a-recursos-fuera-del-ámbito) · Acceso restringido a recursos fuera del ámbito | Must | CA-01 a CA-04 | Sí |

**Dependencias directas**

- `HU-ORG-01` requiere `HU-ACC-08`.
- `HU-ACC-04` requiere `HU-ACC-08`.

**Decisiones a resolver para seleccionar los ítems afectados**

- `HU-ACC-07` · Identificador, verificación y requisitos de alta de la cuenta.
- `HU-ACC-04` · Eventos de denegación que se auditarán y datos que se conservarán.

### Corte 02 · Sucursales y catálogo inicial

**Objetivo candidato.** El Propietario puede incorporar otra sucursal y consultar sus existencias sin mezclar los locales.

**Resultado para inspeccionar.** Crear un local vinculado a su contribuyente, consultar un mismo artículo en dos locales y comprobar que ni existencias ni turnos se heredan. Probar la búsqueda por código y el alta manual si se selecciona.

**Aporte al informe.** Actualizar los diagramas de estructura y catálogo. Comparar las fuentes de registro asistido y documentar qué sucede si no devuelven datos.

**Pregunta para la Review.** ¿La relación entre catálogo de marca y stock de sucursal responde a la operación real?

| Orden | Ítem candidato | Prioridad | Criterios | Decisión abierta |
|---:|---|---|---|---|
| 1 | [HU-INV-02](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-inv-02--buscar-producto-por-código-de-barras-local) · Buscar producto por código de barras local | Must | CA-01 a CA-02 | — |
| 2 | [HU-ORG-03](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-org-03--crear-sucursal-y-asociar-contribuyente) · Crear sucursal y asociar contribuyente | Must | CA-01 a CA-03 | — |
| 3 | [HU-INV-01](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-inv-01--consultar-inventario-de-sucursal) · Consultar inventario de sucursal | Must | CA-01 a CA-03 | — |
| 4 | [HU-INV-04](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-inv-04--incorporar-producto-existente-a-otra-sucursal) · Incorporar producto existente a otra sucursal | Must | CA-01 a CA-02 | — |
| 5 | [HU-ORG-05](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-org-05--editar-y-consultar-marca-o-sucursal) · Editar y consultar marca o sucursal | Must | CA-01 a CA-03 | — |
| 6 | [HU-ORG-14](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-org-14--configurar-bodegas-de-una-sucursal) · Configurar bodegas de una sucursal | Must | CA-01 a CA-02 | — |
| 7 | [HU-INV-03](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-inv-03--registro-asistido-de-producto-nuevo) · Registro asistido de producto nuevo | Must | CA-01 a CA-03 | Sí |

**Dependencias directas**

- `HU-ORG-03` requiere `HU-ORG-02` (corte 01), `HU-ORG-04` (corte 01).
- `HU-INV-01` requiere `HU-ORG-03`.
- `HU-INV-04` requiere `HU-ORG-03`.
- `HU-ORG-05` requiere `HU-ORG-03`.
- `HU-ORG-14` requiere `HU-ORG-03`.

**Decisiones a resolver para seleccionar los ítems afectados**

- `HU-INV-03` · Fuente externa, cobertura de catálogo y tratamiento de resultados incompletos.

### Corte 03 · Cajas y accesos del personal

**Objetivo candidato.** El Propietario puede habilitar cajas y asignar al personal el acceso necesario para operar.

**Resultado para inspeccionar.** Registrar una caja e invitar o asignar a una persona. Revocar una de sus asignaciones y comprobar que la otra sigue vigente. Intentar conceder permisos fuera del ámbito.

**Aporte al informe.** Completar la matriz de roles con caja, sucursal y bodega. Registrar la decisión sobre alta, invitación y baja de cajas con historial.

**Pregunta para la Review.** ¿Quién incorpora personal y quién retira accesos en cada local?

| Orden | Ítem candidato | Prioridad | Criterios | Decisión abierta |
|---:|---|---|---|---|
| 1 | [HU-USR-06](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-usr-06--proteger-las-asignaciones-frente-a-concesiones-indebidas) · Proteger las asignaciones frente a concesiones indebidas | Must | CA-01 a CA-03 | — |
| 2 | [HU-ACC-01](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-acc-01--elegir-función-y-ámbito-al-iniciar-sesión) · Elegir función y ámbito al iniciar sesión | Must | CA-01 a CA-03 | — |
| 3 | [HU-ACC-02](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-acc-02--ingreso-directo-al-módulo-principal-del-rol) · Ingreso directo al módulo principal del rol | Must | CA-01 a CA-02 | — |
| 4 | [HU-ACC-06](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-acc-06--cuenta-sin-asignaciones-desactivada-o-suspendida) · Cuenta sin asignaciones, desactivada o suspendida | Must | CA-01 a CA-04 | — |
| 5 | [HU-ORG-08](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-org-08--configurar-cajas-de-una-sucursal) · Configurar cajas de una sucursal | Must | CA-01 a CA-03 | Sí |
| 6 | [HU-USR-01](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-usr-01--registrar-e-invitar-a-un-trabajador) · Registrar e invitar a un trabajador | Must | CA-01 a CA-04 | Sí |
| 7 | [HU-USR-02](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-usr-02--asignar-administrador-general-por-persona-y-marca) · Asignar Administrador General por persona y marca | Must | CA-01 a CA-04 | — |
| 8 | [HU-USR-04](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-usr-04--editar-una-asignación-individual) · Editar una asignación individual | Must | CA-01 a CA-02 | — |
| 9 | [HU-USR-10](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-usr-10--revocar-una-asignación-concreta) · Revocar una asignación concreta | Must | CA-01 a CA-02 | — |

**Dependencias directas**

- `HU-ACC-01` requiere `HU-ACC-08` (corte 01).
- `HU-ACC-02` requiere `HU-ACC-08` (corte 01).
- `HU-ACC-06` requiere `HU-ACC-08` (corte 01).
- `HU-ORG-08` requiere `HU-ORG-03` (corte 02).
- `HU-USR-01` requiere `HU-ACC-08` (corte 01).
- `HU-USR-02` requiere `HU-ORG-02` (corte 01).

**Decisiones a resolver para seleccionar los ítems afectados**

- `HU-ORG-08` · Baja definitiva de cajas y conservación de su historial.
- `HU-USR-01` · Canal, verificación y reenvío de la invitación.

### Corte 04 · Seguridad operativa entre locales

**Objetivo candidato.** Las personas pueden trabajar en los ámbitos autorizados y pierden acceso cuando su asignación deja de estar vigente.

**Resultado para inspeccionar.** Cambiar de sucursal con una persona autorizada. Probar acceso directo a un negocio ajeno, revocación y suspensión con una sesión abierta. Ejecutar PRUEBA-TRV-06 con datos de dos organizaciones. Control de referencia [PRUEBA-TRV-06](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#prueba-trv-06--separación-de-datos-entre-organizaciones).

**Aporte al informe.** Cotejar matriz, diagramas y evidencia de aislamiento. Distinguir casos comprobados de controles aún pendientes.

**Pregunta para la Review.** ¿Los mensajes de restricción explican qué hacer sin exponer datos del otro negocio?

| Orden | Ítem candidato | Prioridad | Criterios | Decisión abierta |
|---:|---|---|---|---|
| 1 | [HU-ACC-03](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-acc-03--cambio-de-organización-marca-o-sucursal) · Cambio de organización, marca o sucursal | Must | CA-01 a CA-04 | — |
| 2 | [HU-USR-03](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-usr-03--asignar-admin-de-sucursal-y-colaboradores-a-locales) · Asignar Admin. de Sucursal y colaboradores a locales | Must | CA-01 a CA-02 | — |
| 3 | [HU-ORG-07](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-org-07--suspender-o-reactivar-organización-desde-plataforma) · Suspender o reactivar organización desde plataforma | Should | CA-01 a CA-03 | — |
| 4 | [HU-USR-09](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-usr-09--consultar-historial-de-acciones-y-delegaciones) · Consultar historial de acciones y delegaciones | Should | CA-01 a CA-03 | — |
| 5 | [HU-USR-11](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-usr-11--desactivar-una-persona-sin-borrar-su-historial) · Desactivar una persona sin borrar su historial | Should | CA-01 a CA-02 | — |

**Dependencias directas**

- `HU-ACC-03` requiere `HU-ACC-08` (corte 01).
- `HU-USR-03` requiere `HU-ORG-08` (corte 03), `HU-ORG-14` (corte 02).

### Corte 05 · Continuidad de acceso y trabajo

**Objetivo candidato.** Una persona puede recuperar o reanudar el acceso y cambiar de función de forma predecible.

**Resultado para inspeccionar.** Recuperar acceso o reanudar una sesión según la política. Cambiar de función con un carrito pendiente y comprobar que cancelar el cambio conserva los datos y el ámbito anterior.

**Aporte al informe.** Cerrar el capítulo de identidad y gestión de sesiones. Añadir escenarios de recuperación, expiración y borradores con las decisiones y límites de la evidencia.

**Pregunta para la Review.** ¿Qué información debe poder recuperar el usuario si sale o cambia de función?

| Orden | Ítem candidato | Prioridad | Criterios | Decisión abierta |
|---:|---|---|---|---|
| 1 | [HU-ACC-05](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-acc-05--salida-segura-con-operaciones-pendientes) · Salida segura con operaciones pendientes | Should | CA-01 a CA-02 | Sí |
| 2 | [HU-ACC-09](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-acc-09--recuperación-de-acceso) · Recuperación de acceso | Should | CA-01 a CA-04 | Sí |
| 3 | [HU-ACC-11](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-acc-11--reanudar-una-sesión-vigente-con-permisos-actuales) · Reanudar una sesión vigente con permisos actuales | Should | CA-01 a CA-02 | Sí |
| 4 | [HU-USR-05](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-usr-05--usuario-con-dos-funciones-operativas) · Usuario con dos funciones operativas | Should | CA-01 a CA-02 | — |
| 5 | [HU-ACC-10](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-acc-10--cambio-de-rol-activo-de-una-misma-persona) · Cambio de rol activo de una misma persona | Should | CA-01 a CA-03 | Sí |

**Dependencias directas**

- `HU-ACC-05` requiere `HU-ACC-08` (corte 01).
- `HU-ACC-09` requiere `HU-ACC-08` (corte 01).
- `HU-ACC-11` requiere `HU-ACC-08` (corte 01).
- `HU-USR-05` requiere `HU-USR-03` (corte 04).
- `HU-ACC-10` requiere `HU-ACC-08` (corte 01), `HU-USR-05`.

**Decisiones a resolver para seleccionar los ítems afectados**

- `HU-ACC-05` · Guardado, recuperación o descarte de borradores y salida con pagos en curso.
- `HU-ACC-09` · Medio de recuperación, vigencia de la solicitud y efecto sobre sesiones anteriores.
- `HU-ACC-11` · Vigencia y revocación de sesiones.
- `HU-ACC-10` · Tratamiento de borradores, ventas y pagos en curso al cambiar la función.

### Corte 06 · Apertura y movimientos de caja

**Objetivo candidato.** El operador puede abrir un turno y consultar cómo cambió el efectivo de su caja.

**Resultado para inspeccionar.** Abrir una caja con fondo inicial, registrar un ingreso, un gasto y un retiro personal y conciliar el efectivo esperado. Intentar abrir dos turnos incompatibles en la misma caja.

**Aporte al informe.** Actualizar el flujo de apertura y el glosario de movimientos. Documentar responsables, controles y ejemplos de saldo.

**Pregunta para la Review.** ¿El historial distingue lo que entra y sale de caja de una venta?

| Orden | Ítem candidato | Prioridad | Criterios | Decisión abierta |
|---:|---|---|---|---|
| 1 | [HU-CAJ-01](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-caj-01--apertura-de-caja-con-fondo-inicial) · Apertura de caja con fondo inicial | Must | CA-01 a CA-02 | Sí |
| 2 | [HU-CAJ-02](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-caj-02--registrar-ingreso-o-retiro-de-efectivo) · Registrar ingreso o retiro de efectivo | Must | CA-01 a CA-04 | — |
| 3 | [HU-CAJ-03](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-caj-03--clasificar-gasto-operativo-y-retiro-personal) · Clasificar gasto operativo y retiro personal | Must | CA-01 a CA-02 | — |
| 4 | [HU-CAJ-06](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-caj-06--consultar-historial-de-múltiples-turnos) · Consultar historial de múltiples turnos | Must | CA-01 a CA-04 | — |
| 5 | [HU-CAJ-07](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-caj-07--supervisor-gestiona-múltiples-cajas-asignadas) · Supervisor gestiona múltiples cajas asignadas | Should | CA-01 a CA-02 | — |

**Dependencias directas**

- `HU-CAJ-01` requiere `HU-ORG-08` (corte 03).
- `HU-CAJ-02` requiere `HU-CAJ-01`.
- `HU-CAJ-03` requiere `HU-CAJ-01`.
- `HU-CAJ-06` requiere `HU-CAJ-01`.
- `HU-CAJ-07` requiere `HU-CAJ-01`.

**Decisiones a resolver para seleccionar los ítems afectados**

- `HU-CAJ-01` · Condiciones de apertura supervisada y turno habilitado.

### Corte 07 · Preparación de la venta

**Objetivo candidato.** El Cajero puede preparar un carrito con el precio y las existencias de su sucursal antes de cobrar.

**Resultado para inspeccionar.** Buscar un producto, cambiar la cantidad y comprobar el total. Probar stock insuficiente y descartar un carrito sin efectos comerciales.

**Aporte al informe.** Documentar el flujo de POS y las decisiones sobre momento de fijación del precio, redondeo, disponibilidad y cancelación.

**Pregunta para la Review.** ¿El Cajero entiende qué corregir antes de confirmar el cobro?

| Orden | Ítem candidato | Prioridad | Criterios | Decisión abierta |
|---:|---|---|---|---|
| 1 | [HU-POS-01](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-pos-01--iniciar-venta-en-caja-autorizada) · Iniciar venta en caja autorizada | Must | CA-01 a CA-03 | — |
| 2 | [HU-POS-02](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-pos-02--añadir-productos-y-validar-stockprecio) · Añadir productos y validar stock/precio | Must | CA-01 a CA-06 | Sí |
| 3 | [HU-POS-09](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-pos-09--cancelar-venta-pendiente-o-abandonar-carrito) · Cancelar venta pendiente o abandonar carrito | Must | CA-01 a CA-03 | Sí |
| 4 | [HU-POS-08](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-pos-08--venta-con-producto-sin-stock) · Venta con producto sin stock | Should | CA-01 a CA-02 | Sí |
| 5 | [HU-POS-13](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-pos-13--cajero-consulta-productos-y-precios-sin-iniciar-venta) · Cajero consulta productos y precios sin iniciar venta | Should | CA-01 a CA-02 | — |

**Dependencias directas**

- `HU-POS-01` requiere `HU-CAJ-01` (corte 06).
- `HU-POS-02` requiere `HU-POS-01`, `HU-INV-01` (corte 02).
- `HU-POS-09` requiere `HU-POS-02`.
- `HU-POS-08` requiere `HU-POS-02`.
- `HU-POS-13` requiere `HU-INV-01` (corte 02).

**Decisiones a resolver para seleccionar los ítems afectados**

- `HU-POS-02` · Fuente y momento de fijación del precio, tratamiento de cambios entre carrito y cobro y reglas de redondeo aplicables. Las excepciones de stock se resuelven en HU-POS-08.
- `HU-POS-09` · Cancelación y conciliación de una venta con un intento de cobro iniciado.
- `HU-POS-08` · Si se admiten excepciones de stock y bajo qué condiciones.

### Corte 08 · Primera venta en efectivo

**Objetivo candidato.** El Cajero puede cerrar una venta en efectivo y comprobar su efecto en caja, inventario y reportes.

**Resultado para inspeccionar.** Cobrar en un turno abierto, confirmar el vuelto y reenviar la misma operación. Verificar una venta, un cobro y una salida de inventario con PRUEBA-TRV-01. Control de referencia [PRUEBA-TRV-01](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#prueba-trv-01--venta-afecta-inventario-y-reportes-sin-duplicación).

**Aporte al informe.** Preparar el capítulo venta–caja–inventario con un caso de referencia y enlazar la evidencia de conciliación que exista.

**Pregunta para la Review.** ¿El comercio puede explicar el saldo y rastrear una venta desde los tres módulos?

| Orden | Ítem candidato | Prioridad | Criterios | Decisión abierta |
|---:|---|---|---|---|
| 1 | [HU-POS-03](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-pos-03--venta-en-efectivo-y-cálculo-de-vuelto) · Venta en efectivo y cálculo de vuelto | Must | CA-01 a CA-03 | — |
| 2 | [HU-POS-10](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-pos-10--estados-independientes-de-venta-cobro-y-documento) · Estados independientes de venta, cobro y documento | Must | CA-01 a CA-03 | — |
| 3 | [HU-POS-11](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-pos-11--consulta-de-historial-y-detalle-de-venta) · Consulta de historial y detalle de venta | Must | CA-01 a CA-03 | — |
| 4 | [HU-REP-01](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-rep-01--reportes-por-sucursal-y-rango-de-fechas) · Reportes por sucursal y rango de fechas | Must | CA-01 a CA-02 | — |
| 5 | [HU-POS-12](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-pos-12--supervisor-registra-una-venta-en-una-caja-asignada) · Supervisor registra una venta en una caja asignada | Should | CA-01 a CA-03 | — |
| 6 | [HU-POS-14](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-pos-14--cajero-consulta-ventas-propias-autorizadas) · Cajero consulta ventas propias autorizadas | Should | CA-01 a CA-03 | — |

**Dependencias directas**

- `HU-POS-03` requiere `HU-POS-02` (corte 07).
- `HU-POS-10` requiere `HU-POS-03`.
- `HU-POS-11` requiere `HU-POS-03`.
- `HU-REP-01` requiere `HU-POS-03`.
- `HU-POS-12` requiere `HU-POS-03`.
- `HU-POS-14` requiere `HU-POS-11`.

### Corte 09 · Arqueo y cierre supervisado

**Objetivo candidato.** El equipo puede cuadrar un turno o tramitar su descuadre con la autorización que corresponda.

**Resultado para inspeccionar.** Cerrar un caso sin diferencia y registrar un faltante en otro. Cuando aplique supervisión, probar aprobación y rechazo, y distinguir quién contó de quién decidió.

**Aporte al informe.** Registrar la política de cierre, su secuencia y el tratamiento de diferencias. Contrastar los diagramas de Cajero y Supervisor.

**Pregunta para la Review.** ¿Qué casos requieren autorización y qué evidencia necesita la persona que decide?

| Orden | Ítem candidato | Prioridad | Criterios | Decisión abierta |
|---:|---|---|---|---|
| 1 | [HU-CAJ-04](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-caj-04--cierre-de-turno-sin-descuadre) · Cierre de turno sin descuadre | Must | CA-01 a CA-03 | Sí |
| 2 | [HU-CAJ-05](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-caj-05--cierre-con-diferencia-de-caja) · Cierre con diferencia de caja | Must | CA-01 a CA-03 | Sí |
| 3 | [HU-CAJ-10](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-caj-10--cajero-realiza-arqueo-y-solicita-cierre-supervisor) · Cajero realiza arqueo y solicita cierre supervisor | Must | CA-01 a CA-02 | Sí |
| 4 | [HU-CAJ-11](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-caj-11--resolver-una-solicitud-de-cierre-de-turno) · Resolver una solicitud de cierre de turno | Should | CA-01 a CA-03 | Sí |
| 5 | [HU-USR-08](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-usr-08--consultar-y-coordinar-turnos-operativos-del-equipo) · Consultar y coordinar turnos operativos del equipo | Should | CA-01 a CA-03 | Sí |

**Dependencias directas**

- `HU-CAJ-04` requiere `HU-CAJ-01` (corte 06).
- `HU-CAJ-05` requiere `HU-CAJ-01` (corte 06).
- `HU-CAJ-10` requiere `HU-CAJ-01` (corte 06).
- `HU-CAJ-11` requiere `HU-CAJ-10`.
- `HU-USR-08` requiere `HU-USR-03` (corte 04).

**Decisiones a resolver para seleccionar los ítems afectados**

- `HU-CAJ-04` · Casos en que un cierre sin diferencia exige aprobación del Supervisor.
- `HU-CAJ-05` · Quién resuelve el descuadre y en qué condiciones procede cerrar con observaciones.
- `HU-CAJ-10` · Cuándo exige autorización el cierre y cómo se gestionan descuadres.
- `HU-CAJ-11` · Autoridad y condiciones para resolver el cierre supervisado, incluida la vigencia del arqueo si el turno cambia antes de resolver.
- `HU-USR-08` · Regla de traspaso y conflictos de planificación.

### Corte 10 · Conteo y ajustes autorizados

**Objetivo candidato.** El Encargado de Inventario puede registrar una diferencia y ajustar una ubicación con una aprobación vigente.

**Resultado para inspeccionar.** Registrar un conteo que coincide y otro que requiere ajuste. Aplicar el ajuste una vez y probar una autorización vencida o de otra ubicación.

**Aporte al informe.** Cerrar los flujos de conteo, solicitud, decisión y ejecución. Vincular los casos de coincidencia y diferencia con la matriz de autorizaciones.

**Pregunta para la Review.** ¿Se puede explicar el saldo anterior y el posterior sin perder quién autorizó el ajuste?

| Orden | Ítem candidato | Prioridad | Criterios | Decisión abierta |
|---:|---|---|---|---|
| 1 | [HU-INV-05](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-inv-05--conteo-físico-sin-diferencia) · Conteo físico sin diferencia | Must | CA-01 a CA-02 | — |
| 2 | [HU-AUT-01](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-aut-01--solicitar-autorización-vinculada-a-operación) · Solicitar autorización vinculada a operación | Must | CA-01 a CA-03 | — |
| 3 | [HU-AUT-02](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-aut-02--aprobar-o-rechazar-una-solicitud) · Aprobar o rechazar una solicitud | Must | CA-01 a CA-04 | — |
| 4 | [HU-INV-06](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-inv-06--registrar-diferencia-y-solicitar-ajuste) · Registrar diferencia y solicitar ajuste | Must | CA-01 a CA-02 | — |
| 5 | [HU-AUT-07](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-aut-07--impedir-uso-de-una-autorización-vencida) · Impedir uso de una autorización vencida | Should | CA-01 a CA-02 | Sí |
| 6 | [HU-INV-18](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-inv-18--ejecutar-un-ajuste-de-inventario-aprobado) · Ejecutar un ajuste de inventario aprobado | Should | CA-01 a CA-03 | — |
| 7 | [HU-INV-16](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-inv-16--conteo-y-ajuste-por-ubicación-autorizada) · Conteo y ajuste por ubicación autorizada | Should | CA-01 a CA-03 | — |

**Dependencias directas**

- `HU-INV-05` requiere `HU-INV-01` (corte 02).
- `HU-AUT-01` requiere `HU-ACC-08` (corte 01).
- `HU-AUT-02` requiere `HU-AUT-01`.
- `HU-INV-06` requiere `HU-INV-01` (corte 02), `HU-AUT-01`.
- `HU-AUT-07` requiere `HU-AUT-02`.
- `HU-INV-18` requiere `HU-INV-06`, `HU-AUT-07`.
- `HU-INV-16` requiere `HU-INV-18`, `HU-ORG-14` (corte 02).

**Decisiones a resolver para seleccionar los ítems afectados**

- `HU-AUT-07` · Inicio, duración y revocación de la autorización.

### Corte 11 · Pedidos y recepción de proveedores

**Objetivo candidato.** El comercio puede convertir un pedido en existencias mediante recepciones que conservan el historial.

**Resultado para inspeccionar.** Crear una orden, comprobar que no aumenta existencias por sí sola y recibir 6 de 10 unidades y luego las 4 restantes. Ejecutar PRUEBA-TRV-02 y verificar el historial del proveedor. Control de referencia [PRUEBA-TRV-02](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#prueba-trv-02--compra-y-recepción-impactan-stock-y-pendientes).

**Aporte al informe.** Actualizar el capítulo de abastecimiento, la ficha de proveedor y la evidencia de recepciones completas y parciales.

**Pregunta para la Review.** ¿El encargado puede identificar qué se recibió y qué aún debe entregar el proveedor?

| Orden | Ítem candidato | Prioridad | Criterios | Decisión abierta |
|---:|---|---|---|---|
| 1 | [HU-COM-01](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-com-01--crear-y-editar-proveedor) · Crear y editar proveedor | Must | CA-01 a CA-04 | Sí |
| 2 | [HU-COM-03](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-com-03--crear-orden-de-compra-manual) · Crear orden de compra manual | Must | CA-01 a CA-03 | — |
| 3 | [HU-COM-05](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-com-05--registrar-recepción-completa) · Registrar recepción completa | Must | CA-01 a CA-02 | Sí |
| 4 | [HU-COM-06](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-com-06--registrar-recepción-parcial-y-diferencias) · Registrar recepción parcial y diferencias | Must | CA-01 a CA-03 | Sí |
| 5 | [HU-COM-07](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-com-07--seguimiento-de-orden-y-entrega-atrasada) · Seguimiento de orden y entrega atrasada | Should | CA-01 a CA-02 | — |
| 6 | [HU-COM-08](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-com-08--repetir-pedido-anterior-sin-duplicar-stock) · Repetir pedido anterior sin duplicar stock | Should | CA-01 a CA-02 | — |

**Dependencias directas**

- `HU-COM-01` requiere `HU-ORG-03` (corte 02).
- `HU-COM-03` requiere `HU-COM-01`.
- `HU-COM-05` requiere `HU-COM-03`.
- `HU-COM-06` requiere `HU-COM-03`.
- `HU-COM-07` requiere `HU-COM-03`.
- `HU-COM-08` requiere `HU-COM-03`.

**Decisiones a resolver para seleccionar los ítems afectados**

- `HU-COM-01` · Campos obligatorios, ámbito de la ficha, identificador o combinación para detectar coincidencias y tratamiento de una coincidencia.
- `HU-COM-05` · Tratamiento de la documentación de recepción y criterios de conformidad.
- `HU-COM-06` · Resolución de unidades rechazadas, faltantes o pendientes de reposición.

### Corte 12 · Reposición y discrepancias de compra

**Objetivo candidato.** El equipo puede decidir una reposición y explicar faltantes y daños sin inflar el inventario vendible.

**Resultado para inspeccionar.** Aprobar o derivar una compra y registrar una recepción con unidades aptas, dañadas o faltantes. Si se selecciona la devolución al proveedor, verificar la salida física y el vínculo con su recepción.

**Aporte al informe.** Documentar reglas de escalamiento, lote, discrepancia y devolución. Registrar los casos que dependan de una política aún abierta.

**Pregunta para la Review.** ¿Quién responde por resolver una diferencia y qué documentación necesita?

| Orden | Ítem candidato | Prioridad | Criterios | Decisión abierta |
|---:|---|---|---|---|
| 1 | [HU-INV-08](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-inv-08--registro-y-consulta-de-lote-y-vencimiento) · Registro y consulta de lote y vencimiento | Should | CA-01 a CA-03 | Sí |
| 2 | [HU-COM-02](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-com-02--generar-propuesta-de-reposición-desde-mínimos) · Generar propuesta de reposición desde mínimos | Should | CA-01 a CA-03 | — |
| 3 | [HU-COM-04](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-com-04--autorizar-rechazar-o-escalar-compra) · Autorizar, rechazar o escalar compra | Should | CA-01 a CA-04 | Sí |
| 4 | [HU-INV-13](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-inv-13--devolución-de-mercadería-al-proveedor) · Devolución de mercadería al proveedor | Should | CA-01 a CA-03 | — |
| 5 | [HU-INV-15](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-inv-15--recepción-con-discrepancias-ligada-a-orden-y-lote) · Recepción con discrepancias ligada a orden y lote | Should | CA-01 a CA-03 | Sí |
| 6 | [HU-INV-17](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-inv-17--producto-ya-registrado-abrir-ficha-y-recepcionar-unidades) · Producto ya registrado: abrir ficha y recepcionar unidades | Should | CA-01 a CA-02 | — |

**Dependencias directas**

- `HU-INV-08` requiere `HU-INV-01` (corte 02).
- `HU-COM-02` requiere `HU-INV-01` (corte 02), `HU-COM-03` (corte 11).
- `HU-COM-04` requiere `HU-COM-03` (corte 11), `HU-AUT-02` (corte 10).
- `HU-INV-13` requiere `HU-INV-01` (corte 02).
- `HU-INV-15` requiere `HU-COM-06` (corte 11), `HU-INV-08`.
- `HU-INV-17` requiere `HU-INV-02` (corte 02), `HU-COM-06` (corte 11).

**Decisiones a resolver para seleccionar los ítems afectados**

- `HU-INV-08` · Selección de lote para salidas y umbrales de vencimiento.
- `HU-COM-04` · Límites y responsables para aprobar o escalar una compra.
- `HU-INV-15` · Registro y tratamiento de productos o cantidades discrepantes por línea y lote.

### Corte 13 · Transferencias, mermas y alertas

**Objetivo candidato.** El Encargado de Inventario puede rastrear las unidades que salen de un local hasta que llegan a otro o quedan pendientes.

**Resultado para inspeccionar.** Despachar una transferencia, recibir parte y conciliar origen, destino y tránsito con PRUEBA-TRV-03. Verificar que las mermas y alertas seleccionadas usan el ámbito correcto. Control de referencia [PRUEBA-TRV-03](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#prueba-trv-03--transferencia-conserva-unidades-entre-ubicaciones).

**Aporte al informe.** Cerrar el capítulo de movimientos entre locales, mermas y alertas. Documentar las diferencias en tránsito y qué casos se han probado.

**Pregunta para la Review.** ¿El saldo pendiente refleja lo que todavía no se puede considerar disponible?

| Orden | Ítem candidato | Prioridad | Criterios | Decisión abierta |
|---:|---|---|---|---|
| 1 | [HU-INV-07](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-inv-07--registrar-merma-por-daño-o-pérdida) · Registrar merma por daño o pérdida | Must | CA-01 a CA-03 | Sí |
| 2 | [HU-INV-10](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-inv-10--solicitar-transferencia-entre-sucursales) · Solicitar transferencia entre sucursales | Must | CA-01 a CA-03 | Sí |
| 3 | [HU-INV-11](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-inv-11--despachar-transferencia-y-mantener-en-tránsito) · Despachar transferencia y mantener en tránsito | Must | CA-01 a CA-03 | — |
| 4 | [HU-INV-12](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-inv-12--recibir-transferencia-parcial-y-conciliar-diferencias) · Recibir transferencia parcial y conciliar diferencias | Must | CA-01 a CA-04 | Sí |
| 5 | [HU-INV-09](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-inv-09--alertas-de-stock-bajo-y-vencimiento) · Alertas de stock bajo y vencimiento | Should | CA-01 a CA-02 | — |
| 6 | [HU-INV-14](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-inv-14--encargado-consulta-indicadores-logísticos-de-su-ámbito) · Encargado consulta indicadores logísticos de su ámbito | Should | CA-01 a CA-02 | Sí |

**Dependencias directas**

- `HU-INV-07` requiere `HU-INV-01` (corte 02).
- `HU-INV-10` requiere `HU-INV-01` (corte 02).
- `HU-INV-11` requiere `HU-INV-10`.
- `HU-INV-12` requiere `HU-INV-11`.
- `HU-INV-09` requiere `HU-INV-08` (corte 12).
- `HU-INV-14` requiere `HU-INV-01` (corte 02).

**Decisiones a resolver para seleccionar los ítems afectados**

- `HU-INV-07` · Cuándo una merma exige autorización y cómo tratar cantidades insuficientes.
- `HU-INV-10` · Reserva de unidades y alcance permitido de origen y destino.
- `HU-INV-12` · Quién puede resolver faltantes, pérdidas y daños en tránsito y qué movimiento genera.
- `HU-INV-14` · Facultad limitada sobre reportes de sucursal y datos que quedan visibles para Inventario.

### Corte 14 · Pagos electrónicos y conciliación

**Objetivo candidato.** El Cajero y el Supervisor pueden distinguir un cobro confirmado, rechazado o incierto y actuar sin duplicarlo.

**Resultado para inspeccionar.** Probar confirmación, rechazo y respuesta incierta, además de un pago mixto con transferencia pendiente. Si se selecciona la entrega de turno, comprobar que conserva la incidencia.

**Aporte al informe.** Comparar las opciones de integración que el equipo considere. Documentar la evidencia de confirmación, riesgos y tratamiento de fallos y reintentos.

**Pregunta para la Review.** ¿Qué prueba acepta el comercio para dar un pago por confirmado?

| Orden | Ítem candidato | Prioridad | Criterios | Decisión abierta |
|---:|---|---|---|---|
| 1 | [HU-CFG-01](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-cfg-01--configurar-medios-de-pago-por-sucursal) · Configurar medios de pago por sucursal | Must | CA-01 a CA-03 | Sí |
| 2 | [HU-POS-04](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-pos-04--pago-con-tarjeta-aprobado-o-rechazado) · Pago con tarjeta aprobado o rechazado | Must | CA-01 a CA-04 | Sí |
| 3 | [HU-POS-05](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-pos-05--pago-mixto-o-transferencia) · Pago mixto o transferencia | Must | CA-01 a CA-02 | Sí |
| 4 | [HU-CAJ-08](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-caj-08--supervisor-gestiona-incidencia-de-pago-rechazado-o-incierto) · Supervisor gestiona incidencia de pago rechazado o incierto | Should | CA-01 a CA-04 | Sí |
| 5 | [HU-CAJ-09](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-caj-09--entrega-de-turno-con-incidencias-pendientes) · Entrega de turno con incidencias pendientes | Should | CA-01 a CA-02 | Sí |

**Dependencias directas**

- `HU-CFG-01` requiere `HU-ORG-03` (corte 02).
- `HU-POS-04` requiere `HU-POS-02` (corte 07).
- `HU-POS-05` requiere `HU-POS-03` (corte 08).
- `HU-CAJ-08` requiere `HU-POS-04`.
- `HU-CAJ-09` requiere `HU-CAJ-08`.

**Decisiones a resolver para seleccionar los ítems afectados**

- `HU-CFG-01` · Medios y proveedores habilitados, y tratamiento de su indisponibilidad.
- `HU-POS-04` · Confirmaciones del proveedor y tratamiento de intentos con resultado incierto.
- `HU-POS-05` · Verificación de transferencias y tratamiento de componentes ya recibidos al cancelar.
- `HU-CAJ-08` · Evidencia de rechazo o aprobación y responsable de la conciliación.
- `HU-CAJ-09` · Cuándo se permite entregar un turno con incidencias y qué pendientes conserva.

### Corte 15 · Fiados y abonos

**Objetivo candidato.** El comercio puede vender a fiado y registrar abonos sin contarlos como nuevas ventas.

**Resultado para inspeccionar.** Confirmar una venta a crédito con un solo cargo, registrar y reenviar un abono y conciliar deuda, efectivo y reportes con PRUEBA-TRV-04. Control de referencia [PRUEBA-TRV-04](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#prueba-trv-04--fiado-abono-y-reportes-distinguen-ventas-de-cobros).

**Aporte al informe.** Cerrar el capítulo de clientes y fiados con ejemplos de saldo, cobro y deuda y decisiones sobre límites, medios y datos personales.

**Pregunta para la Review.** ¿La ficha de cliente y el reporte muestran lo que se debe y lo que efectivamente se cobró?

| Orden | Ítem candidato | Prioridad | Criterios | Decisión abierta |
|---:|---|---|---|---|
| 1 | [HU-FIA-01](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-fia-01--crear-y-consultar-ficha-de-cliente) · Crear y consultar ficha de cliente | Must | CA-01 a CA-04 | — |
| 2 | [HU-FIA-02](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-fia-02--registrar-cargo-por-venta-a-fiado) · Registrar cargo por venta a fiado | Must | CA-01 a CA-02 | — |
| 3 | [HU-FIA-03](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-fia-03--registrar-abono-parcial) · Registrar abono parcial | Must | CA-01 a CA-03 | Sí |
| 4 | [HU-FIA-04](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-fia-04--liquidar-saldo-y-conservar-historial) · Liquidar saldo y conservar historial | Must | CA-01 a CA-02 | — |
| 5 | [HU-FIA-06](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-fia-06--seguimiento-de-deuda-y-antigüedad) · Seguimiento de deuda y antigüedad | Should | CA-01 a CA-03 | Sí |
| 6 | [HU-POS-07](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-pos-07--venta-a-fiado-con-autorización) · Venta a fiado con autorización | Should | CA-01 a CA-02 | — |
| 7 | [HU-AUT-05](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-aut-05--autorizar-descuento-o-fiado-y-consumir-aprobación-una-sola-vez) · Autorizar descuento o fiado y consumir aprobación una sola vez | Must | CA-01 a CA-03 | — |

**Dependencias directas**

- `HU-FIA-01` requiere `HU-ORG-03` (corte 02).
- `HU-FIA-02` requiere `HU-FIA-01`.
- `HU-FIA-03` requiere `HU-FIA-02`, `HU-CAJ-01` (corte 06).
- `HU-FIA-04` requiere `HU-FIA-03`.
- `HU-FIA-06` requiere `HU-FIA-02`.
- `HU-POS-07` requiere `HU-POS-02` (corte 07), `HU-FIA-01`.
- `HU-AUT-05` requiere `HU-AUT-07` (corte 10).

**Decisiones a resolver para seleccionar los ítems afectados**

- `HU-FIA-03` · Ámbito, medios habilitados y validación del abono.
- `HU-FIA-06` · Criterio de antigüedad y condiciones de contacto con clientes.

### Corte 16 · Autorización de excepciones comerciales

**Objetivo candidato.** El personal puede solicitar y aplicar una excepción comercial con una decisión vinculada a la venta.

**Resultado para inspeccionar.** Escalar una solicitud desde la bandeja, probar rechazo y aplicar un descuento o fiado excepcional una sola vez. Comprobar que una aprobación usada no funciona para otra operación.

**Aporte al informe.** Completar la matriz de autorizaciones con alcance, aprobador, escalamiento y vigencia. Dejar las excepciones sin política expresamente pendientes.

**Pregunta para la Review.** ¿La persona que decide sabe qué operación puede aprobar y por qué?

| Orden | Ítem candidato | Prioridad | Criterios | Decisión abierta |
|---:|---|---|---|---|
| 1 | [HU-AUT-03](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-aut-03--bandeja-consolidada-de-autorizaciones) · Bandeja consolidada de autorizaciones | Should | CA-01 a CA-03 | Sí |
| 2 | [HU-AUT-04](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-aut-04--escalar-solicitud-al-responsable-siguiente-dentro-del-alcance) · Escalar solicitud al responsable siguiente dentro del alcance | Should | CA-01 a CA-02 | Sí |
| 3 | [HU-AUT-06](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-aut-06--resolver-o-escalar-una-incidencia-operativa-con-cierre-verificable) · Resolver o escalar una incidencia operativa con cierre verificable | Should | CA-01 a CA-03 | Sí |
| 4 | [HU-FIA-05](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-fia-05--límite-de-fiado-y-aprobación-extraordinaria) · Límite de fiado y aprobación extraordinaria | Should | CA-01 a CA-03 | Sí |
| 5 | [HU-POS-06](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-pos-06--descuento-autorizado-vinculado-al-carrito) · Descuento autorizado vinculado al carrito | Should | CA-01 a CA-03 | Sí |

**Dependencias directas**

- `HU-AUT-03` requiere `HU-AUT-01` (corte 10).
- `HU-AUT-04` requiere `HU-AUT-01` (corte 10).
- `HU-AUT-06` requiere `HU-AUT-04`.
- `HU-FIA-05` requiere `HU-FIA-01` (corte 15), `HU-AUT-05` (corte 15).
- `HU-POS-06` requiere `HU-POS-02` (corte 07).

**Decisiones a resolver para seleccionar los ítems afectados**

- `HU-AUT-03` · Visibilidad y rol decisor por tipo de solicitud.
- `HU-AUT-04` · Orden y responsables de escalamiento por tipo y alcance.
- `HU-AUT-06` · Evidencia de cierre y autoridad para resolver o escalar.
- `HU-FIA-05` · Límites por cliente y alcance de aprobaciones extraordinarias.
- `HU-POS-06` · Límites de descuento y reenvío tras un cambio del carrito.

### Corte 17 · Documentos de venta y evidencia para correcciones

**Objetivo candidato.** El equipo puede identificar el documento de una venta y abrir una corrección con la evidencia de la operación original.

**Resultado para inspeccionar.** Consultar una emisión pendiente y confirmar solamente con evidencia del emisor. Abrir y decidir una solicitud de devolución sin anticipar el reintegro.

**Aporte al informe.** Validar con fuentes oficiales y con el responsable del producto las opciones de emisión, la evidencia del documento y las condiciones para corregirlo. Registrar fuente, fecha y supuestos.

**Pregunta para la Review.** ¿Qué evidencia necesita el Supervisor antes de permitir una corrección?

| Orden | Ítem candidato | Prioridad | Criterios | Decisión abierta |
|---:|---|---|---|---|
| 1 | [HU-CFG-02](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-cfg-02--configurar-documentos-de-venta-por-sucursal) · Configurar documentos de venta por sucursal | Must | CA-01 a CA-02 | Sí |
| 2 | [HU-DEV-01](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-dev-01--solicitud-de-devolución-de-venta-existente) · Solicitud de devolución de venta existente | Must | CA-01 a CA-02 | — |
| 3 | [HU-DEV-02](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-dev-02--aprobar-rechazar-o-escalar-devolución) · Aprobar, rechazar o escalar devolución | Must | CA-01 a CA-04 | Sí |
| 4 | [HU-DEV-06](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-dev-06--supervisor-verifica-venta-original-y-reintegro) · Supervisor verifica venta original y reintegro | Should | CA-01 a CA-03 | — |
| 5 | [HU-POS-15](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-pos-15--documento-de-venta-pendiente-y-seguimiento) · Documento de venta pendiente y seguimiento | Should | CA-01 a CA-03 | Sí |

**Dependencias directas**

- `HU-CFG-02` requiere `HU-ORG-03` (corte 02).
- `HU-DEV-01` requiere `HU-POS-03` (corte 08).
- `HU-DEV-02` requiere `HU-DEV-01`, `HU-AUT-02` (corte 10).
- `HU-DEV-06` requiere `HU-DEV-01`.
- `HU-POS-15` requiere `HU-POS-10` (corte 08), `HU-CFG-02`.

**Decisiones a resolver para seleccionar los ítems afectados**

- `HU-CFG-02` · Modalidad de emisión, habilitación por contribuyente y gestión de correcciones.
- `HU-DEV-02` · Autoridad, límites y escalamiento de devoluciones.
- `HU-POS-15` · Modalidad de emisión, reintentos y estados documentales.

### Corte 18 · Devoluciones y anulaciones

**Objetivo candidato.** El equipo puede corregir una venta conservando su historial y sus efectos en dinero, existencias y documentos.

**Resultado para inspeccionar.** Completar una devolución parcial y revisar una total. Probar una anulación autorizada cuando aplique, una denegación y un reenvío. Ejecutar PRUEBA-TRV-05. Control de referencia [PRUEBA-TRV-05](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#prueba-trv-05--devolución-parcial-conserva-integridad-de-todos-los-módulos).

**Aporte al informe.** Actualizar la matriz de elegibilidad según estados de pago y documento. Registrar qué casos se validaron y cuáles siguen sujetos a definición.

**Pregunta para la Review.** ¿Se distinguen devolución, anulación, reintegro y corrección documental al revisar la venta?

| Orden | Ítem candidato | Prioridad | Criterios | Decisión abierta |
|---:|---|---|---|---|
| 1 | [HU-DEV-03](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-dev-03--devolución-total) · Devolución total | Must | CA-01 a CA-02 | — |
| 2 | [HU-DEV-04](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-dev-04--devolución-parcial) · Devolución parcial | Must | CA-01 a CA-03 | — |
| 3 | [HU-DEV-05](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-dev-05--anulación-diferenciada-de-devolución) · Anulación diferenciada de devolución | Must | CA-01 a CA-05 | Sí |
| 4 | [HU-DEV-07](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-dev-07--resolver-autorización-de-anulación) · Resolver autorización de anulación | Should | CA-01 a CA-03 | Sí |

**Dependencias directas**

- `HU-DEV-03` requiere `HU-DEV-02` (corte 17).
- `HU-DEV-04` requiere `HU-DEV-02` (corte 17).
- `HU-DEV-05` requiere `HU-POS-10` (corte 08).
- `HU-DEV-07` requiere `HU-POS-10` (corte 08), `HU-AUT-02` (corte 10).

**Decisiones a resolver para seleccionar los ítems afectados**

- `HU-DEV-05` · Matriz de elegibilidad por estado de venta, pago y documento: ventana, autoridad y cuándo exige HU-DEV-07. Para cada caso, definir si procede reversa o reintegro, qué movimientos de stock corresponden y cómo se tramita la corrección tributaria.
- `HU-DEV-07` · Autoridad, vigencia y condiciones para autorizar anulaciones.

### Corte 19 · Reportes comerciales consolidados

**Objetivo candidato.** Los responsables pueden comparar sucursales, marcas y organizaciones con totales que se pueden explicar.

**Resultado para inspeccionar.** Comparar ventas, cobros y margen estimado por período y ámbito. Exportar solo lo permitido y ejecutar PRUEBA-TRV-07 con datos y sin operaciones. Control de referencia [PRUEBA-TRV-07](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#prueba-trv-07--consistencia-de-filtros-y-estados-vacíos).

**Aporte al informe.** Cerrar el capítulo de indicadores y conciliación. Documentar la fórmula de margen que se acuerde, los costos faltantes y las limitaciones del reporte.

**Pregunta para la Review.** ¿Se puede reconstruir el resultado a partir de operaciones y filtros identificables?

| Orden | Ítem candidato | Prioridad | Criterios | Decisión abierta |
|---:|---|---|---|---|
| 1 | [HU-REP-02](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-rep-02--resumen-consolidado-por-marca) · Resumen consolidado por marca | Must | CA-01 a CA-02 | Sí |
| 2 | [HU-REP-03](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-rep-03--resumen-consolidado-por-organización) · Resumen consolidado por organización | Must | CA-01 a CA-03 | Sí |
| 3 | [HU-ORG-06](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-org-06--cambiar-entre-vistas-consolidadas-y-operativas) · Cambiar entre vistas consolidadas y operativas | Should | CA-01 a CA-04 | — |
| 4 | [HU-ORG-09](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-org-09--configurar-políticas-comerciales-por-marca-o-sucursal) · Configurar políticas comerciales por marca o sucursal | Should | CA-01 a CA-02 | Sí |
| 5 | [HU-REP-04](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-rep-04--cálculo-de-margen-estimado-y-movimientos) · Cálculo de margen estimado y movimientos | Should | CA-01 a CA-02 | Sí |
| 6 | [HU-REP-05](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-rep-05--exportación-de-reportes-autorizados) · Exportación de reportes autorizados | Should | CA-01 a CA-03 | — |
| 7 | [HU-REP-06](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-rep-06--comparar-ventas-y-cobros-por-período-sin-doble-contabilización) · Comparar ventas y cobros por período sin doble contabilización | Should | CA-01 a CA-02 | — |

**Dependencias directas**

- `HU-REP-02` requiere `HU-REP-01` (corte 08).
- `HU-REP-03` requiere `HU-REP-01` (corte 08).
- `HU-ORG-06` requiere `HU-ORG-03` (corte 02).
- `HU-ORG-09` requiere `HU-ORG-03` (corte 02).
- `HU-REP-04` requiere `HU-REP-01` (corte 08).
- `HU-REP-05` requiere `HU-REP-01` (corte 08).
- `HU-REP-06` requiere `HU-REP-01` (corte 08), `HU-FIA-03` (corte 15).

**Decisiones a resolver para seleccionar los ítems afectados**

- `HU-REP-02` · Facultad limitada de consolidación de marca para Administración de Sucursal.
- `HU-REP-03` · Facultad limitada de consolidación de organización para Administración General.
- `HU-ORG-09` · Precedencia entre parámetros de organización, marca y sucursal cuando se superponen.
- `HU-REP-04` · Fórmula de margen, costo de referencia y fecha de valoración, período de imputación de correcciones y tratamiento del resultado si faltan costos.

### Corte 20 · Delegación y responsables de sucursal

**Objetivo candidato.** El Propietario puede asignar responsabilidades y delegar acciones concretas sin ampliar los permisos de base.

**Resultado para inspeccionar.** Cambiar al responsable de un local y usar una facultad delegada. Probar revocación, vencimiento e intento desde una organización ajena.

**Aporte al informe.** Cerrar la matriz de gobierno y el historial de cambios. Resolver las diferencias entre políticas, diagramas y criterios.

**Pregunta para la Review.** ¿Queda claro quién otorgó cada facultad y cuándo deja de estar vigente?

| Orden | Ítem candidato | Prioridad | Criterios | Decisión abierta |
|---:|---|---|---|---|
| 1 | [HU-ORG-10](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-org-10--revisar-y-cambiar-responsable-de-sucursal) · Revisar y cambiar responsable de sucursal | Should | CA-01 a CA-02 | Sí |
| 2 | [HU-ORG-11](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-org-11--administración-delegada-crear-sucursal-con-permiso-excepcional) · Administración delegada: crear sucursal con permiso excepcional | Could | CA-01 a CA-03 | Sí |
| 3 | [HU-ORG-12](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-org-12--configuración-comercial-delegada-del-administrador-general) · Configuración comercial delegada del Administrador General | Could | CA-01 a CA-03 | Sí |
| 4 | [HU-ORG-13](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-org-13--crear-una-marca-mediante-delegación-específica) · Crear una marca mediante delegación específica | Could | CA-01 a CA-02 | Sí |

**Dependencias directas**

- `HU-ORG-10` requiere `HU-USR-03` (corte 04).
- `HU-ORG-11` requiere `HU-ORG-03` (corte 02), `HU-USR-02` (corte 03).
- `HU-ORG-12` requiere `HU-ORG-09` (corte 19), `HU-USR-02` (corte 03).
- `HU-ORG-13` requiere `HU-USR-02` (corte 03).

**Decisiones a resolver para seleccionar los ítems afectados**

- `HU-ORG-10` · Cantidad de responsables simultáneos y tratamiento de la asignación anterior.
- `HU-ORG-11` · Autoridad, vigencia y alcance para delegar la creación de sucursales.
- `HU-ORG-12` · Parámetros editables y responsables de otorgar o revocar la facultad.
- `HU-ORG-13` · Autoridad, vigencia y alcance para delegar la creación de marcas.

### Corte 21 · Calendario y coordinación del personal

**Objetivo candidato.** Los responsables pueden coordinar tareas y entregas dentro de sus sucursales autorizadas.

**Resultado para inspeccionar.** Crear un recordatorio de entrega y completar una tarea autorizada. Comprobar que consultar el calendario no altera actividades de otros ámbitos ni registra una recepción.

**Aporte al informe.** Completar los recorridos de coordinación diaria y sus límites de acceso. Incorporar retroalimentación de la revisión si se obtiene.

**Pregunta para la Review.** ¿Las tareas y recordatorios ayudan al local a coordinar su operación sin duplicar registros?

| Orden | Ítem candidato | Prioridad | Criterios | Decisión abierta |
|---:|---|---|---|---|
| 1 | [HU-CAL-01](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-cal-01--crear-recordatorio-de-entrega-o-actividad) · Crear recordatorio de entrega o actividad | Should | CA-01 a CA-03 | — |
| 2 | [HU-CAL-02](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-cal-02--vista-consolidada-de-actividades-de-marca) · Vista consolidada de actividades de marca | Could | CA-01 a CA-02 | — |
| 3 | [HU-CAL-03](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-cal-03--consultar-y-marcar-actividad-de-calendario-de-sucursal) · Consultar y marcar actividad de calendario de sucursal | Should | CA-01 a CA-03 | — |
| 4 | [HU-USR-07](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-usr-07--asignar-tareas-y-seguimiento-del-personal-de-sucursal) · Asignar tareas y seguimiento del personal de sucursal | Should | CA-01 a CA-04 | Sí |

**Dependencias directas**

- `HU-CAL-01` requiere `HU-ORG-03` (corte 02).
- `HU-CAL-02` requiere `HU-CAL-01`.
- `HU-CAL-03` requiere `HU-CAL-01`.
- `HU-USR-07` requiere `HU-USR-03` (corte 04).

**Decisiones a resolver para seleccionar los ítems afectados**

- `HU-USR-07` · Facultades para asignar y completar tareas operativas.

### Corte 22 · Administración de plataforma y soporte

**Objetivo candidato.** El Superadministrador puede atender incidencias del servicio con acceso limitado y trazable.

**Resultado para inspeccionar.** Cambiar un estado de cuenta o atender un ticket sin datos comerciales. Probar un permiso excepcional vigente y su vencimiento, y verificar REGLA-SUP-04. Control de referencia [REGLA-SUP-04](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#regla-sup-04--superadmin-no-puede-operar-pos-de-clientes).

**Aporte al informe.** Integrar el anexo de soporte y operación de plataforma. Consolidar evidencia de validación, riesgos y limitaciones del informe cuando corresponda al calendario académico.

**Pregunta para la Review.** ¿Puede soporte resolver el caso con los datos mínimos y sin operar la caja del cliente?

| Orden | Ítem candidato | Prioridad | Criterios | Decisión abierta |
|---:|---|---|---|---|
| 1 | [HU-SUP-07](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-sup-07--gestión-administrativa-de-usuario-global-sin-acceso-comercial) · Gestión administrativa de usuario global sin acceso comercial | Must | CA-01 a CA-02 | — |
| 2 | [HU-SUP-01](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-sup-01--superadministrador-administra-planes-y-cuentas-saas) · Superadministrador administra planes y cuentas SaaS | Must | CA-01 a CA-02 | — |
| 3 | [HU-SUP-02](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-sup-02--registrar-y-seguir-incidencia-de-soporte) · Registrar y seguir incidencia de soporte | Must | CA-01 a CA-04 | — |
| 4 | [HU-SUP-03](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-sup-03--acceso-excepcional-temporal-de-soporte) · Acceso excepcional temporal de soporte | Should | CA-01 a CA-04 | Sí |
| 5 | [HU-SUP-05](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-sup-05--consultar-métricas-de-disponibilidad-y-alertas-técnicas) · Consultar métricas de disponibilidad y alertas técnicas | Should | CA-01 a CA-03 | — |
| 6 | [HU-SUP-06](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-sup-06--gestionar-integración-global-o-incidencia-técnica) · Gestionar integración global o incidencia técnica | Should | CA-01 a CA-02 | — |
| 7 | [HU-SUP-08](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md#hu-sup-08--atender-soporte-por-metadatos-cuando-no-hay-acceso-excepcional) · Atender soporte por metadatos cuando no hay acceso excepcional | Should | CA-01 a CA-02 | — |

**Dependencias directas**

- `HU-SUP-03` requiere `HU-SUP-02`.
- `HU-SUP-08` requiere `HU-SUP-02`.

**Decisiones a resolver para seleccionar los ítems afectados**

- `HU-SUP-03` · Aprobador, vigencia máxima, recursos y facultades de soporte, y revocación.

## Seguimiento y verificación

- En Planning, seleccionar los ítems con el objetivo y la capacidad a la vista. Registrar el trabajo de investigación o edición que aporta al objetivo o incide en la capacidad disponible.
- En la Review, mostrar los recorridos terminados con evidencia y anotar una decisión de producto o un ajuste al orden si la conversación lo requiere. Mantener los resultados pendientes identificados.
- En la Retrospectiva, acordar una mejora concreta para el siguiente Sprint. Si conviene mover un ítem, actualizar este mapa con su destino y revisar qué dependencias o comprobaciones cambian.
- La cobertura inicial contiene las 126 historias una sola vez, enlaza sus 355 criterios en el Product Backlog y contrasta los bloqueos declarados con el orden propuesto. Las dependencias de política se revisan en la sección de condiciones.

## Fuentes

- [Product Backlog de Blueprint de Almacenes](HISTORIAS_DE_USUARIO_BLUEPRINT_COMPLETAS.md). Historias, criterios, decisiones y requisitos de calidad.
- [Viajes de usuario](VIAJES_USUARIO_Y_CRITERIOS_DE_ACEPTACION.md) y [diagramas de flujo](diagramas/DiagramasActualizados.drawio). Referencias funcionales por rol.
- *Reporte de Almacenes*, Vicente Ignacio Lopez López, 9 de diciembre de 2026. Investigación que sustenta la propuesta de producto.
- *PLAN_COMPLETO_SPRINTS_BLUEPRINT.md*, versión aportada por el usuario. Base de la distribución candidata.
- [Guía Scrum, Schwaber y Sutherland](https://scrumguides.org/scrum-guide.html). Responsabilidades, eventos, artefactos y compromisos.
