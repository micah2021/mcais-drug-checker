import { BRAND_MAP } from "../data/brandMap";

const ALIASES = {
  beer: "alcohol", stout: "alcohol", "palm wine": "alcohol",
  ogogoro: "alcohol", "kai kai": "alcohol", schnapps: "alcohol",
  wine: "alcohol", alcohol: "alcohol", "birth control": "oral contraceptive",
  pill: "oral contraceptive",
};

export function normalizeDrugName(name) {
  const lowered = String(name).toLowerCase().trim();
  const stripped = lowered
    .replace(/\s*\d+\s*(mg|ml|mcg|g|tabs?|capsules?|tablets?|syrup)?\b/gi, "")
    .replace(/[^a-z0-9 ]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  return ALIASES[stripped] || BRAND_MAP[stripped] || stripped;
}

export function checkDrug(d1, d2, database) {
  const name1 = normalizeDrugName(d1);
  const name2 = normalizeDrugName(d2);

  if (!name1 || !name2) return null;
  if (name1 === name2) {
    return {
      s: "Moderate",
      e: `The same medicine was entered twice as ${name1}. This may represent accidental duplication or double dosing.`,
      a: "Do not take duplicate doses. Check the medicine labels and ask a pharmacist before continuing.",
    };
  }

  const exact = database[`${name1}|${name2}`] || database[`${name2}|${name1}`];
  if (exact) return exact;

  if (name1.length >= 4 && name2.length >= 4) {
    for (const [key, value] of Object.entries(database)) {
      const [left, right] = key.split("|");
      const forward = name1.includes(left) && name2.includes(right);
      const reverse = name1.includes(right) && name2.includes(left);
      if (forward || reverse) return value;
    }
  }

  return null;
}

export const SEVERITY_ORDER = ["Severe", "Moderate", "Low", "None"];

export function checkRegimen(drugs, database) {
  const uniqueDrugs = Array.from(new Set(
    drugs.map(drug => normalizeDrugName(drug)).filter(Boolean)
  ));

  const interactions = [];
  const notFound = [];

  for (let firstIndex = 0; firstIndex < uniqueDrugs.length; firstIndex += 1) {
    for (let secondIndex = firstIndex + 1; secondIndex < uniqueDrugs.length; secondIndex += 1) {
      const first = uniqueDrugs[firstIndex];
      const second = uniqueDrugs[secondIndex];
      const result = checkDrug(first, second, database);

      if (result) {
        interactions.push({ first, second, ...result });
      } else {
        notFound.push({ first, second });
      }
    }
  }

  interactions.sort((left, right) =>
    SEVERITY_ORDER.indexOf(left.s) - SEVERITY_ORDER.indexOf(right.s)
  );

  return {
    interactions,
    notFound,
    highestSeverity: interactions.length ? interactions[0].s : "None",
  };
}
