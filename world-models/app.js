'use strict';
const $=id=>document.getElementById(id), panel=$('panel'), search=$('search');
const escapeText=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const slug=s=>s.toLowerCase().split(' (')[0].replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const families={
'VLA':'Scene + “retrieve red” → robot commands. The policy proposes a reach and grasp. The sequence alone does not tell us whether the bottle will move.',
'World model':'Scene + proposed grasp → predicted outcome. Compare a centered grasp with one offset to the left. A separate planner can choose between them.',
'Joint WAM':'Scene + “retrieve red” → commands and a corresponding predicted scene. Check whether executing those commands actually lifts the bottle.'};
for(const [name,desc] of Object.entries(families)){
 const b=document.createElement('button'); b.textContent=name;
 b.onclick=()=>{for(const e of $('families').children)e.setAttribute('aria-pressed',e===b); $('family').textContent=desc};
 $('families').append(b)
}
$('families').firstChild.click();
$('case').onchange=()=>{$('response').textContent=[
'Confirm availability and proceed if the reach is clear. Verify that the bottle moves with the gripper.',
'Verify bottle identity and destination, record the teammate’s contribution and skip redundant retrieval.',
'Visibility alone cannot establish completion. Pause the reach and obtain a fresh view before deciding.',
'Keep the step incomplete. Localize the dropped object and reassess whether retrieval is feasible before retrying.'
][$('case').selectedIndex]};
$('case').onchange();
async function start(){
 const files=await Promise.all(['concepts.txt','links.txt','sources.txt','updates.json'].map(async f=>{const r=await fetch(f,{cache:'no-cache'});if(!r.ok)throw Error(f);return (await r.text()).trim()}));
 const entries=s=>s.split(/\r?\n/).filter(Boolean).map(l=>l.split('|'));
 const papers=new Map(entries(files[2]).map(([id,by,title,topic,url])=>[id,{id,by,title,topic,url}]));
 const notes=JSON.parse(files[3]), terms=new Map(),groups=[];
 let group,refs;
 for(const [name,def,ids] of entries(files[0])){
 if(name.startsWith('@')){group=name.slice(1);groups.push(group);refs=def;continue}
 const id=slug(name);if(terms.has(id))throw Error(id);
 terms.set(id,{name,def,id,group,refs:ids||refs,edges:[]})
 }
 for(const [a,r,b] of entries(files[1])){
 terms.get(a).edges.push([r,b,false]);terms.get(b).edges.push([r,a,true])
 }
 const safeURL=s=>escapeText(new URL(s).protocol==='https:'?s:'#');
 const cite=ids=>'<div class="refs">'+ids.split(',').map(id=>{const p=papers.get(id);return '<a href="'+safeURL(p.url)+'" title="'+escapeText(p.title)+'">'+escapeText(p.by)+' ↗</a>'}).join('')+'</div>';
 document.querySelectorAll('[data-refs]').forEach(e=>e.innerHTML=cite(e.dataset.refs));
 const guide=[...document.querySelectorAll('article section')];
 const row=(href,title,desc)=>'<a class="row" href="'+href+'"><b>'+escapeText(title)+'</b><span>'+escapeText(desc)+'</span></a>';
 const termRow=t=>row('#graph/'+t.id,t.name,t.def);
 const paperRow=p=>row(safeURL(p.url),p.title+' ↗',p.by+' · '+p.topic);
 const heading=(title,sub)=>'<small>Robotics field guide</small><h1>'+title+'</h1><p>'+sub+'</p>';
 const options=(all,current)=>all.map(([key,name])=>'<option value="'+key+'" '+(key===current?'selected':'')+'>'+escapeText(name)+'</option>').join('');
 const all=[...terms.values()].sort((a,b)=>a.name.localeCompare(b.name));
 const link=t=>'<a href="#graph/'+t.id+'">'+escapeText(t.name)+'</a>';
 const groupLink=g=>'<a href="#glossary/'+slug(g)+'">'+escapeText(g)+'</a>';
 const dated=n=>'<div class="note"><small>Added '+escapeText(n.date)+'</small><h3>'+escapeText(n.title)+'</h3><p>'+escapeText(n.summary)+'</p><a href="'+safeURL(n.source)+'">'+escapeText(n.label)+' ↗</a> · '+link(terms.get(n.concept))+'</div>';
 function render(){
 const [part,id]=(location.hash.slice(1)||'guide').split('/');
 const page=['graph','glossary','papers','updates','search'].includes(part)?part:'guide';
 document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 $('guide').hidden=page!=='guide';panel.hidden=page==='guide';panel.innerHTML='';
 if(page!=='search')search.value='';
 let title='World models and world-action models';
 if(page==='graph'){
 const t=terms.get(id)||terms.get('world-model');title=t.name;
 const edge=([r,k,rev])=>'<a class="node" href="#graph/'+k+'">'+(rev?'<b>'+escapeText(terms.get(k).name)+'</b><span>'+escapeText(r)+' ← '+escapeText(t.name)+'</span>':'<span>'+escapeText(t.name)+' '+escapeText(r)+' →</span><b>'+escapeText(terms.get(k).name)+'</b>')+'</a>';
 const adjacent=t.edges.map(([r,k,rev])=>rev?'<a class="node" href="#graph/'+k+'"><b>'+escapeText(terms.get(k).name)+'</b><span>'+escapeText(r)+' → '+escapeText(t.name)+'</span></a>':edge([r,k,rev])).join('');
 const peers=all.filter(p=>p.group===t.group&&p!==t&&!t.edges.some(e=>e[1]===p.id));
 panel.innerHTML=heading('Concept graph','Choose a concept to see its connections. Follow a branch to change focus. Your browser’s Back button retraces the path.')+
 '<label for="pick">Focus concept</label><select id="pick">'+options(all.map(t=>[t.id,t.name]),t.id)+'</select> &nbsp; '+groupLink(t.group)+
 '<div class="graph"><div class="focus"><small>'+escapeText(t.group)+'</small><h2>'+escapeText(t.name)+'</h2><p>'+escapeText(t.def)+'</p>'+cite(t.refs)+'</div><div class="bridge"></div><div class="neighbors">'+(adjacent||peers.slice(0,5).map(p=>'<a class="node" href="#graph/'+p.id+'"><span>Same topic · '+escapeText(t.group)+'</span><b>'+escapeText(p.name)+'</b></a>').join(''))+'</div></div>'+
 '<details><summary>More in '+escapeText(t.group)+'</summary><div class="columns">'+peers.map(termRow).join('')+'</div></details>'+notes.filter(n=>n.concept===t.id).map(dated).join('')+
 '<p><a href="links.txt">Download explicit relationships</a> · <a href="concepts.txt">Plain text definitions</a></p>';
 $('pick').onchange=e=>location.hash='graph/'+e.target.value;
 }else if(page==='glossary'){
 title='Glossary';panel.innerHTML=heading(title,terms.size+' definitions across '+groups.length+' groups. Select a term for its graph and reading list.')+'<label for="group">Filter by topic</label><select id="group">'+options([['','All topics'],...groups.map(g=>[slug(g),g])],id)+'</select>'+groups.filter(g=>!id||slug(g)===id).map(g=>'<h3>'+escapeText(g)+'</h3><div class="columns">'+all.filter(t=>t.group===g).map(termRow).join('')+'</div>').join('');
 $('group').onchange=e=>location.hash='glossary/'+e.target.value;
 }else if(page==='papers'){
 title='Reading list';panel.innerHTML=heading(title,'Start with the surveys in order, or go straight to Hou, Wang and Lu for robotics applications. Dates refer to the linked version or publication. Preprints can change.')+'<h2>Surveys</h2>'+[...papers.values()].slice(0,7).map(paperRow).join('')+'<h2>Methods and benchmarks</h2>'+[...papers.values()].slice(7).map(paperRow).join('');
 }else if(page==='updates'){
 title='Research updates';panel.innerHTML=heading(title,'Entries are dated by addition to the guide. The initial selection highlights earlier work. Subsequent reviews prioritize new results, released artifacts and substantive corrections with primary evidence.')+notes.map(dated).join('');
 }else if(page==='search'){
 title='Search';const q=norm(search.value);const hit=s=>q.split(' ').every(w=>norm(s).includes(w));
 const rows=[...all.filter(t=>hit(t.name+' '+t.def+' '+t.group)).map(termRow),...guide.filter(s=>hit(s.textContent)).map(s=>row('#'+s.id,s.querySelector('h2').textContent,'Guide section')),...[...papers.values()].filter(p=>hit(p.title+' '+p.by+' '+p.topic)).map(paperRow),...notes.filter(n=>hit(n.title+' '+n.summary)).map(dated)];
 panel.innerHTML='<h2>'+rows.length+' results</h2>'+(rows.join('')||'<p>Try “latent”, “MPC” or “grasp”.</p>');
 }
 document.title=title+' · Robotics field guide';
 if(page==='guide'&&$(part))$(part).scrollIntoView();else window.scrollTo(0,0)
 }
 search.oninput=()=>{if(search.value){if(location.hash!=='#search')history.pushState(null,'','#search');render()}else history.back()};
 document.addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|SELECT/.test(e.target.tagName)){e.preventDefault();search.focus()}if(e.key==='Escape'&&document.activeElement===search){search.blur();if(location.hash==='#search')history.back()}});
 window.addEventListener('hashchange',render);render()
}
start().catch(e=>{console.error(e);$('error').textContent='Interactive content could not load. Refresh the page or use the reading guide below.'})
