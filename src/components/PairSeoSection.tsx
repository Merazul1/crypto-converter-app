import React, { useState } from 'react';
import { Currency } from '../types/crypto';
import { ChevronDown, ChevronUp, HelpCircle, ArrowRightLeft, ShieldCheck, Zap } from 'lucide-react';

const ASSET_PROFILES: Record<string, { name: string; what: string; drivers: string }> = {
  BTC:  { name: 'Bitcoin',   what: 'the first and largest cryptocurrency, launched in 2009 with a hard cap of 21 million coins and secured by proof-of-work mining.', drivers: 'spot ETF flows, halving cycles, macro liquidity and interest-rate expectations' },
  ETH:  { name: 'Ethereum',  what: 'the leading smart-contract network. It moved to proof-of-stake in September 2022, and EIP-1559 burns part of every transaction fee.', drivers: 'network activity, staking demand, layer-2 growth and the amount of ETH burned' },
  SOL:  { name: 'Solana',    what: 'a high-throughput layer-1 chain that combines proof-of-stake with Proof of History, known for low fees and fast confirmation.', drivers: 'DeFi and memecoin trading volume, validator upgrades and network uptime' },
  BNB:  { name: 'BNB',       what: 'the native token of BNB Chain, used for gas fees and exchange fee discounts, with periodic scheduled token burns.', drivers: 'exchange activity, BNB Chain usage and burn announcements' },
  XRP:  { name: 'XRP',       what: 'the native asset of the XRP Ledger, built for fast, low-cost cross-border settlement.', drivers: 'regulatory news, payment-partner adoption and exchange liquidity' },
  DOGE: { name: 'Dogecoin',  what: 'a proof-of-work coin created in 2013 as a joke that became one of the largest meme assets. It has no hard supply cap.', drivers: 'social-media attention, large-holder activity and broad market sentiment' },
  ADA:  { name: 'Cardano',   what: 'a proof-of-stake layer-1 built on the Ouroboros protocol with a research-driven development approach.', drivers: 'protocol upgrades, staking participation and ecosystem growth' },
  AVAX: { name: 'Avalanche', what: 'a layer-1 platform with a multi-chain design that lets teams launch custom subnets.', drivers: 'subnet adoption, DeFi activity and gaming or enterprise partnerships' },
  SHIB: { name: 'Shiba Inu', what: 'an ERC-20 meme token on Ethereum with an extremely large supply, so each unit trades at a very small price.', drivers: 'community activity, token burns and Ethereum network conditions' },
  PEPE: { name: 'Pepe',      what: 'an ERC-20 meme token launched in 2023 whose price is driven mostly by sentiment and trading volume.', drivers: 'social momentum, exchange listings and speculative flows' },
  SUI:  { name: 'Sui',       what: 'a layer-1 chain launched in 2023 that uses the Move programming language and an object-centric data model.', drivers: 'developer adoption, token unlock schedules and DeFi total value locked' },
  LINK: { name: 'Chainlink', what: 'a decentralized oracle network that delivers off-chain data such as price feeds to smart contracts.', drivers: 'DeFi demand for oracles, staking and new cross-chain integrations' },
  LTC:  { name: 'Litecoin',  what: 'a proof-of-work coin launched in 2011 with faster blocks than Bitcoin and a cap of 84 million coins.', drivers: 'payment adoption, halving events and overall market direction' },
  TRX:  { name: 'TRON',      what: 'a delegated proof-of-stake chain widely used for low-cost stablecoin transfers, especially USDT.', drivers: 'USDT transfer volume, network fees and exchange demand' },
};

const QUOTE_PROFILES: Record<string, string> = {
  USD:  'the US dollar, the most common quote currency for crypto prices worldwide.',
  EUR:  'the euro, quoted by exchanges serving European users, often with SEPA bank-transfer rails.',
  GBP:  'the British pound, available on exchanges with Faster Payments support.',
  INR:  'the Indian rupee. Local prices can differ slightly from global USD-based rates because of local liquidity, taxes and banking rails.',
  CAD:  'the Canadian dollar, commonly used with Interac e-Transfer on Canadian exchanges.',
  AUD:  'the Australian dollar, supported by exchanges with PayID and bank-transfer deposits.',
  ZAR:  'the South African rand, where local exchange prices can carry a small premium or discount to global rates.',
  IRT:  'the Iranian toman. Rates are indicative only and can differ widely between official and open-market sources.',
  USDT: 'Tether (USDT), a stablecoin designed to track one US dollar. Its price can drift slightly from $1.00.',
  USDC: 'USD Coin (USDC), a stablecoin designed to track one US dollar and backed by cash and short-term treasuries.',
  BTC:  'Bitcoin, which makes this a crypto-to-crypto ratio rather than a fiat price.',
};

interface PairSeoSectionProps {
  fromCurrency: Currency;
  toCurrency: Currency;
}

