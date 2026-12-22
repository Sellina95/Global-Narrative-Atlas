<div align="center">

# Global Narrative Atlas

### An evidence-led research atlas of the global economy

**Explore what happened, what was knowable at the time, and how economic narratives evolved across markets, countries and time.**

[![Launch the Atlas](https://img.shields.io/badge/EXPLORE-Interactive%20Public%20Beta-0B766E?style=for-the-badge)](https://sellina95.github.io/Global-Narrative-Atlas/dist/)
[![Research Lead](https://img.shields.io/badge/FOUNDER-Seyeon%20Kim-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/seyeon8143)

![Status](https://img.shields.io/badge/Status-Public%20Beta-087F73)
![Research period](https://img.shields.io/badge/Research%20Period-2026-2563EB)
![Stack](https://img.shields.io/badge/Stack-Python%20%2F%20JavaScript%20%2F%20GitHub%20Actions-334155)

**Founded and led by [Seyeon Kim](https://www.linkedin.com/in/seyeon8143)**  
Independent macroeconomic research · Global markets · Data visualization

[**Open the interactive public beta**](https://sellina95.github.io/Global-Narrative-Atlas/dist/) · [Research methodology](#research-methodology) · [Development roadmap](#development-roadmap)

</div>

---

<div align="center">

<img src="docs/atlas-research-preview.webp" alt="Global Narrative Atlas research workspace with an interactive Earth, monthly research coverage and eight featured economic narratives" width="100%">

*Research workspace preview — December 2026. The public beta provides English historical research summaries with source and evidence limitations.*

</div>

## About the project

Financial news is usually organized around the present. To understand **how the global economy changes over time**, researchers need to reconstruct the events, information and interpretations available at each point in time.

Global Narrative Atlas (GNA) is an independent research and visualization project that connects economic developments to geography, research themes and source evidence in an interactive historical interface.

The objective is not to predict market prices. It is to examine how global economic narratives emerge, evolve and interact — while distinguishing documented observations, interpretations and subsequent verification.

## Research at a glance

| **378** | **355 / 365** | **8** | **2,447** |
| :---: | :---: | :---: | :---: |
| Original report groups | Research dates in 2026 | Research narratives | Public English brief topics |

As of **21 December 2026 (KST)**. The archive includes 376 exported report groups from 11 January–19 December, one separately recovered 20 December report and one 21 December intake. These are archive-coverage figures, not counts of unique events or confirmed market impacts. The 355 covered dates consist of 341 original publication dates and 14 separately reconstructed dates. The public reader contains 2,427 topics from original reports and 20 retrospective topics. Reconstructed dates are not counted as original publications.

## Explore the platform

| Module | Research question | Current status |
| --- | --- | --- |
| **Global Economic Time Machine** | What developments were reported on a selected date? | Public beta |
| **Interactive Earth Explorer** | Where are the selected economic developments associated geographically? | Public beta |
| **Featured Research Narratives** | Which structural themes are being monitored? | Public beta |
| **Narrative Evolution** | How often do candidate narratives appear in the research archive across months? | Public beta, preliminary classification |
| **Narrative River** | How do narratives develop through sequences of economic events? | Initial timeline available; expanded research in development |
| **Economic Domino** | Through which potential channels might economic shocks reach industries and markets? | Private research pilot; in development |
| **Market Memory** | How do contemporaneous assessments compare with subsequent evidence? | Private research pilot; in development |


The public beta provides 2,447 selected English research topics across 355 dates. The reader distinguishes retrospective reconstructions from original brief summaries and displays source links where recoverable, context and evidence limitations. These historical summaries are not individually verified facts. The full private research archive is not distributed by this repository.

## Featured research narratives

| Theme | Focus |
| --- | --- |
| AI Infrastructure & Financing | Capital expenditure, data centers, financing |
| Energy Security | Energy supply chains and geopolitical risk |
| Global Monetary Policy | Central banks, inflation and interest rates |
| Semiconductor Geopolitics | Chip competition and export controls |
| Global Trade & Fragmentation | Tariffs, protectionism and supply chains |
| Sovereign Debt & Fiscal Risk | Government borrowing and fiscal conditions |
| Global Capital Flows | Exchange rates, positioning and cross-border capital |
| Credit & Financial Stability | Refinancing, credit risk and financial stability |

Narratives may overlap. The current Narrative Evolution chart uses a frozen sample of 376 original report groups from 11 January–19 December 2026. Its monthly shares are preliminary lexical classification candidates, not event frequencies, measurements of market impact or realized capital flows.

## Research sources

The original daily research archive draws on reporting from major global news organizations, including:

**The Wall Street Journal (WSJ) · Financial Times (FT) · Reuters · The New York Times (NYT) · Associated Press (AP) · Yonhap News Agency**

Official releases and public disclosures are used for direct evidence and cross-checking where available:

- Federal Reserve, European Central Bank and Bank of Korea
- U.S. Bureau of Labor Statistics
- International Energy Agency
- SEC company disclosures

Source coverage is intended to expand to additional central banks, statistical agencies, company filings and appropriately licensed historical market data. These are research references, not affiliations, partnerships or direct licensed data feeds. The public beta uses research summaries, selected reconstructions and source links rather than republishing commercial news articles; some source links or historical article versions in the private corpus remain unavailable.

## Daily research & update cycle

All times are Korea Standard Time (KST, UTC+9).

| Target time | Workflow | Status |
| --- | --- | --- |
| 07:30 | Daily Global Strategy Brief | Existing research workflow; recorded in Notion |
| After initial publication | Claude independent research audit | Separate audit workflow |
| 09:30 | GitHub Actions: daily Atlas intake and snapshot validation | Scheduled, read-only staging |
| Following validation | English reader projection, narrative tagging and Atlas publication | In development |

**Daily Atlas updates are the target operating model, not a claim that the public beta already refreshes automatically every morning.** The scheduled 09:30 KST workflow reads the research source and checks the snapshot; automatic English conversion, structured storage and authenticated publication are being integrated. The system is not a live market feed.

```mermaid
flowchart TD
    A[First-issued daily brief] --> B[Independent audit]
    A --> C[Read-only intake checks]
    B --> C
    C --> D[English reader and narrative tags - in development]
    D --> E[Validation and public-safe release gate - in development]
    E --> G[GitHub Pages Atlas]
    F[Selected historical summaries and reconstructions] --> G
    H[Aggregate archive and narrative metrics] --> G
```

## Research methodology

**Research protocol:** Preserve original publications, independently
audit evidence, reconcile disagreements and test transmission
mechanisms. Information availability is recorded separately from
event dates; unknown release times are not assumed to precede
the research cutoff.

Monthly archive statistics and separate official-source
reconstructions remain preserved in the repository:
[Coverage](dist/coverage.js) · [Evidence](dist/evidence.js).


1. **Preserve point-in-time information.** Retain the first-issued publication and its timestamps. Record later corrections, revisions and retrospective reconstructions separately.
2. **Validate the evidence.** Compare claims with accessible sources and the information cutoff. A headline or snippet is not equivalent to inspecting an official release or a complete original article.
3. **Separate observation from inference.** Prices, positioning and actual capital flows are distinct. Chronological association does not establish causality.
4. **Independent research review.** GPT and Claude provide separate research and audit assessments; disagreements, omissions and unresolved issues are preserved, with the research lead approving integration.
5. **Make uncertainty visible.** A missing report does not mean no event occurred. Each major claim should carry source provenance, its evidence boundary and a verification status.

| Status | Meaning |
| --- | --- |
| PASS | Evidence supports the claim within the stated review scope |
| PARTIAL | Evidence is incomplete or qualified |
| FAIL | Material error or contradiction identified |
| UNKNOWN | Evidence is insufficient to reach a judgment |

The March–November audit inventory contains 1,974 records (1,949 claim audits and 25 omission candidates). These are audit workload counts, not accuracy statistics. GPT did not exhaustively independently audit every April–November claim. Timing and source-access limitations remain part of the research record.

## Development roadmap

- [x] Interactive 3D globe and date-based research exploration
- [x] Eight research narratives and preliminary annual evolution chart
- [x] English private reader interface and public beta
- [x] Scheduled read-only Notion intake via GitHub Actions
- [x] Integrate 14 retrospective date slots, separately labeled; independent review limitations retained
- [ ] Automated English reader generation, thematic classification and publication
- [ ] **Narrative River** — deeper event linkage and narrative evolution research
- [ ] **Economic Domino** — source-backed transmission hypotheses, counterevidence and competing explanations
- [ ] **Market Memory** — point-in-time assessments compared with subsequent verified outcomes
- [ ] Country Intelligence, source health tracking and event deduplication

## Technical architecture & local use

The public portfolio application is a static HTML/CSS/JavaScript interface with NASA-derived Earth imagery. The research intake uses Python and GitHub Actions. No API keys or backend are required to run the static public beta locally.

```bash
git clone https://github.com/Sellina95/Global-Narrative-Atlas.git
cd Global-Narrative-Atlas
python -m http.server 8000 --directory dist
```

Open [http://localhost:8000](http://localhost:8000).

GitHub Pages is the official public deployment and the canonical link for sharing. The daily 09:30 KST public publishing pipeline remains in development; scheduled intake alone does not guarantee publication.

## Public data policy & attribution

No full private daily brief text, internal research IDs, Notion links, source tokens, credentials or proprietary market histories are distributed. The showcase is not an investment recommendation, trading system or real-time market feed.

Earth imagery: NASA Scientific Visualization Studio, *Draining the Oceans* (2008), Blue Marble: Next Generation (July 2004), Reto Stöckli / NASA GSFC. [Source](https://science.nasa.gov/svs/draining-the-oceans/) · [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). Imagery resized for visualization; no NASA endorsement. Globe pins are editorial region tags, not exact event locations or actual flows.

---

<div align="center">

**Global Narrative Atlas**  
Research the past. Understand the narrative. Preserve the evidence.

[**Explore the Atlas**](https://sellina95.github.io/Global-Narrative-Atlas/dist/) · [**Seyeon Kim — LinkedIn**](https://www.linkedin.com/in/seyeon8143)

</div>
