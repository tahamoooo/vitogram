(()=>{
  const root=document.documentElement;
  const read=()=>{try{return localStorage.getItem('vitogram-theme')==='light'?'light':'dark'}catch{return 'dark'}};
  const apply=value=>{
    const theme=value==='light'?'light':'dark';
    root.dataset.theme=theme;
    const meta=document.querySelector('meta[name="theme-color"]');
    if(meta)meta.content=theme==='light'?'#f3f8ff':'#222831';
    document.querySelectorAll('.theme-toggle').forEach(button=>{
      button.setAttribute('aria-label',theme==='dark'?'فعال‌سازی حالت روشن':'فعال‌سازی حالت تاریک');
      button.setAttribute('aria-pressed',String(theme==='light'));
      button.setAttribute('title',theme==='dark'?'تغییر به حالت روز':'تغییر به حالت شب');
    });
    document.querySelectorAll('#panel-theme').forEach(button=>{
      button.textContent=theme==='dark'?'☼':'☾';
      button.setAttribute('aria-label',theme==='dark'?'فعال‌سازی پوسته روشن':'فعال‌سازی پوسته تیره');
      button.setAttribute('aria-pressed',String(theme==='light'));
    });
  };
  apply(read());
  document.addEventListener('click',event=>{
    const button=event.target.closest('.theme-toggle,#panel-theme');
    if(!button)return;
    const next=root.dataset.theme==='dark'?'light':'dark';
    apply(next);
    try{localStorage.setItem('vitogram-theme',next)}catch{}
  });
  addEventListener('storage',event=>{if(event.key==='vitogram-theme')apply(event.newValue)});
})();
