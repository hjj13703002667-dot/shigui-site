// Manual theme selection: no autoplay, tracking or persistence.
const selector=document.querySelector('.art-selector');
if(selector){
  selector.hidden=false;
  const buttons=[...selector.querySelectorAll('[data-art]')];
  for(const button of buttons)button.addEventListener('click',()=>{
    for(const scene of document.querySelectorAll('[data-scene]'))scene.hidden=scene.dataset.scene!==button.dataset.art;
    for(const item of buttons)item.setAttribute('aria-pressed',String(item===button));
  });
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
