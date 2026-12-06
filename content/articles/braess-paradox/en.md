---
article_id: braess-paradox
title: "Braess's Paradox: When a New Road Makes Traffic Worse"
description: Adding a road to a congested network can make every driver's trip longer, even though nobody is forced to use it. Selfish routing and the common good can point in opposite directions.
language: en
published_at: 2026-12-01
genre_id: society
tags: [game-theory, transportation, incentives]
draft: false
publish_to_medium: false
---

If traffic is bad, build another road. It sounds unarguable: more capacity, more options, shorter trips. In 1968 the German mathematician **Dietrich Braess** showed that it can be exactly wrong.

## A small network

Suppose 4,000 drivers travel from Start to End each morning. There are two routes:

- **Top:** a narrow road from Start to A, then a wide highway from A to End.
- **Bottom:** a wide highway from Start to B, then a narrow road from B to End.

The narrow roads get slower as they fill up: crossing one takes *(number of cars) ÷ 100* minutes. The highways always take 45 minutes.

The routes are mirror images, so drivers split evenly: 2,000 on each. Each driver spends 2,000 ÷ 100 = 20 minutes on a narrow road plus 45 minutes on a highway — **65 minutes**.

## Add a shortcut

Now the city builds an ultra-fast connector from A to B that takes essentially no time.

Consider a single driver. Going Start → A costs at most 4,000 ÷ 100 = 40 minutes, always better than the 45-minute highway. Likewise, B → End costs at most 40 minutes, also better than 45. So every driver, acting sensibly in their own interest, takes Start → A → B → End.

Now *all* 4,000 cars are on both narrow roads: 40 + 0 + 40 = **80 minutes**. Everyone is 15 minutes worse off — and no one can improve their trip by switching back alone, because the highways would still cost them 85 minutes or more.

## Why it happens

This is a **Nash equilibrium** that is worse for everyone than the arrangement it replaced. Each driver ignores the delay they impose on others by joining the narrow roads. The new link did not add useful capacity; it added a tempting option that coordinates everyone onto the congested parts of the network.

## In the real world

Real traffic is far messier than this model, but planners have reported cases consistent with the idea. The most frequently cited is Seoul's removal of the elevated Cheonggye Expressway in the mid-2000s, after which traffic in the area did not collapse as feared. Similar effects have been studied in electrical grids and other networks where flows choose their own paths.

The lesson is not that roads are bad. It is that in a system of self-interested agents, *more choice can lead to a worse outcome for all* — and that "obviously helpful" changes deserve to be modeled before they are built.
