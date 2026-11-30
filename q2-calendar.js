/* Q2 learning pathway: undated AI Passport requirements; no student data or progress writes. */
(function(){
"use strict";
const classroom="https://classroom.google.com/w/ODc1MTc5NTAzNjU1/tc/ODg4OTE4MjAxOTk4";
const events=[
 {title:"Orientation + Module 1",detail:"Complete AI Basics Badge Step 1. Begin your ongoing Learning Log.",kind:"checkpoint"},
 {title:"Modules 1–2 complete",detail:"Finish the foundations and prompting activities. Update the Learning Log.",kind:"checkpoint"},
 {title:"Module 3 + first study tool",detail:"Practice source verification and create your first original study tool.",kind:"checkpoint"},
 {title:"Module 4 + second study tool",detail:"Finish learning-partner activities and make a second DIFFERENT study format.",kind:"checkpoint"},
 {title:"Module 5 · AI Risks & Safety",detail:"Complete the safety/data-center Edpuzzles and an original risk reflection.",kind:"checkpoint"},
 {title:"All six modules + 14 topic badges",detail:"Complete Module 6, review and unlock all 14 learning-topic badges.",kind:"major"},
 {title:"Three study tools + test request",detail:"Submit progress evidence, three different original study formats and Classroom Step 4 registration request.",kind:"major"},
 {title:"Official AI Basics certification test",detail:"Take the separate teacher-issued Step 5 test and review feedback.",kind:"assessment"},
 {title:"Corrections + final reflection",detail:"Complete permitted test corrections and Classroom Step 6 final reflection.",kind:"checkpoint"},
 {title:"Final student submission",detail:"All regular AI Basics evidence and Step 7 badge-receipt request submitted.",kind:"final"},
 {title:"Teacher verification and approved corrections",detail:"Teacher verification, approved makeup work, retakes, and evidence corrections only.",kind:"buffer"}
];
const studioEvent={iso:"2026-11-09",short:"Nov 9",title:"Studio Self-Defense video",detail:"Complete the Portrait of a Learner video assignment and submit it in Google Classroom.",kind:"assessment",cal:"Defense"};
const htmlEscape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function render(){
 return '<div class="q2-calendar-page"><div class="q2-calendar-hero"><div class="q2-hero-copy">'+
 '<div class="q2-eyebrow">AI STUDY STUDIO · SEMESTER A · QUARTER 2</div>'+
 '<h1>AI Basics Passport · Learning Pathway</h1><p>Work through the modules and certification steps at your own pace. Submit official work in Google Classroom.</p>'+
 '<div class="q2-actionrow"><a href="'+classroom+'" target="_blank" rel="noopener noreferrer">Open Badge Classroom Topic ↗</a><button type="button" onclick="setPage(\'progress\')">View My Progress Report</button></div></div></div>'+
 '<h2 class="q2-sectiontitle">Milestones &amp; what to submit</h2><ol class="q2-checkpoints">'+events.map((e,i)=>'<li class="q2-checkpoint is-'+e.kind+'"><span>Stage '+(i+1)+'</span><div><h3>'+htmlEscape(e.title)+'</h3><p>'+htmlEscape(e.detail)+'</p></div></li>').join("")+'</ol>'+
 '<div class="q2-note"><strong>Other Studio assignment:</strong> '+htmlEscape(studioEvent.title)+' · '+htmlEscape(studioEvent.short)+'. '+htmlEscape(studioEvent.detail)+'</div></div>';
}
window.Q2Calendar={render,events:[{iso:studioEvent.iso,title:studioEvent.title,kind:studioEvent.kind}]};
})();
