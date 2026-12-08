const totalRuntime = 36;
const raw = [
  [1,'Moving science forward together',0,8,'As scientists, we move science forward by coming together, sharing knowledge, and building on each other’s work.','B-roll of a group gathered around a laptop at a NOMAD / FAIRmat display. User-supplied screenshot as the footage reference.','TBC',['Michael Krieger'],'camera'],
  [2,'Data- and AI-driven science',8,7,'With our NOMAD open-source software family, we are taking the next step towards data- and AI-driven science.','B-roll starting with a close-up of the NOMAD interface on a laptop screen, then zooming out to show the meeting participants in the background. User-supplied screenshot as the footage reference.','TBC',['Michael Krieger'],'camera'],
  [3,'Empowering the next generation',15,13,'Empowering our community and the next generation of scientists to embrace these tools and open up entirely new opportunities for scientific discovery — that’s what drives me at FAIRmat.','Camera footage of Michael Krieger speaking in front of an illustrated research-data backdrop. User-supplied screenshot as the framing reference.','TBC',['Michael Krieger'],'camera'],
  [4,'Find out more',28,4,'For more information, visit our website or join us on Discord.','Split screen: Michael Krieger speaking on the left two-thirds, with the supplied NOMAD website and Discord QR-code information card on the right third. Use the scene 3 speaker image as the camera-footage reference.','TBC',['Michael Krieger'],'camera']
];
const scenes = raw.map(([id,title,start,duration,sentence,footage,location,actors,type]) => ({id,title,start,duration,sentence,footage,location,actors,type}));
let active=0,time=0,playing=false,timer=null;const $=id=>document.getElementById(id),fmt=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function renderList(){const q=$('search').value.toLowerCase(),visible=scenes.filter(s=>`${s.title} ${s.sentence} ${s.location}`.toLowerCase().includes(q));$('count').textContent=visible.length;$('sentence-list').innerHTML=visible.map(s=>`<button data-id="${s.id}" class="sentence-item ${s.id===scenes[active].id?'is-active':''}"><span class="scene-number">${String(s.id).padStart(2,'0')}</span><span class="sentence-copy"><strong>${s.title}</strong><span>${s.sentence}</span><small>${fmt(s.start)} – ${fmt(s.start+s.duration)}</small></span></button>`).join('')||'<div class="empty">No matching sentences</div>';document.querySelectorAll('.sentence-item').forEach(b=>b.onclick=()=>select(+b.dataset.id-1))}
function renderTrack(){$('track').innerHTML=scenes.map((s,i)=>`<button data-index="${i}" aria-label="Scene ${s.id}: ${s.title}" class="clip clip-${s.type} ${i===active?'is-active':''}" style="width:${(s.duration/totalRuntime)*100}%"><span>${s.id}</span></button>`).join('');$('scene-dots').innerHTML=scenes.map((s,i)=>`<button data-index="${i}" aria-label="Go to scene ${s.id}" class="${i===active?'active':''}"></button>`).join('');document.querySelectorAll('[data-index]').forEach(b=>b.onclick=()=>select(+b.dataset.index))}
function render(){const s=scenes[active];$('timecode').textContent=fmt(time);$('playhead').style.left=`${(time/totalRuntime)*100}%`;$('scrubber').value=time;$('scene-counter').textContent=`SCENE ${String(s.id).padStart(2,'0')} OF ${scenes.length}`;$('duration').textContent=`${s.duration} SEC`;$('preview').className=`preview preview-${s.type}`;$('shot-label').textContent=`FOOTAGE ${String(s.id).padStart(2,'0')} · ${s.type==='screen'?'SCREEN RECORDING':s.type==='mixed'?'MIXED MEDIA':'CAMERA FOOTAGE'}`;$('normal-preview').hidden=false;$('preview-location').textContent=s.location;$('triangle-preview').hidden=true;$('scene1-shot-list').hidden=true;$('standard-footage').hidden=false;$('footage').textContent=s.footage;$('location').textContent=s.location;$('actors').innerHTML=s.actors.map(a=>`<em>${a}</em>`).join('');$('preview-time').textContent=`${fmt(s.start)} – ${fmt(s.start+s.duration)}`;$('quote').textContent=`“${s.sentence}”`;$('detail-duration').textContent=`${s.duration} seconds`;$('previous').disabled=active===0;$('next').disabled=active===scenes.length-1;renderList();renderTrack()}
const piStatementRender=render;
const sceneReferences={
  1:{image:'pi-bringing-nomad-into-research-practice-scene-01-b-roll-reference.png',alt:'B-roll reference showing a group discussing a laptop at a NOMAD and FAIRmat display'},
  2:{image:'pi-bringing-nomad-into-research-practice-scene-02-b-roll-reference.png',alt:'B-roll reference showing a close-up of the NOMAD interface on a laptop, with a hand pointing at the screen'},
  3:{image:'pi-bringing-nomad-into-research-practice-scene-03-camera-reference.png',alt:'Camera-footage reference for Michael Krieger’s statement, showing the speaker in front of an illustrated research-data backdrop'}
};
const sceneNotes={
  1:'B-roll video - suggested cut from 7:32',
  2:'B-roll from 11:35 to 11:42. Start zoomed in on the screen, then zoom out to show the meeting participants in the background.'
};
const defaultProductionNote=$('production-note-text').textContent;
render=function(){
  piStatementRender();
  const scene=scenes[active],reference=sceneReferences[scene.id];
  $('victoria-preview').hidden=!reference;
  $('normal-preview').hidden=Boolean(reference);
  if(reference){$('victoria-preview').src=`../public/${reference.image}`;$('victoria-preview').alt=reference.alt}
  $('production-note-text').textContent=sceneNotes[scene.id]||defaultProductionNote;
};
function select(i){active=Math.max(0,Math.min(scenes.length-1,i));time=scenes[active].start;render()}function seek(value){time=Math.max(0,Math.min(totalRuntime,value));active=Math.max(0,scenes.findLastIndex(s=>s.start<=time));render()}
$('play').onclick=()=>{playing=!playing;$('play').textContent=playing?'Ⅱ':'▶';if(playing){timer=setInterval(()=>{time=Math.min(totalRuntime,time+.1);active=Math.max(0,scenes.findLastIndex(s=>s.start<=time));render();if(time>=totalRuntime){playing=false;$('play').textContent='▶';clearInterval(timer)}},100)}else clearInterval(timer)};$('scrubber').max=totalRuntime;$('scrubber').oninput=e=>seek(+e.target.value);$('previous').onclick=()=>select(active-1);$('next').onclick=()=>select(active+1);$('search').oninput=renderList;$('toggle').onclick=()=>{const open=$('toggle').getAttribute('aria-checked')==='true';$('toggle').setAttribute('aria-checked',String(!open));$('details').hidden=open;$('reopen').hidden=!open};$('reopen').onclick=()=>$('toggle').click();render();
