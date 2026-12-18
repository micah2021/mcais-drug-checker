import { BRAND_MAP } from "../data/brandMap";
import { INTERACTION_DB } from "../data/interactions";

export function getDrugSuggestions() {
  const names = new Set(Object.keys(BRAND_MAP));

  for (const key of Object.keys(INTERACTION_DB)) {
    for (const name of key.split("|")) {
      names.add(name);
    }
  }

  return Array.from(names)
    .map(name => name.trim())
    .filter(Boolean)
    .sort((left, right) => left.localeCompare(right));
}
