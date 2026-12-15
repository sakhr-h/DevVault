(() => {
  'use strict';
  const cfg = window.DEVVAULT_CONFIG || {};
  const configured = /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(String(cfg.supabaseUrl || '')) && Boolean(cfg.supabaseKey);
  const SESSION_KEY = 'devvault.auth.session.v1';
  const page = document.body?.dataset.page || '';
  const next = () => `${location.pathname.split('/').pop() || 'index.html'}${location.search}${location.hash}`;
  const read = () => { try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch (_) { return null; } };
  const write = session => session ? localStorage.setItem(SESSION_KEY, JSON.stringify(session)) : localStorage.removeItem(SESSION_KEY);
  const api = async (path, options = {}) => {
    const headers = { apikey: cfg.supabaseKey, 'Content-Type': 'application/json', ...(options.headers || {}) };
    const session = read(); if (session?.access_token) headers.Authorization = `Bearer ${session.access_token}`;
    const response = await fetch(`${String(cfg.supabaseUrl).replace(/\/$/, '')}${path}`, { ...options, headers });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(body.msg || body.error_description || body.message || 'تعذر الاتصال بخدمة الحسابات.');
    return body;
  };
  const redirectUrl = () => {
    const configuredRedirect = String(cfg.authRedirectUrl || '').trim();
    if (configuredRedirect) return configuredRedirect;
    const base = location.pathname.includes('/academy/') ? location.pathname.split('/academy/')[0] : '';
    return `${location.origin}${base}/academy/auth.html`;
  };
  const signUp = (email, password, fullName = '') => api('/auth/v1/signup', { method:'POST', body:JSON.stringify({ email, password, data: fullName ? { full_name: fullName } : {}, options: { email_redirect_to: redirectUrl() } }) });
  const signIn = (email, password) => api('/auth/v1/token?grant_type=password', { method:'POST', body:JSON.stringify({ email, password }) });
  const recover = email => api('/auth/v1/recover', { method:'POST', body:JSON.stringify({ email }) });
  const signOut = () => api('/auth/v1/logout', { method:'POST' }).catch(() => {}).finally(() => write(null));
  const syncProgress = payload => {
    const session = read();
    if (!configured || !session?.user?.id || !session.access_token) return Promise.resolve(false);
    return api('/rest/v1/academy_progress?on_conflict=user_id', { method:'POST', headers:{ Prefer:'resolution=merge-duplicates,return=minimal' }, body:JSON.stringify({ user_id:session.user.id, payload, updated_at:new Date().toISOString() }) }).then(()=>true).catch(()=>false);
  };
  const safeText = value => String(value || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function message(text, kind='info') { const box = document.querySelector('[data-auth-message]'); if (box) { box.textContent=text; box.dataset.kind=kind; } }
  function setupNotice() {
    if (configured || page === 'auth') return;
    const n = document.createElement('div'); n.className='auth-setup-notice'; n.dir='rtl';
    n.textContent='تسجيل الدخول غير مفعّل بعد: اربط مشروع Supabase في academy/config.js. لن نعرض حسابًا وهميًا.';
    document.body.prepend(n);
  }
  function mountAccount() {
    const session = read(); const user = session?.user; if (!user || document.querySelector('[data-account-bar]')) return;
    const bar = document.createElement('div'); bar.className='account-bar'; bar.dataset.accountBar=''; bar.dir='rtl';
    bar.innerHTML=`<span>مسجل الدخول: ${safeText(user.email)}</span><button type="button" data-signout>تسجيل الخروج</button>`;
    document.body.prepend(bar); bar.querySelector('[data-signout]').onclick=async()=>{await signOut(); location.href='auth.html?next='+encodeURIComponent(next());};
  }
  async function acceptVerificationHash() {
    const hash = new URLSearchParams(location.hash.replace(/^#/, ''));
    const accessToken = hash.get('access_token');
    if (!accessToken) return false;
    try {
      const response = await fetch(`${String(cfg.supabaseUrl).replace(/\/$/, '')}/auth/v1/user`, { headers: { apikey: cfg.supabaseKey, Authorization: `Bearer ${accessToken}` } });
      const user = await response.json();
      if (!response.ok || !user?.id) throw new Error('تعذر تأكيد البريد. افتح الرابط من الرسالة مرة أخرى.');
      write({ access_token: accessToken, token_type: hash.get('token_type') || 'bearer', expires_in: Number(hash.get('expires_in') || 3600), user });
      history.replaceState({}, document.title, `${location.pathname}?next=${encodeURIComponent('index.html')}`);
      message('تم تأكيد البريد وتسجيل الدخول بنجاح.', 'ok');
      setTimeout(() => { location.href = 'index.html'; }, 700);
      return true;
    } catch (err) { message(err.message, 'error'); return true; }
  }
  function authForm() {
    const form=document.querySelector('[data-auth-form]'); if(!form) return;
    form.addEventListener('submit', async e=>{e.preventDefault(); const fd=new FormData(form); const mode=fd.get('mode'); const email=String(fd.get('email')||'').trim(); const password=String(fd.get('password')||''); const fullName=String(fd.get('full_name')||'').trim(); if(!/^\S+@\S+\.\S+$/.test(email)){message('اكتب بريدًا إلكترونيًا صحيحًا.','error');return} if(mode==='signup' && fullName.length<2){message('اكتب اسمك ليظهر في حسابك.','error');return} if(password.length<8 && mode!=='recover'){message('كلمة المرور يجب أن تكون 8 أحرف على الأقل.','error');return} try { if(mode==='recover'){await recover(email);message('إذا كان البريد مسجلًا ستصلك رسالة استعادة.','ok');return} const data=mode==='signup'?await signUp(email,password,fullName):await signIn(email,password); if(data.access_token){write(data)} message(mode==='signup'?'تم إنشاء الحساب. افتح رسالة التأكيد لإكمال الدخول.':'تم تسجيل الدخول بنجاح.','ok'); if(data.access_token) setTimeout(()=>location.href=new URLSearchParams(location.search).get('next')||'index.html',700); } catch(err){message(err.message==='Invalid login credentials'?'البريد أو كلمة المرور غير صحيحة.':err.message,'error')} });
    document.querySelectorAll('[data-auth-mode]').forEach(button=>button.onclick=()=>{const mode=button.dataset.authMode; const title=mode==='signup'?'إنشاء حساب جديد':mode==='recover'?'استعادة كلمة المرور':'تسجيل الدخول'; form.querySelector('[name=mode]').value=mode; form.classList.toggle('is-signup',mode==='signup'); const nameField=form.querySelector('[data-name-field]'); nameField.hidden=mode!=='signup'; nameField.style.display=mode==='signup'?'grid':'none'; form.querySelector('[name=full_name]').required=mode==='signup'; form.querySelector('[type=submit]').textContent=mode==='signup'?'إنشاء الحساب':mode==='recover'?'إرسال رابط الاستعادة':'تسجيل الدخول'; const heading=document.querySelector('h1[data-auth-title]'); if(heading) heading.textContent=title; document.title=`${title} | DevVault Academy`; document.querySelectorAll('[data-auth-mode]').forEach(item=>item.setAttribute('aria-pressed',item===button?'true':'false')); message('');});
  }
  async function guard() { setupNotice(); if(page==='auth'){authForm(); if(configured) await acceptVerificationHash(); return} if(!configured){return} if(!read() && cfg.authRequired){location.replace(`auth.html?next=${encodeURIComponent(next())}`);return} mountAccount(); }
  window.DevVaultAuth=Object.freeze({ configured, signUp, signIn, signOut, recover, syncProgress, getSession:read });
  document.addEventListener('DOMContentLoaded', guard);
})();
