# Global Narrative Atlas
**Founder & Research Lead: [Seyeon Kim](https://www.linkedin.com/in/seyeon8143)**

An independent research and interactive visualization project exploring how global economic events evolve into market narratives. It is designed to distinguish observed facts, original publications, interpretation, and retrospective verification — not to predict prices.

## Public showcase
[Interactive portfolio demo](https://global-narrative-atlas-showcase.grittyshell4096.chatgpt.site)

The portfolio edition contains ten selected primary-source reconstructions from the Federal Reserve, BLS, IEA, ECB, Bank of Korea and SEC company disclosures, a rotating globe, monthly and daily exploration, region and theme filtering, a narrative timeline, and an aggregate research archive. It is intentionally not the complete private research corpus.

| Private research inventory (as of 21 Dec 2026) | Count |
|---|---:|
| Original report groups, 11 Jan–19 Dec | 376 |
| Distinct publication dates | 339 / 343 |
| Separately recovered 20 Dec publication | 1 |
| March–November audit records | 1,974 |
| Original claim audits / omission candidates | 1,949 / 25 |

Audit counts are preserved judgments, not unique events, accuracy statistics, or confirmed market effects. January is catalog-only; December's 7–20 pilot is separate. GPT did not exhaustively independently audit April–November; source URL recovery and title/snippet-level evidence limit verification.

## Research methodology
- Preserve first-issued publications and timestamp metadata; separate retrospective reconstruction and corrections.
- Check the source's release time against the information cutoff; distinguish revised data from initial releases.
- GPT and Claude research/audit workflows preserve disagreement; the research lead approves final decisions.
- Distinguish prices, positioning, and actual flows. Treat causal pathways as hypotheses until independently supported.
- Show unknowns and missing data; never equate no sample with no event.
- Public examples are retrospective reconstructions, not the original brief text. Each links directly to an official release and records timestamp limitations.

## Run locally
Serve the static files from `dist/`:
```sh
python -m http.server 8000 --directory dist
```
Open http://localhost:8000. No API keys or backend required.

## Public data policy
No private report text, internal links, source tokens, audit IDs, proprietary market histories, personal account information, or secrets are shipped. Coverage dates are aggregate publication counts. The showcase is not a live feed, trading system, or advice.

## Globe credit
NASA Scientific Visualization Studio, *Draining the Oceans* (2008), Blue Marble: Next Generation (July 2004), Reto Stöckli/NASA GSFC. [Source](https://science.nasa.gov/svs/draining-the-oceans/) | [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). Resized imagery for informational visualization; no NASA endorsement. Region pins are editorial tags and do not represent flows or precise event coordinates.
