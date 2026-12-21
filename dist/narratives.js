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
