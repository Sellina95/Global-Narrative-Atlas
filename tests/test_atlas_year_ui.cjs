/* Offline DOM contract test. Inject rollover data in memory only; no deploy. */
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const dist=path.join(__dirname,"..","dist");
const files=["coverage.js","briefs.js","reconstructed.js","evidence.js","narratives.js","daily-public.js","app.js"];
function create(withFixture,simulatePublished=false,search=""){
 const elements=new Map();
 const location={search,href:""};
 const makeElement=()=>({
   innerHTML:"",
   children:[],
   appendChild(child){this.children.push(child)},
   onclick:null
 });
 const doc={querySelector:selector=>{
   if(!elements.has(selector))elements.set(selector,{innerHTML:"",children:[],appendChild(child){this.children.push(child)},textContent:"",value:"",hidden:false,classList:{remove(){},toggle(){return false}},setAttribute(){},scrollIntoView(){}});
   return elements.get(selector);
 },querySelectorAll:()=>[],createElement:makeElement};
 const context=vm.createContext({URLSearchParams,location,document:doc,window:{scrollTo(){}},globeMarkup:()=>"<div>Globe stub</div>",initGlobe(){},focusRegion(){},console});
 const run=source=>vm.runInContext(source,context);
 for(const file of files){
   if(file==="app.js"){
     // Exercise a populated future archive even before real 2027 publications exist.
     if(simulatePublished)run(`for(const date of ["2027-01-01","2027-01-02","2028-01-01"]){if(!dailyPublications.some(d=>d.date===date))dailyPublications.push({date,topics:[{...dailyPublications[0].topics[0],date,id:"simulated-published-"+date,title:"SIMULATED EXISTING PUBLICATION",themes:["N01"],regions:["US"]}]})}`);
     // Controlled scenario removes later publications from this VM only, never from disk.
     if(withFixture)run(`dailyPublications.splice(0,dailyPublications.length,...dailyPublications.filter(d=>d.date<"2027-01-01"));dailyPublications.push({date:"2027-01-01",topics:[{...dailyPublications[0].topics[0],date:"2027-01-01",id:"daily-2027-01-01-01",title:"PRIVATE ROLLOVER FIXTURE",themes:["N01"],regions:["US"]}]});`);
   }
   run(fs.readFileSync(path.join(dist,file),"utf8"));
 }
 return {run,el:doc.querySelector,location};
}
function checkRollover(simulatePublished){
const fixture=create(true,simulatePublished);
const {run,el}=fixture;
// A visit opens on 2026 even after 2027 publications exist; nothing from 2027 shows until it is chosen.
assert.equal(run("state.year"),2026);
assert.doesNotMatch(el("#content").innerHTML,/PRIVATE ROLLOVER FIXTURE/);
assert.match(el("#researchYear").innerHTML,/data-year="2027"/);
run('jump("river")');
assert.doesNotMatch(el("#content").innerHTML,/chapter-2027|PRIVATE ROLLOVER FIXTURE/);
assert.match(el("#content").innerHTML,/The year in brief/);
assert.match(el("#content").innerHTML,/Narrative development · 2026/);
run('jump("time");chooseYear(2027)');
assert.equal(run("state.year"),2027);assert.equal(run("activeYearData.originalCount"),1);
assert.equal(run("activeYearData.evidence.length"),1);
assert.match(el("#asOf").textContent,/1 JAN 2027/);
assert.match(el("#content").innerHTML,/PRIVATE ROLLOVER FIXTURE/);
assert.doesNotMatch(el("#content").innerHTML,/Narrative Attention/);
assert.match(el("#content").innerHTML,/data-step="2026-12"/);
run("reset(1,1)");
assert.equal(run("asDate(1,1)"),"2027-01-01");
assert.equal(run("scope().length"),1);
assert.equal((el("#content").innerHTML.match(/data-day=/g)||[]).length,31);
assert.match(el("#content").innerHTML,/2027-01-02 · 0 original reports/);
console.log("PASS: rollover calendar, default year, counts, date and chart boundary");
run('jump("river")');
// The River is one story across years: 2026 stays readable and 2027 continues from its last stage.
assert.equal(el("#researchYear").hidden,false);
assert.match(el("#content").innerHTML,/id="chapter-2026"[\s\S]*id="stage-n01-01"[\s\S]*id="chapter-2027"[\s\S]*Carried over from DEC 2026/);
assert.match(el("#content").innerHTML,/1 related brief topic so far/);
assert.match(el("#content").innerHTML,/data-chapter="N012026" open/);
run('yearNarratives[2027]={N01:{covers:"To January",brief:["TEST BRIEF"],stages:[{id:"n01-2027-01",period:"JAN",kind:"context",label:"L",title:"TEST STAGE",summary:"S"}]}};river()');
assert.match(el("#content").innerHTML,/TEST STAGE/);
assert.match(el("#content").innerHTML,/data-chapter="N012026" >/);
assert.match(el("#content").innerHTML,/The year in brief[\s\S]*The year so far/);
run('delete yearNarratives[2027];riverState.year=2027;riverState.month=1;river()');
assert.match(el("#content").innerHTML,/PRIVATE ROLLOVER FIXTURE/);
assert.match(el("#content").innerHTML,/id="riverMap"/);
el("#riverOpenDate").onclick();
assert.equal(run("state.view"),"time");
assert.equal(run("state.year"),2027);
assert.equal(run("state.month"),1);
assert.equal(run("state.day"),1);
console.log("PASS: River continues across years, year filter, exact date navigation");
run("chooseYear(2026)");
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
}
checkRollover(false);
checkRollover(true);
console.log("PASS: isolated rollover scenario with and without existing future publications");
const baseline=create(false);
assert.equal(baseline.run("state.year"),2026);
assert.doesNotMatch(baseline.el("#content").innerHTML,/PRIVATE ROLLOVER FIXTURE/);
console.log("PASS: no fixture in real reader data");

