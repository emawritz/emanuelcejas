---
title: "$0.14 por paciente al mes: cómo medí y controlé el costo de un agente clínico en producción"
description: "Unit economics reales de un agente con Claude en producción: routing Sonnet/Opus, 1500 tokens por resumen, $0.14 por paciente al mes. Cómo se mide."
headline: "$0.14 por paciente al mes"
seoTitle: "Costo real de un agente IA: $0.14/paciente"
published: 2026-07-29
readingTime: "9 min"
tags:
  - LLM cost
  - Claude
  - AI agents
  - production
  - unit economics
proof: "$0.14 USD por paciente / mes — medido en producción, no estimado"
draft: false
---

La mayoría de los equipos que meten un LLM en su producto no sabe cuánto les cuesta un usuario. Lo estiman. Después les llega la factura.

Sesión es un SaaS de gestión para psicólogos independientes que construí en 5 días durante el hackathon Kaszek × Anthropic 2025 y que sigue en producción. Su feature central es un co-supervisor clínico: después de cada sesión, genera un resumen automático de la conversación. **Cuesta $0.14 USD por paciente al mes.** Ese número no es una proyección: salió de instrumentar cada llamada al modelo antes de shippear la feature.

Este artículo es cómo se llega a ese número y qué decisiones de arquitectura lo mantienen ahí.

## Qué significa "costo por unidad" en un producto con IA

El costo por unidad es lo que gastás en inferencia por cada unidad de valor que cobrás. No por request, no por token: por **la cosa que factura**.

En Sesión la unidad es el paciente-mes, porque es así como el psicólogo percibe el valor y es la base sobre la que se define el precio. Si tu unidad de facturación es el asiento, el ticket resuelto o el documento procesado, ahí está tu denominador. Elegir mal el denominador es el primer error: medir "costo por request" no te dice nada sobre si el negocio cierra.

La pregunta que tiene que poder contestar cualquier feature de IA antes de salir a producción es una sola: **¿cuánto margen queda después de la inferencia?** Si no la podés contestar con un número medido, la feature no está lista.

## El patrón: cheap-by-default, expensive-when-needed

La decisión que define el costo de Sesión no es de prompt engineering. Es de routing.

Dos modelos, dos roles distintos:

| | Modelo | Cuándo entra | Volumen |
|---|---|---|---|
| **Ejecución** | Claude Sonnet 4.6 | Resumen automático después de cada sesión | Todas las sesiones |
| **Asesoría** | Claude Opus 4.6 | Informe trimestral para la familia, o caso clínicamente complejo | Excepción |

Sonnet corre siempre. Opus solo cuando la tarea justifica el costo: un informe trimestral que va a leer la familia del paciente, o un caso donde la complejidad clínica pide más razonamiento. El resumen post-sesión — el 100% del volumen — no necesita el modelo caro.

Ese es todo el truco. No hay un truco más grande. La diferencia entre un agente que cuesta $0.14 por usuario y uno que cuesta $4 suele ser que el segundo manda todo al modelo más grande "por si acaso".

### Por qué esto no es obvio en la práctica

Porque el modelo caro siempre funciona un poco mejor, y "un poco mejor" es fácil de justificar cuando no estás mirando el costo acumulado. La única defensa es tener el número a la vista **antes** de decidir. Si sabés que subir el resumen post-sesión de Sonnet a Opus multiplica tu costo por usuario, la conversación cambia: ya no es "¿cuál es mejor?" sino "¿cuánto mejor, y vale eso?".

## Cómo se mide, concretamente

Tres pasos. Ninguno necesita herramientas especiales.

**1. Instrumentar cada llamada.** Cada request al modelo se registra con: qué modelo, tokens de input, tokens de output, a qué usuario y a qué acción del producto corresponde. El último campo es el que la mayoría omite, y es el que hace la medición útil — sin él tenés un total de gasto pero no sabés qué feature lo genera.

**2. Contar tokens reales, no estimados.** El resumen de sesión de Sesión consume **~1500 tokens** por corrida. Ese número salió de correrlo, no de estimar con la regla de "4 caracteres por token". Los prompts de sistema, el contexto de la sesión previa y el formato de salida pesan más de lo que uno cree.

**3. Multiplicar por la frecuencia real de uso.** Acá se rompen la mayoría de las proyecciones. No es "tokens × precio": es tokens × precio × **cuántas veces al mes lo usa un usuario típico**. Un psicólogo con 4 pacientes semanales genera un volumen distinto a uno con 20. El $0.14 es el costo del paciente promedio, derivado del uso observado.

<!-- FALTA (Ema): el desglose numérico exacto. Tenés ~1500 tokens/resumen y $0.14/paciente/mes.
     Para cerrar la aritmética hace falta: sesiones promedio por paciente por mes, y el precio
     por millón de tokens de input/output que usaste al calcular. Con esos dos datos la tabla
     de abajo se completa y el artículo pasa de "creíble" a "verificable". -->

## Lo que el número te habilita a decidir

Tener el costo por unidad medido cambia decisiones concretas que sin él se toman a ciegas:

- **Precio.** Sabés cuál es tu piso. Un plan que cobra menos que el costo de inferencia del uso esperado no es un plan agresivo, es una pérdida con pasos extra.
- **Límites de plan.** Los límites dejan de ser arbitrarios. Salen del punto donde el margen se cierra.
- **Qué feature de IA construir después.** Si una idea nueva cuesta 10× por usuario, tenés el dato antes de invertir dos semanas en ella.
- **Cuándo cambiar de modelo.** Cuando sale un modelo nuevo, la pregunta "¿conviene migrar?" tiene una respuesta numérica en lugar de una opinión.

## Lo que no cubre este número

Honestidad sobre los límites de la medición:

El $0.14 es **costo de inferencia**, no costo total de servir el feature. No incluye hosting, base de datos, el servidor de LiveKit para las llamadas, ni mi tiempo. Es el componente variable que escala con el uso, que es exactamente el que suele sorprender.

Tampoco es un número estable para siempre. Cambia si cambia el precio del modelo, si el prompt crece, o si los usuarios usan la feature más de lo observado. Por eso la instrumentación queda puesta: el número es una medición continua, no una constante.

## El resumen operativo

Si te llevás una sola cosa: **elegí el denominador que factura, instrumentá cada llamada con la acción del producto que la genera, y ruteá por defecto al modelo barato.** El modelo caro se gana el lugar tarea por tarea, no por defecto.

Un agente en producción sin costo por unidad medido no es un producto, es una apuesta con la factura diferida.

---

*Sesión está en producción en [app.sesion.com.ar](https://app.sesion.com.ar). La arquitectura de seguridad del mismo sistema — el filtro de crisis y el protocolo de latencia — está en un artículo aparte.*
