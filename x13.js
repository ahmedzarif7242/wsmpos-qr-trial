;(function(){
var CSS='.aum{position:fixed;inset:auto 0 0 0;z-index:9996;background:var(--card,#fff);border-radius:22px 22px 0 0;padding:14px 16px 22px;box-shadow:0 -12px 40px rgba(0,0,0,.25);transform:translateY(105%);transition:transform .28s ease;direction:rtl}'
+'.aum.on{transform:translateY(0)}'
+'.aum h3{margin:0 0 4px;font-size:19px}'
+'.aum .sub{font-size:12.5px;opacity:.65;margin:0 0 14px}'
+'.aum label{display:block;font-size:13px;margin:12px 0 6px;opacity:.8}'
+'.aum input{width:100%;box-sizing:border-box;padding:13px 14px;border-radius:14px;border:1px solid rgba(30,77,58,.18);background:transparent;color:inherit;font-size:15px;font-family:inherit}'
+'.aum .btn{width:100%;margin-top:16px;padding:15px;border:0;border-radius:16px;background:#1E4D3A;color:#fff;font-size:16px;font-weight:800;font-family:inherit}'
+'.aum .lnk{display:block;width:100%;margin-top:12px;background:none;border:0;color:inherit;font-size:13.5px;text-decoration:underline;font-family:inherit;opacity:.85}'
+'.aum .err{color:#c0392b;font-size:13px;margin-top:10px;min-height:18px}'
+'.aum .hd{display:flex;align-items:center;justify-content:space-between}'
+'.aum .xx{width:36px;height:36px;border-radius:50%;border:0;background:rgba(0,0,0,.06);color:inherit;font-size:17px}'
+'.aum .demo{margin-top:14px;font-size:11.5px;opacity:.55;text-align:center}';
function inject(){if(document.getElementById('aucss'))return;var s=document.createElement('style');s.id='aucss';s.textContent=CSS;document.head.appendChild(s)}
function users(){try{return JSON.parse(localStorage.getItem('wsm_demo_users')||'[]')}catch(e){return[]}}
function save(u){localStorage.setItem('wsm_demo_users',JSON.stringify(u))}
function sess(){try{return JSON.parse(localStorage.getItem('wsm_demo_session')||'null')}catch(e){return null}}
function setSess(v){if(v)localStorage.setItem('wsm_demo_session',JSON.stringify(v));else localStorage.removeItem('wsm_demo_session')}
var mode='login';
function mk(){
 var d=document.createElement('div');d.className='aum';d.id='aum';
 d.innerHTML='<div class="hd"><h3 id="aut"></h3><button class="xx" id="aux">✕</button></div><p class="sub" id="aus"></p>'
 +'<div id="auf"></div><div class="err" id="aue"></div>'
 +'<button class="lnk" id="aumode"></button><button class="lnk" id="auforgot">نسيت كلمة المرور؟</button>'
 +'<div class="demo">نسخة تجريبية — الحساب محفوظ على جهازك فقط، ولا يُرسل لأي مكان.</div>';
 document.body.appendChild(d);
 d.querySelector('#aux').onclick=close;
 d.querySelector('#aumode').onclick=function(){mode=(mode==='login'?'signup':'login');render()};
 d.querySelector('#auforgot').onclick=function(){mode='forgot';render()};
 return d;
}
function render(){
 var d=document.getElementById('aum')||mk();
 var t=d.querySelector('#aut'),sub=d.querySelector('#aus'),f=d.querySelector('#auf'),md=d.querySelector('#aumode'),fg=d.querySelector('#auforgot'),e=d.querySelector('#aue');
 e.textContent='';
 if(mode==='login'){
  t.textContent='تسجيل الدخول';sub.textContent='اختياري تماماً. الطلب يعمل بدون حساب.';
  f.innerHTML='<label>رقم الجوال</label><input id="aup" inputmode="tel" placeholder="5X XXX XXXX"><label>كلمة المرور</label><input id="auw" type="password" placeholder="••••••">';
  md.textContent='ليس لديك حساب؟ إنشاء حساب';fg.style.display='block';
 }else if(mode==='signup'){
  t.textContent='إنشاء حساب';sub.textContent='نسخة تجريبية: الاسم والرقم وكلمة المرور تُحفظ على جهازك.';
  f.innerHTML='<label>الاسم</label><input id="aun" placeholder="اسمك"><label>رقم الجوال</label><input id="aup" inputmode="tel" placeholder="5X XXX XXXX"><label>كلمة المرور</label><input id="auw" type="password" placeholder="٤ أحرف على الأقل">';
  md.textContent='لديك حساب؟ تسجيل الدخول';fg.style.display='none';
 }else{
  t.textContent='استعادة كلمة المرور';sub.textContent='نسخة تجريبية بدون بريد أو رسائل.';
  f.innerHTML='<p style="font-size:14px;line-height:1.7;opacity:.8">لا توجد رسائل في النسخة التجريبية. أنشئ حساباً جديداً بنفس رقمك، أو تواصل مع المطعم لتغيير كلمة المرور في النسخة الحقيقية.</p>';
  md.textContent='رجوع لتسجيل الدخول';fg.style.display='none';
 }
 var b=document.createElement('button');b.className='btn';b.id='augo';
 b.textContent=(mode==='login'?'دخول':(mode==='signup'?'إنشاء الحساب':'حسناً'));
 if(mode!=='forgot')f.appendChild(b); else {b.style.marginTop='14px';f.appendChild(b)}
 b.onclick=go;
}
function open(){inject();var d=document.getElementById('aum')||mk();mode='login';render();requestAnimationFrame(function(){d.classList.add('on')})}
function close(){var d=document.getElementById('aum');if(d)d.classList.remove('on')}
function go(){
 var e=document.getElementById('aue');
 if(mode==='forgot'){mode='login';render();return}
 var p=(document.getElementById('aup')||{}).value||'',w=(document.getElementById('auw')||{}).value||'';
 p=p.replace(/\D/g,'');w=w.trim();
 if(p.length<9){e.textContent='أدخل رقم جوال صحيح.';return}
 if(w.length<4){e.textContent='كلمة المرور ٤ أحرف على الأقل.';return}
 var list=users();
 if(mode==='signup'){
  var n=((document.getElementById('aun')||{}).value||'').trim();
  if(n.length<2){e.textContent='أدخل اسمك.';return}
  if(list.some(function(u){return u.p===p})){e.textContent='هذا الرقم مسجّل. سجّل الدخول.';return}
  list.push({n:n,p:p,w:w});save(list);setSess({n:n,p:p});
 }else{
  var u=list.filter(function(x){return x.p===p&&x.w===w})[0];
  if(!u){e.textContent='الرقم أو كلمة المرور غير صحيحة.';return}
  setSess({n:u.n,p:u.p});
 }
 close();patch(true);
 var ok=document.createElement('div');ok.className='aum on';ok.id='autoast';ok.style.transform='none';ok.style.zIndex='9997';
 ok.innerHTML='<h3 style="margin:0">تم ✓</h3><p class="sub" style="margin:6px 0 0">أهلاً '+((sess()||{}).n||'')+'، تم تسجيل الدخول في النسخة التجريبية.</p>';
 document.body.appendChild(ok);setTimeout(function(){ok.remove()},2200);
}
function patch(force){
 var acct=document.querySelector('.acct');if(!acct)return;
 var s=sess(),b=acct.querySelector('b[style*="font-size:18px"]'),p=acct.querySelector('p'),btn=acct.querySelector('#sgn');
 if(!b||!btn)return;
 if(s){
  if(b.textContent!=='ضيف'&&!force&&btn.dataset.au==='1')return;
  b.textContent=s.n;
  if(p)p.textContent='مسجّل الدخول في نسخة تجريبية على هذا الجهاز. الطلب يعمل بالحساب أو بدونه.';
  btn.textContent='تسجيل الخروج';btn.dataset.au='1';
  btn.onclick=function(ev){ev.stopPropagation();setSess(null);var x=[...document.querySelectorAll('.sheet.on button')].find(function(q){return q.textContent.trim()==='✕'});if(x)x.click();setTimeout(function(){var acc=[...document.querySelectorAll('.top button.lt')].pop();if(acc)acc.click()},300)};
 }else{
  b.textContent='ضيف';btn.dataset.au='0';
 }
}
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('#sgn');
 if(!b)return;
 if(sess())return;
 e.stopPropagation();e.preventDefault();open();
},true);
setInterval(function(){inject();patch(false)},500);
})();
