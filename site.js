// Manual game selection; no tracking or persistent visitor state.
const selector=document.querySelector('.art-selector');
if(selector){
  selector.hidden=false;
  const buttons=[...selector.querySelectorAll('[data-art]')];
  for(const button of buttons)button.addEventListener('click',()=>{
    for(const scene of document.querySelectorAll('[data-scene]'))scene.hidden=scene.dataset.scene!==button.dataset.art;
    for(const item of buttons)item.setAttribute('aria-pressed',String(item===button));
  });
}

const header=document.querySelector('.header');
const syncHeader=()=>header?.classList.toggle('scrolled',window.scrollY>40);
window.addEventListener('scroll',syncHeader,{passive:true});syncHeader();
const stage=document.querySelector('.poster-stage');
if(stage){
  const cards=[...stage.querySelectorAll('.poster-card')];
  const dots=[...document.querySelectorAll('[data-game-select]')];
  const controls=document.querySelector('.showcase-control');
  const narrow=matchMedia('(max-width:760px)');
  const canHover=matchMedia('(any-hover:hover) and (any-pointer:fine)');
  let active=0,scrollTimer;
  stage.classList.add('enhanced');controls.hidden=false;
  const select=(index,scroll=true)=>{
    active=(index+cards.length)%cards.length;
    stage.dataset.active=String(active);
    cards.forEach((card,i)=>card.classList.toggle('is-active',i===active));
    dots.forEach((dot,i)=>dot.setAttribute('aria-pressed',String(i===active)));
    document.querySelector('.game-counter').textContent=`0${active+1} / 0${cards.length}`;
    if(scroll&&narrow.matches)stage.scrollTo({left:cards[active].offsetLeft-stage.offsetLeft-(stage.clientWidth-cards[active].clientWidth)/2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  };
  dots.forEach(dot=>dot.addEventListener('click',()=>select(Number(dot.dataset.gameSelect))));
  document.querySelectorAll('[data-game-step]').forEach(button=>button.addEventListener('click',()=>select(active+Number(button.dataset.gameStep))));
  cards.forEach((card,i)=>{
    card.addEventListener('pointerenter',event=>{
      if(event.pointerType==='mouse'&&canHover.matches&&!narrow.matches)select(i,false);
    });
    card.addEventListener('focusin',()=>select(i,false));
  });
  stage.addEventListener('scroll',()=>{
    clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>{
      if(!narrow.matches)return;
      const mid=stage.getBoundingClientRect().left+stage.clientWidth/2;
      const distances=cards.map(card=>Math.abs(card.getBoundingClientRect().left+card.clientWidth/2-mid));
      select(distances.indexOf(Math.min(...distances)),false);
    },100);
  },{passive:true});
  select(0,false);
}
const video=document.querySelector('.universe-video'),motion=document.querySelector('.motion-toggle');
if(video&&motion){
  let desired=false;
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const sync=()=>{
    const playing=!video.paused&&!video.ended;
    motion.setAttribute('aria-pressed',String(playing));
    motion.setAttribute('aria-label',playing?'暂停背景动效':'播放背景动效');
    motion.innerHTML=playing?'<span aria-hidden="true">Ⅱ</span> 暂停动效':'<span aria-hidden="true">▶</span> 播放动效';
    document.querySelector('.ambient-sparks').style.display=playing?'':'none';
  };
  const play=async()=>{
    if(!video.getAttribute('src'))video.src=video.dataset.src;
    try{await video.play();}catch{desired=false;sync();}
  };
  motion.hidden=false;
  motion.addEventListener('click',()=>{desired=video.paused;if(desired)play();else video.pause();});
  video.addEventListener('playing',()=>{video.classList.add('is-playing');sync();});
  video.addEventListener('pause',sync);
  video.addEventListener('error',()=>{desired=false;video.classList.remove('is-playing');motion.hidden=true;});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();else if(desired)play();});
  reduced.addEventListener('change',()=>{if(reduced.matches){desired=false;video.pause();}});
  // Phones/data saver start with a still, with an explicit play control.
  if(!reduced.matches&&!navigator.connection?.saveData&&matchMedia('(min-width:761px)').matches){desired=true;play();}
  sync();
}
const currentPage=location.pathname.split('/').pop()||'index.html';
for(const link of document.querySelectorAll('.header nav a')){
  if(link.getAttribute('href')===currentPage)link.setAttribute('aria-current','page');
}
// Without JavaScript these remain ordinary links to screenshot files.
const lightbox=document.querySelector('.lightbox');
if(lightbox&&typeof lightbox.showModal==='function'){
  let lastTrigger;
  for(const link of document.querySelectorAll('[data-gallery]'))link.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    event.preventDefault();lastTrigger=link;
    const source=link.querySelector('img'),image=lightbox.querySelector('img');
    image.src=link.href;image.alt=source.alt;lightbox.querySelector('p').textContent=source.alt;
    lightbox.showModal();document.body.classList.add('modal-open');
  });
  lightbox.querySelector('button').addEventListener('click',()=>lightbox.close());
  lightbox.addEventListener('click',event=>{if(event.target===lightbox)lightbox.close();});
  lightbox.addEventListener('close',()=>{document.body.classList.remove('modal-open');lastTrigger?.focus();});
}
