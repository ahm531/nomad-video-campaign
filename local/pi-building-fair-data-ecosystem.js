const totalRuntime = 61;
const raw = [
  [1,'A wide scientific community',0,11,'As a unique data platform for material synthesis, experiments, computations, and data-driven approaches, NOMAD embraces a very wide scientific community.','Claudia Draxl speaking to camera, shown full-frame using the newly supplied scene 1 image.','TBC',['Claudia Draxl'],'camera'],
  [2,'FAIR principles and community-led development',11,14,'It provides sustainability following FAIR and open science principles. In our developments, we live a bottom-up approach which is driven by around 100 leading scientists from various fields.','Two sequential B-roll shots: first the EB meeting, then the meeting room. Transition to the second shot at “which is driven by”. User-supplied screenshots as the footage references.','TBC',['Claudia Draxl','Participants TBC'],'camera'],
  [3,'An interdisciplinary team',25,12,'Thanks to funding through the German research data initiative, we could create an interdisciplinary team of about 30 young, enthusiastic co-workers.','Two sequential B-roll shots: start with a zoom-in on the building without people, then show the team celebrating outside. User-supplied screenshots as the footage references.','TBC',['Team members TBC'],'camera'],
  [4,'Tools for the materials data lifecycle',37,7,'Together they built all the tools for processing, storing, analyzing, sharing, and reusing materials data.','B-roll of participants discussing together around a table with a laptop and notes, using the supplied screenshot as the footage reference.','TBC',['Participants TBC'],'camera'],
  [5,'A growing NOMAD ecosystem',44,9,'I’m very happy to see how fast the NOMAD ecosystem is growing and how well it is adopted worldwide to create knowledge out of data.','Claudia Draxl speaking to camera, shown full-frame using the previously supplied speaker image.','TBC',['Claudia Draxl'],'camera'],
  [6,'Website and Discord',53,4,'','Full-frame NOMAD website and Discord QR-code information card, using the supplied image.','Graphic',['No speaker'],'screen']
];
const scenes = raw.map(([id,title,start,duration,sentence,footage,location,actors,type]) => ({id,title,start,duration,sentence,footage,location,actors,type}));
let active=0,time=0,playing=false,timer=null;const $=id=>document.getElementById(id),fmt=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function renderList(){const q=$('search').value.toLowerCase(),visible=scenes.filter(s=>`${s.title} ${s.sentence} ${s.location}`.toLowerCase().includes(q));$('count').textContent=visible.length;$('sentence-list').innerHTML=visible.map(s=>`<button data-id="${s.id}" class="sentence-item ${s.id===scenes[active].id?'is-active':''}"><span class="scene-number">${String(s.id).padStart(2,'0')}</span><span class="sentence-copy"><strong>${s.title}</strong><span>${s.sentence}</span><small>${fmt(s.start)} – ${fmt(s.start+s.duration)}</small></span></button>`).join('')||'<div class="empty">No matching sentences</div>';document.querySelectorAll('.sentence-item').forEach(b=>b.onclick=()=>select(+b.dataset.id-1))}
function renderTrack(){$('track').innerHTML=scenes.map((s,i)=>`<button data-index="${i}" aria-label="Scene ${s.id}: ${s.title}" class="clip clip-${s.type} ${i===active?'is-active':''}" style="width:${(s.duration/totalRuntime)*100}%"><span>${s.id}</span></button>`).join('');$('scene-dots').innerHTML=scenes.map((s,i)=>`<button data-index="${i}" aria-label="Go to scene ${s.id}" class="${i===active?'active':''}"></button>`).join('');document.querySelectorAll('[data-index]').forEach(b=>b.onclick=()=>select(+b.dataset.index))}
function render(){const s=scenes[active];$('timecode').textContent=fmt(time);$('playhead').style.left=`${(time/totalRuntime)*100}%`;$('scrubber').value=time;$('scene-counter').textContent=`SCENE ${String(s.id).padStart(2,'0')} OF ${scenes.length}`;$('duration').textContent=`${s.duration} SEC`;$('preview').className=`preview preview-${s.type}`;$('shot-label').textContent=`FOOTAGE ${String(s.id).padStart(2,'0')} · ${s.type==='screen'?'SCREEN RECORDING':s.type==='mixed'?'MIXED MEDIA':'CAMERA FOOTAGE'}`;$('normal-preview').hidden=false;$('preview-location').textContent=s.location;$('triangle-preview').hidden=true;$('scene1-shot-list').hidden=true;$('standard-footage').hidden=false;$('footage').textContent=s.footage;$('location').textContent=s.location;$('actors').innerHTML=s.actors.map(a=>`<em>${a}</em>`).join('');$('preview-time').textContent=`${fmt(s.start)} – ${fmt(s.start+s.duration)}`;$('quote').textContent=`“${s.sentence}”`;$('detail-duration').textContent=`${s.duration} seconds`;$('previous').disabled=active===0;$('next').disabled=active===scenes.length-1;renderList();renderTrack()}
const ecosystemRender=render;
const scene2Shots=[
  {id:'2.1',image:'../public/pi-building-fair-data-ecosystem-scene-02-shot-01-eb-meeting.png',title:'First: EB meeting',description:'Start with the EB meeting, showing Claudia Draxl and other participants seated around the table with laptops.',location:'TBC',actors:['Claudia Draxl','Participants TBC'],type:'camera',note:'Original B-roll footage reference: 20:58 - 21:13. Cut to the meeting room at “which is driven by”.'},
  {id:'2.2',image:'../public/pi-building-fair-data-ecosystem-scene-02-shot-02-meeting-room.png',title:'Then: meeting room',description:'Then cut to a wide view of the meeting-room audience, seen through the doorway.',location:'TBC',actors:['Participants TBC'],type:'camera',note:'Original B-roll footage reference: 26:51 - 27:24. Begin this shot at “which is driven by”.'}
];
const scene3Shots=[
  {id:'3.1',image:'../public/pi-building-fair-data-ecosystem-scene-03-shot-01-building-exterior.png',title:'First: building exterior',description:'Start with the building exterior without people, zooming in toward the building.',location:'TBC',actors:['No people'],type:'camera',note:'Original B-roll footage reference: 2:27 - 2:40. Use the building shot without people and zoom in.'},
  {id:'3.2',image:'../public/pi-building-fair-data-ecosystem-scene-03-shot-02-team-celebration.png',title:'Then: team celebrating',description:'Then cut to the team celebrating together outside the building.',location:'TBC',actors:['Team members TBC'],type:'camera',note:'Original B-roll footage reference: 5:35 - 5:45. Follow the empty-building shot with the team celebrating.'}
];
const sceneReferences={
  1:{image:'pi-building-fair-data-ecosystem-scene-01-claudia-statement.png',alt:'Claudia Draxl speaking to camera about the wide scientific community served by NOMAD'},
  4:{image:'pi-building-fair-data-ecosystem-scene-04-group-discussion.png',alt:'B-roll reference showing participants discussing around a table with a laptop and notes'},
  5:{image:'speaker-claudia-draxl-camera.png',alt:'Claudia Draxl speaking to camera about the growing NOMAD ecosystem'}
};
const sceneNotes={4:'Original B-roll footage reference: 19:44 - 19:52. Participants discussing together around a table.'};
const defaultProductionNote=$('production-note-text').textContent;
render=function(){
  ecosystemRender();
  const scene=scenes[active],reference=sceneReferences[scene.id],shots=scene.id===2?scene2Shots:scene.id===3?scene3Shots:null;
  $('victoria-preview').hidden=!reference;
  $('normal-preview').hidden=Boolean(reference)||Boolean(shots);
  $('triangle-preview').hidden=!shots;
  $('scene1-shot-list').hidden=!shots;
  $('standard-footage').hidden=Boolean(shots);
  if(reference){$('victoria-preview').src=`../public/${reference.image}`;$('victoria-preview').alt=reference.alt}
  $('production-note-text').textContent=sceneNotes[scene.id]||defaultProductionNote;
  if(shots){
    $('triangle-preview').innerHTML=shots.map(shot=>`<figure class="triangle-shot"><img src="${shot.image}" alt="${shot.description}"><figcaption><b>FOOTAGE ${shot.id}: CAMERA FOOTAGE</b><span>${shot.title}</span></figcaption></figure>`).join('');
    $('scene1-shot-list').innerHTML=shots.map(shot=>`<article class="shot-detail"><div class="shot-detail-number">${shot.id}</div><div><strong>${shot.title}</strong><p>${shot.description}</p><dl><div><dt>LOCATION</dt><dd>${shot.location}</dd></div><div><dt>ACTORS</dt><dd>${shot.actors.join(', ')}</dd></div><div class="shot-note"><dt>PRODUCTION</dt><dd>${shot.note}</dd></div></dl></div></article>`).join('');
  }
};
function select(i){active=Math.max(0,Math.min(scenes.length-1,i));time=scenes[active].start;render()}function seek(value){time=Math.max(0,Math.min(totalRuntime,value));active=Math.max(0,scenes.findLastIndex(s=>s.start<=time));render()}
$('play').onclick=()=>{playing=!playing;$('play').textContent=playing?'Ⅱ':'▶';if(playing){timer=setInterval(()=>{time=Math.min(totalRuntime,time+.1);active=Math.max(0,scenes.findLastIndex(s=>s.start<=time));render();if(time>=totalRuntime){playing=false;$('play').textContent='▶';clearInterval(timer)}},100)}else clearInterval(timer)};$('scrubber').max=totalRuntime;$('scrubber').oninput=e=>seek(+e.target.value);$('previous').onclick=()=>select(active-1);$('next').onclick=()=>select(active+1);$('search').oninput=renderList;$('toggle').onclick=()=>{const open=$('toggle').getAttribute('aria-checked')==='true';$('toggle').setAttribute('aria-checked',String(!open));$('details').hidden=open;$('reopen').hidden=!open};$('reopen').onclick=()=>$('toggle').click();render();
