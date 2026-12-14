---
key: tapbreak
urlSlug: tapbreak
title: TapBreak
summary: A tap-first web app for logging fast breaks courtside and analyzing them after the game.
label: Personal project
kind: personal
role: Solo — design, development, testing with my team
period: "Oct 2026 – Present"
team: Just me, with feedback from EBG Málaga coaches
stack: [PWA, Offline-first local storage, JSON · spreadsheet · PDF export]
tags:
  - { name: PWA, kind: eng }
  - { name: Offline-first, kind: eng }
  - { name: Mobile UX, kind: eng }
  - { name: Sports analytics, kind: data }
  - { name: Data export, kind: data }
order: 1
status: Beta · 4 club teams
featured: true
pitch: A team delegate has a few seconds to log a fast break during a live amateur game. TapBreak makes that one tap, and turns the season into numbers the coach can use.
problem: Coaches want fast-break numbers, but nobody on an amateur bench has time to write them down mid-game.
built: An offline web app with configurable plays per team, rosters, live capture and exports to JSON, spreadsheet and PDF.
---

## Context

I coach youth basketball at EBG Málaga. We train fast breaks every week, but on game day nobody could tell me afterwards how many we ran, how many ended in points, or who started and finished them. A team delegate on the bench has a few seconds between plays, a phone in one hand, and no time for forms.

The constraints were clear from the start: zero budget, no iOS developer account, and coaches who would only use it if it worked on the phone they already had.

## What I built

- Built TapBreak as a **Progressive Web App**, so it installs from the browser on Android and iOS without an app store.
- Designed a **tap-first capture screen**: one tap records a fast break against the current game, and the details (who started, finished and assisted, the result) are a couple of taps more.
- Stored all data **locally on the device**, with export to **JSON, spreadsheet and PDF** so coaches can keep, share or print their stats.
- Supported **several teams and players per device**, where each coach sees only their own teams.
- Made **score and game data editable at any time**, because live logging is never perfect.

## Hard parts and decisions

### What counts as a fast break is the coach’s call, not mine.
Every coach defines it differently. Instead of hard-coding a definition, TapBreak lets each coach configure what counts and which trained plays exist for their team. The analysis then speaks the coach’s own language.

### Every break needs context to be useful later.
A count on its own says little. Each break is tied to a game and that game’s roster, and records who starts, finishes and assists it. That is what makes per-player and per-play numbers possible after the game.

### Native was not an option.
Without an iOS developer account or a budget, a native app would have excluded half the coaches. A PWA with local-only data gave me one codebase, offline use in gyms with bad coverage, and no servers to pay for or secure.

## Result

TapBreak is in beta testing with four EBG Málaga teams. So far, the coaches taking part report a clear improvement in how they analyze their games.
