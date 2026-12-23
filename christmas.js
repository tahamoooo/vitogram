(()=>{'use strict';
const key='vgChristmasSnow';let enabled=true;try{enabled=localStorage.getItem(key)!=='off'}catch{}
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let layer=null,button=null;
function render(){
 if(layer){layer.remove();layer=null}
 const active=enabled&&!motion.matches;
 if(button){button.textContent=active?'❄ خاموش کردن برف':'❄ روشن کردن برف';button.setAttribute('aria-pressed',String(active));button.disabled=motion.matches;button.title=motion.matches?'کاهش حرکت در تنظیمات دستگاه فعال است':''}
 if(!active)return;
 layer=document.createElement('div');layer.className='vg-snow-layer';layer.setAttribute('aria-hidden','true');
 const n=innerWidth<600?12:26;
 for(let i=0;i<n;i++){const f=document.createElement('i');f.className='vg-snowflake';f.style.setProperty('--x',((i*37.7)%100)+'%');f.style.setProperty('--s',(3+i%5)+'px');f.style.setProperty('--o',String(.25+(i%5)*.12));f.style.setProperty('--d',(9+i%9)+'s');f.style.setProperty('--delay',(-i*.73)+'s');layer.appendChild(f)}
 document.body.appendChild(layer);
}
function init(){
 const header=document.querySelector('header');if(header){header.classList.add('vg-xmas-header');const brand=header.querySelector('.brand');if(brand){const b=document.createElement('span');b.className='vg-xmas-badge';b.textContent='🎄';b.setAttribute('aria-hidden','true');brand.appendChild(b)}}
 const page=location.pathname.split('/').pop()||'index.html';
 if(['premium.html','stars.html'].includes(page))document.body.classList.add('vg-xmas-store');
 if(page==='index.html'){
 const banner=document.createElement('section');banner.className='vg-xmas-banner';banner.setAttribute('aria-label','جشنواره کریسمس');
 banner.innerHTML='<div><div class="vg-xmas-deco" aria-hidden="true">🎄 ✨ 🎁</div><h2>جشنواره ویژه کریسمس VitoGram</h2><p>پیشنهاد تخفیف ۴۵٪ برای محصولات واجد شرایط جشنواره</p><p>اعمال تخفیف منوط به فعال بودن پیشنهاد و شرایط فروشگاه است؛ قیمت نهایی را پیش از ثبت سفارش بررسی کنید.</p></div><a href="stars.html">مشاهده پیشنهادها</a>';
 if(header)header.insertAdjacentElement('afterend',banner);else document.body.prepend(banner);
 }
 const footer=document.querySelector('footer');if(footer){const d=document.createElement('div');d.className='vg-xmas-footer';d.textContent='✦ 🎄 کریسمس مبارک از VitoGram 🎄 ✦';footer.appendChild(d)}
 button=document.createElement('button');button.type='button';button.className='vg-snow-toggle';button.addEventListener('click',()=>{enabled=!enabled;try{localStorage.setItem(key,enabled?'on':'off')}catch{}render()});document.body.appendChild(button);render();
 if(motion.addEventListener)motion.addEventListener('change',render);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>requestAnimationFrame(init),{once:true});else requestAnimationFrame(init);
})();