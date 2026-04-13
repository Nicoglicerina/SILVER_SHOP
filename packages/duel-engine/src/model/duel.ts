import type {
  CardInstanceId,
  DuelId,
  DuelStatus,
  Phase,
  PlayerId,
  Step,
} from "../../../shared/src/duel-domain.ts";

import type { ChainState } from "../chain/chain-state.ts";
import type { EffectSupportState } from "../effects/effect-state.ts";
import type { CardInstance } from "./card-instance.ts";
import type { Player } from "./player.ts";

export interface TurnState {
  turnNumber: number;
  currentPlayerId: PlayerId;
  phase: Phase;
  step: Step;
}

export interface DuelLogEntry {
  sequence: number;
  category: "system" | "turn";
  message: string;
}

export interface Duel {
  id: DuelId;
  status: DuelStatus;
  players: Record<PlayerId, Player>;
  playerOrder: readonly PlayerId[];
  cards: Record<CardInstanceId, CardInstance>;
  turn: TurnState;
  log: DuelLogEntry[];
  chain: ChainState;
  effects: EffectSupportState;
}
