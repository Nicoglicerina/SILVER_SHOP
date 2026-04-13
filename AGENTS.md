# Repository Instructions

## Project Identity
This repository contains the foundation of a custom online Yu-Gi-Oh! ecosystem composed of:
- an online card shop
- a proprietary duel simulator
- progression, rewards, tournaments, and user systems

The duel simulator must be built from scratch.
Do NOT copy code, architecture, file structure, effect scripts, or internal implementations from EDOPro or any other simulator.
EDOPro may be used only as a behavioral reference for expected duel outcomes.

## Primary Sources
Use the following order of authority:
1. Official Yu-Gi-Oh! rulebook PDF in `docs/rules/official-rulebook.pdf`
2. Project specifications in `docs/specs/`
3. Existing repository architecture and code

If a rule is unclear, prefer documenting the ambiguity instead of inventing behavior silently.

## Engineering Principles
- TypeScript first
- Deterministic duel engine
- Serializable game state
- Event-driven architecture
- UI must not contain duel logic
- Effects, rules, and rendering must remain decoupled
- Prefer explicit state machines over implicit control flow
- Prefer pure functions for validations and state transitions where possible

## Required Architectural Separation
Keep these concerns separate:
- duel engine
- UI / frontend
- card database / definitions
- networking / multiplayer synchronization
- tournament / progression systems

The duel engine must be usable without the UI.
The UI should only render the current state and request legal actions from the engine.

## What to Build First
Priority order:
1. Project structure
2. Core duel domain model
3. Turn / phase / step state machine
4. Legal action system
5. Battle flow
6. Chain / priority model
7. Basic card/effect framework
8. UI integration
9. Online multiplayer
10. Tournament and reward systems

## MVP Scope
The first technical MVP should support:
- duel setup
- initial draw
- turn progression
- Draw Phase
- Standby Phase
- Main Phase 1
- Battle Phase
- Main Phase 2
- End Phase
- Normal Summon
- Normal Set
- Tribute Summon / Tribute Set
- Flip Summon
- battle position changes
- attack declaration
- direct attack
- battle damage calculation
- monster destruction by battle
- end turn flow
- duel log

Do NOT start by implementing the full card pool.

## Effect System Constraints
Do not hardcode card-specific behavior directly into UI components.
Do not create a giant switch statement for all cards.
Prefer a structured effect model with concepts such as:
- condition
- cost
- target
- resolution
- restrictions
- duration
- events listened to

## Chain and Rules Discipline
Treat these as different concepts:
- action
- activation
- cost payment
- resolution
- summon procedure
- non-chain action
- triggered effect
- optional triggered effect
- mandatory triggered effect

Do not allow Chains to be built off actions that are not chainable under the rules.

## Quality Bar
Before implementing broad features:
- propose a short plan
- identify touched modules
- explain assumptions
- keep changes minimal and coherent

When implementing:
- add or update tests
- avoid speculative abstractions unless clearly justified
- prefer readable naming over cleverness
- avoid dead files and placeholder junk

## Output Style
When asked to implement something large:
1. inspect current repo
2. summarize current architecture
3. propose a plan
4. implement in small steps

When asked to scaffold:
- create folders and minimal files
- include TODO markers only when meaningful
- do not generate fake business logic

## Forbidden Shortcuts
- No copying from EDOPro
- No hidden duel logic in frontend state
- No mixing card rendering with rules evaluation
- No “temporary” architecture that will obviously collapse once chains/effects are added

## Definition of Good Progress
Good progress means:
- stronger architecture
- clearer rules modeling
- more deterministic behavior
- more testable systems
- less hidden coupling