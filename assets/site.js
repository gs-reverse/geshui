/* GS-REVERSE public site — small, dependency-free interactions */
(function () {
  'use strict';
  var doc = document;
  doc.documentElement.classList.add('js');

  /* Sticky header shadow */
  var header = doc.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Mobile nav */
  var toggle = doc.getElementById('navToggle');
  var links = doc.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? '✕' : '☰';
    });
    doc.addEventListener('click', function (e) {
      if (!links.classList.contains('open')) return;
      if (!links.contains(e.target) && e.target !== toggle) {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = '☰';
      }
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = '☰';
      }
    });
  }

  /* Lightbox for screenshots */
  var shots = Array.prototype.slice.call(doc.querySelectorAll('.shot'));
  if (shots.length) {
    var lb = doc.createElement('div');
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', '界面截图预览');
    lb.innerHTML = '<button class="lb-close" type="button" aria-label="关闭预览">✕</button><img alt="">';
    doc.body.appendChild(lb);
    var lbImg = lb.querySelector('img');
    var lbClose = lb.querySelector('.lb-close');
    var lastFocus = null;
    var closeLb = function () {
      lb.classList.remove('open');
      doc.documentElement.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };
    shots.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var img = btn.querySelector('img');
        if (!img) return;
        lastFocus = btn;
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt || '界面截图';
        lb.classList.add('open');
        doc.documentElement.style.overflow = 'hidden';
        lbClose.focus();
      });
    });
    lb.addEventListener('click', function (e) {
      if (e.target === lb || e.target === lbClose || e.target === lbImg) closeLb();
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lb.classList.contains('open')) closeLb();
    });
  }

  /* Copy SHA-256 */
  var copyBtn = doc.getElementById('copyHash');
  if (copyBtn) {
    var hashEl = doc.getElementById('sha256');
    var label = copyBtn.querySelector('span');
    var resetTimer = null;
    var flash = function (text, ok) {
      copyBtn.classList.toggle('done', !!ok);
      if (label) label.textContent = text;
      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(function () {
        copyBtn.classList.remove('done');
        if (label) label.textContent = '复制';
      }, 1800);
    };
    var fallbackCopy = function (text) {
      try {
        var ta = doc.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        doc.body.appendChild(ta);
        ta.select();
        var ok = doc.execCommand('copy');
        doc.body.removeChild(ta);
        return ok;
      } catch (err) {
        return false;
      }
    };
    copyBtn.addEventListener('click', function () {
      var text = hashEl ? hashEl.textContent.trim() : '';
      if (!text) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          flash('已复制', true);
        }, function () {
          var ok = fallbackCopy(text);
          flash(ok ? '已复制' : '请手动复制', ok);
        });
      } else {
        var ok = fallbackCopy(text);
        flash(ok ? '已复制' : '请手动复制', ok);
      }
    });
  }

  /* FAQ accordion: keep one open per group */
  Array.prototype.forEach.call(doc.querySelectorAll('.faq'), function (group) {
    var items = Array.prototype.slice.call(group.querySelectorAll('details'));
    items.forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (!d.open) return;
        items.forEach(function (o) {
          if (o !== d && o.open) o.open = false;
        });
      });
    });
  });

  /* Reveal on scroll */
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll('[data-reveal]'));
  if (revealEls.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* TOC scrollspy */
  var tocLinks = Array.prototype.slice.call(doc.querySelectorAll('.toc a'));
  if (tocLinks.length) {
    var pairs = [];
    tocLinks.forEach(function (a) {
      var id = (a.getAttribute('href') || '').replace(/^#/, '');
      var h = id && doc.getElementById(id);
      if (h) pairs.push({ a: a, h: h });
    });
    var setActive = function (active) {
      tocLinks.forEach(function (a) { a.classList.toggle('active', a === active); });
    };
    var spyTicking = false;
    var spyUpdate = function () {
      spyTicking = false;
      if (!pairs.length) return;
      var y = window.scrollY || doc.documentElement.scrollTop || 0;
      var current = pairs[0].a;
      for (var i = 0; i < pairs.length; i++) {
        if (pairs[i].h.getBoundingClientRect().top <= 140) current = pairs[i].a;
      }
      if (y < 60) current = pairs[0].a;
      setActive(current);
    };
    var spyRequest = function () {
      if (spyTicking) return;
      spyTicking = true;
      window.requestAnimationFrame(spyUpdate);
    };
    window.addEventListener('scroll', spyRequest, { passive: true });
    window.addEventListener('resize', spyRequest);
    spyUpdate();
  }

  /* Footer year */
  Array.prototype.forEach.call(doc.querySelectorAll('[data-year]'), function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
