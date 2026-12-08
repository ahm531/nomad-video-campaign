const totalRuntime = 39;

const scene1Shots = [
  { id: '1.1', image: '../public/developers-domain-search-apps-scene-01-shot-01-julia-office.png', title: 'First: Julia in the office', description: 'Start with Julia working at her desk in the office, viewed from the side.', location: 'Room 1.106', actors: ['Julia Schumann'], type: 'camera', note: 'Start with Julia in the office, then switch to the over-the-shoulder view.' },
  { id: '1.2', image: '../public/developers-domain-search-apps-scene-01-shot-02-over-shoulder.png', title: 'Then: over the shoulder', description: 'Then cut to an over-the-shoulder view of Julia working with the NOMAD dashboard on her monitor.', location: 'Room 1.106', actors: ['Julia Schumann'], type: 'camera', note: 'Original B-roll footage reference: 0:14 - 0:22.' }
];

const scene2Shots = [
  { id: '2.1', image: '../public/developers-domain-search-apps-scene-02-julia-camera.png', title: 'Julia speaks to camera', description: 'Julia speaks to camera in front of the heterogeneous catalysis interface, shown full-frame using the supplied image.', location: 'Room 1.106', actors: ['Julia Schumann'], type: 'camera' }
];

const scene3Shots = [
  { id: '3.1', image: '../public/developers-search-apps-scene-02-catalysis-app.png', title: 'Catalysis search app', description: 'Full-frame screen recording of the NOMAD catalysis search app, using the existing interface image from the former scene 2.', location: 'Screen recording', actors: ['Screen only'], type: 'screen' }
];

const raw = [
[1,'Catalysis search apps',0,9,'NOMAD lets researchers explore millions of materials data entries, with powerful search and filtering across materials, properties and methods.','Two sequential camera shots: start with Julia working at her desk in the office, then switch to an over-the-shoulder view of the NOMAD dashboard on her monitor.','Room 1.106',['Julia Schumann'],'camera'],
  [2,'Tailored search apps',9,12,'For specific domains such as solar cell research and heterogeneous catalysis, we have curated thousands of data entries and developed tailored search apps to make these data …','Julia speaks to camera in front of the heterogeneous catalysis interface, shown full-frame using the supplied image.','Room 1.106',['Julia Schumann'],'camera'],
  [3,'Domain-specific interfaces',21,10,'accessible through domain-specific interfaces. For example, you can search catalytic reactions by reaction conditions, selectivities, or conversions.','Full-frame screen recording of the NOMAD catalysis search app, using the existing interface image from the former scene 2.','Screen recording',['Screen only'],'screen'],
  [4,'Join the community',31,4,'For more information, visit our website or join us on Discord.','Julia speaks to camera with the screen behind her.','Room 1.106',['Julia Schumann'],'camera']
];

