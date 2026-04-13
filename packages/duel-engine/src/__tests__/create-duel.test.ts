import assert from "node:assert/strict";
import test from "node:test";

import type { CardDefinition } from "../../../card-db/src/index.ts";

import { advancePhase, advanceTurnStep, createDuel } from "../index.ts";

const CARD_DEFINITIONS = [
  {
    id: "blueprint-soldier",
    name: "Blueprint Soldier",
    cardType: "monster",
    text: "A vanilla monster used for engine scaffolding tests.",
    level: 4,
    attack: 1500,
    defense: 1200,
  },
  {
    id: "bronze-guardian",
    name: "Bronze Guardian",
    cardType: "monster",
    text: "Another vanilla monster used for deterministic setup tests.",
    level: 4,
    attack: 1000,
    defense: 2000,
  },
] as const satisfies readonly CardDefinition[];

function buildDeck(): readonly string[] {
  return [
    "blueprint-soldier",
    "bronze-guardian",
    "blueprint-soldier",
    "bronze-guardian",
    "blueprint-soldier",
    "bronze-guardian",
  ];
}

test("createDuel builds deterministic opening hands and turn state", () => {
  const duel = createDuel({
    duelId: "duel-001",
    startingPlayerId: "player-1",
    cardDefinitions: CARD_DEFINITIONS,
    players: [
      {
        id: "player-1",
        name: "Player One",
        mainDeck: buildDeck(),
      },
      {
        id: "player-2",
        name: "Player Two",
        mainDeck: buildDeck(),
      },
    ],
  });

  assert.equal(duel.status, "in-progress");
  assert.equal(duel.turn.turnNumber, 1);
  assert.equal(duel.turn.currentPlayerId, "player-1");
  assert.equal(duel.turn.phase, "draw");
  assert.equal(duel.turn.step, "enter");
  assert.equal(duel.players["player-1"]?.hand.length, 5);
  assert.equal(duel.players["player-1"]?.deck.length, 1);
  assert.equal(duel.players["player-2"]?.hand.length, 5);
  assert.equal(Object.keys(duel.cards).length, 12);
});

test("advanceTurnStep moves through step sequence before changing phase", () => {
  let duel = createDuel({
    duelId: "duel-002",
    startingPlayerId: "player-1",
    cardDefinitions: CARD_DEFINITIONS,
    players: [
      {
        id: "player-1",
        name: "Player One",
        mainDeck: buildDeck(),
      },
      {
        id: "player-2",
        name: "Player Two",
        mainDeck: buildDeck(),
      },
    ],
  });

  duel = advanceTurnStep(duel);
  assert.equal(duel.turn.phase, "draw");
  assert.equal(duel.turn.step, "draw");

  duel = advanceTurnStep(duel);
  assert.equal(duel.turn.phase, "draw");
  assert.equal(duel.turn.step, "close");

  duel = advanceTurnStep(duel);
  assert.equal(duel.turn.phase, "standby");
  assert.equal(duel.turn.step, "enter");
});

test("advancePhase rolls from end phase into the next player's draw phase", () => {
  const duel = createDuel({
    duelId: "duel-003",
    startingPlayerId: "player-1",
    cardDefinitions: CARD_DEFINITIONS,
    players: [
      {
        id: "player-1",
        name: "Player One",
        mainDeck: buildDeck(),
      },
      {
        id: "player-2",
        name: "Player Two",
        mainDeck: buildDeck(),
      },
    ],
  });

  const nextTurnDuel = advancePhase({
    ...duel,
    turn: {
      ...duel.turn,
      phase: "end",
      step: "close",
    },
  });

  assert.equal(nextTurnDuel.turn.turnNumber, 2);
  assert.equal(nextTurnDuel.turn.currentPlayerId, "player-2");
  assert.equal(nextTurnDuel.turn.phase, "draw");
  assert.equal(nextTurnDuel.turn.step, "enter");
  assert.equal(nextTurnDuel.log.at(-1)?.message, "Turn 2 begins for player-2.");
});
