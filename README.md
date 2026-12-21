<div align="center">

# 🌐 Global Narrative Atlas

### An evidence-led atlas of the global economy

**Explore how economic events unfold across time, geography and market narratives — and distinguish what was known, what was inferred, and what was later verified.**

[![Open interactive atlas](https://img.shields.io/badge/OPEN%20THE%20ATLAS-Interactive%20Demo-0B766E?style=for-the-badge)](https://global-narrative-atlas-showcase.grittyshell4096.chatgpt.site/)
[![Research lead](https://img.shields.io/badge/RESEARCH%20LEAD-Seyeon%20Kim-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/seyeon8143)

[**Launch the public showcase ↗**](https://global-narrative-atlas-showcase.grittyshell4096.chatgpt.site/) · [Research methodology](#research-methodology) · [Run locally](#run-locally)

![Project status](https://img.shields.io/badge/Status-Research%20Prototype-475569)
![Research period](https://img.shields.io/badge/Research%20Period-2026-2563EB)
![Technology](https://img.shields.io/badge/Stack-HTML%20%2F%20CSS%20%2F%20JavaScript-334155)

**Founded and led by [Seyeon Kim](https://www.linkedin.com/in/seyeon8143)**  
Independent macroeconomic research · Financial markets · Data visualization

</div>

---

## Overview

Financial news is usually organized around the present. Understanding how an economic narrative developed over weeks or months requires reconstructing the information available at each point in time.

**Global Narrative Atlas (GNA)** is an independent research and interactive visualization project designed to make that reconstruction more accessible. It brings economic releases, policy events, corporate developments and research history into a single chronological and geographic interface.

Rather than generating price forecasts, the project asks how narratives emerge, change and interact with economic conditions — while preserving the distinction between evidence and interpretation.

> **The research question:** What happened, what was knowable at the time, how did the narrative evolve, and what evidence supports or challenges the interpretation?

## Research at a glance

| **376** | **339 / 343** | **1,974** | **10** |
| :---: | :---: | :---: | :---: |
| Original report groups | Publication dates covered | Mar–Nov audit records | Public source reconstructions |

**Research inventory as of 21 December 2026.** Original report groups span 11 January–19 December. A 20 December publication was recovered separately. The audit total includes 1,949 claim reviews and 25 omission candidates.

These are archive and audit-workload counts, **not** counts of distinct events, accuracy rates or confirmed market effects.

## Explore the atlas

[**Open the interactive research showcase →**](https://global-narrative-atlas-showcase.grittyshell4096.chatgpt.site/)

The public portfolio edition is a working static web application with a dark research-terminal interface and an interactive Earth visualization.

| Module | Research purpose |
| --- | --- |
| **Global Economic Time Machine** | Explore 2026 by month, day, region and research theme, rather than scrolling through disconnected news articles. |
| **Interactive World Explorer** | Rotate the globe and filter editorial region tags to discover geographic connections in the selected sample. |
| **Narrative River** | Trace selected themes across time and inspect source-backed developments. |
| **Research Publications** | Explore aggregate publication coverage across the year, including recorded gaps and separately recovered material. |
| **Research Protocol** | Understand evidence classification, timestamp boundaries, audit principles and limitations. |

The public edition contains **10 curated retrospective reconstructions** based on official releases from the Federal Reserve, Bureau of Labor Statistics, International Energy Agency, European Central Bank, Bank of Korea and SEC company disclosures.

For each public example, the interface presents the observation, available release-time information, geographic and thematic tags, source link and interpretation boundary.

## Research questions

- **Time:** How can historical events be reconstructed without introducing information unavailable when the original report was issued?
- **Narratives:** When does a recurring market explanation reflect a genuinely new development, and when is it recycled information?
- **Transmission:** What potential channels connect economic policy, energy, corporate developments and markets?
- **Evidence:** Which claims are directly supported, contradicted, incomplete or unresolved?
- **Coverage:** What does the research archive contain, and where are the gaps?

Cross-asset transmission and causality remain research questions, not established findings or implemented prediction models.

## Research methodology

### 01 · Preserve the historical record

Retain first-issued publications, original timestamps and available source references. Record corrections and retrospective reconstructions separately rather than silently rewriting the past.

### 02 · Reconstruct the information set

Compare source publication times with the relevant research cutoff. Distinguish initial data releases from subsequent revisions; mark unknown publication times and unrecovered citations explicitly.

### 03 · Separate observation from inference

Price changes, positioning and realized capital flows are different categories of evidence. A narrative or chronological association alone does not establish causality. Record competing explanations and contradictory evidence.

### 04 · Preserve independent review

GPT and Claude were used in research and audit workflows, with separate judgments and documented disagreements. The research lead reviews decisions and approves integration. Agreement between models does not substitute for examination of the underlying evidence.

| Audit status | Interpretation |
| --- | --- |
| PASS | Evidence supports the reviewed claim within its stated scope. |
| PARTIAL | Support is incomplete, qualified or subject to a source limitation. |
| FAIL | Evidence contradicts the claim or demonstrates a material error. |
| UNKNOWN | Available evidence is insufficient to reach a judgment. |

### 05 · Make coverage and limitations visible

A missing record does not imply that no event occurred. A source title, an incomplete snippet and a directly inspected original release are not interchangeable evidence.

## Data and validation boundaries

| Private research inventory | Count |
| --- | ---: |
| Original report groups (11 Jan–19 Dec) | 376 |
| Distinct publication dates within that interval | 339 / 343 |
| Separately recovered 20 Dec publication | 1 |
| March–November audit records | 1,974 |
| Original claim audits | 1,949 |
| Omission candidates | 25 |
| Public retrospective evidence examples | 10 |

January is catalog-only; the 7–20 December pilot was reviewed separately. GPT did not exhaustively independently audit April–November. Missing original URLs and title/snippet-level evidence limit the verification of some private archive claims.

The public examples are **retrospective reconstructions**, not the original brief text or a complete point-in-time market database. Each references an official source and documents timestamp limitations. Region pins represent editorial tags, not precise event coordinates or monetary flows.

## Technical architecture

```mermaid
flowchart TD
    A[Private historical research archive] --> B[Preservation and research audits]
    C[Official source releases] --> D[Curated public evidence records]
    B --> E[Aggregate publication coverage]
    D --> F[Static Atlas application]
    E --> F
    F --> G[Time Machine and globe]
    F --> H[Narrative River]
    F --> I[Research archive and protocol]
```

The published application is a lightweight static front end. It requires no backend, API keys, live data subscription or authenticated database connection.

```text
Global-Narrative-Atlas/
├── README.md
└── dist/
    ├── index.html       # Application shell
    ├── style.css        # Responsive research-terminal interface
    ├── app.js           # Navigation, filtering and evidence rendering
    ├── globe.js         # Interactive Earth visualization
    ├── earth.jpg        # NASA-derived basemap imagery
    ├── coverage.js      # Aggregate archive coverage
    └── evidence.js      # Curated public source reconstructions
```

## Run locally

Clone the repository and serve the static application:

```bash
git clone https://github.com/Sellina95/Global-Narrative-Atlas.git
cd Global-Narrative-Atlas
python -m http.server 8000 --directory dist
```

Open [http://localhost:8000](http://localhost:8000) in your browser.

## Public data policy

The repository contains the public showcase only. Private report text, internal links, source tokens, audit IDs, proprietary market histories, personal account information and secrets are excluded.

The application is a research prototype — not a real-time market feed, trading system, verified investment signal or investment advice. No NASA endorsement is implied.

## Research direction

The longer-term research agenda is to extend point-in-time source provenance, trace cross-asset transmission hypotheses, distinguish observed market responses from realized flows, and expand comparative narrative research.

These are proposed extensions, not claims about functionality currently available in this repository.

## Acknowledgments and imagery

NASA Scientific Visualization Studio, *Draining the Oceans* (2008), Blue Marble: Next Generation (July 2004), Reto Stöckli/NASA GSFC. [Image source](https://science.nasa.gov/svs/draining-the-oceans/) · [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/). Resized imagery for informational visualization.

---

<div align="center">

**Global Narrative Atlas**

Research the past. Understand the narrative. Preserve the evidence.

[**Explore the Atlas ↗**](https://global-narrative-atlas-showcase.grittyshell4096.chatgpt.site/) · [**Seyeon Kim · LinkedIn ↗**](https://www.linkedin.com/in/seyeon8143)

</div>

