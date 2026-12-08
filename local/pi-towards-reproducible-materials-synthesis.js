const totalRuntime = 39;
const raw = [
  [1,'Capturing materials synthesis',0,13,'In FAIRmat, we are extending NOMAD to digitally capture how materials are synthesized and processed, connecting processing conditions to the resulting structure, properties, and performance.','Two sequential B-roll shots: first Martin Albrecht seated in a meeting, then Martin talking with a scientist. User-supplied screenshots as the footage references.','TBC',['Martin Albrecht'],'camera'],
  [2,'FAIR data guides new materials',13,18,'By making synthesis data structured and FAIR, researchers can compare synthesis routes across studies, understand how processing affects material quality, and ultimately use existing data to guide development of novel materials.','Camera footage of Martin Albrecht speaking in front of an illustrated synthesis backdrop showing synthesis methods, processing, and functional materials. User-supplied screenshot as the framing reference.','TBC',['Martin Albrecht'],'camera'],
  [3,'Website and Discord',31,4,'','Full-frame NOMAD website and Discord QR-code information card, using the supplied image.','Graphic',['No speaker'],'screen']
];
const scenes = raw.map(([id,title,start,duration,sentence,footage,location,actors,type]) => ({id,title,start,duration,sentence,footage,location,actors,type}));
let active=0,time=0,playing=false,timer=null;const $=id=>document.getElementById(id),fmt=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function renderList(){const q=$('search').value.toLowerCase(),visible=scenes.filter(s=>`${s.title} ${s.sentence} ${s.location}`.toLowerCase().includes(q));$('count').textContent=visible.length;$('sentence-list').innerHTML=visible.map(s=>`<button data-id="${s.id}" class="sentence-item ${s.id===scenes[active].id?'is-active':''}"><span class="scene-number">${String(s.id).padStart(2,'0')}</span><span class="sentence-copy"><strong>${s.title}</strong><span>${s.sentence}</span><small>${fmt(s.start)} – ${fmt(s.start+s.duration)}</small></span></button>`).join('')||'<div class="empty">No matching sentences</div>';document.querySelectorAll('.sentence-item').forEach(b=>b.onclick=()=>select(+b.dataset.id-1))}
function renderTrack(){$('track').innerHTML=scenes.map((s,i)=>`<button data-index="${i}" aria-label="Scene ${s.id}: ${s.title}" class="clip clip-${s.type} ${i===active?'is-active':''}" style="width:${(s.duration/totalRuntime)*100}%"><span>${s.id}</span></button>`).join('');$('scene-dots').innerHTML=scenes.map((s,i)=>`<button data-index="${i}" aria-label="Go to scene ${s.id}" class="${i===active?'active':''}"></button>`).join('');document.querySelectorAll('[data-index]').forEach(b=>b.onclick=()=>select(+b.dataset.index))}
function render(){const s=scenes[active];$('timecode').textContent=fmt(time);$('playhead').style.left=`${(time/totalRuntime)*100}%`;$('scrubber').value=time;$('scene-counter').textContent=`SCENE ${String(s.id).padStart(2,'0')} OF ${scenes.length}`;$('duration').textContent=`${s.duration} SEC`;$('preview').className=`preview preview-${s.type}`;$('shot-label').textContent=`FOOTAGE ${String(s.id).padStart(2,'0')} · ${s.type==='screen'?'SCREEN RECORDING':s.type==='mixed'?'MIXED MEDIA':'CAMERA FOOTAGE'}`;$('normal-preview').hidden=false;$('preview-location').textContent=s.location;$('triangle-preview').hidden=true;$('scene1-shot-list').hidden=true;$('standard-footage').hidden=false;$('footage').textContent=s.footage;$('location').textContent=s.location;$('actors').innerHTML=s.actors.map(a=>`<em>${a}</em>`).join('');$('preview-time').textContent=`${fmt(s.start)} – ${fmt(s.start+s.duration)}`;$('quote').textContent=`“${s.sentence}”`;$('detail-duration').textContent=`${s.duration} seconds`;$('previous').disabled=active===0;$('next').disabled=active===scenes.length-1;renderList();renderTrack()}
const synthesisRender=render;
const scene1Shots=[
  {id:'1.1',image:'../public/pi-towards-reproducible-materials-synthesis-scene-01-shot-01-meeting.png',title:'First: in the meeting',description:'Start with Martin Albrecht seated in a meeting with other participants.',location:'TBC',actors:['Martin Albrecht','Other participants TBC'],type:'camera',note:'Original B-roll footage reference: 24:02 - 24:07.'},
  {id:'1.2',image:'../public/pi-towards-reproducible-materials-synthesis-scene-01-shot-02-scientist-discussion.png',title:'Then: scientist discussion',description:'Then cut to Martin Albrecht talking with a scientist beside a table, with a laptop visible.',location:'TBC',actors:['Martin Albrecht','Scientist TBC'],type:'camera',note:'Original B-roll footage reference: 16:25 - 17:00.'}
];
const sceneReferences={
  2:{image:'pi-towards-reproducible-materials-synthesis-scene-02-camera-reference.png',alt:'Camera-footage reference for Martin Albrecht speaking in front of an illustrated synthesis backdrop with synthesis methods, processing, and functional materials'}
};
const sceneNotes={1:'Use the meeting shot first (original B-roll 24:02 - 24:07), then the scientist discussion (original B-roll 16:25 - 17:00). The two shots share the existing 13-second scene.'};
const defaultProductionNote=$('production-note-text').textContent;
render=function(){
  synthesisRender();
  const scene=scenes[active],reference=sceneReferences[scene.id],isSceneOne=scene.id===1;
  $('victoria-preview').hidden=!reference;
  $('normal-preview').hidden=Boolean(reference)||isSceneOne;
  $('triangle-preview').hidden=!isSceneOne;
  $('scene1-shot-list').hidden=!isSceneOne;
  $('standard-footage').hidden=isSceneOne;
  if(isSceneOne){
    $('triangle-preview').innerHTML=scene1Shots.map(shot=>`<figure class="triangle-shot"><img src="${shot.image}" alt="${shot.description}"><figcaption><b>FOOTAGE ${shot.id}: CAMERA FOOTAGE</b><span>${shot.title}</span></figcaption></figure>`).join('');
    $('scene1-shot-list').innerHTML=scene1Shots.map(shot=>`<article class="shot-detail"><div class="shot-detail-number">${shot.id}</div><div><strong>${shot.title}</strong><p>${shot.description}</p><dl><div><dt>LOCATION</dt><dd>${shot.location}</dd></div><div><dt>ACTORS</dt><dd>${shot.actors.join(', ')}</dd></div><div class="shot-note"><dt>PRODUCTION</dt><dd>${shot.note}</dd></div></dl></div></article>`).join('');
  }
  if(reference){$('victoria-preview').src=`../public/${reference.image}`;$('victoria-preview').alt=reference.alt}
  $('production-note-text').textContent=sceneNotes[scene.id]||defaultProductionNote;
};
function select(i){active=Math.max(0,Math.min(scenes.length-1,i));time=scenes[active].start;render()}function seek(value){time=Math.max(0,Math.min(totalRuntime,value));active=Math.max(0,scenes.findLastIndex(s=>s.start<=time));render()}
$('play').onclick=()=>{playing=!playing;$('play').textContent=playing?'Ⅱ':'▶';if(playing){timer=setInterval(()=>{time=Math.min(totalRuntime,time+.1);active=Math.max(0,scenes.findLastIndex(s=>s.start<=time));render();if(time>=totalRuntime){playing=false;$('play').textContent='▶';clearInterval(timer)}},100)}else clearInterval(timer)};$('scrubber').max=totalRuntime;$('scrubber').oninput=e=>seek(+e.target.value);$('previous').onclick=()=>select(active-1);$('next').onclick=()=>select(active+1);$('search').oninput=renderList;$('toggle').onclick=()=>{const open=$('toggle').getAttribute('aria-checked')==='true';$('toggle').setAttribute('aria-checked',String(!open));$('details').hidden=open;$('reopen').hidden=!open};$('reopen').onclick=()=>$('toggle').click();render();
