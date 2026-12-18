import { BRAND_MAP } from "../data/brandMap";
import { INTERACTION_DB } from "../data/interactions";
import { normalizeDrugName } from "./checkDrug";

const validSeverities = ["Severe", "Moderate", "Low", "None"];

test("every interaction has a severity, explanation and action", () => {
  for (const entry of Object.values(INTERACTION_DB)) {
    expect(validSeverities).toContain(entry.s);
    expect(entry.e).toBeTruthy();
    expect(entry.a).toBeTruthy();
  }
});

test("database has no duplicate pairs in reverse order", () => {
  const seen = new Set();
  for (const key of Object.keys(INTERACTION_DB)) {
    const [first, second] = key.split("|");
    const canonicalPair = [first, second].sort().join("|");
    expect(seen.has(canonicalPair)).toBe(false);
    seen.add(canonicalPair);
  }
});

test("database keys use canonical names", () => {
  for (const key of Object.keys(INTERACTION_DB)) {
    for (const drugName of key.split("|")) {
      expect(BRAND_MAP[drugName] === drugName || BRAND_MAP[drugName] === undefined).toBe(true);
      expect(normalizeDrugName(drugName)).toBe(drugName);
    }
  }
});
