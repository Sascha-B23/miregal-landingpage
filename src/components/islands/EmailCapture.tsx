import { useState, type FormEvent } from 'react';

export default function EmailCapture() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.includes('@') || !email.includes('.') || email.length < 5) {
      setStatus('error');
      return;
    }
    setStatus('success');
  }

  if (status === 'success') {
    return (
      <div
        className="rounded-[10px] px-6 py-4 text-center"
        style={{ backgroundColor: 'var(--color-surface)', boxShadow: 'var(--shadow-sm)' }}
      >
        <p
          className="text-base font-medium"
          style={{ fontFamily: 'var(--font-family-body)', color: 'var(--color-secondary)' }}
        >
          <span data-de="Du bist dabei! Wir melden uns." data-en="You're in! We'll be in touch.">Du bist dabei! Wir melden uns.</span>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row" noValidate>
      <div className="flex-1">
        <label htmlFor="email-capture" className="sr-only">Email</label>
        <input
          id="email-capture"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === 'error') setStatus('idle');
          }}
          placeholder="deine@email.de"
          className="email-input h-12 w-full rounded-[10px] border px-4 text-base outline-none transition-all duration-200"
          style={{
            fontFamily: 'var(--font-family-body)',
            backgroundColor: 'var(--color-surface)',
            color: 'var(--color-text-primary)',
            borderColor: status === 'error' ? 'var(--color-error)' : 'var(--color-border)',
          }}
          autoComplete="email"
          inputMode="email"
        />
        {status === 'error' && (
          <p
            className="mt-1.5 text-left text-sm"
            style={{ fontFamily: 'var(--font-family-body)', color: 'var(--color-error)' }}
          >
            <span data-de="Bitte gib eine gültige E-Mail-Adresse ein." data-en="Please enter a valid email address.">Bitte gib eine gültige E-Mail-Adresse ein.</span>
          </p>
        )}
      </div>
      <button
        type="submit"
        id="cta-early-access"
        data-cta="early-access"
        className="inline-flex h-12 min-w-[140px] items-center justify-center rounded-[10px] px-6 text-base font-medium text-white transition-all duration-150 ease-out hover:scale-[1.02] active:scale-[0.97]"
        style={{
          fontFamily: 'var(--font-family-body)',
          backgroundColor: 'var(--color-primary)',
        }}
      >
        <span data-de="Früher Zugang" data-en="Early access">Früher Zugang</span>
      </button>
    </form>
  );
}
