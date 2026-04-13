import type {
  CardInstanceId,
  PlayerId,
} from "../../../shared/src/duel-domain.ts";

export const MONSTER_ZONE_COUNT = 5;
export const SPELL_TRAP_ZONE_COUNT = 5;

export interface Player {
  id: PlayerId;
  name: string;
  lifePoints: number;
  deck: CardInstanceId[];
  hand: CardInstanceId[];
  graveyard: CardInstanceId[];
  banished: CardInstanceId[];
  monsterZones: Array<CardInstanceId | null>;
  spellTrapZones: Array<CardInstanceId | null>;
  fieldZone: CardInstanceId | null;
}

export function createPlayerState(
  id: PlayerId,
  name: string,
  deck: readonly CardInstanceId[],
): Player {
  return {
    id,
    name,
    lifePoints: 8000,
    deck: [...deck],
    hand: [],
    graveyard: [],
    banished: [],
    monsterZones: Array.from<CardInstanceId | null>(
      { length: MONSTER_ZONE_COUNT },
      () => null,
    ),
    spellTrapZones: Array.from<CardInstanceId | null>(
      { length: SPELL_TRAP_ZONE_COUNT },
      () => null,
    ),
    fieldZone: null,
  };
}
