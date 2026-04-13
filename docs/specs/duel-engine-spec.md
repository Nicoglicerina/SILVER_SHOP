# Duel Engine Foundation Spec

## Scope
This document defines the first technical foundation for the proprietary duel simulator.
The current scope is intentionally narrow:

- project/package boundaries
- serializable duel state
- deterministic duel creation with ordered decks
- explicit turn, phase, and step progression skeleton
- TODO-safe placeholders for future chain/effect systems

Out of scope for this revision:

- complete legal action enforcement
- battle resolution
- chain building and resolution
- card-specific effects
- networking and multiplayer sync

## Package Boundaries
- `packages/shared`: cross-package duel primitives such as phases, steps, zones, and actions
- `packages/card-db`: card definitions and definition lookup helpers
- `packages/duel-engine`: pure duel state and state transitions
- `apps/duel-sim`: application adapter layer; UI must render state and request legal actions from the engine

## State Model
- `Duel` is the serializable root aggregate for players, card instances, turn state, log, and future runtime placeholders
- `Player` owns life points and card collections/zones
- `CardInstance` references `CardDefinition` by id and stores mutable duel-facing state
- `CardDefinition` stays outside the engine in `packages/card-db`

## Determinism Rules
- deck order is provided as input and preserved as-is
- opening hands are derived directly from the ordered deck list
- no UI state is treated as a source of rules truth

## Turn Model Skeleton
Phase order:
1. Draw
2. Standby
3. Main Phase 1
4. Battle Phase
5. Main Phase 2
6. End Phase

Initial step skeleton:
- Draw: `enter -> draw -> close`
- Standby: `enter -> priority -> close`
- Main 1: `enter -> priority -> close`
- Battle: `enter -> battle-start -> attack-declaration -> damage -> close`
- Main 2: `enter -> priority -> close`
- End: `enter -> priority -> close`

## Explicit TODO Areas
- legal action generation and validation
- summon procedure rules
- battle flow and damage calculation
- chain legality and resolution
- effect descriptors with condition/cost/target/resolution/restrictions/duration
