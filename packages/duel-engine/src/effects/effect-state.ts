export interface EffectSupportState {
  pendingTriggerKeys: string[];
  loadedContinuousEffectKeys: string[];
}

export const EMPTY_EFFECT_SUPPORT_STATE: EffectSupportState = {
  pendingTriggerKeys: [],
  loadedContinuousEffectKeys: [],
};

// TODO: Replace key lists with structured effect descriptors that separate
// condition, cost, target, resolution, restrictions, and duration.

