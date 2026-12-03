const $=s=>document.querySelector(s),today=new Date().toISOString().slice(0,10),goalDate="2027-02-15";
const blank=()=>({baseline:{pull:3,push:13,squat:15,lsit:0},entries:[],tests:[],readiness:[]});
let db;try{db=JSON.parse(localStorage.getItem("repcraft-final")||"null")}catch{}
if(!db){db=blank();try{let old=JSON.parse(localStorage.getItem("rc2")||"null");if(old){db.baseline={pull:old.base?.p??old.baseline?.pull??3,push:old.base?.u??old.baseline?.push??13,squat:old.base?.s??old.baseline?.squat??15,lsit:0};db.entries=(old.gym||[]).map(x=>({date:x.date,session:x.session,exercise:x.ex,load:x.w||0,sets:x.sets,reps:x.reps,rpe:x.rpe,rest:x.rest,notes:x.note}));db.tests=(old.tests||[]).map(x=>({date:x.date,pull:x.p,push:x.u,squat:x.s,lsit:x.l||0,notes:"Migrated from REPCRAFT 2.0"}));}}catch{}}
const sessions=[
{day:"MONDAY · UPPER PULL",title:"Pull-up strength + gymnastics core",items:["Warm-up: wrist/shoulder circles, band pull-aparts 2×15","Scapular pull-ups 2×6–8","Strict pull-ups 5×1–2 (2–3 min rest; clean reps only)","Lat pulldown 3×8–10","Chest-supported row 3×8–12","Face pulls 2×15","Tuck L-sit on parallettes 5×8–12 sec","Hollow-body hold 3×15–25 sec"]},
{day:"TUESDAY · LOWER STRENGTH",title:"Squat strength + pistol mechanics",items:["Warm-up: ankle rocks, hip openers, glute bridges","Back squat 3×6–8 (choose load at RPE 6–7; prior guide 30–32.5 kg)","Romanian deadlift 3×8","Reverse lunge 2×8/leg","Leg curl 2×10–12","Assisted pistol squat to box 3×4–5/leg","Calf raises 2×15"]},
{day:"THURSDAY · UPPER PUSH",title:"Push-up strength + gymnastics skills",items:["Warm-up: wrist prep, scapular push-ups 2×10","Push-ups 4×5–8, stop with 2 reps in reserve","Bench press 3×6–8 (moderate load)","Assisted dips 3×5–8 if shoulders tolerate","Pike push-ups 3×5–8","Band-assisted explosive pull-ups 4×2 (fast, not maximal)","Parallette support hold 4×15–25 sec","Tuck L-sit 3×8–12 sec"]},
{day:"SATURDAY · LOWER + ENDURANCE",title:"Posterior chain + squat endurance",items:["Warm-up: dynamic legs, bodyweight squat","Deadlift 3×5 at RPE 6–7 (prior guide 55–60 kg)","Bulgarian split squat 3×8/leg","Bodyweight squats 3×8–12, smooth pace","Assisted pistol squat 2×5/leg","Hip thrust 2×10","Calf raises 2×15","Optional easy hollow hold 2×20 sec"]}
];
const skills=[
["PULL-UP PROGRESSION",["Scapular pulls + active hang","Strict pull-up singles/doubles, repeatable sets","Build weekly clean reps before increasing difficulty","When max reaches 8–10, introduce small weighted load (1–2.5 kg)","Muscle-up is a later goal: explosive high pulls + straight-bar dips + assisted transition; not a deadline target"]],
["PUSH-UP + GYMNASTICS PUSH",["Full-range standard push-ups are the benchmark","Incline variation to practise clean volume if needed","Diamond / close-grip and wide push-ups as accessories","Pike push-ups for shoulder strength","Progress standard push-up total reps; avoid failure sets"]],
["L-SIT",["Parallette support hold","Tuck L-sit 5×8–12 sec","Tuck L-sit 5×12–15 sec","One-leg-extended holds 4×6–10 sec/side","Alternate-leg extensions, then full L-sit attempts","Accumulate quality hold time; stop before hip flexors or shoulders lose position"]],
["PISTOL + LEG STRENGTH",["Ankle dorsiflexion rocks + supported balance","Box pistol squat","Assisted full-range pistol squat","Eccentric pistol squat (3–5 sec down)","Unassisted pistol when balance, depth and control are consistent"]],
["SQUAT ENDURANCE",["3×8 bodyweight squats","3×12","3×15","2×20","Build one continuous set toward 50; test only every 2–3 weeks"]]
];
function save(){localStorage.setItem("repcraft-final",JSON.stringify(db));render()}
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function card(s){return `<div class="card"><div class="day">${s.day}</div><strong>${s.title}</strong><ul>${s.items.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`}
function dayIndex(){let d=new Date().getDay();return ({1:0,2:1,4:2,6:3})[d]}
function render(){
$("#vPull").textContent=db.baseline.pull;$("#vPush").textContent=db.baseline.push;$("#vSquat").textContent=db.baseline.squat;$("#vLsit").textContent=db.baseline.lsit+"s";
let days=Math.max(0,Math.ceil((new Date(goalDate+"T00:00:00")-new Date(today+"T00:00:00"))/86400000));$("#countdown").textContent=days+" days to target";
let i=dayIndex();$("#todayLabel").textContent=i===undefined?"RECOVERY":sessions[i].day.split(" · ")[0];$("#todayPlan").innerHTML=i===undefined?'<div class="card"><strong>Recovery day</strong><p>Easy walking, mobility and rest. No max testing.</p></div>':card(sessions[i]);
$("#weekly").innerHTML=sessions.map(card).join("")+'<div class="card"><strong>WEDNESDAY / FRIDAY / SUNDAY · RECOVERY</strong><p>Mobility, easy walking and complete rest as needed.</p></div>';
$("#gymSkills").innerHTML=skills.map(s=>`<div class="card"><strong>${s[0]}</strong><ol>${s[1].map(x=>`<li>${esc(x)}</li>`).join("")}</ol></div>`).join("");
let t=db.tests.slice(-1)[0]||db.baseline;$("#readinessBars").innerHTML=[["Pull-ups",t.pull??db.baseline.pull,10],["Push-ups",t.push??db.baseline.push,40],["Squats",t.squat??db.baseline.squat,50],["L-sit seconds",t.lsit??db.baseline.lsit,15]].map(x=>`<p>${x[0]}: ${x[1]} / ${x[2]}</p><div class="bar"><span style="width:${Math.min(100,x[1]/x[2]*100)}%"></span></div>`).join("");
$("#historyContent").innerHTML="<h3>Recent training entries</h3>"+db.entries.slice(-40).reverse().map(x=>`<div class="card"><strong>${esc(x.exercise)} · ${esc(x.date)}</strong><p>${esc(x.session)} · ${x.load||0} kg · ${esc(x.reps)} · ${x.sets} sets · RPE ${x.rpe||"—"}</p><p>${esc(x.notes)}</p></div>`).join("")+"<h3>Benchmark tests</h3>"+db.tests.slice(-20).reverse().map(x=>`<div class="card"><strong>${esc(x.date)}</strong><p>Pull-ups ${x.pull} · Push-ups ${x.push} · Squats ${x.squat} · L-sit ${x.lsit}s</p></div>`).join("")||"No training entries yet.";
}
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tab,.view").forEach(x=>x.classList.remove("active"));b.classList.add("active");$("#"+b.dataset.tab).classList.add("active")});
$("#exDate").value=$("#testDate").value=today;
$("#readiness").onclick=()=>{let e=+$("#energy").value,s=+$("#soreness").value;let msg=e===1||s===3?"Reduce today's working sets by 30–50%. Skip explosive work and hard skill holds; use easy technique or rest.":e===2||s===2?"Keep the planned exercises but remove one accessory set. Keep 2–3 reps in reserve.":"Follow the planned session. Do not add extra sets just because you feel good.";$("#readinessResult").textContent=msg;db.readiness.push({date:today,energy:e,soreness:s,advice:msg});save()};
$("#exerciseForm").onsubmit=e=>{e.preventDefault();db.entries.push({date:$("#exDate").value,session:$("#exSession").value,exercise:$("#exName").value,load:+$("#exLoad").value,sets:+$("#exSets").value,reps:$("#exReps").value,rpe:$("#exRpe").value,rest:$("#exRest").value,notes:$("#exNotes").value});save();e.target.reset();$("#exDate").value=today;$("#exLoad").value=0;$("#exSets").value=3;$("#exRest").value=120;alert("Training entry saved on this device.")};
$("#testForm").onsubmit=e=>{e.preventDefault();let x={date:$("#testDate").value,pull:+$("#testPull").value,push:+$("#testPush").value,squat:+$("#testSquat").value,lsit:+$("#testLsit").value,notes:$("#testNotes").value};db.tests.push(x);db.baseline={pull:x.pull,push:x.push,squat:x.squat,lsit:x.lsit};save();alert("Benchmark saved. Coach recommendations updated.")};
$("#makeAdvice").onclick=()=>{
 let out=[];let lastTest=db.tests.slice(-1)[0]||db.baseline;
 const groups=[["Strict pull-up", "pull"],["Push-up","push"],["Bodyweight squat","squat"],["Tuck L-sit","lsit"]];
 for(let [name,key] of groups){let related=db.entries.filter(x=>x.exercise.toLowerCase().includes(name.toLowerCase().split(" ")[0])).slice(-4);let last=related.slice(-1)[0];let rec;
 if(key==="pull"){rec=lastTest.pull>=8?"You are approaching the threshold for light weighted pull-up preparation; keep bodyweight quality and add only 1–2.5 kg once 8–10 strict reps are repeatable.":"Keep submaximal strict sets. If every set was clean at RPE ≤7 for two exposures, add one total rep across the session; otherwise repeat."}
 else if(key==="push"){rec=lastTest.push>=30?"Increase standard push-up volume gradually; keep variation work as accessories.":"Use sets of roughly 40–60% of your current max, stopping with 2 reps in reserve. Add 1 total rep next exposure only after clean completion."}
 else if(key==="squat"){rec=lastTest.squat>=40?"Build toward 50 with submaximal endurance sets; keep weighted squats moderate.":"Add 1–2 reps per set or one small set only after all bodyweight reps are controlled. Keep gym squats at RPE 6–8."}
 else{rec=lastTest.lsit>=15?"Maintain 3–4 quality holds; begin small full-L-sit attempts if posture stays solid.":"Accumulate 40–60 seconds total in tuck/one-leg progressions. Add 1–2 seconds per hold when all holds are clean."}
 if(last&&+last.rpe>=8.5)rec+=" Your last logged effort was high: repeat or reduce volume rather than progressing.";
 out.push(`<div class="advice-item"><b>${name}</b><p>${esc(rec)}</p></div>`);
 }
 $("#advice").innerHTML=out.join("");
};
function download(name,data,type){let a=document.createElement("a"),u=URL.createObjectURL(new Blob([data],{type}));a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
$("#exportJson").onclick=()=>download("repcraft-final-backup.json",JSON.stringify(db,null,2),"application/json");
$("#exportCsv").onclick=()=>download("repcraft-training.csv",["date,session,exercise,load_kg,sets,reps,rpe,rest,notes",...db.entries.map(x=>[x.date,x.session,x.exercise,x.load,x.sets,x.reps,x.rpe,x.rest,x.notes].map(v=>JSON.stringify(v??"")).join(","))].join("\n"),"text/csv");
$("#importJson").onchange=async e=>{try{let x=JSON.parse(await e.target.files[0].text());if(!x.baseline||!Array.isArray(x.entries)||!Array.isArray(x.tests))throw 0;db=x;save();alert("Backup restored.")}catch{alert("This is not a valid REPCRAFT final backup.")}};
$("#resetData").onclick=()=>{if(confirm("Delete all REPCRAFT records? Export a backup first.")){db=blank();save()}};
if("serviceWorker"in navigator)addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render();