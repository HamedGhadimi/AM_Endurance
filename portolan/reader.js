/* Portolan reader 1.1: shows maps/NAME.json for an address ending in ?map=NAME. Needs portolan.js first.
   Optional: &theme=light or &theme=dark; without it the page follows the visitor's device. */
const ask=new URLSearchParams(location.search),root=document.documentElement,C=document.body.classList;
let framed=true,awake=false,hintT=0;try{framed=window.self!==window.top}catch{}
C.toggle('inside',framed);

/* Small windows, such as the frame in an article, fold the legend away */
const size=()=>C.toggle('compact',innerWidth<1000||innerHeight<700);size();addEventListener('resize',size);
const key=on=>{C.toggle('keyed',on);$('key').setAttribute('aria-expanded',on)};$('key').onclick=()=>key(!C.contains('keyed'));
addEventListener('keydown',e=>{if(e.key=='Escape')key(false)});

/* Light and dark */
const isDark=()=>root.dataset.theme?root.dataset.theme=='dark':matchMedia('(prefers-color-scheme: dark)').matches,label=()=>$('dark').textContent=isDark()?'Light':'Dark';
if(/^(light|dark)$/.test(ask.get('theme')))root.dataset.theme=ask.get('theme');
$('dark').onclick=()=>{root.dataset.theme=isDark()?'light':'dark';label()};new MutationObserver(label).observe(root,{attributes:true,attributeFilter:['data-theme']});label();

/* Full screen, or a tab of its own where the browser refuses (iPhone) */
const isFull=()=>!!document.fullscreenElement;
$('full').onclick=async()=>{if(isFull())return document.exitFullscreen();try{await root.requestFullscreen()}catch{window.open(location.href,'_blank')}};
document.addEventListener('fullscreenchange',()=>{$('full').textContent=isFull()?'Exit full screen':'Full screen';C.toggle('inside',framed&&!isFull())});

/* In an article, scrolling moves the page until the reader clicks the map or holds Ctrl or Cmd */
const mac=/Mac|iP/.test(navigator.platform);$('hint').textContent=`Click the map, or hold ${mac?'⌘':'Ctrl'}, to zoom by scrolling`;
wheelZooms=e=>{if(!framed||isFull()||awake||e.ctrlKey||e.metaKey)return true;$('hint').classList.add('on');clearTimeout(hintT);hintT=setTimeout(()=>$('hint').classList.remove('on'),1100);return false};
$('map').addEventListener('pointerdown',()=>{awake=true;$('hint').classList.remove('on')});root.addEventListener('pointerleave',()=>awake=false);

(async()=>{const id=ask.get('map')||DEFAULT_MAP;try{if(!/^[\w-]+$/.test(id))throw 0;const[r]=await Promise.all([fetch(`maps/${id}.json`,{cache:'no-cache'}),fontsReady()]);if(!r.ok)throw 0;const m=await r.json();if(!m.portolan)throw 0;
  document.title=m.title;await openMap(m)}catch{$('title').textContent='This map could not be loaded';say(id?`There is no map called "${id}" here.`:'The address does not name a map.')}})();
