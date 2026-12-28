---
title: "The busiest day of the year: how LocalCenter held up on December 23"
description: "1,824 sales by 4 PM, nearly double a normal week, and 453 ARCA e-invoices. What I measured, what I prepared beforehand and what I learned."
headline: "December 23, in numbers"
seoTitle: "A retail SaaS on its peak day: Dec 23"
published: 2026-12-28
readingTime: "6 min"
tags:
  - production
  - SaaS
  - ARCA
  - retail
  - performance
proof: "1,824 sales by 4 PM · 453 ARCA e-invoices · 0.18 s response time in the last measured hour"
draft: false
---

December 23 is the real exam for a retail management system. Supermarkets, wholesalers and distributors have one of their busiest days of the year, and there is no second chance: if the register freezes, the sale is lost and the line is still there.

LocalCenter is the management SaaS I built and run on my own: point of sale, multi-branch inventory, customer accounts and electronic invoicing with ARCA, Argentina's tax authority. I spent that day with the production database open, watching sales come in.

## The numbers

By 4 PM, across all stores:

- **1,824 sales.** The previous Wednesday, at the same time, there were 992: nearly double.
- **266 sales in the peak hour**, 11 AM to noon.
- **9 sales in the busiest minute.**
- **453 e-invoices authorized by ARCA**: 441 type B invoices, 10 type A invoices and 2 credit notes.
- **24,754 inventory movements**, 1,951 payments and 1,762 cash movements.
- **About 31,000 operations in total**, roughly 40 per minute.
- **0.18 s average response time** in the last measured hour.

One thing I didn't expect: direct sales, with 67 operations, moved more than the point of sale. Wholesalers close large orders right before the holidays.

## The biggest worry on a day like this: ARCA

E-invoicing is the part I don't control. ARCA requires an access ticket that expires every 12 hours, rate-limits requests and sometimes returns undocumented errors. On a normal day that's an annoyance; on a peak day, a stopped register.

That's why every invoice goes through a Redis queue that retries with growing backoff. If ARCA is slow or down, the sale is recorded anyway and the invoice is authorized when the service responds. The cashier never waits on ARCA to keep charging.

## What I learned

- **You don't prepare for the peak day on the peak day.** What carries a December 23 are decisions made months earlier: the ARCA queue, per-store indexes, not over-sharing database connections.
- **Measuring live changes how you see the product.** Watching the 9-sale minute showed me where the real limit is better than any load test.
- **The customers' numbers aren't mine.** I don't publish amounts or names: only volume and how the system behaved.

If you run a store, wholesaler or distributor and your system struggles in December, write to me.
