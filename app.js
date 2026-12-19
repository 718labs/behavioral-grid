'use strict';
/* Behavioral Grid — all data in localStorage, nothing leaves the device. */
const $=(s,el=document)=>el.querySelector(s);
const $$=(s,el=document)=>[...el.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const wordCount=t=>(String(t||'').trim().match(/\S+/g)||[]).length;

const THEMES=['Conflict','Failure','Leadership w/o Authority','Tight Deadline','Ambiguity','Customer Focus','Disagree & Commit','Mentoring','Technical Disagreement','Biggest Achievement','Difficult Stakeholder','Mistake & Recovery'];

const QUESTIONS=[
 ['Tell me about a time you disagreed with a coworker about how to build something.','Conflict'],
 ['Describe a conflict within your team and how it was resolved.','Conflict'],
 ['Tell me about a time you had to work with someone difficult.','Conflict'],
 ['Tell me about your biggest professional failure.','Failure'],
 ['Describe a project that did not go as planned. What happened?','Failure'],
 ['Tell me about a time you missed a commitment.','Failure'],
 ['Tell me about a time you led a project without being the official lead.','Leadership w/o Authority'],
 ['Describe how you convinced a team to adopt your idea.','Leadership w/o Authority'],
 ['Tell me about a time you took ownership of a problem nobody owned.','Leadership w/o Authority'],
 ['Tell me about the tightest deadline you have worked under.','Tight Deadline'],
 ['Describe a time you had to cut scope to ship on time.','Tight Deadline'],
 ['Tell me about a time priorities changed mid-project.','Tight Deadline'],
 ['Tell me about a time you had to make a decision with incomplete information.','Ambiguity'],
 ['Describe the most ambiguous problem you have worked on.','Ambiguity'],
 ['Tell me about a time requirements were unclear. How did you proceed?','Ambiguity'],
 ['Tell me about a time you went above and beyond for a customer or user.','Customer Focus'],
 ['Describe how you used customer feedback to change a product.','Customer Focus'],
 ['Tell me about a time you pushed back on a feature because it hurt users.','Customer Focus'],
 ['Tell me about a time you disagreed with your manager\'s decision but committed anyway.','Disagree & Commit'],
 ['Describe a decision you opposed that turned out to be right — or wrong.','Disagree & Commit'],
 ['Tell me about a time you changed your mind after hearing others out.','Disagree & Commit'],
 ['Tell me about someone you mentored and how they grew.','Mentoring'],
 ['Describe how you helped a teammate who was struggling.','Mentoring'],
 ['Tell me about feedback you gave that was hard to deliver.','Mentoring'],
 ['Tell me about a technical disagreement you had with a senior engineer.','Technical Disagreement'],
 ['Describe a time you argued for a different architecture or tool.','Technical Disagreement'],
 ['Tell me about a time the data proved your technical opinion wrong.','Technical Disagreement'],
 ['What is your proudest professional achievement?','Biggest Achievement'],
 ['Tell me about the most impactful thing you have built.','Biggest Achievement'],
 ['Describe a time your work measurably moved a business metric.','Biggest Achievement'],
 ['Tell me about a stakeholder who kept changing requirements.','Difficult Stakeholder'],
 ['Describe how you handled an unreasonable request from leadership or a client.','Difficult Stakeholder'],
 ['Tell me about a time you had to say no to a stakeholder.','Difficult Stakeholder'],
 ['Tell me about a mistake you made in production. How did you recover?','Mistake & Recovery'],
 ['Describe a bug you introduced and how you found and fixed it.','Mistake & Recovery'],
 ['Tell me about a time you broke something and had to own it publicly.','Mistake & Recovery'],
 ['Why do you want to work here?','Biggest Achievement'],
 ['Tell me about a time you learned a new technology quickly to deliver.','Ambiguity'],
 ['Describe a time you simplified something overcomplicated.','Technical Disagreement'],
 ['Tell me about a time you received critical feedback. What changed?','Mistake & Recovery'],
];
const FOLLOWUPS_GENERIC=['What would you do differently if you faced this again?','How did the other people involved react?','What was the measurable outcome — and how do you know?'];
const FOLLOWUPS_THEME={
 'Conflict':'What was the other person\'s perspective, in their words?',
 'Failure':'What did you change afterward so it would not happen again?',
 'Leadership w/o Authority':'Why did people follow you if you had no formal authority?',
 'Tight Deadline':'What did you explicitly decide NOT to do?',
 'Ambiguity':'What was the riskiest assumption you made?',
 'Customer Focus':'How did you know it mattered to the customer?',
 'Disagree & Commit':'How did you raise the disagreement, exactly?',
 'Mentoring':'What did they do differently afterward?',
 'Technical Disagreement':'What evidence settled it — or should have?',
 'Biggest Achievement':'What part was specifically yours, versus the team\'s?',
 'Difficult Stakeholder':'How did the relationship look afterward?',
 'Mistake & Recovery':'Who found out first, and how did you tell them?',
};

const LENSES={
 amazon:{label:'Amazon — 16 Leadership Principles',items:[
  ['Customer Obsession','Start with the customer and work backwards.',['Customer Focus']],
  ['Ownership','Act on behalf of the whole company; never "that\'s not my job."',['Leadership w/o Authority','Mistake & Recovery']],
  ['Invent and Simplify','Expect innovation; find simpler paths.',['Technical Disagreement','Ambiguity']],
  ['Are Right, A Lot','Strong judgment, diverse perspectives, disconfirm beliefs.',['Technical Disagreement','Ambiguity']],
  ['Learn and Be Curious','Never done learning; explore possibilities.',['Ambiguity']],
  ['Hire and Develop the Best','Raise the bar; coach others.',['Mentoring']],
  ['Insist on the Highest Standards','Relentlessly high standards, even when tedious.',['Biggest Achievement','Difficult Stakeholder']],
  ['Think Big','Bold direction that inspires results.',['Biggest Achievement','Leadership w/o Authority']],
  ['Bias for Action','Speed matters; calculated risk-taking.',['Tight Deadline','Ambiguity']],
  ['Frugality','Accomplish more with less.',['Tight Deadline']],
  ['Earn Trust','Listen attentively, speak candidly, treat others respectfully.',['Conflict','Mentoring']],
  ['Dive Deep','Operate at all levels; audit frequently; be skeptical of metrics.',['Technical Disagreement','Failure']],
  ['Have Backbone; Disagree and Commit','Challenge respectfully, then commit wholly.',['Disagree & Commit','Conflict']],
  ['Deliver Results','Focus on key inputs; deliver with quality, on time.',['Tight Deadline','Biggest Achievement']],
  ['Strive to be Earth\'s Best Employer','Safe, productive, diverse, just workplace.',['Mentoring','Conflict']],
  ['Success and Scale Bring Broad Responsibility','Consider impact on communities and planet.',['Customer Focus','Difficult Stakeholder']],
 ]},
 google:{label:'Google',items:[
  ['General Cognitive Ability','How you think through hard, open-ended problems.',['Ambiguity','Technical Disagreement']],
  ['Leadership','Emergent leadership — stepping up when the team needs it.',['Leadership w/o Authority','Conflict']],
  ['Googleyness','Comfort with ambiguity, bias to action, collaborative nature.',['Ambiguity','Conflict','Mentoring']],
  ['Role-Related Knowledge','Depth in your craft, applied to real problems.',['Biggest Achievement','Technical Disagreement']],
 ]},
 meta:{label:'Meta',items:[
  ['Move Fast','Ship, learn, iterate; speed as a feature.',['Tight Deadline','Ambiguity']],
  ['Focus on Long-Term Impact','Build for the future, not the quarter.',['Biggest Achievement','Technical Disagreement']],
  ['Build Awesome Things','Craft and ambition in what you ship.',['Biggest Achievement','Customer Focus']],
  ['Live in the Future','Understand where the world is going.',['Ambiguity']],
  ['Be Direct and Respect Your Colleagues','Candid feedback, given and received well.',['Conflict','Disagree & Commit','Mentoring']],
  ['Meta, Metamates, Me','Company and team before self.',['Leadership w/o Authority','Mentoring']],
 ]},
};

const STAR_FIELDS=[
 ['situation','Situation','One or two sentences. Context and stakes — why did this matter? Resist the full history.'],
 ['task','Task','What was YOUR responsibility? Not the team\'s — yours.'],
 ['action','Action','Verbs and decisions. What did you choose, what did you reject, and why? This is the biggest slice.'],
 ['result','Result','Numbers first, then what you learned. If there are no numbers, find a proxy.'],
];
const RUBRIC=[
 ['structure','Structure','Clear STAR arc, no rambling detours'],
 ['specificity','Specificity','Concrete details, names, numbers — not generalities'],
 ['ownership','Ownership','"I" decisions visible, not hiding behind "we"'],
 ['reflection','Reflection','What you learned / would do differently'],
];

/* ---------- state ---------- */
const KEY='behavioralgrid.v1';
function exampleStories(){return [
 {id:uid(),example:true,title:'EXAMPLE — Checkout rewrite shipped two weeks early',context:'Fictional · replace with your own',year:'2024',themes:['Biggest Achievement','Tight Deadline'],
  star:{situation:'Our checkout page converted at 2.1% and took 4.8s to load on mid-range phones; leadership set a hard launch date tied to a partner campaign six weeks out.',
        task:'I owned the front-end rewrite and the decision of what to cut to hit the date.',
        action:'I profiled first and found two third-party scripts costing 1.9s; I deferred both behind interaction. I proposed cutting the address-autocomplete feature — popular internally, used by 3% of buyers — and defended the cut with funnel data. I rebuilt the form in React with code-splitting per step and added a performance budget to CI so regressions would fail the build.',
        result:'We shipped 12 days early. Load time fell to 1.6s, conversion rose to 2.6% (+24% relative), and the perf budget caught three regressions in the following quarter. I learned to bring funnel data, not opinions, to scope fights.'}},
 {id:uid(),example:true,title:'EXAMPLE — The deploy that took down search',context:'Fictional · replace with your own',year:'2023',themes:['Failure','Mistake & Recovery'],
  star:{situation:'On a Friday afternoon I merged a search-ranking change that passed tests but had an unindexed query path.',
        task:'I was on call and owned the incident once alerts fired.',
        action:'I rolled back within 20 minutes, then wrote the postmortem myself, naming my own review shortcut: I had skipped the query-plan check because the diff looked small. I added an automated EXPLAIN gate in CI and a canary stage for ranking changes.',
        result:'Search was degraded for 35 minutes; no data loss. The EXPLAIN gate has since blocked 11 risky queries. I no longer trust "small diff" as a risk signal.'}},
 {id:uid(),example:true,title:'EXAMPLE — Convincing the team to kill our own feature',context:'Fictional · replace with your own',year:'2024',themes:['Disagree & Commit','Customer Focus','Technical Disagreement'],
  star:{situation:'We had spent two months building a dashboard our power users requested, but beta telemetry showed 4% weekly usage.',
        task:'I had built half of it; my job became deciding whether to finish or kill it.',
        action:'I interviewed six beta users and found the dashboard answered a question they asked monthly, not daily. I presented usage data and interview quotes to the team, proposed killing it and folding the one used chart into the home screen, and took the sunk-cost argument head-on.',
        result:'We killed it, shipped the single chart in a week, and home-screen engagement rose 9%. Killing my own work with data earned more trust than shipping it would have.'}},
];}
function load(){
  try{const raw=localStorage.getItem(KEY);if(raw){const d=JSON.parse(raw);if(d&&Array.isArray(d.stories))return d;}}catch(e){}
  return {stories:exampleStories(),sessions:[],lensAssign:{},seeded:true};
}
let DB=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(DB));}catch(e){}}
save();

