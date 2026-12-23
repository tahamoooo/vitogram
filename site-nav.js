(()=>{
  const header=document.querySelector('.vg-site-header');
  if(!header)return;
  const menu=header.querySelector('.vg-menu-toggle');
  const nav=header.querySelector('.vg-main-nav');
  const triggers=[...header.querySelectorAll('.vg-nav-trigger')];
  const mobile=()=>matchMedia('(max-width: 1080px)').matches;
  const closeDropdowns=(except=null)=>triggers.forEach(btn=>{
    if(btn!==except){
      const item=btn.closest('.vg-nav-item');
      item?.classList.remove('is-open');
      btn.setAttribute('aria-expanded','false');
    }
  });
  const closeMenu=()=>{
    nav?.classList.remove('open');
    menu?.setAttribute('aria-expanded','false');
    menu?.setAttribute('aria-label','باز کردن منو');
    closeDropdowns();
  };
  const alignDropdown=item=>{
    const panel=item?.querySelector('.vg-dropdown');
    if(!panel||mobile())return;
    panel.classList.remove('vg-dropdown-align-right');
    const rect=item.getBoundingClientRect();
    const width=Math.min(Math.max(panel.scrollWidth,248),window.innerWidth-24);
    if(rect.left+width>window.innerWidth-12)panel.classList.add('vg-dropdown-align-right');
  };
  menu?.addEventListener('click',()=>{
    const open=!nav.classList.contains('open');
    closeDropdowns();
    nav.classList.toggle('open',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open?'بستن منو':'باز کردن منو');
  });
  triggers.forEach(btn=>{
    const item=btn.closest('.vg-nav-item');
    btn.addEventListener('click',()=>{
      const open=!item.classList.contains('is-open');
      closeDropdowns(btn);
      item.classList.toggle('is-open',open);
      btn.setAttribute('aria-expanded',String(open));
      if(open)alignDropdown(item);
    });
    btn.addEventListener('keydown',e=>{
      if(e.key==='ArrowDown'){
        e.preventDefault();
        if(!item.classList.contains('is-open'))btn.click();
        item.querySelector('.vg-dropdown a')?.focus();
      }
      if(e.key==='Escape'){
        item.classList.remove('is-open');
        btn.setAttribute('aria-expanded','false');
        btn.focus();
      }
    });
    item?.addEventListener('mouseenter',()=>alignDropdown(item));
  });
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  const current=new URL(location.href);
  nav?.querySelectorAll('a[href]').forEach(a=>{
    const href=a.getAttribute('href');
    if(!href||href.startsWith('mailto:')||href.startsWith('tel:'))return;
    try{
      const target=new URL(href,location.href);
      if(target.origin===current.origin&&target.pathname===current.pathname&&target.hash===current.hash){
        a.setAttribute('aria-current','page');
        a.classList.add('is-current');
        a.closest('.vg-nav-item')?.querySelector('.vg-nav-trigger')?.classList.add('is-current');
      }
    }catch(_){}
  });
  document.addEventListener('click',e=>{if(!e.target.closest('.vg-site-header'))closeMenu();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();menu?.focus();}});
  window.addEventListener('resize',()=>{
    if(!mobile())closeMenu();
    else nav?.querySelectorAll('.vg-dropdown').forEach(p=>p.classList.remove('vg-dropdown-align-right'));
  },{passive:true});
})();