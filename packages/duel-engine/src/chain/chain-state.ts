import type {
  CardInstanceId,
  PlayerId,
} from "../../../shared/src/duel-domain.ts";

export interface ChainLink {
  id: string;
  sourceCardId: CardInstanceId;
  controllerId: PlayerId;
  effectKey: string;
}

export interface ChainState {
  links: ChainLink[];
  isResolving: boolean;
}

export const EMPTY_CHAIN_STATE: ChainState = {
  links: [],
  isResolving: false,
};

// TODO: Enforce real chain legality from activation windows instead of allowing
// arbitrary action-driven links.
