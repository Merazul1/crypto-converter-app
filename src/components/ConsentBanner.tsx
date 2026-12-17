import React, { useEffect, useState } from 'react';

const STORAGE_KEY = 'coinrates-consent';
const AHREFS_SRC = 'https://analytics.ahrefs.com/analytics.js';
const AHREFS_KEY = '4TlPpHeAZrux9rnScsVxkA';

type ConsentChoice = 'granted' | 'denied';

function readChoice(): ConsentChoice | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'granted' || saved === 'denied' ? saved : null;
  } catch {
    return null;
  }
}

function applyConsent(choice: ConsentChoice) {
  const granted = choice === 'granted';
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.('consent', 'update', {
    ad_storage: granted ? 'granted' : 'denied',
    ad_user_data: granted ? 'granted' : 'denied',
    ad_personalization: granted ? 'granted' : 'denied',
    analytics_storage: granted ? 'granted' : 'denied',
  });
  if (granted) loadAhrefs();
}

function loadAhrefs() {
  if (document.querySelector(`script[src="${AHREFS_SRC}"]`)) return;
  const script = document.createElement('script');
  script.src = AHREFS_SRC;
  script.async = true;
  script.dataset.key = AHREFS_KEY;
  document.head.appendChild(script);
}

export const ConsentBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = readChoice();
    if (saved) applyConsent(saved);
    else setVisible(true);

    const reopen = () => setVisible(true);
    window.addEventListener('coinrates-open-consent', reopen);
    return () => window.removeEventListener('coinrates-open-consent', reopen);
  }, []);

  const choose = (choice: ConsentChoice) => {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // ignore
    }
    applyConsent(choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 p-4 sm:p-6">
      <div className="max-w-3xl mx-auto rounded-2xl border border-slate-700 bg-slate-950 text-slate-200 p-4 sm:p-5 shadow-none">
        <p className="text-sm font-semibold text-white">Ads and analytics cookies</p>
        <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
          CoinRates uses Google AdSense and Ahrefs analytics. Until you allow cookies, ad storage and personalization stay off. You can change this later from the footer.
        </p>
        <div className="flex flex-wrap gap-2 mt-3">
          <button
            type="button"
            onClick={() => choose('granted')}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
          >
            Allow
          </button>
          <button
            type="button"
            onClick={() => choose('denied')}
            className="px-4 py-2 rounded-xl border border-slate-700 text-slate-200 text-xs font-semibold hover:border-slate-500"
          >
            Refuse
          </button>
          <a href="/privacy-policy" className="px-4 py-2 text-xs text-indigo-300 hover:text-indigo-200">
            Privacy policy
          </a>
        </div>
      </div>
    </div>
  );
};
