/* ---- общие настройки мерцания слов ---- */
const FLICKER={minOpacity:[.0,.6],   // насколько сильно слово гаснет (от..до)
               duration:[1,6]};      // длительность цикла мерцания, секунды (больше = медленнее)

const stage=document.getElementById('stage');
function set(i,on){document.getElementById('s'+i).classList.toggle('on',on);document.getElementById('l'+i).classList.toggle('on',on);stage.classList.toggle('active',on)}
document.querySelectorAll('.hit').forEach(a=>{const i=a.dataset.i;
 a.addEventListener('mouseenter',()=>set(i,true));a.addEventListener('mouseleave',()=>set(i,false));
 a.addEventListener('focus',()=>set(i,true));a.addEventListener('blur',()=>set(i,false))});

// мерцание: каждое слово само по себе (или вся строка целиком, если у строки класс linef)
// у строки можно задать data-speed="2" (быстрее) и data-min="0.3" или data-min="0.1,0.4"
const r=([a,b])=>a+Math.random()*(b-a);
document.querySelectorAll('.dl').forEach(el=>{
  const sp=parseFloat(el.dataset.speed)||1;
  const mn=(el.dataset.min||'').split(',').map(parseFloat).filter(n=>!isNaN(n));
  const mnR=mn.length==1?[mn[0],mn[0]]:mn.length>1?[mn[0],mn[1]]:FLICKER.minOpacity;
  const durR=FLICKER.duration.map(x=>x/sp);
  const whole=el.classList.contains('linef');
  const L={d:r(durR),o:r(durR),mn:r(mnR)};
  el.textContent.split(/(\s+)/).forEach((p,k,arr)=>{ if(k===0)el.textContent='';
    if(!p||/^\s+$/.test(p)){el.append(p);return}
    const s=document.createElement('span');s.className='w';s.textContent=p;
    const v=whole?L:{d:r(durR),o:r(durR),mn:r(mnR)};
    s.style.setProperty('--d',v.d.toFixed(1)+'s');
    s.style.setProperty('--o','-'+v.o.toFixed(1)+'s');
    s.style.setProperty('--mn',v.mn.toFixed(2));
    el.append(s)})});


// ---- РЫБИЙ ГЛАЗ для текста на фоне. Настройки: --fish-* в settings.css (--fish-strength:0 = выключен) ----
(function(){
  const cs=getComputedStyle(document.documentElement);
  const num=n=>parseFloat(cs.getPropertyValue(n));
  const A=num('--fish-strength');
  if(!(A>0))return;
  const chars=[];
  document.querySelectorAll('.dossier .w').forEach(w=>{
    const t=w.textContent;w.textContent='';
    for(const ch of t){const s=document.createElement('span');s.className='c';s.textContent=ch;w.append(s);chars.push(s)}
  });
  function apply(){
    const st=stage.getBoundingClientRect();
    const cx=st.left+num('--fish-x')/100*st.width, cy=st.top+num('--fish-y')/100*st.height, R=num('--fish-radius')/100*st.width;
    chars.forEach(s=>s.style.transform='none');
    const pts=chars.map(s=>{const b=s.getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2]});
    // бочкообразное искажение: в центре линзы масштаб равен Z, к краям буквы сжимаются и строки выгибаются
    const Z=num('--fish-zoom')||1;
    const m=(x,y)=>{const dx=x-cx,dy=y-cy,r=Math.hypot(dx,dy)/R,g=Z/(1+A*r);return [cx+dx*g,cy+dy*g]};
    chars.forEach((s,i)=>{const [x,y]=pts[i],p=m(x,y),px=m(x+1,y),py=m(x,y+1);
      s.style.transform=`matrix(${px[0]-p[0]},${px[1]-p[1]},${py[0]-p[0]},${py[1]-p[1]},${p[0]-x},${p[1]-y})`});
  }
  apply();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(apply);
  addEventListener('load',apply);addEventListener('resize',apply);
})();

// ---- случайная ссылка у осколка ----
const RANDOM={
  1:[                         // номер осколка
    'https://wordle.belousov.one/word/?id=ru_0YHQvNGP0YLQtdC90LjQtQ%3D%3D',
    'https://wordle.belousov.one/word/?id=ru_0YDQsNGB0LrQvtC7',
	'https://wordle.belousov.one/word/?id=ru_0YHRgtGA0L7Qs9C%2B0YHRgtGM',
	'https://wordle.belousov.one/word/?id=ru_0LfQsNCx0LLQtdC90LjQtQ%3D%3D',
	'https://wordle.belousov.one/word/?id=ru_0LPQvtGA0LTQvtGB0YLRjA%3D%3D',
	'https://wordle.belousov.one/word/?id=ru_0YDQsNC30YDRi9Cy',
	'https://wordle.belousov.one/word/?id=ru_0YHQstC%2B0LHQvtC00LA%3D',
	'https://wordle.belousov.one/word/?id=ru_0L7QsdC40LTQsA%3D%3D',
	'https://wordle.belousov.one/word/?id=ru_0L3QtdC00L7QstC10YDQuNC1',
	'https://wordle.belousov.one/word/?id=ru_0L7QsdC80LDQvQ%3D%3D',
	'https://wordle.belousov.one/word/?id=ru_0L%2FQvtCx0LXQsw%3D%3D',
	'https://wordle.belousov.one/word/?id=ru_0L%2FQsNGA0LDQvdC%2B0LnRjw%3D%3D',
	'https://wordle.belousov.one/word/?id=ru_0YHQstGP0LfRjA%3D%3D',
	'https://wordle.belousov.one/word/?id=ru_0L%2FRgNC40LLRi9GH0LrQsA%3D%3D',
	'https://wordle.belousov.one/word/?id=ru_0LHQvtGP0LfQvdGM',
	'https://wordle.belousov.one/word/?id=ru_0LzQvtC70YfQsNC90LjQtQ%3D%3D',
	'https://wordle.belousov.one/word/?id=ru_0LfQsNGJ0LjRgtCw',
	'https://wordle.belousov.one/word/?id=ru_0LfQsNC60YDRi9GC0L7RgdGC0Yw%3D',
	'https://wordle.belousov.one/word/?id=ru_0YPRgdGC0LDQu9C%2B0YHRgtGM',
	'https://wordle.belousov.one/word/?id=ru_0YHQutGD0LrQsA%3D%3D',
  ],
};

for(const i in RANDOM){
  const list=RANDOM[i], key='rnd'+i;
  document.querySelector(`.hit[data-i="${i}"]`).addEventListener('click',e=>{
    e.preventDefault();
    // «мешок»: пока не покажет все сайты, ни один не повторится
    let bag=JSON.parse(localStorage[key]||'[]').filter(u=>list.includes(u));
    if(!bag.length){
      bag=[...list].sort(()=>Math.random()-.5);
      if(bag.length>1&&bag.at(-1)===localStorage[key+'last'])bag.unshift(bag.pop());
    }
    const url=bag.pop();
    localStorage[key]=JSON.stringify(bag);
    localStorage[key+'last']=url;
    location.href=url;
  });
}

// при возврате кнопкой «назад» опустить выдвинутый осколок
addEventListener('pageshow',()=>{
  document.querySelectorAll('.on').forEach(el=>el.classList.remove('on'));
  stage.classList.remove('active');
});