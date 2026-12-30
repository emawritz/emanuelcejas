---
title: "Which AI reads a cheque best: I measured before choosing"
description: "Three Claude models reading cheque photos: Sonnet 5 got 99.3% of fields right, Haiku 93.9%. How I measured it and why I picked the slowest."
headline: "Measure before you pick a model"
seoTitle: "Reading cheques with AI: Haiku vs Sonnet, measured"
published: 2026-12-30
readingTime: "4 min"
tags:
  - evals
  - AI
  - vision
  - SaaS
  - production
proof: "Sonnet 5: 99.3% of fields and 19 of 21 perfect cheques · Haiku 4.5: 93.9% and 4 of 21"
draft: false
---

In LocalCenter, the management system I built for wholesalers and distributors, you can load a cheque by taking a photo of it. The AI reads the bank, number, tax ID, dates, amount and magnetic band, and the user confirms before saving.

It sounds simple, but a cheque is money. If the AI misreads one digit, it gets recorded wrong. So I didn't pick the model by feel: I measured it.

## How I measured it

I built a small eval that runs **the same function production uses** against photos of made-up cheques: fake holders, tax IDs, accounts and amounts, with real banks to exercise the central-bank codes. No client data.

The photos cover the cases that make reading hard:

- a plain cheque;
- two cheques in one photo;
- a skewed photo with a shadow;
- an expired, non-transferable cheque;
- an eCheq, which arrives as a screenshot.

Each photo was read **3 times by each model** and compared **field by field** against what the cheque actually says: 14 fields per cheque.

## The result

| Model | Correct fields | Cheques with zero errors | Typical time |
|---|---|---|---|
| Claude Haiku 4.5 | 93.9% | 4 of 21 | 4.3 s |
| Claude Sonnet 4.6 | 96.9% | 12 of 21 | 9.7 s |
| Claude Sonnet 5 | **99.3%** | **19 of 21** | 15.9 s |

The sample is small: 6 photos and 3 runs per model. But the gap is big enough that more photos wouldn't change the conclusion.

## What I found

**The amount, dates and bank never failed**, on any model. Haiku misread a tax ID once.

**Almost every error was in the magnetic band** (CMC-7): 29 digits in a row, printed in a special typeface. That's where models drop or duplicate a digit. Sonnet 5 failed twice, Sonnet 4.6 nine times and Haiku seventeen.

Luckily, that's exactly the error the system already knows how to catch: LocalCenter compares the number in the band with the number printed on the cheque and flags it for review when they don't match. The eval confirmed the check points at the right place.

## The decision

Production uses **Sonnet 5** for cheques, even though it takes almost four times as long as Haiku. Twelve extra seconds cost nobody anything; a wrongly recorded cheque does.

For other documents, like supplier invoices, the system uses Haiku: there the user reviews every line and speed matters more.

## Why measuring is worth it

Before this, "Sonnet works better" was a hunch. Now it's a number I can reproduce: when a new or cheaper model comes out, I run the same script and in ten minutes I know whether to switch, without testing on a client's cheques.
