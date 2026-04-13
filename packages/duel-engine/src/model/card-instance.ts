import type {
  CardDefinitionId,
  CardInstanceId,
  PlayerId,
} from "../../../shared/src/duel-domain.ts";

export type FaceState = "face-down" | "face-up";
export type BattlePosition = "attack" | "defense";

export interface CardInstance {
  id: CardInstanceId;
  definitionId: CardDefinitionId;
  ownerId: PlayerId;
  controllerId: PlayerId;
  faceState: FaceState;
  battlePosition: BattlePosition;
  wasSummonedThisTurn: boolean;
}
