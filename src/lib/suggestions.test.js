import { getDrugSuggestions } from "./suggestions";

test("returns sorted, de-duplicated drug suggestions", () => {
  const suggestions = getDrugSuggestions();

  expect(suggestions).toContain("flagyl");
  expect(suggestions).toContain("metronidazole");
  expect(suggestions).toContain("alcohol");
  expect(new Set(suggestions).size).toBe(suggestions.length);
  expect(suggestions).toEqual([...suggestions].sort((left, right) => left.localeCompare(right)));
});
