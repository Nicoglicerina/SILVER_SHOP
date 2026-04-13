# Silver Shop

Silver Shop is a custom online Yu-Gi-Oh! ecosystem that combines:
- an online card shop
- a proprietary online duel simulator
- progression and reward systems
- tournaments
- future integration between competitive play and store credits

## Vision

The platform is intended to stand apart from traditional card shops by integrating gameplay directly into the user experience.

Players should be able to:
- duel online using a custom-built simulator
- participate in official-style tournaments
- gain experience by winning
- earn internal credits through progression
- redeem credits inside the shop for free or discounted purchases

## Core Product Pillars

### 1. Duel Simulator
A proprietary Yu-Gi-Oh! simulator built from scratch.
It must:
- follow official rules
- be deterministic
- support future tournament-grade enforcement
- remain independent from UI and store systems

### 2. Shop
A commerce layer for card sales and future digital-physical reward integration.

### 3. Progression
Players gain rewards only through victories.
Losing should not remove experience or progression points.
The economic system will be balanced separately to prevent abuse.

## Technical Direction

The project should be organized as a modular monorepo with clear separation between:
- frontend applications
- duel engine
- shared types/utilities
- card database
- future backend services

## Design Principles

- Build from scratch
- Do not copy code from EDOPro or similar simulators
- Use official rules as the behavioral foundation
- Keep duel logic out of the UI
- Favor explicit rules modeling over ad-hoc patches
- Build a small, correct core before broad feature coverage

## Initial MVP Goal

The first technical milestone is not a full game with all cards.

The first milestone is a stable duel core that supports:
- duel setup
- turns and phases
- summons and sets
- battle flow
- battle damage
- turn transitions
- basic logging

## Repository Layout

```text
apps/
  web/           # future storefront / portal
  duel-sim/      # future simulator frontend

packages/
  duel-engine/   # core duel logic
  card-db/       # card definitions and metadata
  shared/        # shared types/utilities

docs/
  rules/         # official rule references
  specs/         # technical specifications