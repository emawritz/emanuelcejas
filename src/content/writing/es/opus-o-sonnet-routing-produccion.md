---
title: "¿Opus o Sonnet? El framework de decisión que uso para rutear tareas en producción"
seoTitle: "Opus vs Sonnet: routing en producción"
description: "Framework para decidir entre Claude Opus y Sonnet por tarea, no por producto: cuatro preguntas y la tabla de routing real de un agente en producción."
headline: "¿Opus o Sonnet? Ruteá por tarea, no por producto"
published: 2026-07-29
readingTime: "7 min"
tags:
  - Claude
  - Opus
  - Sonnet
  - model routing
  - LLM cost
proof: "Routing real de un agente en producción con costo medido de $0.14/paciente/mes"
draft: false
---

"¿Qué modelo uso?" es la pregunta mal formulada. La pregunta correcta es "¿qué modelo uso **para esta tarea**".

La mayoría de los equipos elige un modelo por producto: se paran en Opus porque es el mejor, o en Sonnet porque es el barato, y todo el sistema corre ahí. Ambas decisiones son la misma decisión mal tomada — se resolvió una vez, globalmente, para tareas que no tienen nada en común entre sí.

Este es el framework que uso, y la tabla de routing real de Sesión, un agente clínico en producción cuyo costo por unidad es $0.14 por paciente al mes.

## Las cuatro preguntas

Por cada tarea del sistema, en orden:

**1. ¿El output lo lee un humano que decide algo importante?**
Un resumen que el profesional revisa antes de usar tolera imperfección: hay un humano en el loop corrigiendo. Un informe que va directo a la familia del paciente, no. La presencia de revisión humana es el factor que más mueve la aguja, y casi nunca aparece en las comparativas de benchmarks.

**2. ¿Cuál es el costo de un error, y quién lo paga?**
No "¿qué tan probable es el error?" — eso es una propiedad del modelo. La pregunta es qué pasa cuando ocurre. Si el peor caso es un texto raro que alguien reescribe, es una tarea de modelo barato. Si el peor caso es daño real o una decisión equivocada sobre una persona, el costo del modelo dejó de ser relevante.

**3. ¿Qué volumen tiene?**
Acá se decide la economía. Una tarea que corre en el 100% de los eventos define tu costo por usuario. Una que corre en el 2% no lo mueve, sin importar qué modelo use. Consecuencia práctica: **el modelo caro es asequible exactamente donde el volumen es bajo** — que suele coincidir con donde más se necesita.

**4. ¿Hay presupuesto de latencia?**
Si la tarea tiene que responder en menos de 3 segundos, eso restringe la arquitectura entera del camino, no solo la elección de modelo. Razonamiento extendido y cadenas de herramientas no caben en ese presupuesto.

## La tabla de routing real

Sesión en producción:

| Tarea | Modelo | Volumen | Por qué |
|---|---|---|---|
| Resumen automático post-sesión | Sonnet 4.6 | 100% de las sesiones | El profesional lo revisa antes de usarlo. Define el costo por usuario, así que va al barato. ~1500 tokens por corrida |
| Evaluación de riesgo (segundo pase) | Opus 4.6 | Solo si dispara el filtro de crisis | Peor caso grave, volumen bajo. Es la excepción que justifica el modelo caro |
| Informe trimestral para la familia | Opus 4.6 | Excepción | Lo lee alguien que no es profesional y no lo puede corregir. Sin humano en el loop |
| Caso clínicamente complejo | Opus 4.6 | Excepción | La tarea pide razonamiento que Sonnet no cubre bien |

Lo que hay que notar: **la única tarea de alto volumen es la única en Sonnet.** Eso no es coincidencia, es la consecuencia directa de la pregunta 3. El resultado es un sistema que usa el modelo grande donde importa y cuesta $0.14 por paciente al mes.

## El error más común

Elegir por benchmark en lugar de por tarea.

Los benchmarks miden capacidad promedio en tareas genéricas. Tu sistema no corre tareas genéricas: corre cuatro o cinco tareas específicas con requisitos distintos de revisión, costo de error, volumen y latencia. Un modelo que gana en el benchmark puede ser la elección equivocada para la tarea que representa el 100% de tu volumen, y la correcta para la que representa el 2%.

El segundo error, más caro: **subir todo al modelo grande "por si acaso" y no medir el resultado.** El costo por usuario se multiplica, la mejora es marginal en las tareas donde había humano revisando, y nadie se entera hasta la factura.

## Cómo se verifica una decisión de routing

Bajar una tarea de Opus a Sonnet no es un acto de fe. Se verifica:

1. Corré la misma tarea real con ambos modelos sobre el mismo conjunto de inputs de producción.
2. Que la evalúe quien consume el output — en Sesión, el profesional. No un score automático.
3. Medí el delta de costo por unidad, no el costo por request.
4. Si la diferencia de calidad no la nota quien la usa, la tarea se queda en el modelo barato.

<!-- FALTA (Ema): la comparativa medida de Sonnet vs Opus en tu tarea de resumen.
     Necesito de vos, para completar la tabla que va acá:
       - latencia p50 / p95 de cada modelo en el resumen post-sesión
       - costo por corrida de cada uno
       - tu evaluación (o la del profesional) de calidad del output en ambos
     Esta tabla es lo que convierte el artículo en investigación original citable en lugar de
     un framework de opinión. Los artículos comparativos son el formato que más citan los
     motores de IA — vale la hora de medirlo. -->

## El resumen

Ruteá por tarea. Cuatro preguntas: ¿hay humano revisando, cuánto cuesta el error, qué volumen tiene, cuánta latencia tolera. El modelo barato es el default; el caro se gana el lugar tarea por tarea con una razón que puedas escribir en una línea.

Un sistema donde todas las tareas usan el mismo modelo es un sistema donde nadie hizo la pregunta.

---

*Sesión está en producción en [app.sesion.com.ar](https://app.sesion.com.ar). Cómo medí el costo por unidad está en [este artículo](/escribiendo/costo-por-usuario-agentes-ia/); la capa de seguridad, en [este otro](/escribiendo/safe-fail-agentes-dominios-sensibles/).*
