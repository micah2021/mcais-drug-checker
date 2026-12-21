# MCAIS Nigeria Drug Checker

A React application that helps Nigerian users check common drug interactions, view safety guidance, and contact healthcare professionals through WhatsApp.

## Features

- Brand-name resolution for common Nigerian medicines
- Canonical interaction matching with a guarded fuzzy fallback
- Duplicate-medicine detection
- Browser-native drug-name autocomplete
- Nigerian professional directory
- Medical safety disclaimer and unknown-pair warnings
- Environment-based configuration for professionals and payment/advertising details

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:3000`.

## Tests and build

```bash
CI=true npm test -- --watchAll=false
npm run build
```

To install dependencies, run the tests, create the production build, and package all
required deliverable files, execute:

```bash
./fix-and-package.sh
```

The script creates `Deliverables.zip` at the project root. Upload that zip directly;
its files are placed at the archive root rather than inside a project subfolder.

On Windows PowerShell, set the test environment variable as:

```powershell
$env:CI="true"
npm test -- --watchAll=false
```

## Configuration

Copy `.env.example` to `.env.local` and set the required values:

- `REACT_APP_PROFESSIONALS`: JSON array of professional records. Example fields include `id`, `name`, `role`, `specialty`, `location`, `whatsapp`, `available`, `verified`, `rating`, `reviews`, `avatar`, and `color`.
- `REACT_APP_ADVERT_CONTACT`: WhatsApp number for advertising or MCAIS contact links.
- `REACT_APP_PAYSTACK_PUBLIC_KEY`: Paystack public test or live key.

Never commit real secrets or personal contact details. `.env` and local environment variants are ignored by Git.

## Project structure

```text
src/
  data/
    brandMap.js
    interactions.js
    professionals.js
  lib/
    checkDrug.js
    dbAudit.test.js
    helpers.js
    suggestions.js
  App.js
```

- `data/brandMap.js` maps local brand names to canonical drug names.
- `data/interactions.js` contains curated interaction records.
- `lib/checkDrug.js` normalizes names and checks interactions.
- `lib/dbAudit.test.js` protects database structure and canonical keys.
- `lib/suggestions.js` builds browser autocomplete names.

## Adding an interaction

Add one canonical entry to `src/data/interactions.js`:

```js
"drug-a|drug-b": {
  s: "Moderate",
  e: "Clinical explanation.",
  a: "Recommended professional action.",
}
```

Use canonical names rather than brand names. Database tests check valid severity values, required explanations/actions, duplicate pairs, and canonical keys.

## Safety limitations

This application is a general-information prototype, not a complete clinical decision system. Its database is hand-curated and must receive pharmacist or clinician review before real-world use.

A result marked “Not found” does not mean safe. The app cannot account for every dose, diagnosis, allergy, pregnancy condition, kidney or liver function, or drug formulation.
