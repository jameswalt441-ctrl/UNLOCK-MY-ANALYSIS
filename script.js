/*
=========================================================
30 SECONDS — LIFE PROFILE V2

🔒 CONTENT LOCKER:
Replace the URL below with your real content-locker URL.
=========================================================
*/
const CONTENT_LOCKER_URL="https://appsave.store/cl/i/1xjllx";

const questions=[
{
 tag:"OPPORTUNITY",
 title:"A door suddenly opens.",
 text:"You have an opportunity that could significantly improve your life. There is also a real chance it won't work. What do you do?",
 answers:[
  ["A","I take it. I'll figure things out along the way.",{action:12,risk:12,adapt:8,res:6,discipline:2,comfort:-9,ind:5,future:6}],
  ["B","I investigate it carefully before making a move.",{action:4,risk:2,adapt:5,res:4,discipline:7,comfort:1,ind:3,future:5}],
  ["C","I wait until I feel more prepared.",{action:-5,risk:-4,adapt:1,res:2,discipline:3,comfort:7,ind:1,future:2}],
  ["D","I pass. I prefer knowing what I'm getting into.",{action:-9,risk:-10,adapt:-2,res:-1,discipline:2,comfort:11,ind:0,future:-2}]
 ]
},
{
 tag:"THE SETBACK",
 title:"You worked hard for something... and failed.",
 text:"Nobody is forcing you to try again. What happens next?",
 answers:[
  ["A","I try again, but change my approach.",{action:8,risk:4,adapt:11,res:13,discipline:7,comfort:-3,ind:3,future:7}],
  ["B","I study exactly why I failed first.",{action:3,risk:1,adapt:8,res:8,discipline:11,comfort:1,ind:4,future:6}],
  ["C","I take some time away and decide later.",{action:-2,risk:-1,adapt:2,res:3,discipline:-1,comfort:5,ind:1,future:1}],
  ["D","I probably move on. Some things aren't meant to work.",{action:-7,risk:-5,adapt:-2,res:-10,discipline:-5,comfort:7,ind:-1,future:-4}]
 ]
},
{
 tag:"THE CHOICE",
 title:"Two paths. One decision.",
 text:"Path A is comfortable and predictable. Path B is difficult and uncertain, but could lead to a much bigger outcome. Which feels more like you?",
 answers:[
  ["A","Path A. I'd rather protect my stability.",{action:-5,risk:-9,adapt:0,res:0,discipline:3,comfort:13,ind:1,future:1}],
  ["B","Path B. I'd rather see what's possible.",{action:10,risk:11,adapt:7,res:7,discipline:4,comfort:-8,ind:5,future:11}],
  ["C","It depends. I'd need more information.",{action:2,risk:1,adapt:5,res:3,discipline:8,comfort:2,ind:3,future:6}],
  ["D","Neither. I'd create a third option.",{action:8,risk:6,adapt:13,res:6,discipline:5,comfort:-3,ind:11,future:9}]
 ]
},
{
 tag:"FIVE YEARS FROM NOW",
 title:"Imagine it's five years from today.",
 text:"You look back at today's decisions. Which thought would bother you the most?",
 answers:[
  ["A","“I played it too safe.”",{action:8,risk:8,adapt:4,res:3,discipline:2,comfort:-9,ind:4,future:12}],
  ["B","“I knew what I wanted, but I kept waiting.”",{action:11,risk:2,adapt:2,res:2,discipline:-2,comfort:-3,ind:5,future:13}],
  ["C","“I took too many risks without a clear plan.”",{action:1,risk:-5,adapt:5,res:5,discipline:9,comfort:2,ind:3,future:7}],
  ["D","“I let other people's expectations influence me.”",{action:5,risk:4,adapt:7,res:5,discipline:3,comfort:-1,ind:13,future:10}]
 ]
}
];

const profiles={
 builder:{
  name:"THE BUILDER",emoji:"◆",
  tagline:"You naturally create momentum. You are often more comfortable acting under uncertainty than waiting for perfect conditions.",
  advantage:"ACTION",blindspot:"IMPATIENCE"
 },
 strategist:{
  name:"THE STRATEGIST",emoji:"◇",
  tagline:"You naturally look for patterns, information and leverage before committing. You prefer a decision you understand.",
  advantage:"JUDGMENT",blindspot:"OVERTHINKING"
 },
 explorer:{
  name:"THE EXPLORER",emoji:"✦",
  tagline:"You tend to notice possibilities in change. You are willing to leave the familiar when the potential upside feels worth it.",
  advantage:"ADAPTABILITY",blindspot:"CONSISTENCY"
 },
 guardian:{
  name:"THE GUARDIAN",emoji:"○",
  tagline:"You value stability and predictability. You naturally protect what you have before exposing it to unnecessary uncertainty.",
  advantage:"STABILITY",blindspot:"PLAYING TOO SAFE"
 },
 unleashed:{
  name:"THE UNLEASHED POTENTIAL",emoji:"△",
  tagline:"Your answers suggest meaningful ambition, but also a gap between what you can imagine and what you consistently act on.",
  advantage:"SELF-AWARENESS",blindspot:"HESITATION"
 }
};

