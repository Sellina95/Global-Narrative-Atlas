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
