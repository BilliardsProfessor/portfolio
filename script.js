const main=document.querySelector('main');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let current=null, timer, leaving=false;
const rootUrl=new URL(document.body.dataset.root,location.href);
const slugs=['development','writing','billiards','professional'];
function recordRoom(panel){
 const slug=panel?slugs[[...main.children].indexOf(panel)]:'';
 const url=new URL(slug==='development'?'development/':'./',rootUrl);
 if(slug&&slug!=='development')url.hash=slug;
 if(location.href!==url.href)history.pushState(null,'',url);
}
function restoreRoom(){
 clearTimeout(timer);
 leaving=false;
 const slug=location.pathname.replace(/index\.php$/,'').endsWith('/development/')?'development':location.hash.slice(1);
 const panel=main.children[slugs.indexOf(slug)];
 if(panel){
  main.classList.add('switching');
  select(panel);
  void main.offsetWidth;
  main.classList.remove('switching');
 }else if(current){
  main.classList.remove('wide');
  home.disabled=true;
  current.querySelector('article').inert=true;
  reset();
 }
}

function peek(event){
 if(current||event.pointerType==='touch'||(event.type==='focus'&&!event.target.matches(':focus-visible')))return;
 event.currentTarget.closest('section').classList.add('peek');
}
function closePeek(event){event.currentTarget.closest('section').classList.remove('peek')}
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
 recordRoom(current);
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
 recordRoom(next);
 next.querySelector('article').scrollTop=0;
 void main.offsetWidth;
 main.classList.remove('switching');
}
function back(){
 if(!current||leaving)return;
 leaving=true;
 recordRoom(null);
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
 for(const link of links)link.removeAttribute('aria-current');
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
window.addEventListener('popstate',restoreRoom);
restoreRoom();
