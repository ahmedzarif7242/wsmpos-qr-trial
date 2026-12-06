;(function(){
var CSS='.sheet,.scrim{z-index:9990!important}#ok{z-index:9995!important}'
+'.msticky{z-index:40!important}'
+'body.mstk-hide .msticky{visibility:hidden!important;pointer-events:none!important}'
+'body.mstk-hide #prog{visibility:hidden!important}';
function inject(){if(document.getElementById('ovcss'))return;var s=document.createElement('style');s.id='ovcss';s.textContent=CSS;document.head.appendChild(s)}
function openSheet(){
 if(document.querySelector('.sheet.on'))return true;
 var sc=document.getElementById('scrim');
 if(sc&&sc.classList.contains('on'))return true;
 var ds=document.querySelectorAll('div[role=dialog]');
 for(var i=0;i<ds.length;i++){var d=ds[i],r=d.getBoundingClientRect(),st=getComputedStyle(d);
  if(r.height>200&&st.display!=='none'&&st.visibility!=='hidden'&&st.opacity!=='0'&&d.querySelector('button'))return true}
 return false;
}
function tick(){
 inject();
 var on=openSheet();
 if(on!==document.body.classList.contains('mstk-hide'))document.body.classList.toggle('mstk-hide',on);
}
setInterval(tick,300);tick();
})();
