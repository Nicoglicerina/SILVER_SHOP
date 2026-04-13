export type DuelId = string;
export type PlayerId = string;
export type CardDefinitionId = string;
export type CardInstanceId = string;

export type DuelStatus = "created" | "in-progress" | "completed";

export const PHASES = [
  "draw",
  "standby",
  "main-1",
  "battle",
  "main-2",
  "end",
] as const;

export type Phase = (typeof PHASES)[number];

export const STEPS = [
  "enter",
  "draw",
  "priority",
  "battle-start",
  "attack-declaration",
  "damage",
  "close",
] as const;

export type Step = (typeof STEPS)[number];

export const PHASE_STEP_SEQUENCE: Readonly<Record<Phase, readonly Step[]>> = {
  draw: ["enter", "draw", "close"],
  standby: ["enter", "priority", "close"],
  "main-1": ["enter", "priority", "close"],
  battle: ["enter", "battle-start", "attack-declaration", "damage", "close"],
  "main-2": ["enter", "priority", "close"],
  end: ["enter", "priority", "close"],
};

export const ZONE_NAMES = [
  "deck",
  "hand",
  "monster",
  "spell-trap",
  "field",
  "graveyard",
  "banished",
] as const;

export type ZoneName = (typeof ZONE_NAMES)[number];

export interface Zone {
  playerId: PlayerId;
  name: ZoneName;
  index: number;
}

export function getFirstStepForPhase(phase: Phase): Step {
  const [firstStep] = PHASE_STEP_SEQUENCE[phase];

  if (!firstStep) {
    throw new Error(`Phase "${phase}" has no configured steps.`);
  }

  return firstStep;
}

export function getNextStepInPhase(phase: Phase, step: Step): Step | null {
  const steps = PHASE_STEP_SEQUENCE[phase];
  const currentIndex = steps.indexOf(step);

  if (currentIndex === -1) {
    throw new Error(`Step "${step}" is not valid for phase "${phase}".`);
  }

  return steps[currentIndex + 1] ?? null;
}

export function getNextPhase(phase: Phase): Phase | null {
  const currentIndex = PHASES.indexOf(phase);

  if (currentIndex === -1) {
    throw new Error(`Unknown phase "${phase}".`);
  }

  return PHASES[currentIndex + 1] ?? null;
}

