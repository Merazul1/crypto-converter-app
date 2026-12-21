import React, { useState } from 'react';
import { Currency } from '../types/crypto';
import { ChevronDown, ChevronUp, HelpCircle, ArrowRightLeft, Zap } from 'lucide-react';
import { getPairPageCopy } from '../../shared/pairEditorials.js';
import { SatsTable } from './SatsTable';

interface PairSeoSectionProps {
  fromCurrency: Currency;
  toCurrency: Currency;
}

export const PairSeoSection: React.FC<PairSeoSectionProps> = ({ fromCurrency, toCurrency }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const liveRate = toCurrency.priceUsd > 0 ? fromCurrency.priceUsd / toCurrency.priceUsd : 1;

  const formatRate = (num: number) => {
    if (num < 0.0001) return num.toFixed(8);
    if (num < 1) return num.toFixed(4);
    return num.toLocaleString('en-US', { maximumFractionDigits: 2 });
  };

  const formatCryptoAmount = (num: number) => {
    if (num < 0.0001) return num.toFixed(8);
    if (num < 0.01) return num.toFixed(6);
    if (num < 1) return num.toFixed(4);
    if (Number.isInteger(num)) return num.toString();
    return num.toFixed(2);
  };

  const getForwardAmounts = (): number[] => {
    const sym = fromCurrency.symbol.toUpperCase();
    if (sym === 'SOL') return [0.01, 0.02, 0.04, 0.1, 0.5, 1, 2, 5, 10, 50, 100, 500];
    if (['DOGE', 'SHIB', 'PEPE'].includes(sym)) return [1, 10, 50, 100, 250, 500, 1000, 5000, 10000];
    if (sym === 'BTC') return [0.001, 0.005, 0.01, 0.05, 0.1, 0.25, 0.5, 1, 2, 5, 10];
    if (sym === 'ETH') return [0.01, 0.05, 0.1, 0.5, 1, 2, 3, 5, 10];
    return [0.1, 0.5, 1, 2, 5, 10, 25, 50, 100];
  };

  const getReverseAmounts = (): number[] => {
    const sym = toCurrency.symbol.toUpperCase();
    if (['USD', 'EUR', 'GBP', 'CAD', 'AUD'].includes(sym)) return [5, 10, 25, 50, 100, 250, 500, 1000, 5000];
    if (sym === 'INR') return [500, 1000, 2500, 5000, 10000, 25000, 50000, 100000];
    if (sym === 'BTC') return [0.001, 0.005, 0.01, 0.05, 0.1, 0.25, 0.5, 1];
    return [1, 5, 10, 25, 50, 100, 500];
  };

  const forwardAmounts = getForwardAmounts();
  const reverseAmounts = getReverseAmounts();
  const editorial = getPairPageCopy(
    fromCurrency.symbol.toUpperCase(),
    toCurrency.symbol.toUpperCase(),
    liveRate,
    formatRate
  );

  return (
    <section className="space-y-8 mt-12 text-slate-300">
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
              <Zap className="w-3.5 h-3.5 text-indigo-400" />
              <span>Live spot quote</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white">
              1 {fromCurrency.symbol} = {formatRate(liveRate)} {toCurrency.symbol}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
              {editorial?.intro ?? `Calculator only. ${fromCurrency.symbol} to ${toCurrency.symbol} is not a published article.`}
            </p>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-center">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-slate-400 font-medium">Updates about every 25 seconds</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <ArrowRightLeft className="w-4 h-4 text-emerald-400" />
              <span>{fromCurrency.symbol} to {toCurrency.symbol}</span>
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                    <th className="py-2 px-1">Amount ({fromCurrency.symbol})</th>
                    <th className="py-2 px-1 text-right">Value ({toCurrency.symbol})</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50 text-slate-300">
                  {forwardAmounts.map((amt) => (
                    <tr key={amt}>
                      <td className="py-2 px-1 font-medium">{amt} {fromCurrency.symbol}</td>
                      <td className="py-2 px-1 text-right font-bold text-emerald-400">
                        {formatRate(amt * liveRate)} {toCurrency.symbol}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <ArrowRightLeft className="w-4 h-4 text-indigo-400" />
              <span>{toCurrency.symbol} to {fromCurrency.symbol}</span>
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                    <th className="py-2 px-1">Amount ({toCurrency.symbol})</th>
                    <th className="py-2 px-1 text-right">Value ({fromCurrency.symbol})</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50 text-slate-300">
                  {reverseAmounts.map((fiatAmt) => (
                    <tr key={fiatAmt}>
                      <td className="py-2 px-1 font-medium">{fiatAmt.toLocaleString()} {toCurrency.symbol}</td>
                      <td className="py-2 px-1 text-right font-bold text-indigo-400">
                        {formatCryptoAmount(fiatAmt / liveRate)} {fromCurrency.symbol}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {fromCurrency.symbol.toUpperCase() === 'BTC' && (
        <SatsTable rate={liveRate} symbol={toCurrency.symbol.toUpperCase()} />
      )}

      {editorial && (
        <article className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-5">
          <h2 className="text-xl sm:text-2xl font-black text-white">{editorial.h1}</h2>
          {editorial.sections.map((section) => (
            <div key={section.heading} className="space-y-2">
              <h3 className="font-bold text-base text-white">{section.heading}</h3>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)} className="text-sm text-slate-400 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
          <p className="text-sm">
            <a href={editorial.guide.href} className="text-indigo-400 hover:text-indigo-300 font-semibold">
              {editorial.guide.label}
            </a>
          </p>
        </article>
      )}

      {editorial && (
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-4">
          <div className="border-b border-slate-800/80 pb-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Questions about this pair</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white">{editorial.aboutTitle}</h2>
          </div>
          <div className="space-y-3">
            {editorial.faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.q} className="rounded-2xl border border-slate-800/80 bg-slate-900/40 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-slate-800/30"
                  >
                    <span className="font-bold text-sm sm:text-base text-white">{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-500 flex-shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-slate-800/50 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
