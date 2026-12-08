const totalRuntime = 32;
const raw = [
  [1,'Methods, scales, and workflows',0,5,'Materials simulations span many methods, length scales, and computational workflows.','Camera footage zoomed in on a laptop showing Silvana Botti speaking remotely. User-supplied screenshot as the framing reference.','TBC',['Silvana Botti (on screen)','Viewer TBC'],'camera'],
  [2,'Interoperable and reproducible calculations',5,7,'In FAIRmat, we are extending NOMAD to make these calculations interoperable and reproducible.','Camera footage of participants discussing around a meeting table with laptops, using the supplied screenshot as the visual reference.','TBC',['Participants TBC'],'camera'],
  [3,'Comparison, reuse, and benchmarks',12,12,'Researchers can compare results across methods, reuse computational data and workflows, and create benchmark datasets that support new approaches to data-driven materials discovery.','Silvana Botti speaking to camera, shown full-frame using the supplied speaker image.','TBC',['Silvana Botti'],'camera'],
  [4,'Website and Discord',24,4,'','Full-frame NOMAD website and Discord QR-code information card, using the supplied image.','Graphic',['No speaker'],'screen']
];
const scenes = raw.map(([id,title,start,duration,sentence,footage,location,actors,type]) => ({id,title,start,duration,sentence,footage,location,actors,type}));
let active=0,time=0,playing=false,timer=null;const $=id=>document.getElementById(id),fmt=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function renderList(){const q=$('search').value.toLowerCase(),visible=scenes.filter(s=>`${s.title} ${s.sentence} ${s.location}`.toLowerCase().includes(q));$('count').textContent=visible.length;$('sentence-list').innerHTML=visible.map(s=>`<button data-id="${s.id}" class="sentence-item ${s.id===scenes[active].id?'is-active':''}"><span class="scene-number">${String(s.id).padStart(2,'0')}</span><span class="sentence-copy"><strong>${s.title}</strong><span>${s.sentence}</span><small>${fmt(s.start)} – ${fmt(s.start+s.duration)}</small></span></button>`).join('')||'<div class="empty">No matching sentences</div>';document.querySelectorAll('.sentence-item').forEach(b=>b.onclick=()=>select(+b.dataset.id-1))}
function renderTrack(){$('track').innerHTML=scenes.map((s,i)=>`<button data-index="${i}" aria-label="Scene ${s.id}: ${s.title}" class="clip clip-${s.type} ${i===active?'is-active':''}" style="width:${(s.duration/totalRuntime)*100}%"><span>${s.id}</span></button>`).join('');$('scene-dots').innerHTML=scenes.map((s,i)=>`<button data-index="${i}" aria-label="Go to scene ${s.id}" class="${i===active?'active':''}"></button>`).join('');document.querySelectorAll('[data-index]').forEach(b=>b.onclick=()=>select(+b.dataset.index))}
function render(){const s=scenes[active];$('timecode').textContent=fmt(time);$('playhead').style.left=`${(time/totalRuntime)*100}%`;$('scrubber').value=time;$('scene-counter').textContent=`SCENE ${String(s.id).padStart(2,'0')} OF ${scenes.length}`;$('duration').textContent=`${s.duration} SEC`;$('preview').className=`preview preview-${s.type}`;$('shot-label').textContent=`FOOTAGE ${String(s.id).padStart(2,'0')} · ${s.type==='screen'?'SCREEN RECORDING':s.type==='mixed'?'MIXED MEDIA':'CAMERA FOOTAGE'}`;$('normal-preview').hidden=false;$('preview-location').textContent=s.location;$('triangle-preview').hidden=true;$('scene1-shot-list').hidden=true;$('standard-footage').hidden=false;$('footage').textContent=s.footage;$('location').textContent=s.location;$('actors').innerHTML=s.actors.map(a=>`<em>${a}</em>`).join('');$('preview-time').textContent=`${fmt(s.start)} – ${fmt(s.start+s.duration)}`;$('quote').textContent=`“${s.sentence}”`;$('detail-duration').textContent=`${s.duration} seconds`;$('previous').disabled=active===0;$('next').disabled=active===scenes.length-1;renderList();renderTrack()}
const computationalRender=render;
const sceneReferences={
  1:{image:'pi-connecting-computational-materials-data-scene-01-laptop-video.png',alt:'Camera-footage reference showing a laptop with Silvana Botti speaking remotely on its screen'},
  2:{image:'pi-connecting-computational-materials-data-scene-02-group-discussion.png',alt:'Camera-footage reference showing participants discussing around a meeting table with laptops'},
  3:{image:'speaker-silvana-botti-remote.png',alt:'Silvana Botti speaking directly to camera, shown full-frame'}
};
const sceneNotes={
  1:'Zoom in on the laptop showing Silvana speaking remotely.',
  2:'Original B-roll footage reference: 20:07 - 20:15.'
};
const defaultProductionNote=$('production-note-text').textContent;
render=function(){
  computationalRender();
  const scene=scenes[active],reference=sceneReferences[scene.id];
  $('victoria-preview').hidden=!reference;
  $('normal-preview').hidden=Boolean(reference);
  if(reference){$('victoria-preview').src=`../public/${reference.image}`;$('victoria-preview').alt=reference.alt}
  $('production-note-text').textContent=sceneNotes[scene.id]||defaultProductionNote;
};
function select(i){active=Math.max(0,Math.min(scenes.length-1,i));time=scenes[active].start;render()}function seek(value){time=Math.max(0,Math.min(totalRuntime,value));active=Math.max(0,scenes.findLastIndex(s=>s.start<=time));render()}
$('play').onclick=()=>{playing=!playing;$('play').textContent=playing?'Ⅱ':'▶';if(playing){timer=setInterval(()=>{time=Math.min(totalRuntime,time+.1);active=Math.max(0,scenes.findLastIndex(s=>s.start<=time));render();if(time>=totalRuntime){playing=false;$('play').textContent='▶';clearInterval(timer)}},100)}else clearInterval(timer)};$('scrubber').max=totalRuntime;$('scrubber').oninput=e=>seek(+e.target.value);$('previous').onclick=()=>select(active-1);$('next').onclick=()=>select(active+1);$('search').oninput=renderList;$('toggle').onclick=()=>{const open=$('toggle').getAttribute('aria-checked')==='true';$('toggle').setAttribute('aria-checked',String(!open));$('details').hidden=open;$('reopen').hidden=!open};$('reopen').onclick=()=>$('toggle').click();render();
