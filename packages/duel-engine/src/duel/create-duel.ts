import {
  createCardDefinitionIndex,
  getRequiredCardDefinition,
  type CardDefinition,
} from "../../../card-db/src/index.ts";
import {
  getFirstStepForPhase,
  type CardInstanceId,
  type DuelId,
  type PlayerId,
} from "../../../shared/src/index.ts";

import { EMPTY_CHAIN_STATE } from "../chain/chain-state.ts";
import { EMPTY_EFFECT_SUPPORT_STATE } from "../effects/effect-state.ts";
import type { CardInstance } from "../model/card-instance.ts";
import type { Duel, DuelLogEntry } from "../model/duel.ts";
import { createPlayerState, type Player } from "../model/player.ts";

export interface CreateDuelPlayerInput {
  id: PlayerId;
  name: string;
  mainDeck: readonly string[];
}

export interface CreateDuelInput {
  duelId: DuelId;
  players: readonly [CreateDuelPlayerInput, CreateDuelPlayerInput];
  startingPlayerId: PlayerId;
  cardDefinitions: readonly CardDefinition[];
  openingHandSize?: number;
}

export function createDuel(input: CreateDuelInput): Duel {
  const openingHandSize = input.openingHandSize ?? 5;
  const playerOrder = input.players.map((player) => player.id);
  const playerIds = new Set(playerOrder);

  if (playerIds.size !== input.players.length) {
    throw new Error("Player ids must be unique.");
  }

  if (!playerIds.has(input.startingPlayerId)) {
    throw new Error("Starting player must belong to the duel.");
  }

  const definitionIndex = createCardDefinitionIndex(input.cardDefinitions);
  const cards: Record<CardInstanceId, CardInstance> = {};
  const players: Record<PlayerId, Player> = {};

  for (const playerInput of input.players) {
    const mainDeck = playerInput.mainDeck.map((definitionId, deckIndex) => {
      getRequiredCardDefinition(definitionIndex, definitionId);

      const instanceId = createDeckInstanceId(playerInput.id, deckIndex);

      cards[instanceId] = {
        id: instanceId,
        definitionId,
        ownerId: playerInput.id,
        controllerId: playerInput.id,
        faceState: "face-down",
        battlePosition: "attack",
        wasSummonedThisTurn: false,
      };

      return instanceId;
    });

    players[playerInput.id] = createPlayerState(
      playerInput.id,
      playerInput.name,
      mainDeck,
    );
  }

  const playersWithOpeningHands = drawOpeningHands(players, openingHandSize);
  const startingPlayer = playersWithOpeningHands[input.startingPlayerId];

  if (!startingPlayer) {
    throw new Error("Missing starting player state.");
  }

  return {
    id: input.duelId,
    status: "in-progress",
    players: playersWithOpeningHands,
    playerOrder,
    cards,
    turn: {
      turnNumber: 1,
      currentPlayerId: input.startingPlayerId,
      phase: "draw",
      step: getFirstStepForPhase("draw"),
    },
    log: createInitialLog(input, openingHandSize, startingPlayer.name),
    chain: {
      ...EMPTY_CHAIN_STATE,
      links: [...EMPTY_CHAIN_STATE.links],
    },
    effects: {
      ...EMPTY_EFFECT_SUPPORT_STATE,
      pendingTriggerKeys: [...EMPTY_EFFECT_SUPPORT_STATE.pendingTriggerKeys],
      loadedContinuousEffectKeys: [
        ...EMPTY_EFFECT_SUPPORT_STATE.loadedContinuousEffectKeys,
      ],
    },
  };
}

function createDeckInstanceId(
  playerId: PlayerId,
  deckIndex: number,
): CardInstanceId {
  return `${playerId}-card-${deckIndex + 1}`;
}

function drawOpeningHands(
  players: Record<PlayerId, Player>,
  openingHandSize: number,
): Record<PlayerId, Player> {
  const nextPlayers: Record<PlayerId, Player> = {};

  for (const [playerId, player] of Object.entries(players)) {
    if (player.deck.length < openingHandSize) {
      throw new Error(
        `Player "${playerId}" does not have enough cards for an opening hand.`,
      );
    }

    nextPlayers[playerId] = {
      ...player,
      deck: player.deck.slice(openingHandSize),
      hand: player.deck.slice(0, openingHandSize),
      graveyard: [...player.graveyard],
      banished: [...player.banished],
      monsterZones: [...player.monsterZones],
      spellTrapZones: [...player.spellTrapZones],
    };
  }

  return nextPlayers;
}

function createInitialLog(
  input: CreateDuelInput,
  openingHandSize: number,
  startingPlayerName: string,
): DuelLogEntry[] {
  const playerNames = input.players.map((player) => player.name).join(" vs ");

  return [
    {
      sequence: 1,
      category: "system",
      message: `Duel ${input.duelId} created for ${playerNames}.`,
    },
    {
      sequence: 2,
      category: "system",
      message: `Each player drew ${openingHandSize} cards for the opening hand.`,
    },
    {
      sequence: 3,
      category: "turn",
      message: `Turn 1 begins. ${startingPlayerName} is the turn player.`,
    },
  ];
}
