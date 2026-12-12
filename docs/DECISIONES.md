# Fuentes, permisos y decisiones

## Fuentes revisadas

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

## Permisos implementados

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
