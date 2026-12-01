(function () {
  'use strict';

  var search = window.location.search || '';
  var isPcFrame = /[?&]preview_frame=pc(?:&|$)/.test(search);
  var isMobileFrame = /[?&]preview_frame=1(?:&|$)/.test(search);

  if (isPcFrame) {
    var frameFix = document.createElement('style');
    frameFix.textContent = [
      'html,body{height:auto!important;min-height:0!important;max-height:none!important;}',
      '.hero{min-height:760px!important;}',
      '.reveal,.esp-card,.serv-card,.equipe-card,.depo-card,.passo,.stat-item,.faq-item,[data-reveal],.fade-in{opacity:1!important;transform:none!important;visibility:visible!important;}'
    ].join('');
    (document.head || document.documentElement).appendChild(frameFix);

    var normalizeHeroHeights = function () {
      try {
        var isNailStudio = /Nail Design - Beleza em Cada Detalhe/i.test(document.title || '');
        if (isNailStudio) {
          var nailHero = document.querySelector('.hero');
          if (nailHero) {
            nailHero.style.setProperty('min-height', '800px', 'important');
            nailHero.style.setProperty('height', '800px', 'important');
          }
          return;
        }

        if (window.innerHeight > 1200) {
          var candidates = document.querySelectorAll('.hero, .hero-section, .hero-wrapper, #inicio, #home, #hero, main > section:first-of-type, body > section:first-of-type');
          for (var i = 0; i < candidates.length; i++) {
            var el = candidates[i];
            if (!el || !el.getBoundingClientRect) continue;
            var rect = el.getBoundingClientRect();
            if (rect.height > 1050) {
              var cs = window.getComputedStyle(el);
              el.style.setProperty('min-height', '760px', 'important');
              if (cs.height && parseFloat(cs.height) > 1050) {
                el.style.setProperty('height', 'auto', 'important');
              }
            }
          }
        }
      } catch (e) {}
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', normalizeHeroHeights);
    } else {
      normalizeHeroHeights();
    }
    window.addEventListener('load', normalizeHeroHeights);
    return;
  }

  if (isMobileFrame) return;
  try {
    if (window.self !== window.top) return;
  } catch (e) {
    return;
  }

  var BAR_H = 48;
  var DESKTOP_W = 1366;

  var ICON_MONITOR =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>';
  var ICON_PHONE =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><line x1="11" y1="18" x2="13" y2="18"/></svg>';
  var ICON_CLOSE =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

  var css = [
    '.gh-demo-bar,.gh-demo-bar *,.gh-float-pill,.gh-float-pill *,.gh-overlay,.gh-overlay *{box-sizing:border-box;font-family:"Plus Jakarta Sans","Inter",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;}',
    '@keyframes ghPulseGlow{0%,100%{box-shadow:0 0 0 3px rgba(251,191,36,0.28),0 6px 18px rgba(245,158,11,0.38);}50%{box-shadow:0 0 0 7px rgba(251,191,36,0.45),0 8px 24px rgba(245,158,11,0.52);}}',
    '@keyframes ghDotPulse{0%,100%{opacity:1;transform:scale(1);}50%{opacity:.55;transform:scale(.82);}}',
    '.gh-demo-bar{position:fixed;top:0;left:0;right:0;z-index:99990;width:100%;height:' + BAR_H + 'px;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 16px;background:linear-gradient(90deg,#12151f 0%,#1e2436 100%);border-bottom:1px solid rgba(255,255,255,0.16);box-shadow:0 6px 24px rgba(0,0,0,0.24);color:#f8fafc;}',
    '.gh-demo-left{display:flex;align-items:center;gap:9px;min-width:0;font-size:12.5px;font-weight:600;color:#e2e8f0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:0.01em;}',
    '.gh-demo-dot{width:8px;height:8px;border-radius:50%;background:#34d399;flex-shrink:0;box-shadow:0 0 0 3px rgba(52,211,153,0.24);animation:ghDotPulse 2s ease-in-out infinite;}',
    '.gh-demo-right{display:flex;align-items:center;gap:8px;flex-shrink:0;}',
    '.gh-demo-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:33px;padding:0 13px;border-radius:999px;border:1px solid rgba(255,255,255,0.22);background:rgba(255,255,255,0.08);color:#f8fafc;font-size:12px;font-weight:700;cursor:pointer;transition:transform .16s ease,filter .16s ease,background .16s ease;white-space:nowrap;line-height:1;}',
    '.gh-demo-btn:hover{background:rgba(255,255,255,0.16);transform:translateY(-1px);}',
    '.gh-demo-btn.is-active{background:rgba(52,211,153,0.18);border-color:rgba(52,211,153,0.52);color:#d1fae5;cursor:default;}',
    '.gh-demo-btn.is-active:hover{transform:none;}',
    '.gh-demo-btn--cta{height:34px;padding:0 15px;border:none;background:linear-gradient(135deg,#fbbf24 0%,#f59e0b 100%);color:#111318;font-size:12.5px;font-weight:800;letter-spacing:0.01em;box-shadow:0 0 0 3px rgba(251,191,36,0.26),0 6px 16px rgba(245,158,11,0.35);animation:ghPulseGlow 1.9s ease-in-out 3;}',
    '.gh-demo-btn--cta:hover{background:linear-gradient(135deg,#fcd34d 0%,#f59e0b 100%);filter:brightness(1.03);}',
    '.gh-demo-close{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;border:1px solid rgba(255,255,255,0.14);background:rgba(255,255,255,0.06);color:#cbd5e1;cursor:pointer;transition:background .16s ease,color .16s ease;flex-shrink:0;}',
    '.gh-demo-close:hover{background:rgba(255,255,255,0.18);color:#ffffff;}',
    '.gh-desk-only{display:inline-flex;}',
    '.gh-mob-only{display:none;}',
    '@media (max-width:1024px){.gh-desk-only{display:none!important;}.gh-mob-only{display:inline-flex!important;}.gh-demo-bar{padding:0 10px 0 12px;}.gh-demo-left{font-size:12px;}.gh-demo-btn--cta{padding:0 14px;font-size:12.5px;}}',
    '.gh-float-pill{position:fixed;left:18px;bottom:18px;z-index:99989;display:inline-flex;align-items:center;gap:4px;padding:5px 7px 5px 7px;border-radius:999px;background:rgba(17,20,30,0.95);border:1.5px solid rgba(251,191,36,0.78);box-shadow:0 12px 32px rgba(0,0,0,0.42);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);}',
    '.gh-float-trigger{display:inline-flex;align-items:center;gap:8px;border:none;background:transparent;padding:2px 8px 2px 2px;color:#ffffff;font-size:12.5px;font-weight:800;cursor:pointer;white-space:nowrap;line-height:1.1;}',
    '.gh-float-ico{width:28px;height:28px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#fbbf24 0%,#f59e0b 100%);color:#111318;flex-shrink:0;box-shadow:0 2px 8px rgba(245,158,11,0.4);}',
    '.gh-float-close{width:24px;height:24px;border-radius:50%;border:none;background:rgba(255,255,255,0.10);color:#cbd5e1;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;transition:background .15s ease,color .15s ease;}',
    '.gh-float-close:hover{background:rgba(255,255,255,0.22);color:#fff;}',
    '@media (max-width:1024px){.gh-float-pill{left:50%;bottom:16px;transform:translateX(-50%);}}',
    '.gh-overlay{position:fixed;inset:0;z-index:99999;display:none;flex-direction:column;background:#12151f;color:#ffffff;}',
    '.gh-overlay.is-open{display:flex;}',
    '.gh-ov-top{flex-shrink:0;display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:52px;padding:8px 12px;background:#0b0d14;border-bottom:1px solid rgba(255,255,255,0.14);}',
    '.gh-ov-title{display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:700;color:#f8fafc;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
    '.gh-ov-actions{display:flex;align-items:center;gap:6px;flex-shrink:0;}',
    '.gh-ov-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:33px;padding:0 12px;border-radius:999px;border:1px solid rgba(255,255,255,0.24);background:rgba(255,255,255,0.08);color:#ffffff;font-size:11.5px;font-weight:700;cursor:pointer;white-space:nowrap;line-height:1;}',
    '@media (max-width:480px){.gh-ov-top{padding:8px 10px;}.gh-ov-title{font-size:11.5px;gap:5px;}.gh-ov-btn{height:31px;padding:0 10px;font-size:11px;gap:5px;}}',
    '.gh-ov-btn:hover{background:rgba(255,255,255,0.16);}',
    '.gh-ov-btn--back{background:linear-gradient(135deg,#fbbf24 0%,#f59e0b 100%);border-color:transparent;color:#111318;font-weight:800;}',
    '.gh-ov-btn--back:hover{background:linear-gradient(135deg,#fcd34d 0%,#f59e0b 100%);}',
    '.gh-ov-stage{flex:1;min-height:0;overflow:auto;-webkit-overflow-scrolling:touch;padding:14px 10px 32px;display:flex;flex-direction:column;align-items:center;}',
    '.gh-mac-frame{background:#0b0d14;border-radius:14px;border:1.5px solid rgba(255,255,255,0.16);overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,0.52);flex-shrink:0;}',
    '.gh-mac-chrome{height:30px;display:flex;align-items:center;gap:10px;padding:0 12px;background:#1b2030;border-bottom:1px solid rgba(255,255,255,0.1);}',
    '.gh-mac-dots{display:flex;gap:6px;}',
    '.gh-mac-dots i{display:block;width:9px;height:9px;border-radius:50%;background:#ef4444;}',
    '.gh-mac-dots i:nth-child(2){background:#f59e0b;}',
    '.gh-mac-dots i:nth-child(3){background:#22c55e;}',
    '.gh-mac-url{flex:1;font-size:11px;color:rgba(255,255,255,0.78);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
    '.gh-frame-viewport{position:relative;overflow:hidden;background:#ffffff;}',
    '.gh-frame-viewport iframe{border:0;display:block;transform-origin:top left;background:#ffffff;}',
    '.gh-phone-shell{width:390px;max-width:100%;height:780px;max-height:calc(100vh - 96px);background:#0b0d14;border-radius:38px;padding:12px;border:2px solid rgba(255,255,255,0.22);box-shadow:0 24px 64px rgba(0,0,0,0.56);display:flex;flex-direction:column;}',
    '.gh-phone-shell iframe{width:100%;height:100%;border:0;border-radius:27px;background:#ffffff;}'
  ].join('');

  var styleEl = document.createElement('style');
  styleEl.id = 'gh-demo-styles';
  styleEl.textContent = css;
  (document.head || document.documentElement).appendChild(styleEl);

  var bar = document.createElement('div');
  bar.className = 'gh-demo-bar';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Alternar visualização entre Celular e Computador');
  bar.innerHTML =
    '<div class="gh-demo-left">' +
      '<span class="gh-demo-dot"></span>' +
      '<span class="gh-mob-only">Versão Celular</span>' +
      '<span class="gh-desk-only">Visualização interativa</span>' +
    '</div>' +
    '<div class="gh-demo-right">' +
      '<button type="button" class="gh-demo-btn gh-demo-btn--cta gh-mob-only" data-gh-open="pc">' +
        ICON_MONITOR +
        '<span>Ver no PC</span>' +
      '</button>' +
      '<button type="button" class="gh-demo-btn is-active gh-desk-only" aria-current="true">' +
        ICON_MONITOR +
        '<span>PC</span>' +
      '</button>' +
      '<button type="button" class="gh-demo-btn gh-demo-btn--cta gh-desk-only" data-gh-open="mobile">' +
        ICON_PHONE +
        '<span>Ver no Celular</span>' +
      '</button>' +
      '<button type="button" class="gh-demo-close" data-gh-dismiss="bar" aria-label="Fechar barra superior">' +
        ICON_CLOSE +
      '</button>' +
    '</div>';

  var floatPill = document.createElement('div');
  floatPill.className = 'gh-float-pill';
  floatPill.setAttribute('role', 'region');
  floatPill.setAttribute('aria-label', 'Atalho de visualização PC ou Celular');
  floatPill.innerHTML =
    '<button type="button" class="gh-float-trigger gh-mob-only" data-gh-open="pc">' +
      '<span class="gh-float-ico">' + ICON_MONITOR + '</span>' +
      '<span>Ver versão PC</span>' +
    '</button>' +
    '<button type="button" class="gh-float-trigger gh-desk-only" data-gh-open="mobile">' +
      '<span class="gh-float-ico">' + ICON_PHONE + '</span>' +
      '<span>Ver versão Celular</span>' +
    '</button>' +
    '<button type="button" class="gh-float-close" data-gh-dismiss="pill" aria-label="Ocultar atalho">' +
      ICON_CLOSE +
    '</button>';

  var overlay = document.createElement('div');
  overlay.className = 'gh-overlay';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.innerHTML =
    '<div class="gh-ov-top">' +
      '<div class="gh-ov-title" data-gh-ov-title>' +
        ICON_MONITOR +
        '<span>Versão PC</span>' +
      '</div>' +
      '<div class="gh-ov-actions">' +
        '<button type="button" class="gh-ov-btn" data-gh-zoom style="display:none;">Zoom 100%</button>' +
        '<button type="button" class="gh-ov-btn gh-ov-btn--back" data-gh-close>' +
          ICON_PHONE +
          '<span data-gh-back-label>Voltar p/ Celular</span>' +
        '</button>' +
      '</div>' +
    '</div>' +
    '<div class="gh-ov-stage" data-gh-stage></div>';

  var origBodyPaddingTop = null;
  var origScrollPaddingTop = null;
  var shiftedHeaders = [];

  function applyBarOffsets() {
    if (!document.body) return;
    if (origBodyPaddingTop === null) {
      origBodyPaddingTop = document.body.style.paddingTop || '';
      var curPad = parseFloat(window.getComputedStyle(document.body).paddingTop) || 0;
      document.body.style.paddingTop = (curPad + BAR_H) + 'px';
    }
    if (origScrollPaddingTop === null) {
      origScrollPaddingTop = document.documentElement.style.scrollPaddingTop || '';
      document.documentElement.style.scrollPaddingTop = (BAR_H + 16) + 'px';
    }

    var els = document.querySelectorAll('header, nav, .header, .top-nav-shell, .navbar, .site-header, .topbar');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el || el === bar || bar.contains(el) || overlay.contains(el)) continue;
      if (el.getAttribute('data-gh-top-shifted') === '1') continue;
      var cs = window.getComputedStyle(el);
      if (cs.position === 'fixed' || cs.position === 'sticky') {
        var topVal = parseFloat(cs.top);
        if (!isNaN(topVal) && topVal <= 20) {
          el.setAttribute('data-gh-top-orig', el.style.top || '');
          el.setAttribute('data-gh-top-shifted', '1');
          el.style.top = (topVal + BAR_H) + 'px';
          shiftedHeaders.push(el);
        }
      }
    }
  }

  function removeBarOffsets() {
    if (document.body && origBodyPaddingTop !== null) {
      document.body.style.paddingTop = origBodyPaddingTop;
      origBodyPaddingTop = null;
    }
    if (origScrollPaddingTop !== null) {
      document.documentElement.style.scrollPaddingTop = origScrollPaddingTop;
      origScrollPaddingTop = null;
    }
    for (var i = 0; i < shiftedHeaders.length; i++) {
      var el = shiftedHeaders[i];
      if (!el) continue;
      el.style.top = el.getAttribute('data-gh-top-orig') || '';
      el.removeAttribute('data-gh-top-orig');
      el.removeAttribute('data-gh-top-shifted');
    }
    shiftedHeaders = [];
  }

  function frameUrl(mode) {
    var u = new URL(window.location.href);
    u.hash = '';
    u.searchParams.set('preview_frame', mode === 'pc' ? 'pc' : '1');
    return u.toString();
  }

  var activeMode = null;
  var fitMode = true;
  var activeIframe = null;
  var activeViewport = null;
  var activeFrameBox = null;

  function measureDocHeight() {
    var fallback = 3800;
    try {
      if (activeIframe && activeIframe.contentDocument) {
        var doc = activeIframe.contentDocument;
        var footer = doc.querySelector('footer');
        var footerBottom = footer ? Math.ceil(footer.getBoundingClientRect().bottom + doc.defaultView.scrollY) : 0;
        var docElH = doc.documentElement ? doc.documentElement.scrollHeight : 0;
        var bodyH = doc.body ? doc.body.scrollHeight : 0;
        var h = Math.max(footerBottom, docElH, bodyH);
        if (h > 600) return h;
      }
    } catch (e) {}
    return fallback;
  }

  function layoutPcStage() {
    if (activeMode !== 'pc' || !activeIframe || !activeViewport || !activeFrameBox) return;
    var stage = overlay.querySelector('[data-gh-stage]');
    var availW = Math.max(260, (stage ? stage.clientWidth : window.innerWidth) - 20);
    var scale = fitMode ? Math.min(1, availW / DESKTOP_W) : 1;
    var docH = measureDocHeight();

    activeIframe.style.width = DESKTOP_W + 'px';
    activeIframe.style.height = docH + 'px';
    activeIframe.style.transform = 'scale(' + scale + ')';

    var scaledW = Math.round(DESKTOP_W * scale);
    var scaledH = Math.round(docH * scale);
    activeViewport.style.width = scaledW + 'px';
    activeViewport.style.height = scaledH + 'px';
    activeFrameBox.style.width = scaledW + 'px';
    stage.style.alignItems = fitMode || scaledW <= availW ? 'center' : 'flex-start';
  }

  function openPreview(mode) {
    activeMode = mode;
    fitMode = true;
    var stage = overlay.querySelector('[data-gh-stage]');
    var titleEl = overlay.querySelector('[data-gh-ov-title]');
    var zoomBtn = overlay.querySelector('[data-gh-zoom]');
    var backLabel = overlay.querySelector('[data-gh-back-label]');
    var backBtn = overlay.querySelector('[data-gh-close]');
    stage.innerHTML = '';
    stage.scrollTop = 0;
    stage.scrollLeft = 0;

    if (mode === 'pc') {
      titleEl.innerHTML = ICON_MONITOR + '<span>Versão PC</span>';
      zoomBtn.style.display = 'inline-flex';
      zoomBtn.textContent = 'Zoom 100%';
      backBtn.innerHTML = ICON_PHONE + '<span data-gh-back-label>Voltar p/ Celular</span>';

      var box = document.createElement('div');
      box.className = 'gh-mac-frame';
      box.innerHTML =
        '<div class="gh-mac-chrome">' +
          '<div class="gh-mac-dots"><i></i><i></i><i></i></div>' +
          '<div class="gh-mac-url">Versão Computador · ' +
            (document.title || 'Demonstração').replace(/</g, '&lt;') +
          '</div>' +
        '</div>' +
        '<div class="gh-frame-viewport"></div>';

      var vp = box.querySelector('.gh-frame-viewport');
      var ifr = document.createElement('iframe');
      ifr.src = frameUrl('pc');
      ifr.title = 'Prévia versão computador';
      ifr.addEventListener('load', function () {
        layoutPcStage();
        setTimeout(layoutPcStage, 400);
        setTimeout(layoutPcStage, 1200);
      });
      vp.appendChild(ifr);
      stage.appendChild(box);

      activeIframe = ifr;
      activeViewport = vp;
      activeFrameBox = box;
      layoutPcStage();
    } else {
      titleEl.innerHTML = ICON_PHONE + '<span>Versão Celular (390px)</span>';
      zoomBtn.style.display = 'none';
      backBtn.innerHTML = ICON_MONITOR + '<span data-gh-back-label>Voltar p/ PC</span>';
      activeIframe = null;
      activeViewport = null;
      activeFrameBox = null;
      stage.style.alignItems = 'center';

      var phone = document.createElement('div');
      phone.className = 'gh-phone-shell';
      var mIfr = document.createElement('iframe');
      mIfr.src = frameUrl('mobile');
      mIfr.title = 'Prévia versão celular';
      phone.appendChild(mIfr);
      stage.appendChild(phone);
    }

    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
  }

  function closePreview() {
    activeMode = null;
    activeIframe = null;
    activeViewport = null;
    activeFrameBox = null;
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    overlay.querySelector('[data-gh-stage]').innerHTML = '';
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
  }

  function handleActionClick(ev) {
    var openBtn = ev.target.closest('[data-gh-open]');
    if (openBtn) {
      openPreview(openBtn.getAttribute('data-gh-open'));
      return;
    }
    var dismissEl = ev.target.closest('[data-gh-dismiss]');
    if (dismissEl) {
      var target = dismissEl.getAttribute('data-gh-dismiss');
      if (target === 'bar') {
        bar.style.display = 'none';
        removeBarOffsets();
      } else if (target === 'pill') {
        floatPill.style.display = 'none';
      }
    }
  }

  function mount() {
    if (!document.body) return;
    if (document.querySelector('.gh-demo-bar')) return;

    document.body.insertBefore(bar, document.body.firstChild);
    document.body.appendChild(floatPill);
    document.body.appendChild(overlay);

    applyBarOffsets();
    window.addEventListener('load', applyBarOffsets);

    bar.addEventListener('click', handleActionClick);
    floatPill.addEventListener('click', handleActionClick);

    overlay.addEventListener('click', function (ev) {
      if (ev.target.closest('[data-gh-close]')) {
        closePreview();
        return;
      }
      var z = ev.target.closest('[data-gh-zoom]');
      if (z) {
        fitMode = !fitMode;
        z.textContent = fitMode ? 'Zoom 100%' : 'Ajustar tela';
        layoutPcStage();
      }
    });

    window.addEventListener('resize', function () {
      if (bar.style.display !== 'none') applyBarOffsets();
      layoutPcStage();
    });
    window.addEventListener('orientationchange', function () {
      setTimeout(function () {
        if (bar.style.display !== 'none') applyBarOffsets();
        layoutPcStage();
      }, 150);
    });
    window.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && activeMode) closePreview();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