export const PairSeoSection: React.FC<PairSeoSectionProps> = ({ fromCurrency, toCurrency }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const fromSym = fromCurrency.symbol.toUpperCase();
  const toSym = toCurrency.symbol.toUpperCase();
  const assetInfo = ASSET_PROFILES[fromSym];
  const quoteInfo = QUOTE_PROFILES[toSym] || `${toCurrency.name}.`;

  // Live real-time rate calculated from state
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

  // Dynamic conversion amounts based on currency tier
  const getForwardAmounts = (): number[] => {
    const sym = fromCurrency.symbol.toUpperCase();
    if (sym === 'SOL') return [0.01, 0.04, 0.1, 0.5, 1, 2, 5, 10, 50, 100, 500];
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

  const faqs = [
    {
      q: `What is 1 ${fromCurrency.name} (${fromCurrency.symbol}) in ${toCurrency.name} (${toCurrency.symbol}) today?`,
      a: `Right now, 1 ${fromCurrency.name} (${fromCurrency.symbol}) is currently trading at approximately ${formatRate(liveRate)} ${toCurrency.symbol}. Live rates update automatically on CoinRates.live every 25 seconds directly from Binance market order books and decentralized FX benchmarks.`
    },
    {
      q: `How do I convert ${fromCurrency.symbol} to ${toCurrency.symbol} without fees?`,
      a: `Simply type your desired ${fromCurrency.symbol} quantity into our live calculator card above to see the exact net ${toCurrency.symbol} value. There are zero transaction fees, no mandatory registration, and no KYC verification required on CoinRates.live.`
    },
    {
      q: `What is the 24-hour high and low for ${fromCurrency.symbol}/${toCurrency.symbol}?`,
      a: `The ${fromCurrency.symbol} to ${toCurrency.symbol} exchange rate fluctuates based on global trading volume and order book liquidity. You can inspect intraday highs, lows, and historical candlestick movements directly on our live interactive chart above.`
    },
    {
      q: `Can I convert small fractions like 0.1 or 0.01 ${fromCurrency.symbol} to ${toCurrency.symbol}?`,
      a: `Yes, CoinRates.live supports fractional calculations down to 8 decimal places. You can convert micro quantities such as ${forwardAmounts.slice(0, 3).join(', ')} ${fromCurrency.symbol} to ${toCurrency.symbol} with sub-second accuracy.`
    }
  ];

  return (
    <section className="space-y-8 mt-12 text-slate-300">
      
      {/* Overview Card */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
              <Zap className="w-3.5 h-3.5 text-indigo-400" />
              <span>Live Order Book Spot Benchmark</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white">
              1 {fromCurrency.symbol} = {formatRate(liveRate)} {toCurrency.symbol}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Live {fromCurrency.name} to {toCurrency.name} exchange rate streamed from global liquidity pools.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-center">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-slate-400 font-medium">Real-Time Continuous Feed</span>
          </div>
        </div>

        {/* Dual Conversion Tables */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          
          {/* Forward Table */}
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                <ArrowRightLeft className="w-4 h-4 text-emerald-400" />
                <span>{fromCurrency.symbol} to {toCurrency.symbol} Quick Table</span>
              </h3>
              <span className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">Live Value</span>
            </div>
            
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
                    <tr key={amt} className="hover:bg-slate-800/20 transition">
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

          {/* Reverse Table */}
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                <ArrowRightLeft className="w-4 h-4 text-indigo-400" />
                <span>{toCurrency.symbol} to {fromCurrency.symbol} Reverse Table</span>
              </h3>
              <span className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">Crypto Output</span>
            </div>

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
                    <tr key={fiatAmt} className="hover:bg-slate-800/20 transition">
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

      {/* Targeted Long-Tail Amount Benchmarks */}
      {fromCurrency.symbol === 'SOL' && toCurrency.symbol === 'USD' && (
        <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
          <h3 className="font-bold text-base text-white">40 SOL to USD: Current Market Value</h3>
          <p className="text-xs sm:text-sm text-slate-400">
            At current market rates, <strong>40 SOL</strong> converts to approximately <strong className="text-emerald-400">${formatRate(40 * liveRate)} USD</strong>. Check our instant multi-amount table above for real-time calculations from 0.01 to 500 SOL with zero platform fees.
          </p>
        </div>
      )}

      {fromCurrency.symbol === 'ETH' && toCurrency.symbol === 'BTC' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <h3 className="font-bold text-base text-white">1 ETH to BTC: Current Exchange Ratio</h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Right now, <strong>1 ETH to BTC</strong> trades at approximately <strong className="text-emerald-400">{formatRate(liveRate)} BTC</strong> (or ~{Math.round(liveRate * 100000000).toLocaleString()} Satoshis).
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <h3 className="font-bold text-base text-white">5 ETH to BTC: Conversion Benchmark</h3>
            <p className="text-xs sm:text-sm text-slate-400">
              At current spot rates, <strong>5 ETH to BTC</strong> equals approximately <strong className="text-emerald-400">{formatRate(5 * liveRate)} BTC</strong> with zero fees on CoinRates.live.
            </p>
          </div>
        </div>
      )}

      {fromCurrency.symbol === 'DOGE' && toCurrency.symbol === 'USDT' && (
        <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
          <h3 className="font-bold text-base text-white">100 DOGE to USDT: Live Conversion Value</h3>
          <p className="text-xs sm:text-sm text-slate-400">
            At current market rates, <strong>100 DOGE to USDT</strong> converts to approximately <strong className="text-emerald-400">{formatRate(100 * liveRate)} USDT</strong>. On the Tron blockchain, this pair trades seamlessly as USDTRX (TRC-20 USDT) with ultra-low network gas fees.
          </p>
        </div>
      )}

      {fromCurrency.symbol === 'BTC' && toCurrency.symbol === 'CAD' && (
        <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
          <h3 className="font-bold text-base text-white">Bitcoin Price CDN: Live BTC to Canadian Dollar (CAD) Rate</h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Tracking the <strong>bitcoin price cdn</strong>? 1 Bitcoin (BTC) currently trades at approximately <strong className="text-emerald-400">${formatRate(liveRate)} CAD</strong> (Canadian Dollars) with zero platform fees on CoinRates.live.
          </p>
        </div>
      )}

      {/* Pair-Specific FAQs Accordion */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-4">
        <div className="border-b border-slate-800/80 pb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Instant Q&amp;A</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white">
            Frequently Asked Questions About {fromCurrency.symbol} to {toCurrency.symbol}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Common questions regarding {fromCurrency.name} calculations, spread fees, and real-time exchange rates.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div 
                key={index}
                className="rounded-2xl border border-slate-800/80 bg-slate-900/40 overflow-hidden transition"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-slate-800/30 transition"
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

      {/* Pair Market Insights & Educational Guidance */}
      {assetInfo && (
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-6 text-slate-300">
          <div className="border-b border-slate-800/80 pb-4">
            <h2 className="text-xl sm:text-2xl font-black text-white">
              Understanding {fromCurrency.symbol} and {toCurrency.symbol}
            </h2>
            <div className="text-xs sm:text-sm text-slate-400 mt-2 space-y-2 leading-relaxed">
              <p>
                <strong className="text-slate-200">{assetInfo.name} ({fromCurrency.symbol})</strong> is {assetInfo.what} Its price against {toCurrency.symbol} is mostly influenced by {assetInfo.drivers}.
              </p>
              <p>
                <strong className="text-slate-200">{toCurrency.symbol}</strong> is {quoteInfo}
              </p>
              <p>
                {fromCurrency.type === 'crypto' && toCurrency.type === 'crypto'
                  ? `Because both sides of ${fromCurrency.symbol}/${toCurrency.symbol} are crypto assets, this ratio shows relative strength rather than a dollar price. A rising ${fromCurrency.symbol}/${toCurrency.symbol} ratio means ${fromCurrency.symbol} is outperforming ${toCurrency.symbol}.`
                  : `A ${fromCurrency.symbol} to ${toCurrency.symbol} price is a spot reference. Actual proceeds on an exchange or bank depend on order-book depth, trading fees, the spread and any withdrawal fee.`}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-sm sm:text-base text-white">
              How this {fromCurrency.symbol}/{toCurrency.symbol} rate is calculated
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              The converter uses market prices from public exchange order books, refreshed about every 25 seconds. Crypto-to-fiat results are derived from a USD price multiplied by a fiat exchange rate. Quick tables above use the same rate, so every row scales linearly with the amount.
            </p>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              These figures are informational mid-market references. They do not include exchange fees, network fees or spreads, and they are not an offer to trade. See our <a href="/about" className="text-indigo-400 hover:underline">methodology</a> and <a href="/disclaimer" className="text-indigo-400 hover:underline">risk disclaimer</a>.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-sm sm:text-base text-white">
              Before you convert {fromCurrency.symbol} to {toCurrency.symbol}
            </h3>
            <ul className="text-xs sm:text-sm text-slate-400 list-disc list-inside space-y-1.5 leading-relaxed">
              <li>Compare the final amount you receive after fees on at least two platforms, not just the headline rate.</li>
              <li>Check the network or withdrawal fee, which is often a fixed amount and matters more on small conversions.</li>
              <li>Crypto prices move 24/7. Large conversions can slip from the quoted rate while the order fills.</li>
              <li>Converting or selling crypto may be a taxable event in your country. Read our <a href="/guides/crypto-tax-guide-conversions" className="text-indigo-400 hover:underline">tax guide</a> and consult a qualified professional.</li>
            </ul>
          </div>
        </div>
      )}

      {/* Value Proposition Box */}
      <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800 space-y-3 text-xs sm:text-sm text-slate-400 leading-relaxed">
        <h3 className="font-bold text-base text-white flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Why Convert {fromCurrency.symbol} to {toCurrency.symbol} on CoinRates.live?</span>
        </h3>
        <p>
          Unlike retail brokers that quietly embed 2% to 4% markups into conversion spreads, CoinRates.live streams unfiltered spot ticker benchmarks directly from global exchanges. Whether calculating high-volume trades or micro-conversions, your figures reflect true market clearing prices with zero registration and zero hidden fees.
        </p>
      </div>

    </section>
  );
};
