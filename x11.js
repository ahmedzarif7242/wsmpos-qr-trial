;(function(){
var CSS='.sfoot{padding-left:16px!important;padding-right:16px!important}'
+'.wsmsw{position:relative;display:block;box-sizing:border-box;width:100%;max-width:100%;height:56px;margin:0;padding:0;border-radius:999px;background:#1E4D3A;overflow:hidden;direction:ltr;touch-action:pan-y;-webkit-user-select:none;user-select:none}'
+'.wsmsw-f{position:absolute;left:0;top:0;bottom:0;width:56px;background:#2E6E55;border-radius:999px;pointer-events:none}'
+'.wsmsw-l{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:16px;pointer-events:none;text-align:center}'
+'.wsmsw-h{position:absolute;left:6px;top:6px;width:44px;height:44px;margin:0;padding:0;border:0;border-radius:50%;box-sizing:border-box;background:#fff;color:#1E4D3A;display:flex;align-items:center;justify-content:center;font-size:22px;line-height:1;box-shadow:0 2px 8px rgba(0,0,0,.22);touch-action:none;cursor:grab}'
+'.wsmsw.done .wsmsw-l{opacity:.8}';
function inject(){if(document.getElementById('swcss'))return;var s=document.createElement('style');s.id='swcss';s.textContent=CSS;document.head.appendChild(s)}
function build(btn){
 btn.dataset.sw='1';
 var w=document.createElement('div');w.className='wsmsw';
 w.innerHTML='<span class="wsmsw-f"></span><span class="wsmsw-l">اسحب للدفع</span><span class="wsmsw-h">\u2039</span>';
 btn.parentNode.insertBefore(w,btn);
 btn.style.display='none';
 var hd=w.querySelector('.wsmsw-h'),fill=w.querySelector('.wsmsw-f'),lbl=w.querySelector('.wsmsw-l');
 var max=200,dx=0,drag=false,done=false;
 function measure(){var W=w.clientWidth||300;max=Math.max(60,W-56)}
 function set(v){dx=v;hd.style.transform='translateX('+v+'px)';fill.style.width=(v+56)+'px'}
 function pos(e){return e.clientX-w.getBoundingClientRect().left-28}
 hd.addEventListener('pointerdown',function(e){if(done)return;measure();drag=true;try{hd.setPointerCapture(e.pointerId)}catch(x){}hd.style.transition='none';fill.style.transition='none';e.preventDefault()});
 hd.addEventListener('pointermove',function(e){if(!drag)return;set(Math.max(0,Math.min(max,pos(e))))});
 w.addEventListener('pointerdown',function(e){if(done||e.target===hd)return;measure();drag=true;hd.style.transition='none';fill.style.transition='none';set(Math.max(0,Math.min(max,pos(e))))});
 w.addEventListener('pointermove',function(e){if(!drag)return;set(Math.max(0,Math.min(max,pos(e))))});
 function end(){
  if(!drag)return;drag=false;
  hd.style.transition='transform .25s ease';fill.style.transition='width .25s ease';
  if(dx>=max*0.9){
   done=true;set(max);w.classList.add('done');lbl.textContent='جاري تأكيد الطلب…';
   var tt=document.getElementById('tt'),total=tt?tt.textContent.trim():'';
   var tries=0;
   function go(){
    tries++;
    var b=document.getElementById('send')||btn;
    try{b.click()}catch(x){}
    setTimeout(function(){
     var ok=document.getElementById('ok');
     var shown=ok&&(ok.classList.contains('on')||getComputedStyle(ok).visibility!=='hidden');
     if(shown&&total&&!ok.querySelector('.swtotal')){
      var d=document.createElement('div');d.className='swtotal';
      d.style.cssText='margin-top:12px;font-weight:800;font-size:17px;color:inherit';
      d.textContent='الإجمالي '+total+' · شامل الضريبة';ok.appendChild(d);
     }
     if(!shown&&tries<3)go();
    },450);
   }
   setTimeout(go,120);
  } else set(0);
 }
 w.addEventListener('pointerup',end);w.addEventListener('pointercancel',end);
 measure();set(0);
}
function tick(){
 var b=document.getElementById('send');
 if(!b||b.dataset.sw)return;
 var sh=b.closest('.sheet');
 if(sh&&!sh.classList.contains('on'))return;
 if(!b.getBoundingClientRect().width)return;
 inject();build(b);
}
setInterval(tick,400);tick();
})();
