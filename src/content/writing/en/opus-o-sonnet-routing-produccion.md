---
title: "Opus or Sonnet? The decision framework I use to route tasks in production"
seoTitle: "Opus vs Sonnet: routing in production"
description: "Framework for choosing Claude Opus vs Sonnet per task, not per product: four questions and the real routing table of a clinical agent in production."
headline: "Opus or Sonnet? Route per task, not per product"
published: 2026-07-29
readingTime: "7 min"
tags:
  - Claude
  - Opus
  - Sonnet
  - model routing
  - LLM cost
proof: "Real routing of a production agent with a measured cost of $0.14/patient/month"
draft: false
---

"Which model should I use?" is the wrong question. The right one is "which model for **this task**".

Most teams pick a model per product: they settle on Opus because it's the best, or Sonnet because it's cheap, and the whole system runs there. Both are the same badly-made decision — resolved once, globally, for tasks that have nothing in common with each other.

This is the framework I use, plus the real routing table of Sesión, a clinical agent in production whose unit cost is $0.14 per patient per month.

## The four questions

For every task in the system, in order:

**1. Does a human read the output and decide something important with it?**
A summary the professional reviews before using tolerates imperfection: there's a human in the loop correcting it. A report going straight to the patient's family does not. The presence of human review is the factor that moves the needle most, and it almost never shows up in benchmark comparisons.

**2. What does an error cost, and who pays for it?**
Not "how likely is an error?" — that's a property of the model. The question is what happens when one occurs. If the worst case is odd text somebody rewrites, that's a cheap-model task. If the worst case is real harm or a wrong decision about a person, model cost stopped being relevant.

**3. What's the volume?**
This is where the economics get decided. A task running on 100% of events defines your cost per user. One running on 2% doesn't move it, whatever model it uses. Practical consequence: **the expensive model is affordable exactly where volume is low** — which usually coincides with where it's needed most.

**4. Is there a latency budget?**
If the task must respond in under 3 seconds, that constrains the entire architecture of that path, not just the model choice. Extended reasoning and tool chains don't fit in that budget.

## The real routing table

Sesión in production:

| Task | Model | Volume | Why |
|---|---|---|---|
| Automatic post-session summary | Sonnet 4.6 | 100% of sessions | The professional reviews it before use. It defines cost per user, so it goes to the cheap model. ~1500 tokens per run |
| Risk assessment (second pass) | Opus 4.6 | Only if the crisis filter fires | Severe worst case, low volume. This is the exception that justifies the expensive model |
| Quarterly family report | Opus 4.6 | Exception | Read by a non-professional who can't correct it. No human in the loop |
| Clinically complex case | Opus 4.6 | Exception | The task demands reasoning Sonnet doesn't cover well |

Note the shape: **the only high-volume task is the only one on Sonnet.** That isn't a coincidence, it's the direct consequence of question 3. The result is a system that uses the big model where it matters and costs $0.14 per patient per month.

## The most common mistake

Choosing by benchmark instead of by task.

Benchmarks measure average capability on generic tasks. Your system doesn't run generic tasks: it runs four or five specific ones with different requirements for review, error cost, volume and latency. A model that wins the benchmark can be the wrong choice for the task that is 100% of your volume, and the right one for the task that is 2%.

The second mistake, and the expensive one: **upgrading everything to the big model "just in case" and not measuring the result.** Cost per user multiplies, the improvement is marginal on the tasks that already had a human reviewing, and nobody finds out until the invoice.

## How to verify a routing decision

Moving a task down from Opus to Sonnet isn't an act of faith. You verify it:

1. Run the same real task through both models on the same set of production inputs.
2. Have whoever consumes the output evaluate it — in Sesión, the professional. Not an automated score.
3. Measure the delta in cost per unit, not cost per request.
4. If the person using it can't tell the quality difference, the task stays on the cheap model.

<!-- MISSING (Ema): the measured Sonnet vs Opus comparison on your summary task.
     To complete the table that belongs here I need from you:
       - p50 / p95 latency of each model on the post-session summary
       - cost per run for each
       - your (or the professional's) quality assessment of both outputs
     This table is what turns the article into citable original research instead of an
     opinion framework. Comparison articles are the format AI engines cite most —
     it's worth the hour it takes to measure. -->

## The summary

Route per task. Four questions: is a human reviewing, what does an error cost, what's the volume, how much latency does it tolerate. The cheap model is the default; the expensive one earns its place task by task with a reason you can write in one line.

A system where every task uses the same model is a system where nobody asked the question.

---

*Sesión runs in production at [app.sesion.com.ar](https://app.sesion.com.ar). How I measured unit cost is in [this article](/en/writing/costo-por-usuario-agentes-ia/); the safety layer is in [this one](/en/writing/safe-fail-agentes-dominios-sensibles/).*
