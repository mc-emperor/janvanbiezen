/**
 * Internationalization (i18n) module for Jan van Biezen website
 * Supports English (en) and Dutch (nl) languages
 */

const i18n = (function() {
  const DEFAULT_LANG = 'en';
  const SUPPORTED_LANGS = ['en', 'nl'];
  const STORAGE_KEY = 'jvb-language';

  let translations = {};
  let currentLang = DEFAULT_LANG;
  let isLoaded = false;

  /**
   * Get the current language from localStorage or default
   */
  function getLanguage() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && SUPPORTED_LANGS.includes(stored)) {
      return stored;
    }
    // Check browser language as fallback
    const browserLang = navigator.language.split('-')[0];
    if (SUPPORTED_LANGS.includes(browserLang)) {
      return browserLang;
    }
    return DEFAULT_LANG;
  }

  /**
   * Set the current language and save to localStorage
   */
  function setLanguage(lang) {
    if (SUPPORTED_LANGS.includes(lang)) {
      currentLang = lang;
      localStorage.setItem(STORAGE_KEY, lang);
      // Update html lang attribute
      document.documentElement.lang = lang;
      return true;
    }
    return false;
  }

  /**
   * Load translations for a given language
   */
  async function loadTranslations(lang) {
    try {
      const response = await fetch(`translations/${lang}.json`);
      if (!response.ok) {
        throw new Error(`Failed to load translations for ${lang}`);
      }
      translations = await response.json();
      currentLang = lang;
      isLoaded = true;
      return translations;
    } catch (error) {
      console.error('Error loading translations:', error);
      // Fallback to English if loading fails
      if (lang !== DEFAULT_LANG) {
        return loadTranslations(DEFAULT_LANG);
      }
      throw error;
    }
  }

  /**
   * Get a nested translation value by dot-separated key
   * e.g., 'nav.home' -> translations.nav.home
   */
  function getTranslation(key) {
    if (!key || !translations) return null;

    const keys = key.split('.');
    let value = translations;

    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        return null;
      }
    }

    return typeof value === 'string' ? value : null;
  }

  /**
   * Apply translations to all elements with data-i18n attribute
   */
  function applyTranslations() {
    if (!isLoaded) {
      console.warn('Translations not loaded yet');
      return;
    }

    // Translate elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.getAttribute('data-i18n');
      const translation = getTranslation(key);

      if (translation !== null) {
        // Check if element should use innerHTML (for content with HTML tags)
        if (element.hasAttribute('data-i18n-html')) {
          element.innerHTML = translation;
        } else {
          element.textContent = translation;
        }
      }
    });

    // Translate elements with data-i18n-placeholder attribute (for inputs)
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
      const key = element.getAttribute('data-i18n-placeholder');
      const translation = getTranslation(key);
      if (translation !== null) {
        element.placeholder = translation;
      }
    });

    // Translate elements with data-i18n-title attribute (for title/tooltip)
    document.querySelectorAll('[data-i18n-title]').forEach(element => {
      const key = element.getAttribute('data-i18n-title');
      const translation = getTranslation(key);
      if (translation !== null) {
        element.title = translation;
      }
    });

    // Translate elements with data-i18n-aria-label attribute
    document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
      const key = element.getAttribute('data-i18n-aria-label');
      const translation = getTranslation(key);
      if (translation !== null) {
        element.setAttribute('aria-label', translation);
      }
    });

    // Update active state on language switcher buttons
    document.querySelectorAll('.lang-switcher button').forEach(btn => {
      const btnLang = btn.getAttribute('data-lang');
      if (btnLang === currentLang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  /**
   * Switch to a different language
   */
  async function switchLanguage(lang) {
    if (lang === currentLang && isLoaded) {
      return; // Already in this language
    }

    setLanguage(lang);
    await loadTranslations(lang);
    applyTranslations();

    // Dispatch custom event for other scripts to react
    window.dispatchEvent(new CustomEvent('languageChanged', {
      detail: { language: lang }
    }));
  }

  /**
   * Initialize i18n system
   */
  async function init() {
    currentLang = getLanguage();
    document.documentElement.lang = currentLang;
    await loadTranslations(currentLang);
    return translations;
  }

  /**
   * Get all translations (for use in layout.js)
   */
  function getTranslations() {
    return translations;
  }

  /**
   * Get current language code
   */
  function getCurrentLanguage() {
    return currentLang;
  }

  /**
   * Check if translations are loaded
   */
  function isReady() {
    return isLoaded;
  }

  // Public API
  return {
    init,
    getLanguage,
    setLanguage,
    loadTranslations,
    getTranslation,
    applyTranslations,
    switchLanguage,
    getTranslations,
    getCurrentLanguage,
    isReady,
    DEFAULT_LANG,
    SUPPORTED_LANGS
  };
})();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = i18n;
}
