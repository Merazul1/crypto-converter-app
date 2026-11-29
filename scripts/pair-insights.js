// pair-insights.js
// ADDITIVE content block for /convert/* pages. Does NOT change title, meta, H1,
// URL, tables, FAQ or any existing text, so current keyword rankings stay intact.
// Adds unique, per-pair editorial content (asset profiles + methodology + risk notes).

const ASSETS = {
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

const QUOTES = {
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

export function getPairInsightsHtml(pair) {
  const base = ASSETS[pair.fromSym];
  const quote = QUOTES[pair.toSym] || `${pair.toName}.`;
  if (!base) return '';

  const baseP = `<strong>${base.name} (${pair.fromSym})</strong> is ${base.what} Its price against ${pair.toSym} is mostly influenced by ${base.drivers}.`;
  const quoteP = `<strong>${pair.toSym}</strong> is ${quote}`;
  const kind = pair.isCryptoToCrypto
    ? `Because both sides of ${pair.fromSym}/${pair.toSym} are crypto assets, this ratio shows relative strength rather than a dollar price. A rising ${pair.fromSym}/${pair.toSym} ratio means ${pair.fromSym} is outperforming ${pair.toSym}.`
    : `A ${pair.fromSym} to ${pair.toSym} price is a spot reference. Actual proceeds on an exchange or bank depend on order-book depth, trading fees, the spread and any withdrawal fee.`;

  return `
        <section style="margin-top: 28px; background: rgba(15, 23, 42, 0.6); padding: 22px; border-radius: 12px; border: 1px solid #334155;">
          <h2 style="color: #f8fafc; font-size: 20px; margin-bottom: 12px;">Understanding ${pair.fromSym} and ${pair.toSym}</h2>
          <div style="font-size: 14px; line-height: 1.7; color: #cbd5e1;">
            <p>${baseP}</p>
            <p>${quoteP}</p>
            <p>${kind}</p>
          </div>
          <h3 style="color: #f8fafc; font-size: 16px; margin: 18px 0 8px;">How this ${pair.fromSym}/${pair.toSym} rate is calculated</h3>
          <div style="font-size: 14px; line-height: 1.7; color: #cbd5e1;">
            <p>The converter uses market prices from public exchange order books, refreshed about every 25 seconds. Crypto-to-fiat results are derived from a USD price multiplied by a fiat exchange rate. Quick tables above use the same rate, so every row scales linearly with the amount.</p>
            <p>These figures are informational mid-market references. They do not include exchange fees, network fees or spreads, and they are not an offer to trade. See our <a href="https://www.coinrates.live/about" style="color: #818cf8;">methodology</a> and <a href="https://www.coinrates.live/disclaimer" style="color: #818cf8;">risk disclaimer</a>.</p>
          </div>
          <h3 style="color: #f8fafc; font-size: 16px; margin: 18px 0 8px;">Before you convert ${pair.fromSym} to ${pair.toSym}</h3>
          <ul style="font-size: 14px; line-height: 1.8; color: #cbd5e1; padding-left: 20px; margin: 0;">
            <li>Compare the final amount you receive after fees on at least two platforms, not just the headline rate.</li>
            <li>Check the network or withdrawal fee, which is often a fixed amount and matters more on small conversions.</li>
            <li>Crypto prices move 24/7. Large conversions can slip from the quoted rate while the order fills.</li>
            <li>Converting or selling crypto may be a taxable event in your country. Read our <a href="https://www.coinrates.live/guides/crypto-tax-guide-conversions" style="color: #818cf8;">tax guide</a> and consult a qualified professional.</li>
          </ul>
        </section>
`;
}