const scenes = raw.map(([id,title,start,duration,sentence,footage,location,actors,type]) => ({id,title,start,duration,sentence,footage,location,actors,type}));
let active=0,time=0,playing=false,timer=null;const $=id=>document.getElementById(id),fmt=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function renderList(){const q=$('search').value.toLowerCase(),visible=scenes.filter(s=>`${s.title} ${s.sentence} ${s.location}`.toLowerCase().includes(q));$('count').textContent=visible.length;$('sentence-list').innerHTML=visible.map(s=>`<button data-id="${s.id}" class="sentence-item ${s.id===scenes[active].id?'is-active':''}"><span class="scene-number">${String(s.id).padStart(2,'0')}</span><span class="sentence-copy"><strong>${s.title}</strong><span>${s.sentence}</span><small>${fmt(s.start)} – ${fmt(s.start+s.duration)}</small></span></button>`).join('')||'<div class="empty">No matching sentences</div>';document.querySelectorAll('.sentence-item').forEach(b=>b.onclick=()=>select(+b.dataset.id-1))}
function renderTrack(){$('track').innerHTML=scenes.map((s,i)=>`<button data-index="${i}" aria-label="Scene ${s.id}: ${s.title}" class="clip clip-${s.type} ${i===active?'is-active':''}" style="width:${(s.duration/totalRuntime)*100}%"><span>${s.id}</span></button>`).join('');$('scene-dots').innerHTML=scenes.map((s,i)=>`<button data-index="${i}" aria-label="Go to scene ${s.id}" class="${i===active?'active':''}"></button>`).join('');document.querySelectorAll('[data-index]').forEach(b=>b.onclick=()=>select(+b.dataset.index))}
function render(){
  const s=scenes[active];
  const isSceneOne=s.id===1;
  const reference=s.id===2?scene2Shots[0]:s.id===3?scene3Shots[0]:s.id===4?{image:'../public/speaker-julia-schumann-camera.png',description:'Julia Schumann speaking to camera'}:null;
  $('timecode').textContent=fmt(time);
  $('playhead').style.left=`${(time/totalRuntime)*100}%`;
  $('scrubber').value=time;
  $('scene-counter').textContent=`SCENE ${String(s.id).padStart(2,'0')} OF ${scenes.length}`;
  $('duration').textContent=`${s.duration} SEC`;
  $('preview').className=`preview preview-${s.type}`;
  $('shot-label').textContent=`FOOTAGE ${String(s.id).padStart(2,'0')} · ${s.type==='screen'?'SCREEN RECORDING':s.type==='mixed'?'MIXED MEDIA':'CAMERA FOOTAGE'}`;
  $('normal-preview').hidden=true;
  $('preview-location').textContent=s.location;
  $('victoria-preview').hidden=!reference;
  $('triangle-preview').hidden=!isSceneOne;
  $('end-card').hidden=true;
  $('scene1-shot-list').hidden=!isSceneOne;
  $('standard-footage').hidden=isSceneOne;
  $('footage').textContent=s.footage;
  $('location').textContent=s.location;
  $('actors').innerHTML=s.actors.map(a=>`<em>${a}</em>`).join('');
  $('preview-time').textContent=`${fmt(s.start)} – ${fmt(s.start+s.duration)}`;
  $('quote').textContent=s.sentence?`“${s.sentence}”`:'';
  $('detail-duration').textContent=`${s.duration} seconds`;
  $('previous').disabled=active===0;
  $('next').disabled=active===scenes.length-1;
  if(reference){
    $('victoria-preview').src=reference.image;
    $('victoria-preview').alt=reference.description;
    $('victoria-preview').style.objectFit='contain';
    $('victoria-preview').style.objectPosition='center';
  }
  if(isSceneOne){
    $('triangle-preview').className='triangle-preview two-shot-array domain-search-opening';
    $('triangle-preview').innerHTML=scene1Shots.map(shot=>`<figure class="triangle-shot"><img src="${shot.image}" alt="${shot.description}"><figcaption><b>FOOTAGE ${shot.id}: CAMERA FOOTAGE</b><span>${shot.title}</span></figcaption></figure>`).join('');
  }
  renderList();
  renderTrack();
}
function select(i){active=Math.max(0,Math.min(scenes.length-1,i));time=scenes[active].start;render()}function seek(value){time=Math.max(0,Math.min(totalRuntime,value));active=Math.max(0,scenes.findLastIndex(s=>s.start<=time));render()}
$('play').onclick=()=>{playing=!playing;$('play').textContent=playing?'Ⅱ':'▶';if(playing){timer=setInterval(()=>{time=Math.min(totalRuntime,time+.1);active=Math.max(0,scenes.findLastIndex(s=>s.start<=time));render();if(time>=totalRuntime){playing=false;$('play').textContent='▶';clearInterval(timer)}},100)}else clearInterval(timer)};$('scrubber').max=totalRuntime;$('scrubber').oninput=e=>seek(+e.target.value);$('previous').onclick=()=>select(active-1);$('next').onclick=()=>select(active+1);$('search').oninput=renderList;$('toggle').onclick=()=>{const open=$('toggle').getAttribute('aria-checked')==='true';$('toggle').setAttribute('aria-checked',String(!open));$('details').hidden=open;$('reopen').hidden=!open};$('reopen').onclick=()=>$('toggle').click();render();
