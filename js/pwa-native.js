/* CampusAssist v2 Pro — Native-Grade PWA + Universal Confirmation Installer (Firefox, Chrome, Edge, Android, iOS) */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);

  const isStandalone = () =>
    (window.matchMedia && (
      matchMedia('(display-mode: standalone)').matches ||
      matchMedia('(display-mode: window-controls-overlay)').matches
    )) || window.navigator.standalone === true || window.name === 'CampusAssistApp';

  const ua = navigator.userAgent || '';
  const isFirefox = /Firefox|FxiOS/i.test(ua);
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isSafari = /Safari/i.test(ua) && !/Chrome|CriOS|Edg|FxiOS|OPR/i.test(ua);
  const isWindows = /Windows/i.test(ua);
  const isMac = /Macintosh|Mac OS X/i.test(ua) && !isIOS;
  const isLinux = /Linux/i.test(ua) && !isAndroid;

  function envLabel() {
    const b = isFirefox ? 'Firefox' : (/Edg/i.test(ua) ? 'Edge' : (/Chrome|CriOS/i.test(ua) ? 'Chrome' : (isSafari ? 'Safari' : 'Browser')));
    const os = isWindows ? 'Windows' : (isAndroid ? 'Android' : (isIOS ? 'iPhone / iPad' : (isMac ? 'macOS' : (isLinux ? 'Linux' : 'Device'))));
    return `${b} · ${os}`;
  }

  let nativePrompt = null;
  function syncInstallBtns() {
    let installedMark = false;
    try { installedMark = localStorage.getItem('ca_installed_device') === '1'; } catch (_) {}
    document.querySelectorAll('.pwa-install-trigger').forEach((b) => {
      b.hidden = isStandalone();
      if (nativePrompt) b.textContent = b.classList.contains('btn-xs') ? 'Install' : '⬇ Install App';
      else if (installedMark) b.textContent = 'App Installed ✓';
    });
  }
  window.syncCampusInstallBtns = syncInstallBtns;

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    nativePrompt = e;
    syncInstallBtns();
  });

  window.addEventListener('appinstalled', () => {
    nativePrompt = null;
    document.querySelectorAll('.pwa-install-trigger').forEach((b) => { b.hidden = true; });
    $('install-dialog')?.close();
    requestPersist();
    if (window.showToast) showToast('CampusAssist installed on your device!');
  });

  function requestPersist() {
    if (navigator.storage && typeof navigator.storage.persist === 'function') {
      navigator.storage.persisted().then((ok) => { if (!ok) navigator.storage.persist().catch(() => {}); }).catch(() => {});
    }
  }
  if (isStandalone()) requestPersist();

  window.openInstallConfirmation = function () {
    const dlg = $('install-dialog');
    const confirmBtn = $('install-confirm-btn');
    if (!dlg) return;
    const pill = $('install-env-pill');
    const hint = $('install-platform-hint');
    const list = $('install-checklist');
    const note = $('install-browser-note');
    if (pill) pill.textContent = envLabel();

    if (nativePrompt) {
      if (hint) hint.textContent = 'Ready for 1-click native installation on your device (~60 KB).';
      if (confirmBtn) confirmBtn.textContent = '✓ Confirm & Install';
      if (list) list.innerHTML =
        '<li><strong>Native App Window:</strong> Launches from your Home Screen, Taskbar, or Start Menu.</li>' +
        '<li><strong>Instant Offline Access:</strong> Zero heavy CDN scripts — works completely offline.</li>' +
        '<li><strong>Quick Icon Shortcuts:</strong> Jump straight to Discover, Post, Chat, or Schedule.</li>';
      if (note) note.innerHTML = 'Clicking <strong>Confirm &amp; Install</strong> triggers your browser’s native install prompt.';
    } else if (isFirefox && !isAndroid) {
      const sc = isLinux ? 'CampusAssist.desktop' : 'CampusAssist.url';
      if (hint) hint.textContent = 'Confirm to save a clickable device launcher & open CampusAssist in a standalone app window.';
      if (confirmBtn) confirmBtn.textContent = '✓ Confirm & Install to Device';
      if (list) list.innerHTML =
        `<li><strong>Device Launcher (${sc}):</strong> Downloads a clickable shortcut for your Desktop or Start Menu.</li>` +
        '<li><strong>Standalone App Window:</strong> Opens immediately in a clean, tab-free app window.</li>' +
        '<li><strong>Persistent Offline Storage:</strong> Protects your posts, messages &amp; schedule locally.</li>';
      if (note) note.innerHTML = 'Firefox desktop does not include a built-in PWA installer, so we create a device launcher &amp; open an app window. Want taskbar pinning in Firefox? Try <a href="https://addons.mozilla.org/firefox/addon/pwas-for-firefox/" target="_blank" rel="noopener noreferrer">PWAsForFirefox</a> or open in Chrome/Edge.';
    } else if (isIOS || (isFirefox && isAndroid)) {
      if (hint) hint.textContent = isIOS ? 'Confirm to lock offline storage and add to your iPhone / iPad Home Screen.' : 'Confirm to lock offline storage and install via Firefox Android menu.';
      if (confirmBtn) confirmBtn.textContent = '✓ Confirm & Lock Offline Storage';
      if (list) list.innerHTML = isIOS
        ? '<li>Tap Safari’s <strong>Share</strong> icon (square with up-arrow).</li><li>Tap <strong>Add to Home Screen</strong> → <strong>Add</strong>.</li>'
        : '<li>Tap Firefox’s <strong>⋮</strong> menu button.</li><li>Tap <strong>Install</strong> / <strong>Add to Home screen</strong>.</li>';
      if (note) note.innerHTML = 'Launches full-screen offline once added.';
    } else {
      if (hint) hint.textContent = 'Confirm to save a clickable shortcut & launch a standalone app window.';
      if (confirmBtn) confirmBtn.textContent = '✓ Confirm & Install';
      if (list) list.innerHTML = '<li><strong>Standalone App Window:</strong> Opens clean app view immediately.</li><li><strong>Device Shortcut:</strong> Saves a clickable launcher file.</li>';
      if (note) note.innerHTML = 'You can also click the <strong>⊕</strong> install icon in your address bar over HTTPS.';
    }
    dlg.showModal();
    confirmBtn?.focus();
  };

  document.addEventListener('DOMContentLoaded', () => {
    const dlg = $('install-dialog');
    $('install-close')?.addEventListener('click', () => dlg?.close());
    $('install-cancel-btn')?.addEventListener('click', () => dlg?.close());
    dlg?.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

    $('install-confirm-btn')?.addEventListener('click', async () => {
      requestPersist();
      if (nativePrompt) {
        try {
          dlg?.close();
          nativePrompt.prompt();
          const { outcome } = await nativePrompt.userChoice;
          nativePrompt = null;
          if (outcome === 'accepted' && window.showToast) showToast('Installing CampusAssist…');
          return;
        } catch (_) { nativePrompt = null; }
      }
      if (isIOS || (isFirefox && isAndroid)) {
        try { localStorage.setItem('ca_installed_device', '1'); } catch (_) {}
        dlg?.close();
        if (window.showToast) showToast(isIOS ? 'Offline storage locked — tap Share → Add to Home Screen.' : 'Offline storage locked — tap Firefox ⋮ → Install.');
        return;
      }
      const appUrl = window.location.href.split('#')[0];
      const fname = isLinux ? 'CampusAssist.desktop' : 'CampusAssist.url';
      const content = isLinux
        ? `[Desktop Entry]\nVersion=1.0\nType=Application\nName=CampusAssist SAU\nExec=firefox --new-window "${appUrl}"\nTerminal=false\nCategories=Education;Network;\n`
        : `[InternetShortcut]\r\nURL=${appUrl}\r\nIconIndex=0\r\n`;
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = fname;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);

      const w = Math.min(1260, Math.max(960, window.screen.availWidth - 80));
      const h = Math.min(860, Math.max(660, window.screen.availHeight - 80));
      const pop = window.open(appUrl, 'CampusAssistApp', `popup=yes,width=${w},height=${h},menubar=no,toolbar=no,location=no,resizable=yes,scrollbars=yes`);
      try { localStorage.setItem('ca_installed_device', '1'); } catch (_) {}
      syncInstallBtns();
      dlg?.close();
      if (window.showToast) showToast(pop ? `Saved ${fname} & opened app window!` : `Saved ${fname} to Downloads — move to Desktop!`);
    });
  });

  if ('launchQueue' in window && typeof window.launchQueue.setConsumer === 'function') {
    window.launchQueue.setConsumer(async (lp) => {
      if (!lp || !lp.files || !lp.files.length) return;
      try {
        const f = await lp.files[0].getFile();
        const obj = JSON.parse(await f.text());
        if (typeof window.importCampusBackupObj === 'function') {
          window.importCampusBackupObj(obj);
          if (window.showToast) showToast('Restored backup: ' + f.name);
        }
      } catch (_) {}
    });
  }

  let swReloading = false;
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (swReloading) return;
      swReloading = true;
      window.location.reload();
    });
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        const notify = (w) => {
          let bar = $('sw-update-bar');
          if (!bar) {
            bar = document.createElement('div');
            bar.id = 'sw-update-bar';
            bar.className = 'sw-update-bar';
            bar.innerHTML = '<span>Update ready</span><button type="button" id="sw-reload-btn">Reload</button>';
            document.body.appendChild(bar);
          }
          bar.hidden = false;
          $('sw-reload-btn')?.addEventListener('click', () => w.postMessage({ type: 'SKIP_WAITING' }), { once: true });
        };
        if (reg.waiting && navigator.serviceWorker.controller) notify(reg.waiting);
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) notify(nw);
          });
        });
      }).catch(() => {});
    });
  }
})();
