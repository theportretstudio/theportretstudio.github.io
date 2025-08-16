// website/js/lang.js
// This script enables switching between English (default) and Bahasa Malaysia versions of pages.
// It listens for changes on the language selector drop‑down and redirects to the corresponding
// page if a translation exists. The naming convention is that Malay pages use the same filename
// suffixed with `-ms` before the `.html` extension (e.g. `about.html` → `about-ms.html`).

document.addEventListener('DOMContentLoaded', function() {
  const langSelect = document.getElementById('language-select');
  if (!langSelect) return;
  // Determine the current page file name (e.g. index.html or about-ms.html)
  const path = window.location.pathname;
  const fileName = path.substring(path.lastIndexOf('/') + 1);
  // Preselect the appropriate option based on current language
  if (fileName.includes('-ms.html')) {
    langSelect.value = 'ms';
  } else {
    langSelect.value = 'en';
  }
  langSelect.addEventListener('change', function() {
    const selectedLang = this.value;
    // Remove any query strings or hashes from the file name
    const cleanFile = fileName.split('?')[0].split('#')[0];
    // Base name without language suffix
    const baseName = cleanFile.replace('-ms.html', '').replace('.html', '');
    if (selectedLang === 'ms') {
      // Redirect to Malay version if not already there
      if (!cleanFile.includes('-ms.html')) {
        window.location.href = baseName + '-ms.html';
      }
    } else {
      // Redirect to English version by removing '-ms'
      if (cleanFile.includes('-ms.html')) {
        window.location.href = baseName + '.html';
      }
    }
  });
});