let current=0,seconds=30,timer=null,chosen=[],locked=false;
let s={action:50,risk:50,adapt:50,res:50,discipline:50,comfort:50,ind:50,future:50};

function show(id){document.querySelectorAll(".screen").forEach(x=>x.classList.remove("active"));document.getElementById(id).classList.add("active")}

function startTest(){
 current=0;seconds=30;chosen=[];
 s={action:50,risk:50,adapt:50,res:50,discipline:50,comfort:50,ind:50,future:50};
 show("quiz");render();clearInterval(timer);
 timer=setInterval(()=>{seconds--;updateTimer();if(seconds<=0){clearInterval(timer);finish()}},1000);
 updateTimer();
}

function updateTimer(){
 const t=document.getElementById("timer");
 t.textContent=`00:${String(Math.max(seconds,0)).padStart(2,"0")}`;
 t.style.color=seconds<=8?"#ff6969":"";
}

function render(){
 const q=questions[current];
 document.getElementById("num").textContent=`${current+1} / 4`;
 document.getElementById("tag").textContent=q.tag;
 document.getElementById("title").textContent=q.title;
 document.getElementById("text").textContent=q.text;
 document.getElementById("bar").style.width=`${(current+1)*25}%`;
 const box=document.getElementById("answers");box.innerHTML="";
 locked=false;
 q.answers.forEach((x,i)=>{
  const b=document.createElement("button");
  b.className="answer";
  b.innerHTML=`<span class="letter">${x[0]}</span><span>${x[1]}</span>`;
  b.onclick=()=>answer(i);
  box.appendChild(b);
 });
}

function answer(i){
 if(locked)return; // prevent double-fire on fast double clicks / double taps
 locked=true;
 const vals=questions[current].answers[i][2];
 chosen.push(i);
 Object.keys(vals).forEach(k=>s[k]+=vals[k]);
 current++;
 if(current>=questions.length){clearInterval(timer);finish()}else render();
}

function finish(){
 clearInterval(timer);show("analysis");
 setTimeout(result,2600);
}

function clamp(n){return Math.max(0,Math.min(100,Math.round(n)))}

function getProfile(){
 const A=s.action,R=s.risk,AD=s.adapt,RS=s.res,DI=s.discipline,C=s.comfort,I=s.ind,F=s.future;

 // High ambition + low execution consistency = Unleashed Potential
 if(F>=66 && A<58 && DI<58) return "unleashed";

 // Strong independence/adaptability/risk = Explorer
 if(I>=65 && AD>=60 && R>=55) return "explorer";

 // Action + resilience + reasonable risk = Builder
 if(A>=62 && RS>=60 && R>=55) return "builder";

 // Stability preference = Guardian
 if(C>=61 && R<55) return "guardian";

 // Remaining balanced/analysis-oriented profile
 return "strategist";
}

function contradictionText(p){
 const A=s.action,R=s.risk,AD=s.adapt,RS=s.res,DI=s.discipline,C=s.comfort,I=s.ind,F=s.future;

 if(p==="builder" && C>=57) return "Your action score is high, but your answers also show a stronger need for security than your dominant profile suggests.";
 if(p==="strategist" && A>=63) return "You appear highly analytical, yet several answers suggest you are ready to act faster than you may think.";
 if(p==="explorer" && DI<50) return "Your openness to change is strong, but consistency may become the price you pay for having many possible directions.";
 if(p==="guardian" && F>=65) return "You strongly value stability, yet your future-oriented answers suggest you may want more change than your safer choices reveal.";
 if(p==="unleashed" && A>=50) return "Your ambition is visible, but your execution pattern is less consistent than your future expectations.";
 return "Two parts of your decision pattern pull in different directions. One choice stands out from the rest.";
}

function result(){
 Object.keys(s).forEach(k=>s[k]=clamp(s[k]));
 const p=getProfile(),x=profiles[p];
 document.getElementById("emoji").textContent=x.emoji;
 document.getElementById("profile").textContent=x.name;
 document.getElementById("tagline").textContent=x.tagline;
 document.getElementById("action").textContent=s.action+"%";
 document.getElementById("adapt").textContent=s.adapt+"%";
 document.getElementById("resilience").textContent=s.res+"%";
 document.getElementById("advantage").textContent=x.advantage;
 document.getElementById("blindspot").textContent=x.blindspot;
 document.getElementById("tease").textContent=contradictionText(p);

 try{
  localStorage.setItem("lifeProfileResult",JSON.stringify({
   profile:p,scores:s,answers:chosen,completedAt:new Date().toISOString()
  }));
 }catch(e){
  // localStorage can be unavailable (private/incognito mode, storage full, etc).
  // Not critical to the flow, so we just skip saving and continue.
 }
 show("result");
}

function unlockProfile(){
 if(CONTENT_LOCKER_URL.includes("YOUR-CONTENT-LOCKER")){
  alert("Add your content locker URL in script.js first.");
  return;
 }
 // Append the resulting profile as a sub-id so you can see, inside your
 // OGAds/locker dashboard, which profile converts best. Safe no-op if
 // your locker ignores unknown query params.
 const p=getProfile();
 const sep=CONTENT_LOCKER_URL.includes("?")?"&":"?";
 window.location.href=`${CONTENT_LOCKER_URL}${sep}subid=${encodeURIComponent(p)}`;
}
