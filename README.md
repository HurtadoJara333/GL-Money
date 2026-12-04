# GL Money
PWA estática (sin build) de **cobro y contabilidad de préstamos**: clientes, créditos (a cuotas fijas o solo interés mensual sin fecha de cierre), pagos con recibos verificables, mapa/ruta de cobro, notas y métricas. Sin módulo de inventario. Formas de pago: efectivo o transferencia.
Vercel sirve la raíz del repo: framework "Other", sin build command, sin output dir.
Datos: IndexedDB local + sincronización con Supabase (tabla `gl_docs`).
