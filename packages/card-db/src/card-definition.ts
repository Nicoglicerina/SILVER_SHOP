import type { CardDefinitionId } from "../../shared/src/duel-domain.ts";

export const CARD_TYPES = ["monster", "spell", "trap"] as const;

export type CardType = (typeof CARD_TYPES)[number];

export interface CardDefinition {
  id: CardDefinitionId;
  name: string;
  cardType: CardType;
  text: string;
  level?: number;
  attack?: number;
  defense?: number;
}
