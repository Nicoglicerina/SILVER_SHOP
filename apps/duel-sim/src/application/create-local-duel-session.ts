import {
  createDuel,
  type CreateDuelInput,
  type Duel,
} from "../../../../packages/duel-engine/src/index.ts";

export interface LocalDuelSession {
  duel: Duel;
  revision: number;
}

export function createLocalDuelSession(
  input: CreateDuelInput,
): LocalDuelSession {
  return {
    duel: createDuel(input),
    revision: 1,
  };
}