function coverage(stories){
  const counts={};THEMES.forEach(t=>counts[t]=0);
  stories.forEach(s=>(s.themes||[]).forEach(t=>{if(t in counts)counts[t]++;}));
  return counts;
}
function starStats(star){
  const per={};let total=0;
  STAR_FIELDS.forEach(([k])=>{per[k]=wordCount(star?.[k]);total+=per[k];});
  return {per,total,actionShare:total?per.action/total:0,
    resultHasNumber:/\d/.test(star?.result||''),
    situationShare:total?per.situation/total:0};
}

/* ---------- tabs ---------- */
$('#tabs').addEventListener('click',e=>{
  const b=e.target.closest('[data-tab]');if(!b)return;
  $$('#tabs .tab').forEach(t=>t.classList.toggle('active',t===b));
  ['inventory','star','practice','lenses','data'].forEach(id=>{
    $('#panel-'+id).hidden=id!==b.dataset.tab;
  });
});

/* ---------- inventory ---------- */
let editingId=null,formThemes=new Set();
function renderStories(){
  const list=$('#story-list');
  if(!DB.stories.length){list.innerHTML='<p class="muted">No stories yet. Add your first — start with the achievement you are proudest of.</p>';}
  else list.innerHTML=DB.stories.map(s=>`
    <article class="story">
      <h4>${esc(s.title)}${s.example?'<span class="ex-badge">EXAMPLE</span>':''}</h4>
      <p class="meta">${esc(s.context||'')}${s.year?' · '+esc(s.year):''}</p>
      <div class="tags">${(s.themes||[]).map(t=>`<span class="tagchip">${esc(t)}</span>`).join('')||'<span class="muted small">No themes tagged</span>'}</div>
      <div class="row">
        <button class="ctl" data-edit="${s.id}">Edit</button>
        <button class="ctl" data-star="${s.id}">Build STAR →</button>
      </div>
    </article>`).join('');
  const counts=coverage(DB.stories);
  $('#coverage').innerHTML=THEMES.map(t=>{
    const n=counts[t],cls=n===0?'gap':n===1?'thin':'ok';
    const note=n===0?' — gap':n===1?' — thin':'';
    return `<div class="cov-row ${cls}"><span>${esc(t)}${note}</span><span class="cov-count">${n}</span></div>`;
  }).join('');
  renderStarSelect();renderLens();
}
function openForm(story){
  editingId=story?story.id:null;
  $('#form-title').textContent=story?'Edit story':'New story';
  $('#f-title').value=story?.title||'';$('#f-context').value=story?.context||'';$('#f-year').value=story?.year||'';
  formThemes=new Set(story?.themes||[]);
  $('#f-themes').innerHTML=THEMES.map(t=>`<button type="button" class="chip ${formThemes.has(t)?'on':''}" data-theme="${esc(t)}">${esc(t)}</button>`).join('');
  $('#delete-story').hidden=!story;
  $('#story-form-card').hidden=false;
  $('#story-form-card').scrollIntoView({behavior:'smooth',block:'nearest'});
}
$('#f-themes').addEventListener('click',e=>{
  const c=e.target.closest('[data-theme]');if(!c)return;
  const t=c.dataset.theme;
  formThemes.has(t)?formThemes.delete(t):formThemes.add(t);
  c.classList.toggle('on');
});
$('#add-story').addEventListener('click',()=>openForm(null));
$('#cancel-story').addEventListener('click',()=>{$('#story-form-card').hidden=true;editingId=null;});
$('#save-story').addEventListener('click',()=>{
  const title=$('#f-title').value.trim();
  if(!title){$('#f-title').focus();return;}
  const data={title,context:$('#f-context').value.trim(),year:$('#f-year').value.trim(),themes:[...formThemes]};
  if(editingId){const s=DB.stories.find(x=>x.id===editingId);Object.assign(s,data);delete s.example;}
  else DB.stories.push({id:uid(),star:{situation:'',task:'',action:'',result:''},...data});
  save();$('#story-form-card').hidden=true;editingId=null;renderStories();
});
$('#delete-story').addEventListener('click',()=>{
  if(!editingId)return;
  DB.stories=DB.stories.filter(s=>s.id!==editingId);
  save();$('#story-form-card').hidden=true;editingId=null;renderStories();
});
$('#story-list').addEventListener('click',e=>{
  const ed=e.target.closest('[data-edit]'),st=e.target.closest('[data-star]');
  if(ed)openForm(DB.stories.find(s=>s.id===ed.dataset.edit));
  if(st){starStoryId=st.dataset.star;renderStarSelect();renderStar();
    $$('#tabs .tab').find(t=>t.dataset.tab==='star').click();}
});

