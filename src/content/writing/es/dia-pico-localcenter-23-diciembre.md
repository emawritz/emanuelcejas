---
title: "El día más cargado del año: cómo aguantó LocalCenter el 23 de diciembre"
description: "1.824 ventas hasta las 16 h, casi el doble de una semana normal, y 453 comprobantes ARCA. Qué medí, qué preparé antes y qué aprendí."
headline: "El 23 de diciembre, en números"
seoTitle: "Un SaaS de gestión en su día pico: 23/12"
published: 2026-12-28
readingTime: "6 min"
tags:
  - production
  - SaaS
  - ARCA
  - retail
  - performance
proof: "1.824 ventas hasta las 16 h · 453 comprobantes ARCA · 0,18 s de respuesta en la última hora medida"
draft: false
---

El 23 de diciembre es el examen real de un sistema de gestión para comercios. Supermercados, mayoristas y distribuidoras tienen uno de sus días más cargados del año, y no hay segunda oportunidad: si la caja se traba, la venta se pierde y la fila sigue ahí.

LocalCenter es el SaaS de gestión que construí y opero solo: punto de venta, stock multisucursal, cuentas corrientes y facturación electrónica con ARCA. Ese día lo pasé con la base de producción abierta, mirando cómo entraban las ventas.

## Los números

Hasta las 16 h, sumando todos los comercios:

- **1.824 ventas.** El miércoles anterior, a la misma hora, iban 992: casi el doble.
- **266 ventas en la hora pico**, de 11 a 12.
- **9 ventas en el minuto más cargado.**
- **453 comprobantes electrónicos autorizados por ARCA**: 441 facturas B, 10 facturas A y 2 notas de crédito.
- **24.754 movimientos de stock**, 1.951 cobros y 1.762 movimientos de caja.
- **Unas 31.000 operaciones en total**, alrededor de 40 por minuto.
- **0,18 s de tiempo de respuesta promedio** en la última hora medida.

Un dato que no esperaba: la venta directa, con 67 operaciones, movió más que el punto de venta. Los mayoristas cierran pedidos grandes justo antes de las fiestas.

## Lo que más preocupa un día así: ARCA

La facturación electrónica es la parte que no controlo. ARCA pide un ticket de acceso que vence cada 12 horas, limita la cantidad de pedidos por segundo y a veces devuelve errores sin documentar. En un día normal eso es una molestia; en un día pico, una caja parada.

Por eso cada comprobante pasa por una cola en Redis que reintenta con espera creciente. Si ARCA tarda o se cae, la venta se registra igual y el comprobante se autoriza cuando el servicio responde. El cajero no espera a ARCA para seguir cobrando.

## Lo que aprendí

- **El día pico no se prepara el día pico.** Lo que sostiene un 23 de diciembre son decisiones tomadas meses antes: la cola de ARCA, los índices por comercio, no compartir de más las conexiones a la base.
- **Medir en vivo cambia cómo se ve el producto.** Ver el minuto con 9 ventas me mostró dónde está el límite real mejor que cualquier prueba de carga.
- **Los números del cliente no son míos.** No publico montos ni nombres: solo volumen y comportamiento del sistema.

Si tenés un comercio, mayorista o distribuidora y tu sistema sufre en diciembre, escribime.
