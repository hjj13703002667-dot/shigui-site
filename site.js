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