/* ---------- STAR builder ---------- */
let starStoryId=null;
function renderStarSelect(){
  const sel=$('#star-select');
  if(!DB.stories.some(s=>s.id===starStoryId))starStoryId=DB.stories[0]?.id||null;
  sel.innerHTML=DB.stories.length
    ?DB.stories.map(s=>`<option value="${s.id}" ${s.id===starStoryId?'selected':''}>${esc(s.title)}</option>`).join('')
    :'<option value="">No stories yet — add one in Inventory</option>';
  renderStar();
}
$('#star-select').addEventListener('change',e=>{starStoryId=e.target.value;renderStar();});
function currentStory(){return DB.stories.find(s=>s.id===starStoryId);}
function renderStar(){
  const s=currentStory(),box=$('#star-fields');
  if(!s){box.innerHTML='<p class="muted">Add a story in the Inventory tab first.</p>';$('#star-stats').innerHTML='';return;}
  s.star=s.star||{situation:'',task:'',action:'',result:''};
  box.innerHTML=STAR_FIELDS.map(([k,name,prompt])=>`
    <div class="star-field">
      <h4>${name}<span class="wc" id="wc-${k}"></span></h4>
      <p class="prompt">${prompt}</p>
      <textarea id="star-${k}" data-k="${k}" placeholder="Write it the way you would say it…">${esc(s.star[k]||'')}</textarea>
    </div>`).join('');
  $$('#star-fields textarea').forEach(ta=>ta.addEventListener('input',()=>{
    s.star[ta.dataset.k]=ta.value;save();renderStarStats();
  }));
  renderStarStats();
}
function renderStarStats(){
  const s=currentStory();if(!s)return;
  const st=starStats(s.star);
  STAR_FIELDS.forEach(([k])=>{const el=$('#wc-'+k);if(el)el.textContent=st.per[k]+' words';});
  const pct=Math.min(100,st.total/450*100);
  const inBand=st.total>=300&&st.total<=450;
  const flags=[];
  if(st.total>0&&st.total<300)flags.push(['warn',`Too thin: ${st.total} words is under ~2 minutes spoken. Add specifics — decisions, numbers, names of systems.`]);
  if(st.total>450)flags.push(['warn',`Too long: ${st.total} words runs past 3 minutes. Cut Situation first; interviewers interrupt rambling answers.`]);
  if(inBand)flags.push(['good',`${st.total} words — in the 300–450 sweet spot for a 2–3 minute answer.`]);
  if(st.total>60&&st.actionShare<0.4)flags.push(['warn',`Action is only ${Math.round(st.actionShare*100)}% of the story. Interviewers hire the Action slice — aim for 40%+.`]);
  if(st.total>60&&st.situationShare>0.35)flags.push(['warn',`Situation is ${Math.round(st.situationShare*100)}% — classic over-setup. Two sentences, then get to your role.`]);
  if(st.per.result>0&&!st.resultHasNumber)flags.push(['warn','Result has no numbers. Add a metric, a percentage, a count — or a proxy ("three teams adopted it").']);
  if(st.per.result>0&&st.resultHasNumber)flags.push(['good','Result carries numbers. Good — quantified outcomes are remembered.']);
  $('#star-stats').innerHTML=`
    <div class="stat"><b>${st.total}</b> / 300–450 words
      <div class="bar"><div class="${inBand?'':'warn'}" style="width:${pct}%"></div></div></div>
    <div class="stat muted small">Action share: <b>${Math.round(st.actionShare*100)}%</b> · Situation share: <b>${Math.round(st.situationShare*100)}%</b></div>
    ${flags.map(([c,m])=>`<div class="flag ${c}">${m}</div>`).join('')||'<p class="muted small">Start writing — shape feedback appears here.</p>'}`;
}
function cheatSheet(){
  const lines=['# Behavioral Cheat Sheet',''];
  DB.stories.forEach(s=>{
    lines.push(`## ${s.title}`,'',`*${s.context||''}${s.year?' · '+s.year:''} — themes: ${(s.themes||[]).join(', ')}*`,'');
    STAR_FIELDS.forEach(([k,name])=>{if(s.star?.[k])lines.push(`**${name}:** ${s.star[k]}`,'');});
  });
  const counts=coverage(DB.stories);
  lines.push('## Coverage gaps','');
  THEMES.forEach(t=>{if(counts[t]===0)lines.push(`- ⚠ ${t}: no story`);else if(counts[t]===1)lines.push(`- ${t}: thin (1 story)`);});
  return lines.join('\n');
}
function download(name,text,type='text/plain'){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
$('#export-md').addEventListener('click',()=>download('behavioral-cheat-sheet.md',cheatSheet(),'text/markdown'));
$('#copy-md').addEventListener('click',async e=>{
  try{await navigator.clipboard.writeText(cheatSheet());e.target.textContent='✓ Copied';}
  catch(err){e.target.textContent='Copy blocked — use download';}
  setTimeout(()=>e.target.textContent='📋 Copy cheat sheet',2000);
});

/* ---------- practice ---------- */
let currentQ=null,timerInt=null,timerStart=0,timerElapsed=0,scores={};
$('#q-theme').innerHTML='<option value="">Any theme</option>'+THEMES.map(t=>`<option>${esc(t)}</option>`).join('');
function newQuestion(){
  const theme=$('#q-theme').value;
  const pool=QUESTIONS.filter(([,t])=>!theme||t===theme);
  let pick=pool[Math.floor(Math.random()*pool.length)];
  if(pool.length>1&&currentQ&&pick[0]===currentQ[0])pick=pool[(pool.indexOf(pick)+1)%pool.length];
  currentQ=pick;
  $('#question').textContent=pick[0];
  $('#q-meta').textContent='Theme: '+pick[1]+' · Answer out loud. Aim for 2–3 minutes.';
  $('#followups').hidden=true;resetTimer();scores={};renderRubric();
}
$('#new-question').addEventListener('click',newQuestion);
function fmtTime(ms){const s=Math.floor(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
function paintTimer(){
  const el=$('#timer');el.textContent=fmtTime(timerElapsed);
  el.className='timer '+(timerElapsed<90000?'early':timerElapsed<=210000?'good':'long');
}
function resetTimer(){clearInterval(timerInt);timerInt=null;timerElapsed=0;$('#timer-toggle').textContent='▶ Start timer';paintTimer();}
$('#timer-reset').addEventListener('click',resetTimer);
$('#timer-toggle').addEventListener('click',()=>{
  if(timerInt){
    clearInterval(timerInt);timerInt=null;
    $('#timer-toggle').textContent='▶ Resume';
    if(currentQ)showFollowups();
  }else{
    timerStart=Date.now()-timerElapsed;
    timerInt=setInterval(()=>{timerElapsed=Date.now()-timerStart;paintTimer();},200);
    $('#timer-toggle').textContent='⏸ Stop — I answered';
  }
});
function showFollowups(){
  if(!currentQ)return;
  const list=[...FOLLOWUPS_GENERIC,FOLLOWUPS_THEME[currentQ[1]]].filter(Boolean);
  $('#followup-list').innerHTML=list.map(f=>`<li>${esc(f)}</li>`).join('');
  $('#followups').hidden=false;
}
/* recording — local blob only */
let recorder=null,recChunks=[],recStream=null;
$('#record-toggle').addEventListener('click',async e=>{
  const btn=e.target;
  if(recorder&&recorder.state==='recording'){recorder.stop();return;}
  if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder==='undefined'){
    $('#record-note').textContent='Recording is not supported in this browser — the timer and rubric still work.';return;
  }
  try{
    recStream=await navigator.mediaDevices.getUserMedia({audio:true});
  }catch(err){
    $('#record-note').textContent='Microphone permission denied — no problem, practice without recording.';return;
  }
  recChunks=[];recorder=new MediaRecorder(recStream);
  recorder.ondataavailable=ev=>{if(ev.data.size)recChunks.push(ev.data);};
  recorder.onstop=()=>{
    recStream.getTracks().forEach(t=>t.stop());
    const url=URL.createObjectURL(new Blob(recChunks,{type:recorder.mimeType||'audio/webm'}));
    const audio=$('#playback');audio.src=url;audio.hidden=false;
    btn.textContent='● Record';
    $('#record-note').textContent='Listen back. Count the filler words — everyone has them; fewer is the goal. Audio exists only in this tab.';
    if(currentQ)showFollowups();
  };
  recorder.start();btn.textContent='■ Stop recording';
  $('#record-note').textContent='Recording… answer the question out loud.';
});
function renderRubric(){
  $('#rubric').innerHTML=RUBRIC.map(([k,name,desc])=>`
    <div class="rubric-row"><span class="name">${name}</span> <span class="desc">${desc}</span>
      <div class="stars">${[1,2,3,4,5].map(n=>`<button class="star-btn ${scores[k]>=n?'on':''}" data-rubric="${k}" data-n="${n}" aria-label="${name} ${n} of 5">${n}</button>`).join('')}</div>
    </div>`).join('');
}
$('#rubric').addEventListener('click',e=>{
  const b=e.target.closest('[data-rubric]');if(!b)return;
  scores[b.dataset.rubric]=+b.dataset.n;renderRubric();
});
$('#save-score').addEventListener('click',()=>{
  if(!currentQ){$('#question').textContent='Pick a question first, answer it, then score.';return;}
  DB.sessions.unshift({id:uid(),date:new Date().toISOString(),question:currentQ[0],theme:currentQ[1],
    seconds:Math.round(timerElapsed/1000),scores:{...scores}});
  DB.sessions=DB.sessions.slice(0,100);save();renderHistory();
});
function renderHistory(){
  const box=$('#history');
  if(!DB.sessions.length){box.innerHTML='<p class="muted small">No sessions yet. Your first rep is the hardest — do it now.</p>';return;}
  box.innerHTML=DB.sessions.slice(0,12).map(s=>{
    const vals=Object.values(s.scores||{});
    const avg=vals.length?(vals.reduce((a,b)=>a+b,0)/vals.length).toFixed(1):'—';
    return `<div class="hist"><div class="q">${esc(s.question)}</div>
      <div class="m">${new Date(s.date).toLocaleDateString()} · ${esc(s.theme)} · ${fmtTime((s.seconds||0)*1000)} · avg score ${avg}/5</div></div>`;
  }).join('');
}

/* ---------- company lenses ---------- */
let lensKey='amazon',openPrinciple=null;
$('#lens-tabs').addEventListener('click',e=>{
  const b=e.target.closest('[data-lens]');if(!b)return;
  lensKey=b.dataset.lens;openPrinciple=null;
  $$('#lens-tabs .tab').forEach(t=>t.classList.toggle('active',t===b));
  renderLens();
});
function principleStories(lens,name,themes){
  const manual=DB.lensAssign[lens+':'+name];
  if(Array.isArray(manual))return DB.stories.filter(s=>manual.includes(s.id));
  return DB.stories.filter(s=>(s.themes||[]).some(t=>themes.includes(t)));
}
function renderLens(){
  const lens=LENSES[lensKey];if(!lens)return;
  $('#lens-body').innerHTML=lens.items.map(([name,desc,themes],i)=>{
    const assigned=principleStories(lensKey,name,themes);
    const open=openPrinciple===i;
    return `<article class="principle ${assigned.length?'':'uncovered'}" data-principle="${i}">
      <h4>${esc(name)} ${assigned.length?'':'<span class="ex-badge">UNCOVERED</span>'}</h4>
      <p>${esc(desc)}</p>
      <div class="assigned">${assigned.map(s=>`<span class="tagchip">${esc(s.title)}</span>`).join('')||'<span class="muted small">No story evidences this yet — tap to assign.</span>'}</div>
      ${open?`<div class="assign"><p class="label">Assign stories manually</p><div class="chips">
        ${DB.stories.map(s=>`<button class="chip ${assigned.some(a=>a.id===s.id)?'on':''}" data-assign="${s.id}" data-pi="${i}">${esc(s.title)}</button>`).join('')||'<span class="muted small">Add stories first.</span>'}
      </div></div>`:''}
    </article>`;
  }).join('');
}
$('#lens-body').addEventListener('click',e=>{
  const assignBtn=e.target.closest('[data-assign]');
  if(assignBtn){
    const [name,,themes]=LENSES[lensKey].items[+assignBtn.dataset.pi];
    const key=lensKey+':'+name;
    if(!Array.isArray(DB.lensAssign[key]))
      DB.lensAssign[key]=principleStories(lensKey,name,themes).map(s=>s.id);
    const id=assignBtn.dataset.assign,list=DB.lensAssign[key];
    DB.lensAssign[key]=list.includes(id)?list.filter(x=>x!==id):[...list,id];
    save();renderLens();return;
  }
  const card=e.target.closest('[data-principle]');
  if(card){const i=+card.dataset.principle;openPrinciple=openPrinciple===i?null:i;renderLens();}
});

/* ---------- data ---------- */
$('#export-json').addEventListener('click',()=>{
  download('behavioral-grid-backup.json',JSON.stringify(DB,null,2),'application/json');
  $('#data-note').textContent='Backup downloaded. Keep it somewhere safe — it contains your stories.';
});
$('#import-json').addEventListener('change',async e=>{
  const file=e.target.files[0];if(!file)return;
  try{
    const d=JSON.parse(await file.text());
    if(!d||!Array.isArray(d.stories))throw new Error('shape');
    DB={stories:d.stories,sessions:Array.isArray(d.sessions)?d.sessions:[],lensAssign:d.lensAssign||{}};
    save();renderStories();renderHistory();
    $('#data-note').textContent=`Imported ${DB.stories.length} stories and ${DB.sessions.length} sessions.`;
  }catch(err){$('#data-note').textContent='That file does not look like a Behavioral Grid backup.';}
  e.target.value='';
});
$('#wipe').addEventListener('click',()=>{
  if(!confirm('Delete all stories, scores, and assignments from this browser? Export a backup first if unsure.'))return;
  DB={stories:[],sessions:[],lensAssign:{}};save();
  renderStories();renderHistory();
  $('#data-note').textContent='Everything deleted. Fresh start.';
});

/* ---------- init ---------- */
renderStories();renderRubric();renderHistory();paintTimer();
