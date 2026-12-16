const rooms=[
 ['Development','#59d9ff','#07182d','Selected projects','Glass Tracker','Aim Visualizer','<path d="M44 38 22 60l22 22m32-44 22 22-22 22M69 29 51 91"/>'],
 ['Writing','#ffc078','#37191b','Fiction & essays','The Algorithm of Fate','Notes on writing','<path d="M27 93 40 51 91 26 70 77Z M27 93 54 66 M73 36 82 45"/><circle cx="59" cy="61" r="7"/>'],
 ['Billiards','#5be5b4','#042e29','The Billiards Professor','Finding the contact point','Playing position','<circle cx="60" cy="60" r="33"/><circle cx="60" cy="60" r="20"/><circle cx="60" cy="53" r="6"/><circle cx="60" cy="66" r="7"/>'],
 ['Professional','#b7abff','#e8eef7','Michael Glass','Software development','Technical leadership','<rect x="26" y="41" width="68" height="47" rx="5"/><path d="M47 41V30H73V41M26 56Q60 72 94 56"/><rect x="56" y="60" width="8" height="9"/>']
];
const main=document.querySelector('main');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let current=null, timer, leaving=false;
function waves(i){
 // Each panel spans 21.75vw, with 1vw of the shared curve hidden in each gap.
 const start = i * 300 * (22.75 / 21.75);
 let lines='';
 for(let k=0;k<34;k++){
 let points='';
 for(let x=0;x<=300;x+=3){
 const position = start + x;
 const y=47+k*2.6+24*Math.sin(position/64+k*.095)+13*Math.cos(position/37+k*.04);
 points+=x+','+y.toFixed(1)+' ';
 }
 lines+='<polyline points="'+points+'"/>';
 }
 return '<svg class="wave" viewBox="0 0 300 145" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width=".65" opacity=".58">'+lines+'</svg>';
}
function buildRoom([name,color,base,category,first,second,art],i){
 const panel=document.createElement('section');
 panel.style.setProperty('--c',color);
 panel.style.setProperty('--base',base);
 const icon='<svg class="icon" aria-hidden="true" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><circle cx="60" cy="60" r="50" opacity=".3" stroke-width=".6"/><circle cx="60" cy="60" r="56" stroke-dasharray="1 5.28" opacity=".6"/><path d="M60 0v9m0 102v9M0 60h9m102 0h9"/>'+art+'</svg>';
 panel.innerHTML='<article inert><button>← Gateway</button><div>'+icon+'<small>'+category+'</small><h2>'+name+'</h2></div><div class="story"><h3>'+first+'</h3><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p></div><div class="story"><h3>'+second+'</h3><p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p></div></article><button class="door" aria-label="'+name+'"><span class="face"><span class="num">0'+(i+1)+'</span><span class="arrow">↗</span>'+icon+'<span class="label">'+name+'</span>'+waves(i)+'</span><span class="rim"></span></button>';
 main.append(panel);
 panel.style.setProperty("--i",i);
 const link=document.createElement("button");
 link.innerHTML=icon;link.title=name;link.setAttribute("aria-label",name);link.style.setProperty("--c",color);
 document.querySelector("nav").append(link);
}
function peek(event){
 if(current||event.pointerType==='touch'||(event.type==='focus'&&!event.target.matches(':focus-visible')))return;
 event.currentTarget.closest('section').classList.add('peek');
}
function closePeek(event){event.currentTarget.closest('section').classList.remove('peek')}
rooms.forEach(buildRoom);
const home=document.querySelector('h1 button');
const links=[...document.querySelectorAll('nav button')];
function select(panel){
 current=panel;
 const index=[...main.children].indexOf(panel);
 for(const [i,item] of [...main.children].entries()){
  item.className=i===index?'chosen':i<index?'before':'after';
  item.querySelector('.door').inert=true;
  item.querySelector('article').inert=i!==index;
  if(i===index)links[i].setAttribute('aria-current','page');
  else links[i].removeAttribute('aria-current');
 }
 home.disabled=false;
 main.classList.add('wide');
}
function enter(event){
 if(current)return;
 select(event.currentTarget.closest('section'));
 timer=setTimeout(arrive,reduced.matches?0:665);
}
function arrive(){
 current.querySelector('article button').focus({preventScroll:true});
}
function switchRoom(event){
 if(!current||leaving)return;
 clearTimeout(timer);
 const next=main.children[links.indexOf(event.currentTarget)];
 main.classList.add('switching');
 select(next);
 next.querySelector('article').scrollTop=0;
 void main.offsetWidth;
 main.classList.remove('switching');
}
function back(){
 if(!current||leaving)return;
 leaving=true;
 clearTimeout(timer);
 current.querySelector('article').inert=true;
 main.classList.remove('wide');
 home.disabled=true;
 timer=setTimeout(reset,reduced.matches?0:660);
}
function reset(){
 current.querySelector('article').scrollTop=0;
 for(const panel of main.children){
  panel.className='';
  panel.querySelector('.door').inert=false;
 }
 current.querySelector('.door').focus({preventScroll:true});
 current=null;
 leaving=false;
}
function escapeRoom(event){if(event.key==='Escape')back()}
function wireEvents(){
 for(const door of document.querySelectorAll('.door')){
 door.addEventListener('pointerenter',peek);
 door.addEventListener('pointerleave',closePeek);
 door.addEventListener('focus',peek);
 door.addEventListener('blur',closePeek);
 door.addEventListener('click',enter);
 door.previousElementSibling.querySelector('button').addEventListener('click',back);
 }
 for(const link of links)link.addEventListener('click',switchRoom);
 home.addEventListener('click',back);
 document.addEventListener('keydown',escapeRoom);
}
wireEvents();