const populated=create(false,true);
assert.equal(populated.run("state.year"),2026);
populated.run("chooseYear(2027)");
assert.equal(populated.run("state.year"),2027);
assert.equal(populated.run("activeYearData.originalCount"),populated.run("dailyPublications.filter(d=>d.date.startsWith('2027-')).length"));
assert.match(populated.el("#content").innerHTML,/2027/);
assert.doesNotMatch(populated.el("#content").innerHTML,/PRIVATE ROLLOVER FIXTURE/);
populated.run("reset(1,2)");
assert.equal(populated.run("scope().every(r=>r.date==='2027-01-02')"),true);
assert.ok(populated.run("scope().length")>0);
console.log("PASS: populated 2027 archive retains its own dates and actual counts");

const css=fs.readFileSync(path.join(dist,"style.css"),"utf8");
// Static regression guard only. Browser viewport visibility still requires live testing.
assert.doesNotMatch(css,/\.header-right\s*\{[^}]*display\s*:\s*none\b/);
assert.match(css,/header\{flex-direction:column;align-items:stretch;gap:8px\}/);
assert.match(css,/@media\(max-width:900px\)\{\.header-right \.research-year-control\{justify-content:flex-start;flex-wrap:wrap\}\}/);
console.log("PASS: responsive CSS no longer hides the research-year ancestor");

// Economic Domino navigation regression
const domino=create(false);
const menu=domino.el("#nav").children.at(-1);
assert.match(menu.innerHTML,/Economic Domino/);
menu.onclick();
assert.equal(domino.location.href,"domino.html");
console.log("PASS: Economic Domino navigation");

const returned=create(false,false,"?view=river");
assert.equal(returned.run("state.view"),"river");
console.log("PASS: Narrative River return route");

const unknown=create(false,false,"?view=unknown");
assert.equal(unknown.run("state.view"),"time");
const carried=create(false,true,"?view=river&year=2027");
assert.equal(carried.run("state.year"),2027);
carried.el("#nav").children.at(-1).onclick();
assert.equal(carried.location.href,"domino.html?year=2027");
assert.equal(create(false,true,"?year=2099").run("state.year"),2026);
console.log("PASS: chosen year is carried between screens, invalid year falls back");
console.log("PASS: unknown view falls back to Time Machine");
