(function () {
  'use strict';
  if (window.top !== window.self) {
    try { window.top.location = window.self.location.href; } catch (_) {}
  }
  document.addEventListener('contextmenu', function (e) {
    var t = e.target;
    if (t && t.closest && t.closest('input, textarea, select, a[href], [contenteditable="true"]')) return;
    e.preventDefault();
  });
  document.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase();
    var mod = e.ctrlKey || e.metaKey;
    if (k === 'f12') { e.preventDefault(); return; }
    if (mod && (k === 'u' || k === 's')) { e.preventDefault(); return; }
    if (mod && e.shiftKey && (k === 'i' || k === 'j' || k === 'c')) { e.preventDefault(); return; }
    if (e.metaKey && e.altKey && (k === 'i' || k === 'j' || k === 'u' || k === 'c')) { e.preventDefault(); return; }
  });
})();
