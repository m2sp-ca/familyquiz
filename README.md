# Would you send the money? A family scam quiz

**Live: https://m2sp-ca.github.io/familyquiz/**

Ten fictional messages, two choices each. Play as a family, then choose who to call if a request arrives from a new number. One HTML file, no build step, no dependencies, no network requests, no storage, no analytics. The score stays in the page.

## What it does

Each question shows a message and two choices: the tempting one and the safer one. Choosing either shows why the safer answer is safer, plus one thing to try. After ten questions the page shows the score and asks the family to pick a backup contact, so the rule exists before a stressful moment.

- Emergency scam texts from a "new number"
- Cloned voices and copied profile photos
- Caller ID showing the bank, and one-time codes read back to a caller
- Secrecy demands and two-minute deadlines
- What to do first if money has already gone

## Run it

Open `index.html` locally, or serve the folder as a static page. Nothing else is needed.

## Tests

- `node test.cjs` exercises 20 choices, duplicate clicks, scores and restart with a minimal document stub.
- `node paths.cjs` exercises all 1,024 answer paths, focus targets, duplicate input, score and restart.

Both are dependency-free. Also open the file in a browser, try keyboard navigation and restart, and check at 320 CSS pixels. The page has no name, number, account or payment inputs.

## Guidance behind it

- [Canadian Anti-Fraud Centre: emergency scams](https://antifraudcentre-centreantifraude.ca/scams-fraudes/emergency-urgence-eng.htm)
- [Spotting fraud](https://antifraudcentre-centreantifraude.ca/features-vedette/2026/10/spotting-fraud-reperer-fraude-eng.htm)
- [Reporting fraud and contacting a payment provider](https://competition-bureau.canada.ca/en/fraud-and-scams/tips-and-advice/how-report-fraud-and-scams-canada)

The examples are fictional. A clean answer on this page is practice, not a security guarantee.

Licensed under Apache 2.0. See [LICENSE](LICENSE).
