# Africamericas

The website at [africamericas.org](https://africamericas.org), which compares the African and Inter-American human rights systems: what each continent's Commission and Court find, where the cases come from, which states comply, and how the two systems cite each other.

This repository is the single source of what is live. Every push to `main` is built and deployed by Cloudflare (Workers Builds runs `npx wrangler deploy`), usually within two minutes.

## What is here

- `public/` holds the built site, 6,151 static files. `public/doc/` has a readable page for each of the 6,113 SUMMA documents; every page links to its source PDF.
- `worker.js` serves `public/`. It sends www.africamericas.org to africamericas.org, adds security headers and keeps 404 pages out of browser caches.
- `wrangler.jsonc` is the Cloudflare config.

## Where the data and code are

The records, the figures behind every chart, the checks and the build scripts are in [funkyfreedom/interamerican-sources](https://github.com/funkyfreedom/interamerican-sources). The African records come from [African Standards](https://africanstandards.org) and its sources, [funkyfreedom/achpr-sources](https://github.com/funkyfreedom/achpr-sources).

To change the site, run the build scripts in interamerican-sources, copy the output into `public/`, commit and push.

## Sister sites

Both are public record too, by the same author:

- [African Standards](https://africanstandards.org) ([repo](https://github.com/funkyfreedom/africanstandards)), the human rights standards of the African Commission.
- [Security Council Record](https://securitycouncilrecord.org) ([repo](https://github.com/funkyfreedom/unsc)), every UN Security Council resolution, vote and veto.

## Rights

The decisions belong to the African Commission and Court on Human and Peoples' Rights and the Inter-American Commission and Court of Human Rights. SUMMA records are CEJIL's work, with HURIDOCS. The site's own tables and texts are public domain ([CC0](https://creativecommons.org/publicdomain/zero/1.0/)).

Made by Daniel D'Esposito, with Claude.
