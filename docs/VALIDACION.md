# Validación del prototipo

Fecha: 11 de diciembre de 2026.

## Comprobaciones automatizadas

- Compilación TypeScript y producción Vite correctas.
- 17 pruebas unitarias de permisos y validación de ventas aprobadas.
- Auditoría de dependencias de producción: 0 vulnerabilidades reportadas.

## Recorridos comprobados en navegador

- Venta en efectivo, vuelto, comprobante y descuento de stock.
- Descuento del propietario aplicado al total.
- Pago con tarjeta rechazado y reintento exitoso sin duplicar la venta.
- Solicitud de devolución del cajero y aprobación del supervisor: reposición de stock y reversión del cobro.
- Recepción parcial de compra y registro de lote.
- Solicitud de merma desde bodega y aprobación del administrador.
- Cierre de caja con diferencia y solicitud de revisión.
- Creación de sucursal por propietario con existencias independientes en cero.
- Suspensión de comercio desde superadministración.
- Bloqueo del acceso directo de inventario al POS.
- Navegación móvil, selección de rol y POS a 390 px sin desbordamiento horizontal.
- Selección manual de escenas de la landing, pausa y valores CLP del POS decorativo.
- Encuadre completo de la escena POS: 620 px en escritorio y 580 px en móvil, sin desbordamiento vertical interno.

## Alcance de la evidencia

Son comprobaciones manuales representativas, no una suite E2E exhaustiva. El respeto a movimiento reducido, la pausa al ocultar la pestaña y el aislamiento del recorrido decorativo se revisaron en código. No se simuló la preferencia de movimiento reducido mediante el navegador.

Los datos viven en memoria y se reinician al recargar. No se probaron servicios externos porque no forman parte del prototipo. Los supuestos de permisos y las limitaciones de investigación están en DECISIONES.md.
