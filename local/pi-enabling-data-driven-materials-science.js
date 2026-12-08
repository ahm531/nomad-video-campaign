const totalRuntime = 36;
const raw = [
  [1,'NOMAD data for machine learning and AI',0,7,'NOMAD provides a growing resource of materials data upon which we can now build with machine learning and AI.','B-roll of the NOMAD banner and display table, using the supplied screenshot as the footage reference.','TBC',['Background participants TBC'],'camera'],
  [2,'A community of materials informatics experts',7,10,'We bring to FAIRmat a European community of experts in materials informatics who will contribute novel AI tools to exploit NOMAD datasets and generate new knowledge.','Two sequential B-roll shots: first the meeting room, then a group discussion in the room. User-supplied screenshots as the footage references.','TBC',['Participants TBC'],'camera'],
  [3,'Lowering barriers to AI',17,11,'By automating machine learning, we aim to lower the barriers for AI use and help more of our colleagues integrate it into both computational and experimental materials research.','Milica Todorovic speaking directly to camera in front of an illustrated data and AI backdrop. User-supplied screenshot as the framing reference.','TBC',['Milica Todorovic'],'camera'],
  [4,'Website and Discord',28,4,'','Full-frame NOMAD website and Discord QR-code information card, using the supplied image.','Graphic',['No speaker'],'screen']
];
const scenes = raw.map(([id,title,start,duration,sentence,footage,location,actors,type]) => ({id,title,start,duration,sentence,footage,location,actors,type}));
let active=0,time=0,playing=false,timer=null;const $=id=>document.getElementById(id),fmt=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function renderList(){const q=$('search').value.toLowerCase(),visible=scenes.filter(s=>`${s.title} ${s.sentence} ${s.location}`.toLowerCase().includes(q));$('count').textContent=visible.length;$('sentence-list').innerHTML=visible.map(s=>`<button data-id="${s.id}" class="sentence-item ${s.id===scenes[active].id?'is-active':''}"><span class="scene-number">${String(s.id).padStart(2,'0')}</span><span class="sentence-copy"><strong>${s.title}</strong><span>${s.sentence}</span><small>${fmt(s.start)} – ${fmt(s.start+s.duration)}</small></span></button>`).join('')||'<div class="empty">No matching sentences</div>';document.querySelectorAll('.sentence-item').forEach(b=>b.onclick=()=>select(+b.dataset.id-1))}
function renderTrack(){$('track').innerHTML=scenes.map((s,i)=>`<button data-index="${i}" aria-label="Scene ${s.id}: ${s.title}" class="clip clip-${s.type} ${i===active?'is-active':''}" style="width:${(s.duration/totalRuntime)*100}%"><span>${s.id}</span></button>`).join('');$('scene-dots').innerHTML=scenes.map((s,i)=>`<button data-index="${i}" aria-label="Go to scene ${s.id}" class="${i===active?'active':''}"></button>`).join('');document.querySelectorAll('[data-index]').forEach(b=>b.onclick=()=>select(+b.dataset.index))}
function render(){const s=scenes[active];$('timecode').textContent=fmt(time);$('playhead').style.left=`${(time/totalRuntime)*100}%`;$('scrubber').value=time;$('scene-counter').textContent=`SCENE ${String(s.id).padStart(2,'0')} OF ${scenes.length}`;$('duration').textContent=`${s.duration} SEC`;$('preview').className=`preview preview-${s.type}`;$('shot-label').textContent=`FOOTAGE ${String(s.id).padStart(2,'0')} · ${s.type==='screen'?'SCREEN RECORDING':s.type==='mixed'?'MIXED MEDIA':'CAMERA FOOTAGE'}`;$('normal-preview').hidden=false;$('preview-location').textContent=s.location;$('triangle-preview').hidden=true;$('scene1-shot-list').hidden=true;$('standard-footage').hidden=false;$('footage').textContent=s.footage;$('location').textContent=s.location;$('actors').innerHTML=s.actors.map(a=>`<em>${a}</em>`).join('');$('preview-time').textContent=`${fmt(s.start)} – ${fmt(s.start+s.duration)}`;$('quote').textContent=`“${s.sentence}”`;$('detail-duration').textContent=`${s.duration} seconds`;$('previous').disabled=active===0;$('next').disabled=active===scenes.length-1;renderList();renderTrack()}
const aiBaseRender=render;
const scene2Shots=[
  {id:'2.1',image:'../public/pi-enabling-data-driven-materials-science-scene-02-shot-01-meeting-room.png',title:'First: meeting room',description:'Start with the meeting-room audience seated at tables with laptops.',location:'TBC',actors:['Participants TBC'],type:'camera',note:'Original B-roll footage reference: 26:35 - 26:39.'},
  {id:'2.2',image:'../public/pi-enabling-data-driven-materials-science-scene-02-shot-02-room-discussion.png',title:'Then: room discussion',description:'Then cut to participants discussing together around a table in the room.',location:'TBC',actors:['Participants TBC'],type:'camera',note:'Original B-roll footage reference: 19:20 - 19:25.'}
];
const sceneReferences={
  1:{image:'pi-enabling-data-driven-materials-science-scene-01-nomad-banner.png',alt:'B-roll reference showing a NOMAD banner and display table'},
  3:{image:'speaker-milica-todorovic-camera.png',alt:'Milica Todorovic speaking directly to camera in front of an illustrated data and AI backdrop'}
};
const sceneNotes={1:'Original B-roll footage reference: 2:01 - 2:10.'};
const defaultProductionNote=$('production-note-text').textContent;
render=function(){
  aiBaseRender();
  const scene=scenes[active],reference=sceneReferences[scene.id],isSceneTwo=scene.id===2;
  $('normal-preview').hidden=Boolean(reference)||isSceneTwo;
  $('victoria-preview').hidden=!reference;
  $('triangle-preview').hidden=!isSceneTwo;
  $('scene1-shot-list').hidden=!isSceneTwo;
  $('standard-footage').hidden=isSceneTwo;
  if(reference){$('victoria-preview').src=`../public/${reference.image}`;$('victoria-preview').alt=reference.alt}
  if(isSceneTwo){
    $('triangle-preview').innerHTML=scene2Shots.map(shot=>`<figure class="triangle-shot"><img src="${shot.image}" alt="${shot.description}"><figcaption><b>FOOTAGE ${shot.id}: CAMERA FOOTAGE</b><span>${shot.title}</span></figcaption></figure>`).join('');
    $('scene1-shot-list').innerHTML=scene2Shots.map(shot=>`<article class="shot-detail"><div class="shot-detail-number">${shot.id}</div><div><strong>${shot.title}</strong><p>${shot.description}</p><dl><div><dt>LOCATION</dt><dd>${shot.location}</dd></div><div><dt>ACTORS</dt><dd>${shot.actors.join(', ')}</dd></div><div class="shot-note"><dt>PRODUCTION</dt><dd>${shot.note}</dd></div></dl></div></article>`).join('');
  }
  $('production-note-text').textContent=sceneNotes[scene.id]||defaultProductionNote;
};
function select(i){active=Math.max(0,Math.min(scenes.length-1,i));time=scenes[active].start;render()}function seek(value){time=Math.max(0,Math.min(totalRuntime,value));active=Math.max(0,scenes.findLastIndex(s=>s.start<=time));render()}
$('play').onclick=()=>{playing=!playing;$('play').textContent=playing?'Ⅱ':'▶';if(playing){timer=setInterval(()=>{time=Math.min(totalRuntime,time+.1);active=Math.max(0,scenes.findLastIndex(s=>s.start<=time));render();if(time>=totalRuntime){playing=false;$('play').textContent='▶';clearInterval(timer)}},100)}else clearInterval(timer)};$('scrubber').max=totalRuntime;$('scrubber').oninput=e=>seek(+e.target.value);$('previous').onclick=()=>select(active-1);$('next').onclick=()=>select(active+1);$('search').oninput=renderList;$('toggle').onclick=()=>{const open=$('toggle').getAttribute('aria-checked')==='true';$('toggle').setAttribute('aria-checked',String(!open));$('details').hidden=open;$('reopen').hidden=!open};$('reopen').onclick=()=>$('toggle').click();render();
