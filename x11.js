;(function(){
var CSS='.swipe{position:relative;display:block;width:100%;height:56px;border-radius:28px;background:#1E4D3A;overflow:hidden;direction:ltr;user-select:none;-webkit-user-select:none;touch-action:pan-y}'
+'.swipe .fill{position:absolute;top:0;left:0;bottom:0;width:56px;background:#2E6E55;border-radius:28px}'
+'.swipe .lbl{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:16px;pointer-events:none}'
+'.swipe .hd{position:absolute;top:6px;left:6px;width:44px;height:44px;border-radius:50%;background:#fff;color:#1E4D3A;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:800;line-height:1;box-shadow:0 2px 8px rgba(0,0,0,.25);touch-action:none;cursor:grab}'
+'.swipe.done .lbl{opacity:.75}';
function inject(){if(document.getElementById('swcss'))return;var s=document.createElement('style');s.id='swcss';s.textContent=CSS;document.head.appendChild(s)}
function build(btn){
 btn.dataset.sw='1';
 var w=document.createElement('div');w.className='swipe';
 w.innerHTML='<span class="fill"></span><span class="lbl">اسحب للدفع</span><span class="hd">\u2039</span>';
 btn.parentNode.insertBefore(w,btn);
 btn.style.display='none';
 var hd=w.querySelector('.hd'),fill=w.querySelector('.fill'),lbl=w.querySelector('.lbl');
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
  if(dx>=max*0.9){done=true;set(max);w.classList.add('done');lbl.textContent='جاري تأكيد الطلب…';
   var tt=document.getElementById('tt'),total=tt?tt.textContent.trim():'';
   setTimeout(function(){try{btn.click()}catch(x){}
    var ok=document.getElementById('ok');
    if(ok&&total&&!ok.querySelector('.swtotal')){var d=document.createElement('div');d.className='swtotal';d.style.cssText='margin-top:12px;font-weight:800;font-size:17px;color:inherit';d.textContent='الإجمالي '+total+' · شامل الضريبة';ok.appendChild(d)}
   },120)}
  else set(0);
 }
 w.addEventListener('pointerup',end);w.addEventListener('pointercancel',end);w.addEventListener('pointerleave',function(e){if(drag&&e.buttons===0)end()});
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
