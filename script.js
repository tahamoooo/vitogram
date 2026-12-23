'use strict';
const root=document.documentElement;
const loader=document.getElementById('loader');
if(loader){
 const bar=document.getElementById('loader-bar'),pct=document.getElementById('loader-percent');
 let value=0,ready=false,started=performance.now(),closed=false;
 const digits=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
 const paint=n=>{if(bar)bar.style.width=n+'%';if(pct)pct.textContent=digits(n)+'٪';};
 document.body.classList.add('is-loading');
 const tick=setInterval(()=>{
   const elapsed=performance.now()-started;
   value=Math.min(94,Math.round(94*(1-Math.exp(-elapsed/420))));paint(value);
   if(ready&&elapsed>=360&&!closed){closed=true;clearInterval(tick);paint(100);loader.classList.add('hidden');document.body.classList.remove('is-loading');setTimeout(()=>loader.remove(),500);}
 },55);
 const markReady=()=>{ready=true;};
 if(document.readyState==='complete')markReady();else window.addEventListener('load',markReady,{once:true});
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver'in window&&!reduced.matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{rootMargin:'0px 0px 50px 0px',threshold:0});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));
document.querySelectorAll('.faq details').forEach(item=>item.addEventListener('toggle',()=>{if(item.open)document.querySelectorAll('.faq details').forEach(other=>{if(other!==item)other.open=false;});}));

document.querySelectorAll('a[href^="https://"]').forEach(a=>{a.rel='noopener';});


// Interactive guided tour: the guide moves with the visitor through key sections.
(()=>{
 const panel=document.getElementById('guided-tour'); if(!panel)return;
 const steps=[
  {target:'#home',title:'به ویتوگرام خوش آمدی!',text:'اینجا صفحه اصلی است؛ از این قسمت می‌توانی با معرفی ویتوگرام و مسیرهای مهم آشنا شوی.'},
  {target:'#screenshots',title:'هدایا و پروفایل',text:'در این بخش نمونه‌هایی از صفحه هدایا، مجموعه‌ها و اطلاعات پروفایل را می‌بینی.'},
  {target:'#features',title:'امکانات ویتوگرام',text:'قابلیت‌های پیام‌رسانی، کانال‌ها، گروه‌ها، ربات‌ها و امکانات دیجیتال اینجا معرفی شده‌اند.'},
  {target:'#stars',title:'فروشگاه استارز',text:'بسته‌های ۱۰۰۰ و ۵۰۰۰ استارز و قیمت محاسبه‌شده آن‌ها را می‌توانی در این قسمت بررسی کنی.'},
  {target:'#download',title:'دانلود و شروع',text:'در پایان، راهنمای دانلود و نصب را ببین. از منوی بالا هم می‌توانی به بخش‌های مختلف برگردی.'}
 ];
 const title=document.getElementById('tour-title'),copy=document.getElementById('tour-text'),count=document.getElementById('tour-step'),next=document.getElementById('tour-next');
 let index=0,active=false,current=null;
 function clearTarget(){if(current)current.classList.remove('tour-target');current=null;}
 function show(i){index=i;const step=steps[index];panel.classList.toggle('tour-left',index%2===1);clearTarget();title.textContent=step.title;copy.textContent=step.text;count.textContent=`مرحله ${index+1} از ${steps.length}`;next.innerHTML=index===steps.length-1?'پایان آموزش <span>✓</span>':'ادامه <span>←</span>';current=document.querySelector(step.target);if(current){current.classList.add('tour-target');current.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});} }
 function finish(){active=false;clearTarget();panel.hidden=true;try{sessionStorage.setItem('vitogram-tour-seen','1')}catch(e){}}
 next.addEventListener('click',()=>{if(index>=steps.length-1){finish();return;}show(index+1)});
 document.getElementById('tour-skip')?.addEventListener('click',finish);document.getElementById('tour-skip-link')?.addEventListener('click',finish);
 function start(){let seen=false;try{seen=sessionStorage.getItem('vitogram-tour-seen')==='1'}catch(e){}if(seen)return;active=true;panel.hidden=false;show(0)}
 const loaderEl=document.getElementById('loader');if(loaderEl){const wait=setInterval(()=>{if(!document.body.classList.contains('is-loading')){clearInterval(wait);setTimeout(start,650)}},150)}else setTimeout(start,1200);
})();

// Functional navigation, star purchase dialog, and feature shortcuts.
(()=>{
 const modal=document.getElementById('purchase-modal');
 const summary=document.getElementById('purchase-summary');
 const price=document.getElementById('purchase-price');
 const email=document.getElementById('purchase-email');
 const feedback=document.getElementById('copy-feedback');
 const digits=n=>new Intl.NumberFormat('fa-IR').format(n);
 function close(){if(modal)modal.hidden=true;document.body.classList.remove('modal-open');}
 document.querySelectorAll('.star-buy-button').forEach(button=>button.addEventListener('click',()=>{
   const stars=Number(button.dataset.stars),amount=Number(button.dataset.price);
   if(!modal||!Number.isFinite(stars)||!Number.isFinite(amount))return;
   summary.textContent=`بسته ${digits(stars)} استارز`;
   price.textContent=`${digits(amount)} تومان`;
   const subject=encodeURIComponent(`درخواست خرید ${stars} استارز ویتوگرام`);
   const body=encodeURIComponent(`سلام، درخواست خرید بسته ${stars} استارز به مبلغ ${amount} تومان را دارم. لطفاً راهنمایی کنید.`);
   email.href=`mailto:info@vitogram.ir?subject=${subject}&body=${body}`;
   feedback.textContent='';modal.hidden=false;document.body.classList.add('modal-open');
   modal.querySelector('.purchase-close')?.focus();
 }));
 modal?.querySelectorAll('[data-close-purchase]').forEach(el=>el.addEventListener('click',close));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal&&!modal.hidden)close();});
 document.getElementById('copy-support-email')?.addEventListener('click',async()=>{
   try{await navigator.clipboard.writeText('info@vitogram.ir');feedback.textContent='ایمیل پشتیبانی کپی شد.';}
   catch(e){feedback.textContent='ایمیل پشتیبانی: info@vitogram.ir';}
 });
 // Make every feature tile a useful shortcut rather than a dead-looking card.
 document.querySelectorAll('.feature-card').forEach(card=>{
   const heading=card.querySelector('h3')?.textContent||'';
   const target=/استارز|هدایا|NFT|ایموجی/i.test(heading)?'stars.html':/پریمیوم/.test(heading)?'#premium':/ربات|پیام‌رسانی|سطح|امتیاز/.test(heading)?'#guide':'#faq';
   card.setAttribute('role','link');card.setAttribute('tabindex','0');card.setAttribute('aria-label',`${heading}؛ رفتن به بخش مرتبط`);
   card.classList.add('feature-card-interactive');
   const go=()=>{if(target.endsWith('.html')){location.href=target;return;}document.querySelector(target)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});};
   card.addEventListener('click',e=>{if(e.target.closest('a,button'))return;go();});
   card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}});
 });
 // Correct all stars/gifts menu shortcuts to the actual store section.
 document.querySelectorAll('a[href="#features"]').forEach(a=>{if(/استارز|هدایا/i.test(a.textContent))a.href='#stars';});
})();
