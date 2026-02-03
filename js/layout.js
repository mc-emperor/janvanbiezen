// Wait for i18n to initialize before building the layout
(async function() {
  // Initialize i18n first
  await i18n.init();
  const t = i18n.getTranslations();
  const currentLang = i18n.getCurrentLanguage();

  function buildLayout() {
    const pageContent = document.getElementById('content').innerHTML;
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    // Map subpages to their parent nav items
    const articlePages = ['introduction.html', 'byzantinemusic.html', 'officium.html', 'gregorian.html', 'latinhymn.html', 'gruuthuse.html', 'genevanpsalm.html', 'reformation.html', 'frenchbarok.html', '18century.html'];
    const iconPages = ['deesis_icons.html', 'despotic_icons.html', 'dodekaorton_icons.html', 'other_icons.html'];

    // Breadcrumb keys for icon pages
    const iconPageBreadcrumbKeys = {
      'deesis_icons.html': 'deesis_icons',
      'despotic_icons.html': 'despotic_icons',
      'dodekaorton_icons.html': 'dodekaorton_icons',
      'other_icons.html': 'other_icons'
    };

    // Breadcrumb keys for article pages
    const articlePageBreadcrumbKeys = {
      'introduction.html': 'introduction',
      'byzantinemusic.html': 'byzantinemusic',
      'officium.html': 'officium',
      'gregorian.html': 'gregorian',
      'latinhymn.html': 'latinhymn',
      'gruuthuse.html': 'gruuthuse',
      'genevanpsalm.html': 'genevanpsalm',
      'reformation.html': 'reformation',
      'frenchbarok.html': 'frenchbarok',
      '18century.html': '18century'
    };

    function isActive(page) {
      if (currentPage === page) return true;
      if (page === 'articles.html' && articlePages.includes(currentPage)) return true;
      if (page === 'icons.html' && iconPages.includes(currentPage)) return true;
      return false;
    }

    function getBreadcrumbs() {
      if (iconPages.includes(currentPage)) {
        const breadcrumbKey = iconPageBreadcrumbKeys[currentPage];
        return `<nav class="breadcrumbs"><a href="icons.html" data-i18n="breadcrumbs.icons">${t.breadcrumbs.icons}</a><span>›</span><span data-i18n="breadcrumbs.${breadcrumbKey}">${t.breadcrumbs[breadcrumbKey]}</span></nav>`;
      }
      if (articlePages.includes(currentPage)) {
        const breadcrumbKey = articlePageBreadcrumbKeys[currentPage];
        return `<nav class="breadcrumbs"><a href="articles.html" data-i18n="breadcrumbs.articles">${t.breadcrumbs.articles}</a><span>›</span><span data-i18n="breadcrumbs.${breadcrumbKey}">${t.breadcrumbs[breadcrumbKey]}</span></nav>`;
      }
      return '';
    }

    document.body.innerHTML = `
      <div id="container">
        <header id="header">
          <h1 data-i18n="header.title">${t.header.title}</h1>
          <button class="hamburger" id="hamburger" aria-label="Menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </header>
        <div class="menu-overlay" id="menuOverlay"></div>
        <div class="content-wrapper">
          <nav id="sidebar-container">
            <div id="sidebar1">
              <ul class="nav-menu">
                <li class="nav-label">
                  <div class="nav-label-text" data-i18n="nav.label">${t.nav.label}</div>
                </li>
                <li class="nav-item${isActive('index.html') ? ' active' : ''}"><a href="index.html" data-i18n="nav.home">${t.nav.home}</a></li>
                <li class="nav-item${isActive('biography.html') ? ' active' : ''}"><a href="biography.html" data-i18n="nav.biography">${t.nav.biography}</a></li>
                <li class="nav-item has-submenu${isActive('articles.html') ? ' active' : ''}"><a href="articles.html" data-i18n="nav.articles">${t.nav.articles}</a></li>
                <li class="nav-item has-submenu${isActive('icons.html') ? ' active' : ''}"><a href="icons.html" data-i18n="nav.icons">${t.nav.icons}</a></li>
                <li class="nav-item${isActive('gloria.html') ? ' active' : ''}"><a href="gloria.html" data-i18n="nav.gloria">${t.nav.gloria}</a></li>
                <li class="nav-item${isActive('contact.html') ? ' active' : ''}"><a href="contact.html" data-i18n="nav.contact">${t.nav.contact}</a></li>
              </ul>
              <div class="lang-switcher">
                <button data-lang="en" class="${currentLang === 'en' ? 'active' : ''}">EN</button>
                <button data-lang="nl" class="${currentLang === 'nl' ? 'active' : ''}">NL</button>
              </div>
            </div>
          </nav>
          <main id="mainContent">
            ${getBreadcrumbs()}
            ${pageContent}
          </main>
        </div>
        <footer id="footer">
          <p>&copy; <span data-i18n="ui.footer">${t.ui.footer}</span></p>
        </footer>
      </div>
      <button class="back-to-top" id="backToTop" aria-label="Back to top" data-i18n-aria-label="ui.backToTop"></button>
      <div class="lightbox" id="lightbox">
        <span class="lightbox-close">&times;</span>
        <div class="lightbox-content">
          <img id="lightbox-img" src="" alt="">
          <div class="lightbox-caption">
            <h3 id="lightbox-title"></h3>
            <span class="dimensions" id="lightbox-dimensions"></span>
            <p id="lightbox-description"></p>
          </div>
        </div>
      </div>
    `;

    // Apply translations to any data-i18n elements in the page content
    i18n.applyTranslations();

    // Show the page now that layout is ready
    document.body.classList.add('layout-ready');

    // Language switcher functionality
    document.querySelectorAll('.lang-switcher button').forEach(btn => {
      btn.addEventListener('click', async function() {
        const lang = this.getAttribute('data-lang');
        await i18n.switchLanguage(lang);
      });
    });

    // Hamburger menu functionality
    const hamburger = document.getElementById('hamburger');
    const sidebar = document.getElementById('sidebar-container');
    const menuOverlay = document.getElementById('menuOverlay');

    function toggleMenu() {
      hamburger.classList.toggle('active');
      sidebar.classList.toggle('open');
      menuOverlay.classList.toggle('active');
      document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
    }

    function closeMenu() {
      hamburger.classList.remove('active');
      sidebar.classList.remove('open');
      menuOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', toggleMenu);
    menuOverlay.addEventListener('click', closeMenu);

    // Close menu when clicking a nav link (on mobile)
    document.querySelectorAll('.nav-item a').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          closeMenu();
        }
      });
    });

    // Lightbox functionality
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDimensions = document.getElementById('lightbox-dimensions');
    const lightboxDescription = document.getElementById('lightbox-description');
    const lightboxClose = document.querySelector('.lightbox-close');

    // Find all icon cards and attach click handlers
    document.querySelectorAll('.icon-card').forEach(card => {
      const link = card.querySelector('a');
      const img = card.querySelector('img');
      const content = card.querySelector('.icon-card-content');
      const title = content.querySelector('h3')?.textContent || '';
      const dimensions = content.querySelector('.dimensions')?.textContent || '';
      const description = content.querySelector('p')?.textContent || '';

      link.addEventListener('click', function(e) {
        e.preventDefault();

        lightboxImg.src = this.href;
        lightboxImg.alt = img.alt;
        lightboxTitle.textContent = title;
        lightboxDimensions.textContent = dimensions;
        lightboxDescription.textContent = description;

        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    // Find all homepage cards and attach click handlers
    document.querySelectorAll('.card').forEach(card => {
      const img = card.querySelector('img');
      const imageSrc = card.dataset.image;
      const description = card.querySelector('.card-content p')?.textContent || '';

      card.addEventListener('click', function() {
        lightboxImg.src = imageSrc;
        lightboxImg.alt = img.alt;
        lightboxTitle.textContent = '';
        lightboxDimensions.textContent = '';
        lightboxDescription.textContent = description;

        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    // Close lightbox on close button click
    lightboxClose.addEventListener('click', function(e) {
      e.stopPropagation();
      closeLightbox();
    });

    // Close lightbox on background click
    lightbox.addEventListener('click', function(e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    // Close lightbox on Escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });

    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }

    // Back to top button
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', function() {
      if (window.scrollY > 300) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });

    backToTop.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Check if DOM is already loaded (it likely is since we awaited i18n.init())
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildLayout);
  } else {
    buildLayout();
  }
})();
