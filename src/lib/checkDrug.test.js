import { checkDrug, normalizeDrugName } from "./checkDrug";
import { INTERACTION_DB } from "../data/interactions";

test("maps brand names to canonical names", () => {
  expect(normalizeDrugName("Flagyl 400mg")).toBe("metronidazole");
  expect(normalizeDrugName("Piriton")).toBe("chlorphenamine");
  expect(normalizeDrugName("turmeric")).toBe("curcumin");
});

test("finds Flagyl and alcohol in either order", () => {
  expect(checkDrug("Flagyl", "alcohol", INTERACTION_DB).s).toBe("Severe");
  expect(checkDrug("beer", "metronidazole", INTERACTION_DB).s).toBe("Severe");
});

test("finds canonicalized database regressions", () => {
  expect(checkDrug("Warfarin", "turmeric", INTERACTION_DB).s).toBe("Moderate");
  expect(checkDrug("Piriton", "alcohol", INTERACTION_DB).s).toBe("Moderate");
  expect(checkDrug("Coartem", "paracetamol", INTERACTION_DB).s).toBe("None");
});

test("returns null for unknown pairs and rejects short fragments", () => {
  expect(checkDrug("unknown medicine", "another medicine", INTERACTION_DB)).toBeNull();
  expect(checkDrug("iro", "alc", INTERACTION_DB)).toBeNull();
});

test("flags duplicate medicines as moderate duplication risk", () => {
  expect(checkDrug("Panadol", "paracetamol", INTERACTION_DB).s).toBe("Moderate");
});
