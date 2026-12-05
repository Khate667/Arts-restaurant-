const menuButton=document.querySelector('.menu-button');
const navigation=document.querySelector('.navigation');
menuButton.addEventListener('click',()=>{
  const isOpen=navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(isOpen));
  menuButton.textContent=isOpen?'×':'☰';
});
navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded','false');
  menuButton.textContent='☰';
}));
document.getElementById('year').textContent=new Date().getFullYear();

const showMore=document.getElementById('show-more');
const extraGallery=document.getElementById('mais-fotos');
showMore.addEventListener('click',()=>{
  const visible=extraGallery.classList.toggle('visible');
  showMore.setAttribute('aria-expanded',String(visible));
  showMore.innerHTML=visible?'Mostrar menos <span>−</span>':'Ver todas as fotografias <span>＋</span>';
});

const lightbox=document.getElementById('lightbox');
const lightboxImage=lightbox.querySelector('img');
document.querySelectorAll('.photo').forEach(button=>button.addEventListener('click',()=>{
  lightboxImage.src=button.dataset.full;
  lightboxImage.alt=button.querySelector('img').alt;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
}));
function closeLightbox(){
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden','true');
  lightboxImage.src='';
  document.body.style.overflow='';
}
lightbox.querySelector('.lightbox-close').addEventListener('click',closeLightbox);
lightbox.addEventListener('click',event=>{if(event.target===lightbox)closeLightbox()});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeLightbox()});
