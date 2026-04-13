import type { CardInstanceId, PlayerId, Zone } from "./duel-domain.ts";

export type Action =
  | {
      type: "pass-priority";
      playerId: PlayerId;
    }
  | {
      type: "advance-phase";
      playerId: PlayerId;
    }
  | {
      type: "end-turn";
      playerId: PlayerId;
    }
  | {
      type: "normal-summon";
      playerId: PlayerId;
      cardInstanceId: CardInstanceId;
      to: Zone;
    }
  | {
      type: "normal-set";
      playerId: PlayerId;
      cardInstanceId: CardInstanceId;
      to: Zone;
    }
  | {
      type: "tribute-summon";
      playerId: PlayerId;
      cardInstanceId: CardInstanceId;
      tributes: readonly CardInstanceId[];
      to: Zone;
    }
  | {
      type: "tribute-set";
      playerId: PlayerId;
      cardInstanceId: CardInstanceId;
      tributes: readonly CardInstanceId[];
      to: Zone;
    }
  | {
      type: "flip-summon";
      playerId: PlayerId;
      cardInstanceId: CardInstanceId;
      to: Zone;
    }
  | {
      type: "change-battle-position";
      playerId: PlayerId;
      cardInstanceId: CardInstanceId;
      toPosition: "attack" | "defense";
    }
  | {
      type: "declare-attack";
      playerId: PlayerId;
      attackerId: CardInstanceId;
      targetId?: CardInstanceId;
    };

