---
article_id: birthday-paradox
title: "Twenty-Three People Are Enough: The Birthday Paradox"
description: In a room of just 23 people, the odds that two share a birthday are better than even. The trick is counting pairs, not people.
language: en
published_at: 2026-11-20
genre_id: mathematics
tags: [probability, cognitive-bias]
draft: false
publish_to_medium: true
---

How many people do you need in a room before it is more likely than not that two of them share a birthday?

Most people guess somewhere around 180 — roughly half of 365. The real answer is **23**.

## Why the intuition fails

When we hear "share a birthday," we tend to imagine *someone sharing my birthday*. That question really does need a big crowd: with 23 people, the chance that one of the other 22 was born on your day is only about 6%. For an even chance you would need 253 other people.

But the puzzle asks whether *any two* people match. In a group of 23 there are 23 × 22 ÷ 2 = **253** different pairs, and each pair is a fresh chance for a coincidence. Our intuition counts people; the probability counts pairs — and pairs grow roughly with the square of the group size.

## The calculation

It is easier to compute the chance that **nobody** matches. Ignoring leap years and assuming birthdays are spread evenly:

- the second person avoids the first's birthday with probability 364/365,
- the third avoids both with probability 363/365,
- and so on.

Multiply those together for 23 people and you get about 0.493. So the chance of at least one shared birthday is about **50.7%**.

| People in the room | Chance of a shared birthday |
| ------------------ | --------------------------- |
| 10                 | 11.7%                       |
| 23                 | 50.7%                       |
| 30                 | 70.6%                       |
| 50                 | 97.0%                       |
| 70                 | 99.9%                       |

Real birthdays are not perfectly uniform — more babies are born in some months than others — and that unevenness only makes a match *more* likely.

## Why it matters

The same arithmetic appears wherever many items are compared with each other: hash collisions in computer science, "unbelievable" coincidences in the news, or a DNA database search that turns up a partial match. Whenever you hear that a coincidence is astonishing, ask how many pairs had a chance to coincide.
