---
title: "Safe-Fail: cómo diseñé la capa de seguridad de un agente clínico con Claude"
seoTitle: "Safe-Fail: seguridad de agentes IA"
description: "Arquitectura de seguridad de un agente clínico en producción: filtro determinista de 41 keywords, segundo pase de Opus y Fast Lane en menos de 3 segundos."
headline: "Safe-Fail: seguridad para agentes en dominios sensibles"
published: 2026-07-29
readingTime: "10 min"
tags:
  - AI safety
  - Claude
  - AI agents
  - healthcare
  - architecture
proof: "41 keywords + segundo pase de Opus · Fast Lane < 3 s en crisis"
draft: false
---

Un agente que atiende a alguien en crisis no puede fallar hacia adelante. Si el modelo no está seguro, la respuesta correcta no es una respuesta creativa: es escalar.

Sesión es un SaaS para psicólogos independientes con un co-supervisor clínico construido sobre Claude. La premisa del producto es incómoda de decir en voz alta: **los psicólogos no pueden estar disponibles 24/7, y los pacientes tienen crisis a las 3 AM.** Eso obliga a una arquitectura donde el modo de falla por defecto sea la seguridad, no la fluidez.

Esta es la capa que construí para eso. La llamo Safe-Fail.

## El problema con la seguridad basada solo en prompts

La respuesta habitual a "¿y si el usuario dice algo peligroso?" es una instrucción en el system prompt: *si detectás riesgo, respondé X*. Funciona la mayoría de las veces. El problema es qué pasa el resto de las veces.

Un system prompt es una preferencia, no una garantía. El modelo puede priorizar otra instrucción, puede interpretar el contexto distinto, puede responder de forma razonable a algo que no era razonable. En un dominio donde el peor caso es un daño real a una persona, "la mayoría de las veces" no es un umbral aceptable.

**Safe-Fail parte de asumir que el modelo va a fallar y pregunta qué pasa cuando falla.** Si la respuesta es "nada, porque hay otra capa", el sistema es seguro. Si la respuesta es "depende del modelo", no lo es.

## Las tres capas

### Capa 1 — filtro determinista de 41 keywords

Antes de que el mensaje llegue al modelo, pasa por un filtro léxico de **41 keywords** asociadas a riesgo. No es machine learning. Es una lista.

Elegir determinismo acá es deliberado. Un filtro léxico tiene tres propiedades que un clasificador no tiene:

- **Es auditable.** Puedo mostrarle la lista a un profesional de salud mental y pedirle que la corrija. No puedo hacer eso con los pesos de un modelo.
- **Es reproducible.** El mismo input da el mismo resultado siempre. No hay temperatura, no hay variación entre versiones del modelo.
- **No falla silenciosamente.** Si una keyword está en la lista, matchea. Si no está, es un hueco que puedo ver y arreglar agregándola.

El costo de esa decisión son los falsos positivos: el filtro va a marcar mensajes que no eran crisis. **Ese es el intercambio correcto en este dominio.** Un falso positivo cuesta una escalada innecesaria. Un falso negativo cuesta algo que no se puede deshacer.

### Capa 2 — segundo pase con Opus

Cuando el filtro dispara, el mensaje no se responde: se manda a un **segundo pase con Claude Opus**, separado del flujo normal, cuyo único trabajo es evaluar el riesgo real.

Por qué un segundo pase en lugar de más instrucciones en el primero: porque son tareas distintas y mezclarlas las degrada a las dos. El flujo normal está optimizado para generar un resumen clínico útil. La evaluación de riesgo está optimizada para no equivocarse. Un solo prompt haciendo ambas cosas hace las dos peor.

Y por qué Opus, cuando el resto del sistema corre en Sonnet por costo: porque esta es exactamente la excepción que justifica el modelo caro. El volumen de mensajes que llegan a esta capa es una fracción del total, así que el impacto en el costo por usuario es marginal. Es el patrón *cheap-by-default, expensive-when-needed* aplicado a seguridad en lugar de a features.

### Capa 3 — Fast Lane: menos de 3 segundos

Cuando la capa 2 confirma riesgo, se activa el protocolo Fast Lane: la respuesta sale en **menos de 3 segundos**.

La latencia es un requisito de seguridad, no de experiencia de usuario. Alguien en crisis que espera 20 segundos frente a un spinner ya recibió un mensaje, y el mensaje es "acá no hay nadie". El presupuesto de 3 segundos es lo que define la arquitectura de este camino: sin streaming largo, sin cadenas de razonamiento adicionales, sin llamadas extra a herramientas. Todo lo que no cabe en el presupuesto, no va en el Fast Lane.

## El orden importa

| Capa | Qué hace | Determinista | Cuándo corre |
|---|---|---|---|
| 1. Filtro léxico | Detecta señal de riesgo con 41 keywords | Sí | Todos los mensajes |
| 2. Segundo pase Opus | Evalúa el riesgo real, aislado del flujo normal | No | Solo si la capa 1 dispara |
| 3. Fast Lane | Responde en < 3 s, camino sin adornos | — | Solo si la capa 2 confirma |

La capa determinista va **primero**, y eso es lo que hace que el sistema sea auditable. Al revés — modelo primero, filtro después — la garantía se pierde: si el modelo decide que no hay riesgo, el filtro nunca corre.

## El principio general, fuera de salud mental

Sesión es un caso clínico, pero la estructura se traslada a cualquier dominio donde el peor caso es grave: legal, financiero, médico, moderación de contenido, cualquier agente que actúe sobre sistemas reales.

Tres reglas que sacaría de esto:

1. **La capa que garantiza no puede ser el modelo.** Si tu única defensa es una instrucción en el prompt, no tenés una defensa, tenés una preferencia.
2. **Lo determinista va primero.** Un filtro simple, auditable y aburrido antes que un juicio inteligente. Lo aburrido es lo que podés verificar.
3. **Elegí explícitamente qué error preferís.** Todo filtro se equivoca en una de dos direcciones. Decidir cuál a propósito, con el costo de cada uno sobre la mesa, es la decisión de diseño — no un detalle de tuning.

## Lo que este diseño no resuelve

<!-- FALTA (Ema): tres datos que harían este artículo mucho más fuerte y que solo vos tenés.
     1) Tasa de falsos positivos del filtro de 41 keywords (¿cuántas escaladas fueron innecesarias?).
     2) Qué porcentaje del volumen total llega a la capa 2 (justifica el argumento de costo).
     3) Latencia real p50/p95 del Fast Lane (hoy digo "<3s", tener el p95 medido es otra cosa).
     Sin estos, el artículo es una descripción de arquitectura. Con ellos, es evidencia. -->

El filtro léxico no cubre riesgo expresado sin las palabras de la lista — metáforas, ironía, un idioma distinto al previsto. Es un piso, no un techo, y la lista se amplía con cada caso que se escapa.

Tampoco reemplaza al profesional. Todo el diseño asume que el destino de una escalada es una persona, no una respuesta mejor del modelo. Un agente que intenta resolver una crisis por sí mismo está mal diseñado, independientemente de qué tan bueno sea el modelo.

---

*Sesión está en producción en [app.sesion.com.ar](https://app.sesion.com.ar). El costo por unidad del mismo sistema — $0.14 por paciente al mes — está en [este otro artículo](/escribiendo/costo-por-usuario-agentes-ia/).*
