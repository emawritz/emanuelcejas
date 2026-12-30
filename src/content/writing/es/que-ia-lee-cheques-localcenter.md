---
title: "Qué IA lee mejor un cheque: lo medí antes de elegir"
description: "Tres modelos de Claude leyendo fotos de cheques: Sonnet 5 acertó el 99,3 % de los campos y Haiku el 93,9 %. Cómo lo medí y por qué elegí el más lento."
headline: "Medir antes de elegir modelo"
seoTitle: "Leer cheques con IA: Haiku vs Sonnet medido"
published: 2026-12-30
readingTime: "4 min"
tags:
  - evals
  - AI
  - vision
  - SaaS
  - production
proof: "Sonnet 5: 99,3 % de campos y 19 de 21 cheques perfectos · Haiku 4.5: 93,9 % y 4 de 21"
draft: false
---

En LocalCenter, el sistema de gestión que construí para mayoristas y distribuidoras, un cheque se puede cargar sacándole una foto. La IA lee el banco, el número, el CUIT, las fechas, el importe y la banda magnética, y el usuario confirma antes de guardar.

Suena simple, pero un cheque es plata. Si la IA lee mal un dígito, entra mal registrado. Por eso no elegí el modelo "a ojo": lo medí.

## Cómo lo medí

Armé un eval chico que corre **la misma función que usa producción** contra fotos de cheques inventados: titulares, CUIT, cuentas e importes falsos, con bancos reales para probar el código BCRA. Nada de datos de clientes.

Las fotos cubren los casos que complican la lectura:

- un cheque común;
- dos cheques en una misma foto;
- una foto torcida y con sombra;
- un cheque vencido y "no a la orden";
- un eCheq, que llega como captura de pantalla.

Cada foto se leyó **3 veces con cada modelo** y se comparó **campo por campo** contra lo que realmente dice el cheque: 14 datos por cheque.

## El resultado

| Modelo | Campos correctos | Cheques sin ningún error | Tiempo típico |
|---|---|---|---|
| Claude Haiku 4.5 | 93,9 % | 4 de 21 | 4,3 s |
| Claude Sonnet 4.6 | 96,9 % | 12 de 21 | 9,7 s |
| Claude Sonnet 5 | **99,3 %** | **19 de 21** | 15,9 s |

La muestra es chica: 6 fotos y 3 corridas por modelo. Pero la diferencia es lo bastante grande como para que la conclusión no cambie con más fotos.

## Lo que encontré

**El importe, las fechas y el banco no fallaron nunca**, en ningún modelo. Haiku leyó mal un CUIT una sola vez.

**Casi todos los errores estaban en la banda magnética** (CMC-7): 29 dígitos seguidos, impresos en una tipografía especial. Ahí los modelos se comen o duplican un dígito. Sonnet 5 falló 2 veces, Sonnet 4.6 9 y Haiku 17.

Por suerte, ese es justo el error que el sistema ya sabe atrapar: LocalCenter compara el número de la banda con el número impreso en el cheque y lo marca para revisión cuando no coinciden. El eval confirmó que el control apunta al lugar correcto.

## La decisión

Producción usa **Sonnet 5** para cheques, aunque tarda casi cuatro veces más que Haiku. Doce segundos de espera no le cuestan nada a nadie; un cheque mal cargado, sí.

Para otros documentos, como las facturas de proveedores, el sistema usa Haiku: ahí el usuario revisa ítem por ítem y la velocidad pesa más.

## Por qué vale la pena medir

Antes de esto, "Sonnet anda mejor" era una impresión. Ahora es un número que se puede repetir: cuando salga un modelo nuevo o más barato, corro el mismo script y en diez minutos sé si conviene cambiar, sin probar con los cheques de un cliente.
