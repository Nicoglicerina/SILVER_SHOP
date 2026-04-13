import {
  getFirstStepForPhase,
  getNextPhase,
  getNextStepInPhase,
} from "../../../shared/src/index.ts";

import type { Duel, DuelLogEntry } from "../model/duel.ts";

export function advanceTurnStep(duel: Duel): Duel {
  const nextStep = getNextStepInPhase(duel.turn.phase, duel.turn.step);

  if (nextStep) {
    return appendLog(
      {
        ...duel,
        turn: {
          ...duel.turn,
          step: nextStep,
        },
      },
      "turn",
      `Step advanced to ${nextStep} during ${duel.turn.phase}.`,
    );
  }

  return advancePhase(duel);
}

export function advancePhase(duel: Duel): Duel {
  const nextPhase = getNextPhase(duel.turn.phase);

  if (nextPhase) {
    return appendLog(
      {
        ...duel,
        turn: {
          ...duel.turn,
          phase: nextPhase,
          step: getFirstStepForPhase(nextPhase),
        },
      },
      "turn",
      `Phase advanced to ${nextPhase}.`,
    );
  }

  return startNextTurn(duel);
}

export function startNextTurn(duel: Duel): Duel {
  const currentIndex = duel.playerOrder.indexOf(duel.turn.currentPlayerId);

  if (currentIndex === -1) {
    throw new Error("Current turn player is not present in player order.");
  }

  const nextPlayerId =
    duel.playerOrder[(currentIndex + 1) % duel.playerOrder.length];

  if (!nextPlayerId) {
    throw new Error("Unable to determine the next turn player.");
  }

  // TODO: Route phase-entry side effects through dedicated systems.
  // This includes Draw Phase draws, trigger collection, and open game state checks.
  return appendLog(
    {
      ...duel,
      turn: {
        turnNumber: duel.turn.turnNumber + 1,
        currentPlayerId: nextPlayerId,
        phase: "draw",
        step: getFirstStepForPhase("draw"),
      },
    },
    "turn",
    `Turn ${duel.turn.turnNumber + 1} begins for ${nextPlayerId}.`,
  );
}

function appendLog(
  duel: Duel,
  category: DuelLogEntry["category"],
  message: string,
): Duel {
  return {
    ...duel,
    log: [
      ...duel.log,
      {
        sequence: duel.log.length + 1,
        category,
        message,
      },
    ],
  };
}
