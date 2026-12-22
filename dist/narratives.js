// Public aggregate-only projection. Frozen lexical classification cohort, not event counts.
const researchThemes=[
 ["N01","AI Infrastructure & Financing","Investment, data centres and financing","#53d3c4","◈"],
 ["N02","Energy Security","Energy supply and geopolitical risk","#e7b65e","◉"],
 ["N03","Global Monetary Policy","Central banks, inflation and interest rates","#82aaff","▥"],
 ["N04","Semiconductor Geopolitics","Chip competition and export controls","#bba0ed","▦"],
 ["N05","Global Trade & Fragmentation","Tariffs, trade and supply-chain policy","#e58b85","◎"],
 ["N06","Sovereign Debt & Fiscal Risk","Public debt and funding conditions","#df9564","▤"],
 ["N07","Global Capital Flows","FX, positioning and cross-border capital","#69b8d5","⇄"],
 ["N08","Credit & Financial Stability","Credit risk and refinancing","#d6a1b5","◇"]
].map(([id,title,description,color,icon])=>({id,title,description,color,icon}));
const cohortReports=[21,28,30,41,55,30,30,31,30,31,30,19];
const cohortCounts=[
 [6,3,19,0,17,6,21,6],[5,6,23,0,21,11,27,5],
 [6,24,29,2,10,5,23,14],[11,14,31,6,28,14,36,15],
 [42,49,39,31,29,40,47,30],[30,15,15,4,7,29,29,4],
 [27,19,28,8,18,22,30,1],[30,27,27,5,25,15,29,16],
 [23,29,27,4,14,15,21,17],[30,30,25,3,12,26,26,28],
 [27,24,21,0,10,9,30,25],[17,11,18,5,8,5,19,19]
];
const evidenceEditorial=[
 [["N02"],"IEA","Emergency reserves can cushion a supply disruption, but pledged volumes and actual delivery differ."],
 [["N03"],"Federal Reserve","Policy rates influence borrowing costs and are a reference point for global financial conditions."],
 [["N03"],"Bureau of Labor Statistics","The labour-market release helps researchers assess the employment side of monetary policy."],
 [["N03"],"Federal Reserve","A leadership transition matters to policy communication, but does not itself establish a policy change."],
 [["N02","N03"],"European Central Bank","Energy-related price pressure can complicate a central bank’s inflation and growth trade-off."],
 [["N03"],"Bureau of Labor Statistics","Changes in hiring and unemployment provide evidence about labour demand."],
 [["N02","N03"],"European Central Bank","Successive decisions allow comparison of the policy response to changing inflation risks."],
 [["N03"],"Bureau of Labor Statistics","Inflation releases inform assessments of real purchasing power and the outlook for policy."],
 [[], "Bank of Korea","Initial GDP estimates provide a baseline for evaluating activity before later revisions."],
 [["N01"],"SEC / Micron","A company disclosure provides a concrete observation for research on AI infrastructure demand, not an industry-wide outcome."]
];
officialEvidence.forEach((r,i)=>{[r.themes,r.publisher,r.why]=evidenceEditorial[i]});
const themeLabel=id=>researchThemes.find(t=>t.id===id)?.title||"Unclassified";

// Public-safe pilot projection. No private observations, audit IDs, or report bodies.
// Dates are brief dates; source dates are separate. Relation is to the named proposition.
const narrativeResearch={
 N01:{
  scope:"Selected observations from Jan 11–Dec 19, 2026 · retrospective archive analysis",
  conclusion:"Financing concerns appeared early and coexisted with strong AI demand. The archive's emphasis later shifted toward who bears financing risk and whether funding conditions are tightening.",
  frames:[
   ["demand","Demand supports investment"],
   ["returns","Investment returns remain uncertain"],
   ["funding","External funding matters"],
   ["risk","Financing risk is spreading"],
   ["physical","Physical constraints impede execution"],
   ["macro","AI investment affects wider financial conditions"]
  ],
  shifts:[
   {start:"2026-08-11",end:"2026-08-21",title:"Who bears the risk?",summary:"Briefs increasingly discussed guarantees, off-balance-sheet structures and debt maturities rather than funding volume alone.",limit:"Source access is incomplete; the August reporting-format change may contribute to this shift. A candidate in the archive, not a confirmed market turning point."},
   {start:"2026-10-12",end:"2026-10-16",title:"Funding conditions under scrutiny",summary:"Briefs described weaker issuance and credit-price pressure alongside concerns about concentrated funding exposure.",limit:"The issuance and bond-price claims were not independently verified here. Lower issuance need not mean lower investment. A candidate in the archive."}
  ],
  stages:[
 {id:"early",period:"JAN – FEB",title:"Early questions about returns",summary:"The briefs already raised questions about investment returns and external financing.",ids:["ai-1","ai-2","ai-3"]},
 {id:"june",period:"JUN",title:"Financing under scrutiny",summary:"International debt issuance received attention; other drivers of yields remained important.",ids:["ai-4","ai-5"]},
 {id:"august",period:"11–21 AUG",title:"Who bears the risk?",summary:"Briefs increasingly discussed guarantees, off-balance-sheet structures and debt maturities rather than funding volume alone.",limit:"Source access is incomplete; the August reporting-format change may contribute to this shift. A candidate in the archive, not a confirmed market turning point.",ids:["ai-7","ai-8","ai-9","ai-10","ai-11"]},
 {id:"october",period:"12–16 OCT",title:"Funding conditions under scrutiny",summary:"Briefs described weaker issuance and credit-price pressure alongside concerns about concentrated funding exposure.",limit:"The issuance and bond-price claims were not independently verified here. Lower issuance need not mean lower investment. A candidate in the archive.",ids:["ai-13","ai-14","ai-15","ai-16"]}
 ],
  observations:[
   ["2026-01-22","returns","support","Return questions already present","The brief discussed whether AI spending could generate adequate returns.","Archive only","No citation recovered; establishes an editorial question, not a market finding.","",""],
   ["2026-01-28","funding","support","Financing risks already discussed","The brief raised funding, electricity and interest-rate constraints.","Archive only","Original source URL not recovered; no claim about actual funding volumes.","",""],
   ["2026-02-28","funding","support","Chip-backed loans","A reported FT article concerned lending secured against chips.","Headline match","Headline matched in review; article body was paywalled.","https://www.ft.com/content/3ea1c95d-468e-4cc6-a221-492243e48a5b","Feb 27 · stored metadata; exact release time not verified"],
   ["2026-06-03","funding","support","International debt issuance","Reuters described large technology companies diversifying borrowing across currency markets to support AI infrastructure investment.","Article checked","Reporting corroborates the funding topic; does not establish market-wide causal effects.","https://www.reuters.com/business/finance/ai-debt-sales-reshape-global-corporate-bond-markets-2026-06-01/","Jun 1"],
   ["2026-06-08","macro","mixed","Other yield drivers remain important","The brief qualified the AI crowding-out hypothesis by noting fiscal policy and inflation as major drivers.","Archive only","No source recovered; causal impact remains unresolved.","",""],
   ["2026-07-30","returns","mixed","Meta narrows planned spending range","Meta raised the lower end of its 2026 capex outlook to $130bn; the $145bn upper end was unchanged.","Official release checked","Company guidance, not realised spending. Neither statement alone resolves return on investment.","https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Second-Quarter-2026-Results/","Jul 29"],
   ["2026-08-11","risk","support","Hidden leverage becomes a focus","The brief raised concerns about financing structures and hidden leverage.","Archive only","No original URL recovered. Risk transfer was discussed, not established as an outcome.","",""],
   ["2026-08-16","risk","mixed","Guarantee-plan scrutiny","The brief reported a reduction in a proposed guarantee arrangement.","Archive only","Original article has not been independently checked here. Plans are not executed guarantees.","",""],
   ["2026-08-28","demand","support","NVIDIA reports strong sales","NVIDIA reported quarterly revenue of $96.2bn and data-centre revenue growth of 117% year on year.","Official release checked","One supplier's reported performance; does not establish industry-wide demand or investor returns.","https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-second-quarter-fiscal-2027","Aug 26"],
   ["2026-08-28","funding","mixed","Financing platform remains a target","NVIDIA announced partnerships intended to mobilise more than $500bn of third-party capital over time, subject to definitive agreements.","Official release checked","Proposed financing target, not funds raised or committed.","https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-second-quarter-fiscal-2027","Aug 26"],
   ["2026-08-30","risk","challenge","Issuer disputes circular-finance concerns","The brief recorded NVIDIA's rebuttal of circular-financing criticism.","Archive only","An interested party's reported position, not independent evidence that the risk is absent.","",""],
   ["2026-09-14","physical","support","Grid and permitting constraints","The brief described Texas grid-connection constraints as an execution risk.","Archive only","Original URL not recovered. Actual project delays are not established.","",""],
   ["2026-10-01","risk","support","Bank of England highlights debt exposure","The September FPC record cited a Morgan Stanley estimate of around $450bn in global AI-related debt issuance by early September.","Official release checked","Private estimate cited by a central bank, not an official measured aggregate. No realised losses established.","https://www.bankofengland.co.uk/-/media/boe/files/financial-policy-committee-record/2026/fpc-summary-and-record-september-2026.pdf","Sep 30"],
   ["2026-10-01","risk","mixed","Core markets remained resilient","The same FPC record noted that July AI equity losses had not spread to core markets.","Official release checked","Counterpoint to realised broad spillover; does not disprove broader exposure or future contagion.","https://www.bankofengland.co.uk/-/media/boe/files/financial-policy-committee-record/2026/fpc-summary-and-record-september-2026.pdf","Sep 30"],
   ["2026-10-12","funding","support","Reported issuance slowdown","The brief reported lower AI debt issuance than in June.","Archive report","Secondary-source comparison was reported by the independent researcher; original article and definitions not directly verified here. No investment-volume inference.","",""],
   ["2026-10-21","risk","challenge","Credit-stress interpretation disputed","The brief recorded an analyst view that CoreWeave bond stress was overstated.","Archive only","Original URL not recovered; an analyst view is not proof against credit risk.","",""],
   ["2026-12-14","funding","mixed","Financing pressure and continued spending","The brief described smaller data-centre firms scaling back while larger technology firms maintained spending plans.","Archive only","Source URL not recovered; plans and actual expenditure are distinct.","",""]
  ].map((a,i)=>({id:"ai-"+(i+1),date:a[0],frame:a[1],relation:a[2],title:a[3],note:a[4],status:a[5],limit:a[6],url:a[7],sourceDate:a[8]}))
 }
};

