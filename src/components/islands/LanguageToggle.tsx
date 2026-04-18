import { useState, useEffect } from 'react';

export default function LanguageToggle() {
  const [lang, setLang] = useState<'de' | 'en'>('de');

  useEffect(() => {
    const stored = localStorage.getItem('miregal-lang') as 'de' | 'en' | null;
    if (stored === 'de' || stored === 'en') {
      setLang(stored);
      applyLanguage(stored);
    }
  }, []);

  function applyLanguage(language: 'de' | 'en') {
    document.documentElement.lang = language;
    document.querySelectorAll<HTMLElement>('[data-de][data-en]').forEach((el) => {
      const text = el.getAttribute(`data-${language}`);
      if (text !== null) {
        el.textContent = text;
      }
    });
  }

  function toggle(language: 'de' | 'en') {
    setLang(language);
    localStorage.setItem('miregal-lang', language);
    applyLanguage(language);
  }

  return (
    <div className="flex items-center gap-1 font-[var(--font-family-body)] text-sm" role="group" aria-label="Language selector">
      <button
        type="button"
        onClick={() => toggle('de')}
        className={`min-h-[44px] min-w-[44px] rounded-[var(--radius-sm)] px-2 py-1 transition-colors duration-[80ms] ${
          lang === 'de'
            ? 'font-bold text-[var(--color-text-primary)]'
            : 'font-normal text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'
        }`}
        aria-pressed={lang === 'de'}
        aria-label="Deutsch"
      >
        DE
      </button>
      <span className="text-[var(--color-border)]" aria-hidden="true">/</span>
      <button
        type="button"
        onClick={() => toggle('en')}
        className={`min-h-[44px] min-w-[44px] rounded-[var(--radius-sm)] px-2 py-1 transition-colors duration-[80ms] ${
          lang === 'en'
            ? 'font-bold text-[var(--color-text-primary)]'
            : 'font-normal text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'
        }`}
        aria-pressed={lang === 'en'}
        aria-label="English"
      >
        EN
      </button>
    </div>
  );
}
