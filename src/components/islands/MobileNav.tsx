import { useState, useEffect } from 'react';
import LanguageToggle from './LanguageToggle';

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <div className="md:hidden">
      {/* Hamburger button */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="relative flex h-[44px] w-[44px] items-center justify-center rounded-[var(--radius-sm)]"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
      >
        <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        <div className="flex w-5 flex-col gap-[5px]">
          <span
            className={`block h-[2px] w-full rounded-full bg-[var(--color-text-primary)] transition-all duration-[250ms] ease-out ${
              open ? 'translate-y-[7px] rotate-45' : ''
            }`}
          />
          <span
            className={`block h-[2px] w-full rounded-full bg-[var(--color-text-primary)] transition-all duration-[250ms] ease-out ${
              open ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block h-[2px] w-full rounded-full bg-[var(--color-text-primary)] transition-all duration-[250ms] ease-out ${
              open ? '-translate-y-[7px] -rotate-45' : ''
            }`}
          />
        </div>
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-[199] bg-[var(--color-text-primary)]/50"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Drawer */}
      <div
        id="mobile-menu"
        className={`fixed left-0 right-0 top-[64px] z-[200] bg-[var(--color-surface)] px-5 shadow-[var(--shadow-lg)] transition-all duration-[250ms] ease-out ${
          open
            ? 'translate-y-0 opacity-100'
            : '-translate-y-4 pointer-events-none opacity-0'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="flex flex-col items-center gap-6 py-8">
          <LanguageToggle />
          <a
            href="#cta"
            id="cta-mobile-nav"
            data-cta="mobile-nav"
            onClick={() => setOpen(false)}
            className="inline-flex min-h-[48px] w-full max-w-[280px] items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary)] px-6 py-3 font-[var(--font-family-body)] text-base font-medium text-white transition-all duration-[150ms] ease-out hover:bg-[var(--color-primary-hover)] active:scale-[0.97]"
          >
            <span data-de="App herunterladen" data-en="Get the App">App herunterladen</span>
          </a>
        </div>
      </div>
    </div>
  );
}