// Curated NR-02–08 release candidate; original briefs and independently checked sources remain distinct.
Object.assign(narrativeResearch, {
  "N02": {
    "scope": "Selected brief observations · Jan 11–Dec 19, 2026 · retrospective archive analysis · limited coverage",
    "conclusion": "The archive moved from oil-price uncertainty to supply resilience, emergency stocks and fuel-specific bottlenecks. Recovery in crude supply did not establish that refined-fuel risks had ended.",
    "frames": [
      [
        "supply",
        "Physical supply constraints matter"
      ],
      [
        "buffers",
        "Buffers and alternative supply ease disruption"
      ],
      [
        "fuel",
        "Refined fuels amplify economic exposure"
      ],
      [
        "price",
        "Price effects remain uncertain"
      ]
    ],
    "stages": [
      {
        "id": "n02-stage-1",
        "period": "JAN – FEB",
        "title": "Surplus versus risk premium",
        "summary": "Early briefs weighed excess supply against geopolitical uncertainty.",
        "ids": [
          "n02-1",
          "n02-2"
        ]
      },
      {
        "id": "n02-stage-2",
        "period": "02–13 MAR",
        "title": "Physical disruption and emergency stocks",
        "summary": "Supply security and inflation concerns appeared together; the IEA agreed on emergency stock availability.",
        "ids": [
          "n02-4",
          "n02-7"
        ],
        "limit": "Archive turning-point candidate; policy action is corroborated, but the relative timing of competing narratives is not established."
      },
      {
        "id": "n02-stage-3",
        "period": "MAY – JUN",
        "title": "Resilience and hopes of normalisation",
        "summary": "Briefs discussed resilience and expectations of reopening, not a completed recovery.",
        "ids": [
          "n02-12",
          "n02-15"
        ]
      },
      {
        "id": "n02-stage-4",
        "period": "AUG – SEP",
        "title": "Refining and transport risks",
        "summary": "Attention widened to corporate fuel costs and alternative routes.",
        "ids": [
          "n02-25",
          "n02-39"
        ]
      },
      {
        "id": "n02-stage-5",
        "period": "30 SEP – 15 OCT",
        "title": "Crude recovery versus diesel tightness",
        "summary": "Later evidence distinguished crude exports from persistent refined-fuel constraints.",
        "ids": [
          "n02-39",
          "n02-42",
          "n02-48"
        ],
        "limit": "Candidate shift in the archive; crude and diesel are different markets and the IEA assessment is a forecast."
      }
    ],
    "observations": [
      {
        "id": "n02-1",
        "date": "2026-01-20",
        "frame": "price",
        "relation": "mixed",
        "title": "Surplus and uncertainty",
        "note": "The January brief discussed excess supply alongside geopolitical risk.",
        "status": "Archive only · citation not independently checked",
        "limit": "No oil-price series was reproduced. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.reuters.com/business/energy/oil-prices-steady-ebbing-iranian-protests-lower-chance-us-attack-2026-01-19/",
        "sourceDate": "Reuters · 2026-01-19 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n02-2",
        "date": "2026-02-03",
        "frame": "price",
        "relation": "mixed",
        "title": "Reopening optimism",
        "note": "The brief attributed lower oil prices to optimism over talks.",
        "status": "Archive only · citation not independently checked",
        "limit": "An attributed explanation, not a causal test. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.wsj.com/livecoverage/stock-market-today-dow-sp-500-nasdaq-02-02-2026/card/oil-prices-drop-after-trump-says-iran-is-in-serious-talks-with-u-s--1StrG3d7kqCtGJE930Rn",
        "sourceDate": "WSJ · Date unavailable · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n02-4",
        "date": "2026-03-06",
        "frame": "fuel",
        "relation": "support",
        "title": "European gas risk",
        "note": "The brief discussed low gas inventories and competition for LNG cargoes.",
        "status": "Archive only · citation not independently checked",
        "limit": "The reported price movement was not independently checked. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.ft.com/content/d48f6a08-0b7d-4a01-a84f-b0fbecf03915",
        "sourceDate": "Financial Times · 2026-03-05 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n02-7",
        "date": "2026-03-12",
        "frame": "buffers",
        "relation": "support",
        "title": "Emergency reserves",
        "note": "IEA members agreed to make 400 million barrels of emergency reserves available.",
        "status": "Official source checked",
        "limit": "Agreement does not establish the release schedule or market impact.",
        "url": "https://www.iea.org/news/iea-member-countries-to-carry-out-largest-ever-oil-stock-release-amid-market-disruptions-from-middle-east-conflict",
        "sourceDate": "IEA · 2026-03-11",
        "sourceLabel": "Read cross-check source ↗"
      },
      {
        "id": "n02-12",
        "date": "2026-05-01",
        "frame": "price",
        "relation": "mixed",
        "title": "Equity resilience hypothesis",
        "note": "The brief argued that lower oil intensity and other structural changes might make equities more resilient.",
        "status": "Archive only · citation not independently checked",
        "limit": "This is a hypothesis, not an estimated effect. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.reuters.com/markets/commodities/why-100-oil-is-no-longer-spooking-equity-markets-2026-04-30/",
        "sourceDate": "Reuters · 2026-04-30 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n02-15",
        "date": "2026-06-16",
        "frame": "buffers",
        "relation": "mixed",
        "title": "Expected reopening",
        "note": "The brief described expectations of reopening and lower risk premiums.",
        "status": "Archive only · citation not independently checked",
        "limit": "Expected reopening does not establish actual flows. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.wsj.com/finance/jgb-futures-rise-amid-easing-inflation-concerns-91a788ca",
        "sourceDate": "WSJ · 2026-06-16 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n02-25",
        "date": "2026-08-19",
        "frame": "fuel",
        "relation": "support",
        "title": "Diesel costs",
        "note": "The brief highlighted possible transport, agriculture and manufacturing cost pressure from diesel.",
        "status": "Archive only · citation not independently checked",
        "limit": "Sector cost effects were not quantified. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.ft.com/content/8a5cd515-191d-42f9-9b0c-1b817a1bc044?syn-25a6b1a6=1",
        "sourceDate": "Financial Times · 2026-08-19 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n02-39",
        "date": "2026-09-30",
        "frame": "supply",
        "relation": "challenge",
        "title": "Crude exports recovering",
        "note": "The brief described recovery of Gulf oil shipments; the IEA later reported that September exports exceeded three-quarters of pre-conflict levels.",
        "status": "Official source checked",
        "limit": "Retrospective corroboration published after this brief; not information newly available on September 30.",
        "url": "https://www.iea.org/reports/oil-market-report-october-2026",
        "sourceDate": "IEA · 2026-10-14 (after brief)",
        "sourceLabel": "Read cross-check source ↗"
      },
      {
        "id": "n02-42",
        "date": "2026-10-15",
        "frame": "fuel",
        "relation": "support",
        "title": "Persistent diesel tightness",
        "note": "The IEA expected gasoil supply to remain tight into 2027.",
        "status": "Official source checked",
        "limit": "Forward-looking assessment; no realised 2027 result. Official corroboration, not recovered original Reuters URL.",
        "url": "https://www.iea.org/reports/oil-market-report-october-2026",
        "sourceDate": "IEA · 2026-10-14",
        "sourceLabel": "Read cross-check source ↗"
      },
      {
        "id": "n02-48",
        "date": "2026-11-07",
        "frame": "supply",
        "relation": "challenge",
        "title": "Possible crude surplus",
        "note": "The brief discussed recovering exports and restrained demand as signs of surplus.",
        "status": "Archive only · citation not independently checked",
        "limit": "This does not imply all fuel shortages have ended. The archived wording was checked, not the article body.",
        "url": "https://www.reuters.com/business/energy/high-oil-prices-curb-demand-fresh-signs-glut-appear-2026-11-06/",
        "sourceDate": "Reuters · 2026-11-06 (brief body caption) · stored source metadata; publication time unverified",
        "sourceLabel": "Open reported citation ↗"
      }
    ]
  },
  "N03": {
    "scope": "Selected brief observations · Jan 11–Dec 19, 2026 · retrospective archive analysis · limited coverage",
    "conclusion": "Early discussions of rate cuts and central-bank independence gave way to questions about inflation and possible hikes. Actual decisions and conflicting data show that tightening did not follow a uniform global path.",
    "frames": [
      [
        "cuts",
        "Rate-cut expectations are under pressure"
      ],
      [
        "hikes",
        "Policy tightening is broadening"
      ],
      [
        "independence",
        "Central-bank independence matters"
      ],
      [
        "divergence",
        "Policy paths diverge"
      ]
    ],
    "stages": [
      {
        "id": "n03-stage-1",
        "period": "JAN – FEB",
        "title": "Cuts and policy independence",
        "summary": "The briefs weighed prospective easing against institutional risk.",
        "ids": [
          "n03-1",
          "n03-4"
        ]
      },
      {
        "id": "n03-stage-2",
        "period": "MAR – MAY",
        "title": "Inflation changes expectations",
        "summary": "March reporting described a repricing of expected rate cuts.",
        "ids": [
          "n03-8"
        ]
      },
      {
        "id": "n03-stage-3",
        "period": "JUN – AUG",
        "title": "Hike debate and conflicting data",
        "summary": "The possibility of another Fed hike entered discussion; softer inflation challenged it.",
        "ids": [
          "n03-15",
          "n03-24"
        ]
      },
      {
        "id": "n03-stage-4",
        "period": "11–19 SEP",
        "title": "Hikes become observable decisions",
        "summary": "The Fed and BOJ decisions corroborate tightening, not its first appearance worldwide.",
        "ids": [
          "n03-31",
          "n03-33"
        ],
        "limit": "Candidate broadening of tightening. The ECB had already raised its rates in June; this is not a worldwide start date.",
        "contextSources": [
          {
            "title": "ECB June 11 decision — retrospective context, not a recovered brief",
            "url": "https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp260611~4d41bd5e83.en.html"
          }
        ]
      },
      {
        "id": "n03-stage-5",
        "period": "OCT – DEC",
        "title": "Different speeds of tightening",
        "summary": "Holding and hiking remained distinct choices.",
        "ids": [
          "n03-38",
          "n03-45"
        ]
      }
    ],
    "observations": [
      {
        "id": "n03-1",
        "date": "2026-01-13",
        "frame": "independence",
        "relation": "support",
        "title": "Institutional independence",
        "note": "The brief discussed concerns about Fed independence amid a probe into its chair.",
        "status": "Archive only · citation not independently checked",
        "limit": "Reported interpretation, not proof of influence on decisions. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.reuters.com/business/finance/global-markets-global-markets-2026-01-12/",
        "sourceDate": "Reuters · 2026-01-12 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n03-4",
        "date": "2026-02-07",
        "frame": "cuts",
        "relation": "challenge",
        "title": "Rate-cut debate persists",
        "note": "The brief described a close Bank of England hold and expectations of future cuts.",
        "status": "Archive only · citation not independently checked",
        "limit": "Market probabilities were not reproduced. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.ft.com/content/585c185b-1036-4c3e-a3d0-da2ced5456dd",
        "sourceDate": "Financial Times · 2026-02-05 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n03-8",
        "date": "2026-03-10",
        "frame": "cuts",
        "relation": "support",
        "title": "Cuts repriced",
        "note": "The brief reported that energy-related inflation fears reduced expected cuts.",
        "status": "Archive only · citation not independently checked",
        "limit": "No futures data or causal test was reproduced. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.ft.com/content/4e9160b1-62ae-41f8-b73e-7727ad018032",
        "sourceDate": "Financial Times · 2026-03-10 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n03-15",
        "date": "2026-06-05",
        "frame": "hikes",
        "relation": "support",
        "title": "Possibility of a Fed hike",
        "note": "The June brief discussed whether the next move could be an increase.",
        "status": "Archive only · citation not independently checked",
        "limit": "A market discussion, not a decision. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.reuters.com/commentary/reuters-open-interest/first-goes-fed-dot-then-guidance-then-hike-2026-06-04/",
        "sourceDate": "Reuters · 2026-06-04 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n03-24",
        "date": "2026-08-13",
        "frame": "hikes",
        "relation": "challenge",
        "title": "Softer inflation changes expectations",
        "note": "The brief described lower US inflation and reduced hike expectations.",
        "status": "Archive only · citation not independently checked",
        "limit": "Market-implied odds were not independently reproduced. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.wsj.com/finance/currencies/asian-currencies-consolidate-ahead-of-u-s-cpi-data-56cca36d",
        "sourceDate": "WSJ · 2026-08-13 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n03-31",
        "date": "2026-09-17",
        "frame": "hikes",
        "relation": "support",
        "title": "Federal Reserve raises rates",
        "note": "The Fed raised its target range to 3.75–4.00%.",
        "status": "Official source checked",
        "limit": "The decision is corroborated; equity reactions and cause are not.",
        "url": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260916a.htm",
        "sourceDate": "Federal Reserve · 2026-09-16",
        "sourceLabel": "Read cross-check source ↗"
      },
      {
        "id": "n03-33",
        "date": "2026-09-19",
        "frame": "hikes",
        "relation": "support",
        "title": "Bank of Japan raises rate",
        "note": "The BOJ targeted an overnight rate around 1.25%.",
        "status": "Official source checked",
        "limit": "The policy decision is corroborated; the yen response is not.",
        "url": "https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k260918a.pdf",
        "sourceDate": "Bank of Japan · 2026-09-18",
        "sourceLabel": "Read cross-check source ↗"
      },
      {
        "id": "n03-38",
        "date": "2026-10-29",
        "frame": "divergence",
        "relation": "support",
        "title": "Fed holds after September",
        "note": "The brief described a hold with two members favouring a hike.",
        "status": "Official source checked",
        "limit": "The official decision corroborates the hold and dissent.",
        "url": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm",
        "sourceDate": "Federal Reserve · 2026-10-28",
        "sourceLabel": "Read cross-check source ↗"
      },
      {
        "id": "n03-45",
        "date": "2026-12-19",
        "frame": "hikes",
        "relation": "support",
        "title": "Japanese tightening continues",
        "note": "The brief reported another BOJ increase; the official release confirms a 1.5% target.",
        "status": "Official source checked",
        "limit": "Does not establish the direction of currency moves.",
        "url": "https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k261218b.pdf",
        "sourceDate": "Bank of Japan · 2026-12-18",
        "sourceLabel": "Read cross-check source ↗"
      }
    ]
  },
  "N04": {
    "scope": "Selected brief observations · Jan 11–Dec 19, 2026 · retrospective archive analysis · limited coverage",
    "conclusion": "Selected reporting frames semiconductor security around raw inputs, production concentration, ownership and market access. Evidence is thin, particularly in spring; it does not establish a continuous escalation of controls.",
    "frames": [
      [
        "inputs",
        "Critical inputs constrain supply chains"
      ],
      [
        "concentration",
        "Production concentration is strategically important"
      ],
      [
        "controls",
        "Access and ownership restrictions widen"
      ],
      [
        "capability",
        "Chinese chip capability is uniformly constrained"
      ]
    ],
    "stages": [
      {
        "id": "n04-stage-1",
        "period": "JAN – APR",
        "title": "Critical inputs under scrutiny",
        "summary": "The archive reported critical mineral and industrial input risks. Uncited tightening claims are excluded.",
        "ids": [
          "n04-1",
          "n04-5"
        ],
        "contextSources": [
          {
            "title": "January 14 US semiconductor tariff proclamation — retrospective context",
            "url": "https://www.whitehouse.gov/presidential-actions/2026/01/adjusting-imports-of-semiconductors-semiconductor-manufacturing-equipment-and-their-derivative-products-into-the-united-states/"
          }
        ]
      },
      {
        "id": "n04-stage-2",
        "period": "MAY – JUN",
        "title": "Asian production and investment oversight",
        "summary": "Selected briefs raised concentration in Korea and Taiwan and Chinese oversight of capital.",
        "ids": [
          "n04-12",
          "n04-17"
        ]
      },
      {
        "id": "n04-stage-3",
        "period": "JUL – AUG",
        "title": "Ownership and domestic capability",
        "summary": "Ownership-based access questions and Chinese memory capability appeared together.",
        "ids": [
          "n04-20",
          "n04-26"
        ]
      },
      {
        "id": "n04-stage-4",
        "period": "SEP – DEC",
        "title": "Negotiation alongside restrictions",
        "summary": "Selected reports linked trade bargaining and technology access; corporate commentary identifies demand risks.",
        "ids": [
          "n04-28",
          "n04-38"
        ]
      }
    ],
    "observations": [
      {
        "id": "n04-1",
        "date": "2026-01-12",
        "frame": "inputs",
        "relation": "support",
        "title": "Rare-earth supply discussion",
        "note": "The brief described G7 discussion of supply alternatives and price floors.",
        "status": "Archive only · citation not independently checked",
        "limit": "Discussion is not a binding policy. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.reuters.com/world/china/g7-finance-ministers-meet-washington-discuss-rare-earths-three-sources-say-2026-01-06/",
        "sourceDate": "Reuters · 2026-01-06 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n04-5",
        "date": "2026-03-12",
        "frame": "inputs",
        "relation": "support",
        "title": "Industrial-material vulnerability",
        "note": "The brief discussed sulphur supply as a concern for multiple industries including semiconductors.",
        "status": "Archive only · citation not independently checked",
        "limit": "No semiconductor output loss was confirmed. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.ft.com/content/dd2498cc-d221-4645-9fae-34d1d832c15d",
        "sourceDate": "Financial Times · 2026-03-11 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n04-12",
        "date": "2026-05-20",
        "frame": "concentration",
        "relation": "support",
        "title": "Korea and Taiwan in AI supply",
        "note": "The brief highlighted memory and foundry production in Korea and Taiwan.",
        "status": "Archive only · citation not independently checked",
        "limit": "No strategic market-share estimate was reproduced. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.reuters.com/world/asia-pacific/ai-boom-puts-sk-hynix-cusp-1-trillion-market-value-2026-05-14/",
        "sourceDate": "Reuters · 2026-05-14 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n04-17",
        "date": "2026-06-12",
        "frame": "controls",
        "relation": "support",
        "title": "Technology investment oversight",
        "note": "The brief discussed Chinese oversight of technology-related capital.",
        "status": "Archive only · citation not independently checked",
        "limit": "Specific restrictions and their effective dates were not independently established. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.wsj.com/economy/china-steps-up-restrictions-over-outbound-investments-d79f2a99",
        "sourceDate": "WSJ · 2026-06-01 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n04-20",
        "date": "2026-07-23",
        "frame": "controls",
        "relation": "support",
        "title": "Ownership-based access proposal",
        "note": "The brief discussed a US Senate committee measure concerning corporate ownership.",
        "status": "Archive only · citation not independently checked",
        "limit": "A bill is not enacted law; the exact legal scope was not independently checked. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.ft.com/china",
        "sourceDate": "Financial Times · Date unavailable · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n04-26",
        "date": "2026-08-30",
        "frame": "capability",
        "relation": "challenge",
        "title": "Chinese memory capability",
        "note": "The brief cited Chinese memory-company revenue growth as a counterpoint to a simple containment narrative.",
        "status": "Archive only · citation not independently checked",
        "limit": "Company performance alone cannot establish the effect of controls. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.wsj.com/tech/chip-maker-cxmts-revenue-surges-on-ai-driven-memory-shortage-5f808e03",
        "sourceDate": "WSJ · 2026-08-28 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n04-28",
        "date": "2026-09-21",
        "frame": "controls",
        "relation": "mixed",
        "title": "Joint bargaining topics",
        "note": "The brief discussed AI, tariffs and critical minerals in negotiations.",
        "status": "Archive only · citation not independently checked",
        "limit": "Discussion does not establish an agreement. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.reuters.com/business/finance/us-treasurys-bessent-chinas-he-launch-talks-ai-trade-critical-minerals-2026-09-20/",
        "sourceDate": "Reuters · 2026-09-20 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n04-38",
        "date": "2026-12-19",
        "frame": "controls",
        "relation": "support",
        "title": "Micron demand risks",
        "note": "Micron identified export licensing, data-centre constraints and weak consumer demand as factors affecting demand expectations.",
        "status": "Official source checked",
        "limit": "Company-reported outlook, not industry-wide realised effects.",
        "url": "https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf",
        "sourceDate": "Micron prepared remarks · 2026-12-17",
        "sourceLabel": "Read cross-check source ↗"
      }
    ]
  },
  "N05": {
    "scope": "Selected brief observations · Jan 11–Dec 19, 2026 · retrospective archive analysis · limited coverage",
    "conclusion": "Selected briefs show changing trade-policy instruments and legal disputes alongside reports of continued goods trade. The evidence does not establish a steady decline in globalisation or a sustained annual trend.",
    "frames": [
      [
        "policy",
        "Tariff policy changes legal instruments"
      ],
      [
        "diversify",
        "Supply-chain diversification is a policy priority"
      ],
      [
        "trade",
        "Trade volume declines under fragmentation"
      ]
    ],
    "stages": [
      {
        "id": "n05-stage-1",
        "period": "JAN – FEB",
        "title": "Tariffs meet legal limits",
        "summary": "The tariff debate included alternative views of globalisation and a court ruling on legal authority.",
        "ids": [
          "n05-2",
          "n05-7"
        ]
      },
      {
        "id": "n05-stage-2",
        "period": "MAY – JUN",
        "title": "Refunds and diversification",
        "summary": "The briefs discussed refunds and alternative suppliers; the weakly sourced March–April interval is omitted.",
        "ids": [
          "n05-13",
          "n05-15"
        ]
      },
      {
        "id": "n05-stage-3",
        "period": "21–25 JUL",
        "title": "Rebuilding tariff authority",
        "summary": "Section 301 action was confirmed while the briefs also reported trade resilience.",
        "ids": [
          "n05-20",
          "n05-21"
        ],
        "limit": "Candidate legal-instrument shift; the effect on realised trade volumes cannot be inferred from the announcement."
      },
      {
        "id": "n05-stage-4",
        "period": "AUG – NOV",
        "title": "Trade resilience and bilateral uncertainty",
        "summary": "The archive continued to report trade growth and changing tariff arrangements.",
        "ids": [
          "n05-29",
          "n05-33",
          "n05-35"
        ]
      }
    ],
    "observations": [
      {
        "id": "n05-2",
        "date": "2026-01-16",
        "frame": "trade",
        "relation": "challenge",
        "title": "Reconfiguration rather than collapse",
        "note": "The brief presented an interpretation of trade-network reconfiguration rather than wholesale retreat.",
        "status": "Archive only · citation not independently checked",
        "limit": "Editorial interpretation; no volume estimate was verified. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.hellenicshippingnews.com/reglobalization-rewiring-the-world-economy-for-a-new-era-of-growth/",
        "sourceDate": "hellenicshippingnews.com · Date unavailable · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n05-7",
        "date": "2026-02-25",
        "frame": "policy",
        "relation": "support",
        "title": "IEEPA tariff authority rejected",
        "note": "The US Supreme Court ruled that IEEPA did not authorise presidential tariffs.",
        "status": "Official source checked",
        "limit": "The decision does not eliminate other statutory tariff authorities.",
        "url": "https://www.supremecourt.gov/opinions/25pdf/24-1287_4gcj.pdf",
        "sourceDate": "US Supreme Court · 2026-02-20",
        "sourceLabel": "Read cross-check source ↗"
      },
      {
        "id": "n05-13",
        "date": "2026-05-12",
        "frame": "policy",
        "relation": "mixed",
        "title": "Potential tariff refunds",
        "note": "The brief discussed the prospect of refunds following the ruling.",
        "status": "Archive only · citation not independently checked",
        "limit": "Potential refunds are not actual payments. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.reuters.com/legal/transactional/first-refunds-trump-tariffs-start-early-may-12-customs-agency-says-2026-05-04/",
        "sourceDate": "Reuters · 2026-05-05 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n05-15",
        "date": "2026-06-07",
        "frame": "diversify",
        "relation": "support",
        "title": "Single-supplier dependence",
        "note": "The brief discussed possible EU rules encouraging diversification.",
        "status": "Archive only · citation not independently checked",
        "limit": "Proposal, not established implementation. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.reuters.com/world/china/eu-weighs-rules-cut-reliance-china-through-broader-supply-chains-2026-06-05/",
        "sourceDate": "Reuters · 2026-06-06 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n05-20",
        "date": "2026-07-25",
        "frame": "policy",
        "relation": "support",
        "title": "Section 301 action",
        "note": "USTR announced tariff action covering 60 economies following forced-labour investigations.",
        "status": "Official source checked",
        "limit": "Announcement and scope corroborated; implementation and trade effects are separate.",
        "url": "https://www.ustr.gov/about/policy-offices/press-office/press-releases/2026/july/ustr-takes-action-forced-labor-section-301-investigations",
        "sourceDate": "USTR · 2026-07-23",
        "sourceLabel": "Read cross-check source ↗"
      },
      {
        "id": "n05-21",
        "date": "2026-07-25",
        "frame": "trade",
        "relation": "challenge",
        "title": "Reported May trade growth",
        "note": "The brief reported that world goods trade increased in May.",
        "status": "Archive only · citation not independently checked",
        "limit": "Original volume series not independently reproduced. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.wsj.com/economy/trade/global-goods-trade-rose-again-in-may-but-new-tariffs-loom-7a8a4f91",
        "sourceDate": "WSJ · 2026-07-24 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n05-29",
        "date": "2026-08-27",
        "frame": "trade",
        "relation": "challenge",
        "title": "Reported June trade growth",
        "note": "The brief reported continued goods-trade growth and linked it to AI-related investment.",
        "status": "Archive only · citation not independently checked",
        "limit": "No quantitative attribution was established. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.wsj.com/economy/global/world-trade-flows-continue-recovery-in-june-88e06ec5",
        "sourceDate": "WSJ · 2026-08-25 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n05-33",
        "date": "2026-09-04",
        "frame": "trade",
        "relation": "challenge",
        "title": "Trade composition versus volume",
        "note": "The brief discussed changing trade composition rather than a collapse.",
        "status": "Archive only · citation not independently checked",
        "limit": "An attributed interpretation; no independent annual trade-volume calculation. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.ft.com/content/1a4e9dc2-bd0b-40d7-bf56-c113def697c2",
        "sourceDate": "Financial Times · 2026-09-03 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n05-35",
        "date": "2026-11-10",
        "frame": "policy",
        "relation": "mixed",
        "title": "Tariff pause extension",
        "note": "The brief reported an extension of a Chinese tariff suspension.",
        "status": "Archive only · citation not independently checked",
        "limit": "Exact implementation and scope not independently checked. The archived wording was checked, not the article body.",
        "url": "https://www.yna.co.kr/view/AKR20261109087300083",
        "sourceDate": "Yonhap News Agency · 2026-11-09 13:41 KS · stored source metadata; publication time unverified",
        "sourceLabel": "Open reported citation ↗"
      }
    ]
  },
  "N06": {
    "scope": "Selected brief observations · Jan 11–Dec 19, 2026 · retrospective archive analysis · limited coverage",
    "conclusion": "The selected archive moved from inflation-related bond-market commentary toward discussions of long-dated government funding and investor absorption. Competing growth and inflation explanations remain; no fiscal cause or crisis is established.",
    "frames": [
      [
        "fiscal",
        "Public debt is a material source of funding concern"
      ],
      [
        "inflation",
        "Inflation and growth also affect yields"
      ],
      [
        "absorption",
        "Demand for long-dated bonds matters"
      ],
      [
        "crisis",
        "Sovereign market stress is uniform"
      ]
    ],
    "stages": [
      {
        "id": "n06-stage-1",
        "period": "MAR – APR",
        "title": "Inflation as an alternative explanation",
        "summary": "The March brief attributed selling to energy inflation; no reliable January–February observation is selected.",
        "ids": [
          "n06-3"
        ]
      },
      {
        "id": "n06-stage-2",
        "period": "MAY – JUL",
        "title": "Fiscal and growth interpretations compete",
        "summary": "Debt concerns and growth-based interpretations of yields appeared together.",
        "ids": [
          "n06-8",
          "n06-12"
        ]
      },
      {
        "id": "n06-stage-3",
        "period": "14–21 AUG",
        "title": "Long-end cost and absorption",
        "summary": "A long-dated borrowing-cost discussion coincided with a confirmed increase in planned buybacks.",
        "ids": [
          "n06-18",
          "n06-20",
          "n06-22"
        ],
        "limit": "Candidate shift in archive emphasis; liquidity support buybacks do not establish yield control or market impact."
      },
      {
        "id": "n06-stage-4",
        "period": "OCT – DEC",
        "title": "Market functioning and country divergence",
        "summary": "The briefs distinguished orderly market functioning and diverging national yields.",
        "ids": [
          "n06-33",
          "n06-43"
        ]
      }
    ],
    "observations": [
      {
        "id": "n06-3",
        "date": "2026-03-07",
        "frame": "inflation",
        "relation": "support",
        "title": "Inflation-led bond selling",
        "note": "The brief attributed bond selling to energy-driven inflation.",
        "status": "Archive only · citation not independently checked",
        "limit": "Reported attribution, not a measured causal effect. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.ft.com/content/d0b40a4d-9cd8-4904-8c0a-ea14326341b7",
        "sourceDate": "Financial Times · 2026-03-06 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n06-8",
        "date": "2026-05-03",
        "frame": "fiscal",
        "relation": "support",
        "title": "Debt sustainability debate",
        "note": "The brief raised the US debt-to-GDP burden as a strategic concern.",
        "status": "Archive only · citation not independently checked",
        "limit": "Debt measure and ratio not independently reproduced. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.wsj.com/economy/u-s-debt-tops-100-of-gdp-81c013d7",
        "sourceDate": "WSJ · Date unavailable · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n06-12",
        "date": "2026-06-03",
        "frame": "inflation",
        "relation": "support",
        "title": "Growth expectations as a competing driver",
        "note": "The brief discussed higher yields as potentially reflecting stronger productivity and growth.",
        "status": "Archive only · citation not independently checked",
        "limit": "A possible explanation, not an attribution test. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.wsj.com/finance/investing/afraid-of-an-ai-bubble-soaring-bond-yields-can-protect-you-6122a6f2",
        "sourceDate": "WSJ · 2026-05-28 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n06-18",
        "date": "2026-08-14",
        "frame": "absorption",
        "relation": "support",
        "title": "Long-dated auction costs",
        "note": "The brief focused on the cost of long-maturity Treasury borrowing.",
        "status": "Archive only · citation not independently checked",
        "limit": "Auction figures not independently checked. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.ft.com/content/9c9c948f-dc8b-4385-a9b9-4b98dc1eadd9?syn-25a6b1a6=1",
        "sourceDate": "Financial Times · 2026-08-14 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n06-20",
        "date": "2026-08-20",
        "frame": "absorption",
        "relation": "support",
        "title": "Larger liquidity buybacks",
        "note": "Treasury announced long-end liquidity support buybacks of at least $4bn per operation, from $2bn.",
        "status": "Official source checked",
        "limit": "Effective September 9. Liquidity support, not proof of yield targeting or realised effects.",
        "url": "https://home.treasury.gov/news/press-releases/sb0607",
        "sourceDate": "US Treasury · 2026-08-19",
        "sourceLabel": "Read cross-check source ↗"
      },
      {
        "id": "n06-22",
        "date": "2026-08-21",
        "frame": "fiscal",
        "relation": "support",
        "title": "Public-debt burden",
        "note": "The brief highlighted the reported $40tn debt threshold.",
        "status": "Archive only · citation not independently checked",
        "limit": "The Treasury debt series was not independently reproduced. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.wsj.com/economy/u-s-debt-just-topped-40-trillion-how-we-got-here-c1c6c9d2",
        "sourceDate": "WSJ · 2026-08-20 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n06-33",
        "date": "2026-10-02",
        "frame": "crisis",
        "relation": "challenge",
        "title": "Orderly market functioning",
        "note": "The brief attributed an orderly-market assessment to the IMF.",
        "status": "Archive only · citation not independently checked",
        "limit": "The October 1 statement was not independently recovered. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.reuters.com/world/europe/bond-markets-functioning-orderly-manner-imf-says-2026-10-01/",
        "sourceDate": "Reuters · 2026-10-02 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n06-43",
        "date": "2026-10-31",
        "frame": "crisis",
        "relation": "challenge",
        "title": "Country-level yield divergence",
        "note": "The brief described differing October yield moves in France, Germany and the US.",
        "status": "Archive only · citation not independently checked",
        "limit": "No underlying yield series was independently reproduced. The archived wording was checked, not the article body.",
        "url": "https://www.wsj.com/finance/stocks/u-s-treasury-yields-fall-to-multiweek-lows-in-asian-trade-d355dffd",
        "sourceDate": "WSJ · 2026-10-30 (brief body caption) · stored source metadata; publication time unverified",
        "sourceLabel": "Open reported citation ↗"
      }
    ]
  },
  "N07": {
    "scope": "Selected brief observations · Jan 11–Dec 19, 2026 · retrospective archive analysis · limited coverage",
    "conclusion": "The archive contains competing accounts of diversification, currency management and two-way portfolio flows. Intervention and proposals are not equivalent to private flows; the selected evidence does not establish an annual move into or out of US assets.",
    "frames": [
      [
        "differ",
        "Flows vary by asset and geography"
      ],
      [
        "fx",
        "Authorities undertake currency intervention"
      ],
      [
        "plans",
        "Policy or allocation proposals establish realised flows"
      ]
    ],
    "stages": [
      {
        "id": "n07-stage-1",
        "period": "JAN – FEB",
        "title": "Currency ambitions",
        "summary": "Reserve-currency ambitions were discussed, not a realised cross-border allocation.",
        "ids": [
          "n07-5"
        ]
      },
      {
        "id": "n07-stage-2",
        "period": "MAY – JUL",
        "title": "Different asset classes, different flows",
        "summary": "Selected fund-flow reporting distinguished equities and debt. Weakly sourced spring claims are omitted.",
        "ids": [
          "n07-17",
          "n07-19"
        ]
      },
      {
        "id": "n07-stage-3",
        "period": "AUG – SEP",
        "title": "Intervention and allocation proposals",
        "summary": "Official records confirm Japanese intervention and a Norwegian allocation recommendation, not sustained private flows.",
        "ids": [
          "n07-29",
          "n07-32"
        ]
      },
      {
        "id": "n07-stage-4",
        "period": "OCT – DEC",
        "title": "Two-way regional and currency signals",
        "summary": "The briefs described European equity-fund inflows and Korean currency/equity divergence.",
        "ids": [
          "n07-42",
          "n07-47"
        ]
      }
    ],
    "observations": [
      {
        "id": "n07-5",
        "date": "2026-02-02",
        "frame": "plans",
        "relation": "challenge",
        "title": "Reserve-currency ambition",
        "note": "The brief discussed China’s reserve-currency objective.",
        "status": "Archive only · citation not independently checked",
        "limit": "Policy ambition is not actual reserve allocation or capital flow. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.ft.com/content/c948b978-c22b-44b7-ba3d-4798e641e673",
        "sourceDate": "Financial Times · 2026-02-01 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n07-17",
        "date": "2026-05-09",
        "frame": "differ",
        "relation": "support",
        "title": "Fund-flow divergence",
        "note": "The brief reported global equity inflows alongside US fund outflows.",
        "status": "Archive only · citation not independently checked",
        "limit": "No full fund-flow dataset was available. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.reuters.com/world/china/global-markets-flows-graphic-2026-05-08/",
        "sourceDate": "Reuters · 2026-05-08 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n07-19",
        "date": "2026-06-16",
        "frame": "differ",
        "relation": "support",
        "title": "Equities and debt diverge",
        "note": "Reuters reporting described May emerging-market portfolio outflows alongside more resilient debt flows.",
        "status": "Article checked",
        "limit": "Syndicated article corroboration only; not independent IIF data.",
        "url": "https://www.kitco.com/news/off-the-wire/2026-06-10/stocks-weigh-foreign-investors-pull-27-bln-out-emerging-market",
        "sourceDate": "Reuters via Kitco · 2026-06-10",
        "sourceLabel": "Read cross-check source ↗"
      },
      {
        "id": "n07-29",
        "date": "2026-08-29",
        "frame": "fx",
        "relation": "support",
        "title": "Japanese foreign-exchange intervention",
        "note": "Japan’s Ministry of Finance recorded ¥15,399.3bn in intervention during July 30–August 26.",
        "status": "Official source checked",
        "limit": "Official intervention total; no causal currency-return estimate or private flow inference.",
        "url": "https://www.mof.go.jp/english/policy/international_policy/reference/feio/monthly/20260828e.html",
        "sourceDate": "Japan Ministry of Finance · 2026-08-28",
        "sourceLabel": "Read cross-check source ↗"
      },
      {
        "id": "n07-32",
        "date": "2026-09-06",
        "frame": "plans",
        "relation": "challenge",
        "title": "Norwegian allocation recommendation",
        "note": "Norges Bank recommended reducing the government-bond weight in its bond benchmark from 70% to 50%.",
        "status": "Official source checked",
        "limit": "Recommendation, not an executed sale; realised Treasury reduction is not established.",
        "url": "https://www.nbim.no/en/news-and-insights/submissions-to-ministry/2026/the-government-pension-fund-global--analyses-and-assessments-of-the-investment-strategy-for-bonds/",
        "sourceDate": "Norges Bank Investment Management · 2026-09-01",
        "sourceLabel": "Read cross-check source ↗"
      },
      {
        "id": "n07-42",
        "date": "2026-11-14",
        "frame": "differ",
        "relation": "support",
        "title": "European equity fund reporting",
        "note": "The brief reported large European equity-fund inflows within global inflows.",
        "status": "Archive only · citation not independently checked",
        "limit": "Source data and coverage not independently reproduced. The archived wording was checked, not the article body.",
        "url": "https://www.reuters.com/business/finance/global-markets-flows-graphic-2026-11-13/",
        "sourceDate": "Reuters · 2026-11-13 (brief body caption) · stored source metadata; publication time unverified",
        "sourceLabel": "Open reported citation ↗"
      },
      {
        "id": "n07-47",
        "date": "2026-12-19",
        "frame": "differ",
        "relation": "mixed",
        "title": "Currency and equity selling diverge",
        "note": "The brief described won appreciation alongside continuing foreign equity selling.",
        "status": "Archive only · citation not independently checked",
        "limit": "Price and flow are separate; no matched transaction data. The archived wording was checked, not the article body.",
        "url": "https://www.yna.co.kr/view/AKR20261218132100002?section=market-plus%2Fdomestic-stock",
        "sourceDate": "Yonhap News Agency · 2026-12-18 16:06 KS · stored source metadata; publication time unverified",
        "sourceLabel": "Open reported citation ↗"
      }
    ]
  },
  "N08": {
    "scope": "Selected brief observations · Jan 11–Dec 19, 2026 · retrospective archive analysis · limited coverage",
    "conclusion": "The selected archive raised corporate and non-bank credit concerns early, but also reported resilience. Later warnings and redemption restrictions sharpened the discussion of vulnerabilities; a system-wide crisis is not established.",
    "frames": [
      [
        "risk",
        "Leverage and liquidity are financial-stability concerns"
      ],
      [
        "credit",
        "Broad credit stress is established"
      ],
      [
        "rules",
        "Regulatory frameworks are changing"
      ],
      [
        "demand",
        "Private-market demand has collapsed"
      ]
    ],
    "stages": [
      {
        "id": "n08-stage-1",
        "period": "JAN – FEB",
        "title": "Early credit and liquidity questions",
        "summary": "Briefs raised technology-company borrowing and non-bank withdrawal concerns.",
        "ids": [
          "n08-2",
          "n08-3"
        ]
      },
      {
        "id": "n08-stage-2",
        "period": "MAR – JUL",
        "title": "Stress and resilience coexist",
        "summary": "Rate volatility and credit resilience were both discussed; no broad crisis is established.",
        "ids": [
          "n08-5",
          "n08-14"
        ]
      },
      {
        "id": "n08-stage-3",
        "period": "16 AUG – 15 SEP",
        "title": "Leverage and systemic-risk scrutiny",
        "summary": "The FSB warning addressed prospective vulnerabilities while the archive retained counterpoints.",
        "ids": [
          "n08-24",
          "n08-29"
        ],
        "limit": "Candidate change in the type of risk discussed; official warnings are not evidence of realised contagion."
      },
      {
        "id": "n08-stage-4",
        "period": "OCT – DEC",
        "title": "Redemption pressure, demand and regulation",
        "summary": "The archive discussed fund-specific redemption limits, investor intentions and capital rules.",
        "ids": [
          "n08-30",
          "n08-39",
          "n08-47"
        ]
      }
    ],
    "observations": [
      {
        "id": "n08-2",
        "date": "2026-02-06",
        "frame": "risk",
        "relation": "support",
        "title": "Corporate borrowing concerns",
        "note": "The brief discussed rising technology-company investment-grade borrowing as a credit concern.",
        "status": "Archive only · citation not independently checked",
        "limit": "No credit-spread dataset was reproduced. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.ft.com/content/8264122b-cb6b-4af5-85b8-3789c3ae3a78",
        "sourceDate": "Financial Times · 2026-01-30 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n08-3",
        "date": "2026-02-28",
        "frame": "risk",
        "relation": "support",
        "title": "Withdrawal pressure",
        "note": "The brief raised private-credit withdrawal pressure as a vulnerability.",
        "status": "Archive only · citation not independently checked",
        "limit": "Specific fund losses and system-wide effects not established. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.ft.com/content/f2deb825-86d3-4b5d-805b-aee77e0b8384",
        "sourceDate": "Financial Times · 2026-02-27 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n08-5",
        "date": "2026-03-12",
        "frame": "risk",
        "relation": "support",
        "title": "Hedge-fund volatility",
        "note": "The brief described losses at macro hedge funds during rate volatility.",
        "status": "Archive only · citation not independently checked",
        "limit": "Individual losses not independently verified; no systemic conclusion. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.ft.com/content/f47e1478-7b4b-4dd3-8037-6643549ac737",
        "sourceDate": "Financial Times · 2026-03-11 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n08-14",
        "date": "2026-05-16",
        "frame": "credit",
        "relation": "challenge",
        "title": "Investment-grade resilience",
        "note": "The brief reported US investment-grade credit was holding up despite macro risks.",
        "status": "Archive only · citation not independently checked",
        "limit": "Not an independently calculated spread measure. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.reuters.com/business/us-credit-markets-defy-war-risks-cash-drives-rally-2026-05-12/",
        "sourceDate": "Reuters · 2026-05-13 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n08-24",
        "date": "2026-09-01",
        "frame": "risk",
        "relation": "support",
        "title": "FSB risk warning",
        "note": "The FSB chair identified financial-market fragilities and AI-related cyber risk in a letter to G20 officials.",
        "status": "Official source checked",
        "limit": "Risk warning, not realised contagion.",
        "url": "https://www.fsb.org/2026/08/fsb-chairs-letter-to-g20-finance-ministers-and-central-bank-governors-august-2026/",
        "sourceDate": "Financial Stability Board · 2026-08-31",
        "sourceLabel": "Read cross-check source ↗"
      },
      {
        "id": "n08-29",
        "date": "2026-09-20",
        "frame": "credit",
        "relation": "challenge",
        "title": "Corporate-bond counterpoint",
        "note": "The brief recorded the argument that higher policy rates do not make all corporate bonds unattractive.",
        "status": "Archive only · citation not independently checked",
        "limit": "Analytical viewpoint, not proof of performance. Citation candidate matched by title, publisher and date; original URL identity is not established. The archived wording was checked, not the article body.",
        "url": "https://www.wsj.com/finance/investing/dont-count-out-corporate-bonds-just-because-the-fed-is-raising-rates-de2e787a",
        "sourceDate": "WSJ · 2026-09-19 · stored source metadata; publication time unverified",
        "sourceLabel": "Open candidate citation ↗"
      },
      {
        "id": "n08-30",
        "date": "2026-10-04",
        "frame": "risk",
        "relation": "support",
        "title": "Fund redemption constraints",
        "note": "Bloomberg reporting corroborates that two Blue Owl funds limited redemptions to 5% after withdrawal requests.",
        "status": "Article checked",
        "limit": "Media corroboration, not fund filings. The total dollar amount and systemic effects are not established.",
        "url": "https://www.fa-mag.com/news/blue-owl-again-caps-two-bdcs-after-withdrawal-requests-88687.html",
        "sourceDate": "Bloomberg via Financial Advisor · 2026-10-02",
        "sourceLabel": "Read cross-check source ↗"
      },
      {
        "id": "n08-39",
        "date": "2026-10-28",
        "frame": "demand",
        "relation": "challenge",
        "title": "Private-market allocation intentions",
        "note": "The brief described an insurer survey reporting intended increases in private-market allocation.",
        "status": "Archive only · citation not independently checked",
        "limit": "Survey intentions are not executed investment flows. The archived wording was checked, not the article body.",
        "url": "https://www.ft.com/content/26aea932-a70f-4d6a-bb41-b37079658652",
        "sourceDate": "Financial Times · 2026-10-27 (brief body caption) · stored source metadata; publication time unverified",
        "sourceLabel": "Open reported citation ↗"
      },
      {
        "id": "n08-47",
        "date": "2026-12-12",
        "frame": "rules",
        "relation": "support",
        "title": "Bank capital rules finalised",
        "note": "Federal banking agencies issued final changes to their capital framework.",
        "status": "Official source checked",
        "limit": "Regulatory action corroborated; no claim on resulting credit flows. Alternate official source, not original WSJ link.",
        "url": "https://www.federalreserve.gov/newsevents/pressreleases/bcreg20261210a.htm",
        "sourceDate": "Federal Reserve · 2026-12-10",
        "sourceLabel": "Read cross-check source ↗"
      }
    ]
  }
});
