/* VitoGram shared experience layer — dependency-free and progressive-enhancement only. */
(() => {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobile = window.matchMedia('(max-width: 700px)').matches;
  const lowMemory = navigator.deviceMemory && navigator.deviceMemory <= 4;
  const saveData = navigator.connection?.saveData;

  // Snow is decorative, pointer-transparent and capped for low-power devices.
  const storeGet = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const storeSet = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  const holidayEnabled = storeGet('vg-holiday-decor') !== 'off';
  if (holidayEnabled && !reduced && !saveData) {
    const canvas = document.createElement('canvas');
    canvas.className = 'vg-snow-canvas'; canvas.setAttribute('aria-hidden', 'true');
    document.body.append(canvas);
    const ctx = canvas.getContext('2d', { alpha: true, desynchronized: true });
    if (ctx) {
      let w = 0, h = 0, flakes = [], raf = 0, last = 0;
      const count = mobile || lowMemory ? 24 : 62;
      const resize = () => { const dpr = Math.min(devicePixelRatio || 1, 1.5); w = innerWidth; h = innerHeight; canvas.width = Math.round(w*dpr); canvas.height = Math.round(h*dpr); canvas.style.width = `${w}px`; canvas.style.height = `${h}px`; ctx.setTransform(dpr,0,0,dpr,0,0); flakes = Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,r:1+Math.random()*2.2,v:.35+Math.random()*.85,drift:(Math.random()-.5)*.35,rot:Math.random()*6.28,spin:(Math.random()-.5)*.018,a:.3+Math.random()*.55})); };
      const draw = t => { if (document.hidden) { raf=0; return; } if (t-last<30) { raf=requestAnimationFrame(draw); return; } last=t; ctx.clearRect(0,0,w,h); for(const f of flakes){f.y+=f.v;f.x+=f.drift+Math.sin(f.rot)*.25;f.rot+=f.spin;if(f.y>h+5){f.y=-5;f.x=Math.random()*w;}if(f.x>w+5)f.x=-5;if(f.x< -5)f.x=w+5;ctx.globalAlpha=f.a;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();}ctx.globalAlpha=1;raf=requestAnimationFrame(draw); };
      resize(); raf=requestAnimationFrame(draw); addEventListener('resize',resize,{passive:true}); document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!raf)raf=requestAnimationFrame(draw);});
    }
  }

  // Shared campaign banner. The API controls campaign state; never alters checkout totals.
  const getCampaign = async () => {
    try { const r=await fetch('/api/public/settings',{headers:{accept:'application/json'},cache:'no-store'}); if(!r.ok) return null; return await r.json(); } catch { return null; }
  };
  getCampaign().then(data=>{
    const c=data?.campaign; if(!c || c.enabled!=='1' || (c.ends_at && Date.parse(c.ends_at)<=Date.now())) return;
    if(storeGet('vg-campaign-dismissed')===c.ends_at) return;
    const banner=document.createElement('aside'); banner.className='vg-campaign-banner'; banner.setAttribute('aria-label','پیشنهاد ویژه کریسمس');
    banner.innerHTML=`<span class="vg-campaign-spark" aria-hidden="true">✦</span><div><strong>🎄 کمپین ویژه کریسمس VitoGram</strong><small>تا ۴۵٪ پیشنهاد ویژه — شرایط را در صفحه فروش بررسی کنید.</small></div><button type="button" aria-label="بستن اعلان">×</button>`;
    banner.querySelector('button').addEventListener('click',()=>{storeSet('vg-campaign-dismissed',c.ends_at||'');banner.remove();});
    document.body.prepend(banner);
  });

  // Single reliable back-to-top control. Handles hash navigation and sticky header offset.
  const top=document.createElement('button');
  top.className='vg-back-top';top.type='button';top.setAttribute('aria-label','بازگشت به بالای صفحه');
  top.setAttribute('title','بازگشت به بالا');top.textContent='↑';document.body.append(top);
  let ticking=false;
  const updateTop=()=>{top.classList.toggle('is-visible',window.scrollY>420);ticking=false;};
  addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(updateTop)}},{passive:true});
  addEventListener('pageshow',updateTop);addEventListener('hashchange',()=>setTimeout(updateTop,0));updateTop();
  top.addEventListener('click',()=>{if(window.scrollY<=0)return;window.scrollTo({top:0,behavior:reduced?'auto':'smooth'});});

  // Accessible live search: known site destinations + headings on the current page.
  const header=document.querySelector('.vg-site-header');
  if(header && !header.querySelector('.vg-site-search')){
    const wrap=document.createElement('div');wrap.className='vg-site-search';
    wrap.innerHTML='<label class="vg-search-label"><span aria-hidden="true">⌕</span><input type="search" autocomplete="off" placeholder="جستجو در ویتوگرام..." aria-label="جستجو در ویتوگرام"></label><div class="vg-search-results" role="listbox" aria-label="نتایج جستجو" hidden></div>';
    const nav=header.querySelector('.vg-main-nav');
    header.insertBefore(wrap,nav||null);
    const input=wrap.querySelector('input'),results=wrap.querySelector('.vg-search-results');
    const destinations=[
      {label:'صفحه اصلی و معرفی ویتوگرام',href:'index.html#home',type:'صفحه'},
      {label:'امکانات و ویژگی‌های ویتوگرام',href:'index.html#features',type:'امکانات'},
      {label:'دانلود اپلیکیشن ویتوگرام',href:'index.html#download',type:'دانلود'},
      {label:'اشتراک پریمیوم',href:'premium.html',type:'فروشگاه'},
      {label:'استارز و بسته‌های Stars',href:'stars.html#stars',type:'فروشگاه'},
      {label:'گیفت‌ها و هدایا',href:'stars.html#gifts',type:'فروشگاه'},
      {label:'راهنمای استفاده',href:'index.html#guide',type:'راهنما'}
    ];
    let current=[];
    const render=items=>{
      results.replaceChildren();
      if(!items.length){const empty=document.createElement('span');empty.className='vg-search-empty';empty.textContent='نتیجه‌ای پیدا نشد. عبارت دیگری را امتحان کنید.';results.append(empty);results.hidden=false;return;}
      const cap=document.createElement('div');cap.className='vg-search-caption';cap.textContent='نتایج پیشنهادی';results.append(cap);
      items.slice(0,8).forEach(item=>{const a=document.createElement('a');a.href=item.href;a.setAttribute('role','option');a.textContent=item.label;const small=document.createElement('small');small.textContent=item.type||'بخش';a.append(small);results.append(a);});
      results.hidden=false;
    };
    const search=()=>{
      const q=input.value.trim().toLocaleLowerCase('fa');
      if(q.length<2){results.hidden=true;current=[];return;}
      const site=destinations.filter(x=>x.label.toLocaleLowerCase('fa').includes(q));
      const local=[...document.querySelectorAll('main h1,main h2,main h3,main [data-search]')]
        .filter(el=>el.textContent.toLocaleLowerCase('fa').includes(q))
        .map(el=>{const section=el.closest('section[id]')||el;return {label:el.textContent.trim().replace(/\s+/g,' ').slice(0,85),href:section.id?'#'+section.id:'#home',type:'همین صفحه'};});
      const seen=new Set();current=[...site,...local].filter(x=>{const k=x.href+'|'+x.label;if(seen.has(k))return false;seen.add(k);return true;});
      render(current);
    };
    input.addEventListener('input',search);
    input.addEventListener('keydown',e=>{
      if(e.key==='Escape'){results.hidden=true;input.blur();}
      if(e.key==='Enter'){e.preventDefault();if(current[0])location.href=current[0].href;else search();}
      if(e.key==='ArrowDown'){const first=results.querySelector('a');if(first){e.preventDefault();first.focus();}}
    });
    results.addEventListener('keydown',e=>{if(e.key==='Escape'){results.hidden=true;input.focus();}});
    document.addEventListener('click',e=>{if(!wrap.contains(e.target))results.hidden=true;});
    input.addEventListener('focus',()=>{if(input.value.trim().length>=2)search();});
  }

  // Defer below-the-fold images while preserving explicitly prioritized hero imagery.
  const images=[...document.images]; images.forEach((img,i)=>{if(!img.hasAttribute('loading')&&!img.hasAttribute('fetchpriority')){img.loading=i<3?'eager':'lazy';}if(!img.hasAttribute('decoding'))img.decoding='async';});

  // Browser-local favourites for visible catalogue cards; account sync is intentionally not simulated.
  const cards=[...document.querySelectorAll('.gift-card,.star-card,.premium-card,[data-favorite-item]')];
  if(cards.length){let saved;try{saved=JSON.parse(localStorage.getItem('vg-favorites')||'[]');if(!Array.isArray(saved))saved=[];}catch{saved=[];}
    cards.forEach((card,i)=>{const title=card.querySelector('h2,h3,.gift-name,.card-title')?.textContent?.trim()||card.dataset.favoriteItem||`item-${i}`;const key=card.dataset.favoriteItem||title;const btn=document.createElement('button');btn.type='button';btn.className='vg-favorite';btn.setAttribute('aria-label','افزودن به علاقه‌مندی‌ها');const paint=()=>{const active=saved.includes(key);btn.textContent=active?'♥':'♡';btn.classList.toggle('is-active',active);btn.setAttribute('aria-pressed',String(active));};paint();btn.addEventListener('click',()=>{saved=saved.includes(key)?saved.filter(x=>x!==key):[...saved,key];try{localStorage.setItem('vg-favorites',JSON.stringify(saved));}catch{}paint();});card.append(btn);});
  }
})();
