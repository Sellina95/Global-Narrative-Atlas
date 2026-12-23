/* Offline DOM contract test. Inject rollover data in memory only; no deploy. */
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const dist=path.join(__dirname,"..","dist");
const files=["coverage.js","briefs.js","reconstructed.js","evidence.js","narratives.js","daily-public.js","app.js"];
function create(withFixture){
 const elements=new Map();
 const doc={querySelector:selector=>{
   if(!elements.has(selector))elements.set(selector,{innerHTML:"",textContent:"",value:"",hidden:false,classList:{remove(){},toggle(){return false}},setAttribute(){},scrollIntoView(){}});
   return elements.get(selector);
 },querySelectorAll:()=>[]};
 const context=vm.createContext({document:doc,window:{scrollTo(){}},globeMarkup:()=>"<div>Globe stub</div>",initGlobe(){},focusRegion(){},console});
 const run=source=>vm.runInContext(source,context);
 for(const file of files){
   if(file==="app.js"&&withFixture)run(`dailyPublications.push({date:"2027-01-01",topics:[{...dailyPublications[0].topics[0],date:"2027-01-01",id:"daily-2027-01-01-01",title:"PRIVATE ROLLOVER FIXTURE",themes:["N01"],regions:["US"]}]});`);
   run(fs.readFileSync(path.join(dist,file),"utf8"));
 }
 return {run,el:doc.querySelector};
}
const fixture=create(true);
const {run,el}=fixture;
assert.equal(run("state.year"),2027);assert.equal(run("activeYearData.originalCount"),1);
assert.equal(run("activeYearData.evidence.length"),1);
assert.match(el("#asOf").textContent,/1 JAN 2027/);
assert.match(el("#content").innerHTML,/PRIVATE ROLLOVER FIXTURE/);
assert.match(el("#content").innerHTML,/No comparable annual research cohort/);
run("reset(1,1)");
assert.equal(run("asDate(1,1)"),"2027-01-01");
assert.equal(run("scope().length"),1);
assert.equal((el("#content").innerHTML.match(/data-day=/g)||[]).length,31);
assert.match(el("#content").innerHTML,/2027-01-02 · 0 original reports/);
console.log("PASS: rollover calendar, default year, counts, date and chart boundary");
run('jump("river");riverState.month=1;river()');
assert.match(el("#content").innerHTML,/PRIVATE ROLLOVER FIXTURE/);
assert.match(el("#content").innerHTML,/Structured evidence review is not yet available/);
assert.doesNotMatch(el("#content").innerHTML,/id="riverMap"/);
el("#riverOpenDate").onclick();
assert.equal(run("state.view"),"time");
assert.equal(run("state.year"),2027);
assert.equal(run("state.month"),1);
assert.equal(run("state.day"),1);
console.log("PASS: 2027 River scope, no 2026 claims, exact date navigation");
el("#researchYear").onchange({target:{value:"2026"}});
assert.equal(run("state.year"),2026);
assert.equal(run("state.month"),0);
assert.equal(run("state.day"),0);
assert.equal(run("activeYearData.originalCount"),run("Object.values(coverage).reduce((a,b)=>a+b,0)+2+dailyPublications.filter(d=>d.date.startsWith('2026-')).length"));
assert.equal(run("activeYearData.reconstructedDates.size"),14);
assert.doesNotMatch(el("#content").innerHTML,/PRIVATE ROLLOVER FIXTURE/);
assert.match(el("#content").innerHTML,/Narrative Attention 2026/);
run("reset(1,1)");
assert.equal(run("asDate(1,1)"),"2026-01-01");
assert.equal(run("scope().every(r=>r.date==='2026-01-01')"),true);
run('jump("river")');
assert.match(el("#content").innerHTML,/Narrative development · 2026/);
assert.match(el("#content").innerHTML,/id="riverMap"/);
assert.doesNotMatch(el("#content").innerHTML,/PRIVATE ROLLOVER FIXTURE/);
el("#evidenceOpenDate").onclick();
assert.equal(run("state.year"),2026);
assert.equal(run("state.view"),"time");
assert.equal(run("daysInYear(2028)"),366);
assert.equal(run("daysInYear(2027)"),365);
console.log("PASS: 2026 counts, 14 reconstructions, chart/map preservation, leap-year handling and year-safe navigation");
const baseline=create(false);
assert.equal(baseline.run("state.year"),baseline.run("availableYears.at(-1)"));
assert.doesNotMatch(baseline.el("#content").innerHTML,/PRIVATE ROLLOVER FIXTURE/);
console.log("PASS: no fixture in real reader data");
