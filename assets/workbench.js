(function () {
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('backdrop');
  const menuBtn = document.getElementById('menuBtn');
  const mobileTitle = document.getElementById('mobileTitle');
  const themeBtn = document.getElementById('themeToggle');
  const navItems = document.querySelectorAll('.nav-item[data-panel]');
  const panels = document.querySelectorAll('.panel[id]');

  function closeDrawer() {
    if (sidebar) sidebar.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      const open = sidebar && sidebar.classList.contains('open');
      if (open) {
        closeDrawer();
      } else {
        if (sidebar) sidebar.classList.add('open');
        if (backdrop) backdrop.classList.add('open');
      }
    });
  }
  if (backdrop) {
    backdrop.addEventListener('click', closeDrawer);
  }

  // Theme switcher
  let theme = 'light';
  try {
    const saved = localStorage.getItem('wb_theme');
    if (saved === 'dark' || saved === 'light') {
      theme = saved;
    }
  } catch (e) {}

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeBtn) {
      themeBtn.textContent = theme === 'dark' ? '浅色视图' : '深色视图';
    }
  }
  applyTheme();

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      theme = theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('wb_theme', theme);
      } catch (e) {}
      applyTheme();
    });
  }

  // Hash router
  function activatePanel(rawHash, shouldScroll) {
    const id = (rawHash || '#about').replace(/^#/, '') || 'about';
    const target = document.getElementById(id) ? id : 'about';

    panels.forEach(function (p) {
      p.classList.toggle('active', p.id === target);
    });
    navItems.forEach(function (item) {
      const isMatch = item.getAttribute('data-panel') === target;
      item.classList.toggle('active', isMatch);
      if (isMatch && mobileTitle) {
        mobileTitle.textContent = item.getAttribute('data-title') || item.textContent.trim();
      }
    });

    closeDrawer();
    if (shouldScroll) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  window.addEventListener('hashchange', function () {
    activatePanel(window.location.hash, true);
  });

  document.addEventListener('click', function (e) {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute('href');
    if (hash && document.getElementById(hash.slice(1))) {
      e.preventDefault();
      if (window.location.hash !== hash) {
        window.location.hash = hash;
      } else {
        activatePanel(hash, true);
      }
    }
  });

  activatePanel(window.location.hash, false);

  // Archive table filter
  const filterBtns = document.querySelectorAll('#archiveFilter .filter-btn');
  const invRows = document.querySelectorAll('#invTable tbody tr');
  if (filterBtns.length && invRows.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        const cat = btn.getAttribute('data-filter');
        invRows.forEach(function (row) {
          row.classList.toggle('hidden', cat !== 'all' && row.getAttribute('data-cat') !== cat);
        });
      });
    });
  }

  // Lightbox
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');
  if (lb && lbImg) {
    document.querySelectorAll('.shot').forEach(function (shot) {
      shot.addEventListener('click', function () {
        const img = shot.querySelector('img');
        if (!img) return;
        lbImg.src = img.src;
        lbImg.alt = img.alt || '截图放大预览';
        if (lbCap) {
          lbCap.textContent = shot.getAttribute('data-cap') || img.alt || '';
        }
        lb.classList.add('open');
      });
    });
    lb.addEventListener('click', function () {
      lb.classList.remove('open');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') lb.classList.remove('open');
    });
  }
})();
