import type { CardDefinition } from "./card-definition.ts";

export type CardDefinitionIndex = ReadonlyMap<string, CardDefinition>;

export function createCardDefinitionIndex(
  definitions: readonly CardDefinition[],
): CardDefinitionIndex {
  const index = new Map<string, CardDefinition>();

  for (const definition of definitions) {
    if (index.has(definition.id)) {
      throw new Error(`Duplicate card definition id "${definition.id}".`);
    }

    index.set(definition.id, definition);
  }

  return index;
}

export function getRequiredCardDefinition(
  index: CardDefinitionIndex,
  definitionId: string,
): CardDefinition {
  const definition = index.get(definitionId);

  if (!definition) {
    throw new Error(`Unknown card definition "${definitionId}".`);
  }

  return definition;
}

