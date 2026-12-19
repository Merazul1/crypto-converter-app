import React from 'react';

// Sats table for BTC pairs. rate = price of 1 BTC in `symbol`.
const SATS = [1000, 10000, 100000, 1000000, 10000000];

const fmt = (num: number) => {
  if (num < 0.0001) return num.toFixed(8);
  if (num < 1) return num.toFixed(4);
  return num.toLocaleString('en-US', { maximumFractionDigits: 2 });
};

interface Props { rate: number; symbol: string }

export const SatsTable: React.FC<Props> = ({ rate, symbol }) => {
  if (!rate || rate <= 0) return null;
  const perSat = rate / 1e8; // 1 BTC = 100,000,000 sats
  return (
    <section className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-3">
      <h2 className="text-xl sm:text-2xl font-black text-white">Sats to {symbol}</h2>
      <p className="text-sm text-slate-400">
        1 satoshi = 0.00000001 BTC. One sat is about {fmt(perSat)} {symbol} at this quote.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-700 text-slate-400">
              <th className="py-2 pr-4">Satoshis</th><th className="py-2 pr-4">BTC</th><th className="py-2">{symbol}</th>
            </tr>
          </thead>
          <tbody>
            {SATS.map((s) => (
              <tr key={s} className="border-b border-slate-800">
                <td className="py-2 pr-4">{s.toLocaleString('en-US')} sats</td>
                <td className="py-2 pr-4">{(s / 1e8).toFixed(8).replace(/0+$/, '').replace(/\.$/, '')} BTC</td>
                <td className="py-2 text-emerald-400 font-semibold">{fmt(s * perSat)} {symbol}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
