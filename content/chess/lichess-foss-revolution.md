---
date: "2024-11-14"
archiveRecord: true
title: "Lichess: The Open Source Revolution in Chess"
draft: false
tags: ["lichess", "open-source", "chess", "programming", "scala", "privacy", "community"]
chess_category: "platform"
description: "How to review a game on Lichess, what its free analysis includes and how to contribute to the project."
---

<span id="lichess-how-the-open-source-community-is-revolutionizing-chess"></span>

> **Correction, December 25, 2026.** I described all analysis as unlimited and overstated the privacy protections. The [analysis board is unlimited, but deep server analysis has a daily limit](https://lichess.org/features). Lichess runs without ads. Its [privacy policy](https://lichess.org/privacy) explains how it handles IP addresses and session cookies. I also removed an unverified quote, unsourced usage figures and broad comparisons with other services.

## Reviewing a game on Lichess {#the-chess-revolution}

Where did your plan stop working? Put the position on the [analysis board](https://lichess.org/analysis), try a different move and look for your opponent’s best reply. You can share that position with a teammate and work through the alternatives together for free.

[The project’s history](https://lichess.org/about) traces Lichess back to a hobby project Thibault Duplessis started in 2010. Volunteers and donations help keep it free. The code is open for anyone to read.

<span id="the-numbers-tell-the-story"></span>

## Two ways to review a game {#why-lichess-matters}

<span id="what-makes-lichess-different"></span>
<span id="feature-comparison-with-other-platforms"></span>
<span id="lichess"></span>
<span id="commercial-platforms"></span>

- **Explore a position.** Move the pieces yourself and turn on Stockfish to check a line. You can do this as often as you like on the analysis board.
- **Request a review of the whole game.** Deep server analysis looks through the moves for you. Lichess limits how many games you can submit each day. The [feature list](https://lichess.org/features) gives the current allowance.

<span id="2-community-powered-analysis"></span>

The difference matters when you have several games to review after a tournament. You can still work through a position yourself after you reach the daily limit.

## What the site collects {#3-privacy-first-approach}

The [project says it runs without advertising](https://lichess.org/about). Its [privacy policy](https://lichess.org/privacy) says the host collects your IP address when you connect. It also explains how session cookies keep you signed in as you move from one page to another. Those are separate questions from how the site pays its bills.

## How the software fits together {#technical-architecture}

<span id="1-true-open-source-foundation"></span>
<span id="open-source-community"></span>
<span id="technical-impact"></span>

The [source directory](https://lichess.org/source) is a good starting point if you are curious about a particular feature. The [main application](https://github.com/lichess-org/lila) includes the website and its Scala backend. The [chess rules library](https://github.com/lichess-org/scalachess) handles moves and variants. [Fishnet](https://github.com/lichess-org/fishnet) distributes computer analysis across machines contributed by volunteers.

## How to contribute

<span id="1-development-environment-setup"></span>
<span id="2-running-a-fishnet-node"></span>
<span id="3-non-code-contributions"></span>

- **Write code.** Follow the [project’s development instructions](https://github.com/lichess-org/lila) for the current prerequisites and setup.
- **Share computing time.** Read the [Fishnet client instructions](https://github.com/lichess-org/fishnet) before deciding how much processing power to offer.
- **Help with translations or broadcasts.** The [contributor guide](https://lichess.org/help/contribute) explains where to submit translations and how volunteers maintain live coverage.

<span id="platform-impact--community-growth"></span>
<span id="educational-access"></span>
<span id="tournament-platform"></span>
<span id="resources"></span>
<span id="call-to-action"></span>

## Getting started

Try a [tactical puzzle](https://lichess.org/training), watch a [tournament](https://lichess.org/tournament) or open a [study](https://lichess.org/study) to annotate a game. If you prefer to build your own tools, the [API documentation](https://lichess.org/api) and [open game database](https://database.lichess.org/) are useful places to start.

My suggestion is to pick one position from your last game. Write down the move you would play now and the strongest reply you can see. Then turn on the engine. If you missed a reply, you have found something specific to practice.
