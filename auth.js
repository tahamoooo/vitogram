(()=>{
 const $=s=>document.querySelector(s),msg=$('#message');
 let mode='user',method='phone',phone='',resendTimer=null,resendLeft=0;
 const digits=value=>String(value??'').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
 function normalizeIranPhone(value){let n=digits(value).replace(/[\s\u200c()-]/g,'').replace(/[^\d+]/g,'');if(n.startsWith('+98'))n=n.slice(3);else if(n.startsWith('0098'))n=n.slice(4);else if(n.startsWith('98')&&n.length===12)n=n.slice(2);if(n.startsWith('0'))n=n.slice(1);if(!/^9\d{9}$/.test(n))throw Error('شماره موبایل معتبر نیست؛ یک شماره ۱۱ رقمی ایران وارد کنید.');return '+98'+n;}
 function notice(t,bad=false){msg.textContent=t;msg.hidden=false;msg.classList.toggle('error',bad);msg.classList.toggle('success',!bad)}
 function clearTimer(){if(resendTimer)clearInterval(resendTimer);resendTimer=null;resendLeft=0;const b=$('#resend-code');if(b){b.disabled=true;b.textContent='ارسال مجدد کد';}}
 function startTimer(){clearTimer();resendLeft=60;const b=$('#resend-code');b.disabled=true;b.textContent=`ارسال مجدد کد (${resendLeft})`;resendTimer=setInterval(()=>{resendLeft--;if(resendLeft<=0){clearTimer();b.disabled=false;b.textContent='ارسال مجدد کد';}else b.textContent=`ارسال مجدد کد (${resendLeft})`;},1000);}
 function selectRole(m){mode=m;$('#user-tab').classList.toggle('active',m==='user');$('#phone-panel').hidden=m==='admin';$('#password-panel').hidden=false;$('#password-panel').querySelector('#login-form').hidden=false;$('#register-toggle').hidden=m==='admin';$('#register-area').hidden=true;$('#login-form').reset();$('#phone-form').hidden=false;$('#verify-form').hidden=true;clearTimer();msg.hidden=true;document.querySelectorAll('[data-method]').forEach(x=>x.hidden=m==='admin');if(m==='admin')setMethod('password');else setMethod('phone');}
 function setMethod(m){method=m;document.querySelectorAll('[data-method]').forEach(x=>x.classList.toggle('active',x.dataset.method===m));$('#phone-panel').hidden=m!=='phone'||mode!=='user';$('#password-panel').hidden=m!=='password';msg.hidden=true;}
 $('#user-tab').onclick=()=>selectRole('user');document.querySelectorAll('[data-method]').forEach(b=>b.onclick=()=>setMethod(b.dataset.method));
 async function api(url,data){const r=await fetch(url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)}),d=await r.json();if(!r.ok)throw Error(d.error||'درخواست ناموفق بود');return d;}
 function go(d){if(mode==='admin'&&d.user.role!=='admin')throw Error('این حساب دسترسی مدیریت ندارد.');if(mode==='user'&&d.user.role!=='user')throw Error('برای این حساب از گزینه پنل مدیریت استفاده کنید.');location.href=d.user.role==='admin'?'admin.html':'user.html';}
 async function requestCode(){const input=$('#phone-number');try{phone=normalizeIranPhone(input.value);input.setCustomValidity('');const d=await api('/api/auth/phone/send',{phone});$('#phone-form').hidden=true;$('#verify-form').hidden=false;$('#dev-hint').hidden=!d.test_code;$('#verify-destination').textContent=`کد تأیید برای ${phone} ارسال شد.`;$('#otp-code').value='';$('#otp-code').focus();startTimer();notice(d.message);}catch(x){input.setCustomValidity(x.message);input.reportValidity();notice(x.message,true);}}
 $('#phone-form').onsubmit=async e=>{e.preventDefault();await requestCode();};
 $('#verify-form').onsubmit=async e=>{e.preventDefault();const code=digits(new FormData(e.target).get('code')).replace(/\D/g,'');try{if(!/^\d{4,6}$/.test(code))throw Error('کد تأیید را به‌درستی وارد کنید.');const d=await api('/api/auth/phone/verify',{phone,code});clearTimer();go(d);}catch(x){notice(x.message,true);}};
 $('#change-phone').onclick=()=>{$('#phone-form').hidden=false;$('#verify-form').hidden=true;$('#dev-hint').hidden=true;$('#otp-code').value='';clearTimer();msg.hidden=true;$('#phone-number').focus();};
 $('#resend-code').onclick=async()=>{if(resendLeft>0)return;await requestCode();};
 $('#phone-number').addEventListener('input',e=>{e.target.setCustomValidity('');e.target.value=digits(e.target.value).replace(/[^0-9]/g,'').slice(0,11);});
 $('#otp-code').addEventListener('input',e=>{e.target.value=digits(e.target.value).replace(/\D/g,'').slice(0,6);});
 $('#login-form').onsubmit=async e=>{e.preventDefault();try{go(await api('/api/auth/login',Object.fromEntries(new FormData(e.target))));}catch(x){notice(x.message,true);}};
 $('#register-form').onsubmit=async e=>{e.preventDefault();try{const d=await api('/api/auth/register',Object.fromEntries(new FormData(e.target)));go(d);}catch(x){notice(x.message,true);}};
 $('#register-toggle').onclick=()=>{$('#register-area').hidden=!$('#register-area').hidden;$('#register-toggle').textContent=$('#register-area').hidden?'حساب کاربری ندارید؟ ثبت‌نام کنید':'بازگشت به ورود';};
 fetch('/api/auth/me').then(r=>r.ok?r.json():null).then(d=>{if(d?.user)location.href=d.user.role==='admin'?'admin.html':'user.html';}).catch(()=>{});
 if(new URLSearchParams(location.search).get('mode')==='admin')selectRole('admin');
 const error=new URLSearchParams(location.search).get('error');if(error)notice(error==='google_config'?'ورود Google هنوز تنظیم نشده است.':error==='inactive'?'این حساب غیرفعال است.':'ورود Google انجام نشد؛ دوباره تلاش کنید.',true);
})();
