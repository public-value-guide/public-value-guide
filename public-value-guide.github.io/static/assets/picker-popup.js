/* Pickerbar dropdowns: open directly under their own button, never at the far
   left, never shifting the page, and always inside the viewport. `max-height`
   is set here because the theme's own cap is a percentage of the room beside
   the button, which under this positioning is the button's 40px height.

   Lists hang from the button's inline END edge at every width. One too wide for
   the room there overflows the page's start side, which cannot be scrolled to;
   `clamp` then moves it into view. Hung from the start edge, it overflowed the
   end side, and the picker's scrollIntoView on the selected option dragged the
   whole page sideways on a phone. */
(function () {
  var css =
    '.theme-picker,.locale-picker,.text-size-picker,.motion-picker,.link-picker,.share-picker{position:relative}' +
    'ul[class*="-picker-list"],[class*="-picker"] .listbox{position:absolute!important;position-area:none!important;' +
    'inset-block:100% auto!important;inset-inline:auto 0!important;margin:4px 0 0!important;min-width:0!important;width:max-content!important;' +
    'max-width:min(20rem,calc(100vw - 1.5rem))!important;max-height:60vh!important;translate:none;transition:none!important}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  function clamp() {
    var list = document.querySelectorAll('ul[class*="-picker-list"], [class*="-picker"] .listbox, .search-picker-panel');
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      if (p.hidden || !p.getClientRects().length) { p.style.translate = ''; continue; }
      var cur = parseFloat(p.style.translate) || 0;
      var r = p.getBoundingClientRect();
      var vw = document.documentElement.clientWidth;
      var sx = window.scrollX || 0;
      var L = r.left + sx - cur, R = r.right + sx - cur, dx = 0;
      if (R > vw - 8) dx = vw - 8 - R;
      if (L + dx < 8) dx = 8 - L;
      p.style.translate = dx ? dx + 'px 0' : '';
      if (sx && document.documentElement.scrollWidth <= vw) window.scrollTo(0, window.scrollY);
    }
  }
  function later() {
    requestAnimationFrame(function () { requestAnimationFrame(clamp); });
    setTimeout(clamp, 120);
    setTimeout(clamp, 400);
  }
  document.addEventListener('click', later, true);
  document.addEventListener('keydown', later, true);
  window.addEventListener('resize', clamp);
  // Runs before the browser paints, so a list never flashes out of place.
  new MutationObserver(function (changes) {
    for (var i = 0; i < changes.length; i++) {
      if (/-picker-(list|panel)/.test(changes[i].target.className)) { clamp(); return; }
    }
  }).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
})();
