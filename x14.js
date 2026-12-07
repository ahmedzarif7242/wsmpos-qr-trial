;(function(){
'use strict';
var RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
var root = document.documentElement;
if (RM) { root.classList.remove('ml-anim'); return; }
root.classList.add('ml-anim');

/* ---------- 1. reveal cards and section headings as they scroll in ---------- */
var seen = new WeakSet();
function show(el, delay) {
  if (!el || seen.has(el)) return;
  seen.add(el);
  if (delay) {
    el.style.transitionDelay = delay + 'ms';
    setTimeout(function () { el.style.transitionDelay = '0ms'; }, 900);
  }
  el.classList.add('in');
}
var io = null;
if ('IntersectionObserver' in window) {
  io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, d = 0;
      if (el.classList.contains('item')) {
        var box = el.parentNode ? el.parentNode.querySelectorAll('.item') : [];
        var i = Array.prototype.indexOf.call(box, el);
        if (i > 0) d = Math.min(i * 45, 180);
      }
      show(el, d);
      io.unobserve(el);
    });
  }, { rootMargin: '-24px 0px -8% 0px' });
}
function scan() {
  var els = document.querySelectorAll('#mlist .item,#mlist .msec>h3');
  for (var i = 0; i < els.length; i++) {
    if (seen.has(els[i])) continue;
    if (io) io.observe(els[i]); else show(els[i], 0);
  }
}
scan();
var passes = 0;
var iv = setInterval(function () { scan(); if (++passes > 24) clearInterval(iv); }, 400);
/* safety: anything sitting in view but never observed gets shown */
setTimeout(function () {
  var els = document.querySelectorAll('#mlist .item,#mlist .msec>h3');
  for (var i = 0; i < els.length; i++) {
    var r = els[i].getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) show(els[i], 0);
  }
}, 6000);

/* ---------- 2. sheets: stagger the content, once per open ---------- */
['#psheet', '#csheet'].forEach(function (sel) {
  var sh = document.querySelector(sel);
  if (!sh) return;
  var open = false;
  new MutationObserver(function () {
    var on = sh.classList.contains('on');
    if (on && !open) {
      open = true;
      sh.classList.remove('stg'); void sh.offsetWidth; sh.classList.add('stg');
      setTimeout(function () { sh.classList.remove('stg'); }, 1000);
    } else if (!on) {
      open = false;
    }
  }).observe(sh, { attributes: true, attributeFilter: ['class'] });
});

/* ---------- 3. numbers answer the tap ---------- */
function pop(el) {
  if (!el) return;
  el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
  setTimeout(function () { el.classList.remove('pop'); }, 480);
}
document.addEventListener('click', function (e) {
  /* category chip */
  var chip = e.target.closest && e.target.closest('[data-hcat]');
  if (chip) setTimeout(function () {
    var on = document.querySelector('.crow .chip.on');
    if (on) { on.classList.add('tap'); setTimeout(function () { on.classList.remove('tap'); }, 460); }
  }, 0);

  /* item sheet quantity */
  if (e.target.closest && e.target.closest('#qm,#qp')) pop(document.getElementById('qv'));

  /* cart line quantity: the app re-renders the sheet, so look again afterwards */
  var lq = e.target.closest && e.target.closest('[data-lq]');
  if (lq) setTimeout(function () {
    var row = document.querySelector('[data-l="' + lq.dataset.l + '"] .qty b');
    if (row) pop(row);
    var t = document.querySelector('#csheet .sum .t span:last-child');
    if (t) pop(t);
  }, 40);

  /* tip / promo change the total */
  if (e.target.closest && (e.target.closest('[data-tip]') || e.target.closest('#pa'))) setTimeout(function () {
    var t = document.querySelector('#csheet .sum .t span:last-child');
    if (t) pop(t);
  }, 40);
}, true);

/* ---------- 4. success: rings behind the tick ---------- */
(function () {
  var ok = document.getElementById('ok');
  if (!ok) return;
  var on = false;
  new MutationObserver(function () {
    var vis = ok.classList.contains('on');
    if (vis && !on) {
      on = true;
      setTimeout(function () {
        var ck = ok.querySelector('svg.ck');
        if (!ck) return;
        var r = ck.getBoundingClientRect();
        var d = Math.max(r.width, r.height);
        for (var i = 0; i < 2; i++) {
          var ring = document.createElement('div');
          ring.className = 'ok-ring';
          ring.style.cssText = 'left:' + (r.left + r.width / 2 - d / 2) + 'px;top:' + (r.top + r.height / 2 - d / 2) +
            'px;width:' + d + 'px;height:' + d + 'px;animation-delay:' + (i * 0.16) + 's';
          document.body.appendChild(ring);
          (function (el) { setTimeout(function () { el.remove(); }, 2200); })(ring);
        }
      }, 60);
    } else if (!vis) { on = false; }
  }).observe(ok, { attributes: true, attributeFilter: ['class'] });
})();
})();
