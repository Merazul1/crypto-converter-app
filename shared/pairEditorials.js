/**
 * Unique body copy for indexed converter URLs.
 * Both the React app and the static page generator import this module
 * so a reviewer and a crawler see the same article.
 */

function page(spec) {
  return spec;
}

function amt(formatRate, rate, multiplier) {
  return formatRate(rate * multiplier);
}

const PAGES = {
  'BTC-USD': (rate, fmt) => page({
    title: 'BTC to USD: Bitcoin Price, Sats, and Spot Quote',
    description: 'See the live Bitcoin to US dollar quote, what a satoshi is worth, and how a mid-market BTC/USD price differs from an ETF or exchange fill.',
    h1: 'Bitcoin to US Dollar: spot quote, satoshis, and what the calculator leaves out',
    intro: `1 BTC is quoted at about ${fmt(rate)} USD on the public Binance BTCUSDT book, crossed into dollars. This page is a reference calculator. It does not hold bitcoin and it does not place an order.`,
    aboutTitle: 'How to read a BTC/USD quote before you use a broker',
    guide: { href: '/guides/how-crypto-exchange-rates-work', label: 'How a crypto exchange rate is actually formed' },
    sections: [
      {
        heading: 'The unit under the dollar price',
        paragraphs: [
          'Bitcoin’s chain tracks value in satoshis. One bitcoin is 100,000,000 sats, so a dollar price is only a display choice. A 0.01 BTC transfer is 1,000,000 sats, and that amount is what a wallet and a block explorer will show.',
          `At the quote on this page, 0.01 BTC is about ${amt(fmt, rate, 0.01)} USD and 0.001 BTC is about ${amt(fmt, rate, 0.001)} USD. Those two sizes are the ones retail buyers usually check before a recurring purchase.`,
        ],
      },
      {
        heading: 'Spot, ETF, and the price you can actually get',
        paragraphs: [
          'The figure above is a mid-market spot print from a USDT pair, converted at a dollar rate of 1. A US spot bitcoin ETF tracks a benchmark that is built from several exchanges and can sit a few dollars away from any single venue during a fast move.',
          'An exchange fill also pays the spread, a trading fee, and sometimes a withdrawal fee if you want the coins in your own wallet. CoinRates does not add a markup. Subtract those costs yourself before you compare this quote with a broker screen.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why is this BTC/USD number not the same as the ETF price on my brokerage?',
        a: 'ETF shares follow a multi-exchange benchmark and trade only while the stock market is open. This page follows a single public spot book and updates through the weekend.',
      },
      {
        q: 'Does 1 bitcoin on this page include network fees?',
        a: 'No. The quote is the coin price only. Miners are paid in satoshis per virtual byte, which is a separate cost from the BTC/USD rate.',
      },
      {
        q: 'What does CoinRates use as the source?',
        a: 'The public Binance 24-hour ticker for BTCUSDT, treated as dollars because USDT is pegged near 1 USD. The page refreshes about every 25 seconds.',
      },
    ],
  }),

  'ETH-USD': (rate, fmt) => page({
    title: 'ETH to USD: Ether Price versus Gas',
    description: 'Convert ether to US dollars and separate the ETH price from the gas you pay to move it. Includes a note on proof-of-stake issuance.',
    h1: 'Ether to US Dollar: the coin price is not the transaction cost',
    intro: `1 ETH currently prints near ${fmt(rate)} USD. Gas, priced in gwei, is a second number. Mixing the two is the usual reason an ETH/USD calculator looks “wrong” next to a wallet.`,
    aboutTitle: 'What moves the ETH/USD quote, and what does not',
    guide: { href: '/guides/understanding-ethereum-gas-fees', label: 'How Ethereum gas is priced in gwei' },
    sections: [
      {
        heading: 'Price of the asset versus price of a transaction',
        paragraphs: [
          'Ether is the asset you hold. Gas is the fee the network charges to write a transaction, and it is denominated in gwei (one gwei is 0.000000001 ETH). A busy block can make a token swap expensive even when the ETH/USD chart is flat.',
          'CoinRates shows the asset quote here. The gas widget on the homepage is a separate feed. Do not subtract gas from this ETH/USD rate unless you are costing a specific transaction.',
        ],
      },
      {
        heading: 'Issuance after the merge',
        paragraphs: [
          'Since the 2022 merge, Ethereum no longer pays miners. Validators stake 32 ETH and the protocol issues new ether to them. EIP-1559 burns a base fee on each transaction, so net supply can rise or fall depending on how full blocks are.',
          `That supply mechanic does not change today’s conversion. ${amt(fmt, rate, 2)} USD is simply two ether at the current spot print (0.1 ETH is ${amt(fmt, rate, 0.1)} USD, 0.5 ETH is ${amt(fmt, rate, 0.5)} USD, and 10 ETH is ${amt(fmt, rate, 10)} USD). Staking rewards and burn are not baked into the calculator.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Should I subtract gas from an ETH to USD result?',
        a: 'Only if you are about to send a transaction. The rate itself is the market price of one ether, not the cost of moving it.',
      },
      {
        q: 'Is this using WETH or native ETH?',
        a: 'The feed is the ETHUSDT spot market. Wrapped ether is a tokenized claim on ETH and trades at almost the same price, but it is a different asset in a wallet.',
      },
      {
        q: 'Why do Coinbase and this page disagree by a few dollars?',
        a: 'Each venue has its own order book. A retail app also adds a spread. This page publishes the public mid quote without a commission.',
      },
    ],
  }),

  'SOL-USD': (rate, fmt) => page({
    title: 'SOL to USD: Solana Quote and 40 SOL Check',
    description: 'Live Solana to US dollar conversion, including a 40 SOL worked example and how SOL fees differ from the token price.',
    h1: 'Solana to US Dollar, including a 40 SOL worked check',
    intro: `1 SOL is about ${fmt(rate)} USD. Solana fees are paid in SOL and are usually a fraction of a cent, so they barely change a large conversion and matter more on tiny ones.`,
    aboutTitle: 'Reading SOL/USD when the network and the token move separately',
    guide: { href: '/guides/crypto-transaction-fees-and-spreads', label: 'Network fees versus the spread on a conversion' },
    sections: [
      {
        heading: 'A size people actually search',
        paragraphs: [
          `Forty SOL is a common holding size in search logs. At this quote that stack is about ${amt(fmt, rate, 40)} USD, while 100 SOL is about ${amt(fmt, rate, 100)} USD. Smaller amounts are also easy to check: 0.5 SOL is ${amt(fmt, rate, 0.5)} USD, 0.1 SOL is ${amt(fmt, rate, 0.1)} USD, and 0.02 SOL is ${amt(fmt, rate, 0.02)} USD. Neither figure includes a trading fee.`,
          'Solana’s design combines proof of stake with proof of history, a clock that orders transactions before consensus. That architecture is why confirmation is usually sub-second. It does not make the dollar price more stable.',
        ],
      },
      {
        heading: 'Where the SOL/USD print comes from',
        paragraphs: [
          'Most SOL/USD volume sits on centralized books. On-chain swaps on Raydium or Orca can print a different price for a few seconds when a large pool is thin. This calculator follows the centralized SOLUSDT book, not an AMM quote.',
          'If you are sizing a swap inside a Solana wallet, compare this number with the wallet’s price impact. The wallet price includes pool slippage. Ours does not.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much is 40 SOL in dollars right now?',
        a: `About ${amt(fmt, rate, 40)} USD at the public spot quote, before any trading fee or price impact.`,
      },
      {
        q: 'Does a Solana outage change this calculator?',
        a: 'The dollar quote can keep updating from exchanges even if block production stalls. You still could not move the coins on-chain until the cluster resumed.',
      },
      {
        q: 'Are priority fees included?',
        a: 'No. Priority fees are an extra tip in lamports. One SOL is 1,000,000,000 lamports. The tip is not part of the SOL/USD price.',
      },
    ],
  }),

  'BNB-USD': (rate, fmt) => page({
    title: 'BNB to USD: Chain Gas Token, Not a Dollar Peg',
    description: 'Convert BNB to US dollars and see why BNB Chain gas, exchange fee discounts, and the token price are three different things.',
    h1: 'BNB to US Dollar: gas token, fee discount, and spot price',
    intro: `1 BNB is quoted near ${fmt(rate)} USD. BNB is the gas asset on BNB Smart Chain and a fee-discount token on Binance. Neither role fixes its dollar price.`,
    aboutTitle: 'Do not treat BNB/USD like a stablecoin conversion',
    guide: { href: '/guides/cex-vs-dex-exchange-comparison', label: 'Centralized books versus on-chain swaps' },
    sections: [
      {
        heading: 'Three jobs, one ticker',
        paragraphs: [
          'On BNB Smart Chain, every transfer and contract call pays gas in BNB, the way Ethereum pays gas in ETH. A wallet that looks “out of BNB” can hold plenty of other tokens and still be unable to send them.',
          'On the Binance exchange, holding BNB can reduce spot trading fees. That discount is a billing rule on one company. It is not a property of the BNB/USD market, and it does not apply when you only use this calculator.',
        ],
      },
      {
        heading: 'What this conversion ignores',
        paragraphs: [
          `A round 2 BNB position is about ${amt(fmt, rate, 2)} USD at the mid quote. Selling it on an exchange realizes a gain or loss in the currency you cash out to, and the chain gas to move BNB first is an extra few cents, not a percentage of the price.`,
          'BNB is not pegged. A “BNB to USD” search sometimes gets mixed up with BUSD or other dollar tokens that used to share branding. Those are different assets. This page converts the BNB coin only.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is BNB the same as BUSD or a dollar stablecoin?',
        a: 'No. BNB floats. Dollar-pegged tokens are separate contracts. Check the ticker in your wallet before you rely on a conversion.',
      },
      {
        q: 'Why would I need BNB if I only hold other tokens?',
        a: 'On BNB Smart Chain, gas is paid in BNB. You need a small balance to move USDT or any other BEP-20 token.',
      },
      {
        q: 'Does the Binance fee discount change this quote?',
        a: 'No. The discount changes the commission on a Binance order. This page shows the spot price with no commission applied.',
      },
    ],
  }),

  'XRP-USD': (rate, fmt) => page({
    title: 'XRP to USD: Ledger Balance, Not a Mined Coin',
    description: 'Convert XRP to US dollars. Explains the XRP Ledger reserve, fast settlement, and why XRP is not priced like a proof-of-work coin.',
    h1: 'XRP to US Dollar on the XRP Ledger',
    intro: `1 XRP is about ${fmt(rate)} USD. XRP is the native balance on the XRP Ledger. It is not mined, and a wallet must keep a small base reserve that cannot be spent.`,
    aboutTitle: 'What an XRP/USD calculator does not tell you about the ledger',
    guide: { href: '/guides/fiat-to-crypto-conversion-guide', label: 'Cashing crypto out to a bank account' },
    sections: [
      {
        heading: 'Reserve versus spendable balance',
        paragraphs: [
          'The XRP Ledger requires an account to hold a base reserve (10 XRP has been the long-standing figure, and validators can vote to change it). That reserve is not a fee. It unlocks only if the reserve rule itself is lowered. A conversion of “all my XRP” should leave the reserve out.',
          'Ledger settlement is typically a few seconds, with a tiny fee measured in drops. One XRP is 1,000,000 drops. The fee destroys a little XRP. It is not paid to a miner.',
        ],
      },
      {
        heading: 'The dollar quote',
        paragraphs: [
          `At this print, 1,000 XRP is about ${amt(fmt, rate, 1000)} USD and 500 XRP is about ${amt(fmt, rate, 500)} USD. Payment-company headlines move this pair faster than ledger throughput does.`,
          'XRP/USD on an exchange is an order book. On-ledger, XRP can also trade against issued currencies inside the decentralized exchange. Those are different markets. This page follows the exchange spot book.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I convert my entire XRP balance to dollars?',
        a: 'You can price it here. On the ledger you cannot send the base reserve. A wallet total and a spendable total are not the same number.',
      },
      {
        q: 'Is XRP mined?',
        a: 'No. The supply was created when the ledger started. Transaction fees are burned rather than paid to miners.',
      },
      {
        q: 'Why is the XRP price so much lower than bitcoin per coin?',
        a: 'Per-coin price is not market size. XRP has a much larger unit count. Compare network value, not the price of one unit.',
      },
    ],
  }),

  'DOGE-USD': (rate, fmt) => page({
    title: 'DOGE to USD: Dogecoin Supply and $100 Check',
    description: 'Convert Dogecoin to US dollars. Covers the fixed block reward, why DOGE has no supply cap, and what $100 buys.',
    h1: 'Dogecoin to US Dollar, with the inflation still running',
    intro: `1 DOGE is about ${fmt(rate)} USD. Dogecoin uses Scrypt proof of work, one-minute blocks, and a fixed reward of 10,000 DOGE per block. There is no maximum supply.`,
    aboutTitle: 'Pricing DOGE in dollars when new coins never stop',
    guide: { href: '/guides/crypto-market-cap-vs-volume', label: 'Why unit price is a poor way to compare coins' },
    sections: [
      {
        heading: 'Issuance is the part calculators skip',
        paragraphs: [
          'Bitcoin’s new supply shrinks on a schedule. Dogecoin’s does not. About 10,000 new DOGE are issued every minute, which is roughly 5 billion DOGE a year. The dollar price can rise only if demand outruns that ongoing issuance.',
          'That does not make the quote on this page “wrong.” It means a DOGE/USD rate is a snapshot of demand against a coin that keeps growing. Do not read it as a capped asset the way you would read BTC/USD.',
        ],
      },
      {
        heading: 'Round dollar amounts',
        paragraphs: [
          `Because one coin is a fraction of a dollar, people search the other direction. At this quote, 100 USD buys about ${fmt(100 / rate)} DOGE and 500 USD buys about ${fmt(500 / rate)} DOGE, before fees.`,
          'Tips and transfers are the common use. A one-minute target block time makes a DOGE payment feel closer to a message than to a bitcoin settlement. The exchange rate still moves with the broader market.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How many DOGE is $100?',
        a: `About ${fmt(100 / rate)} DOGE at the current public quote, before exchange fees.`,
      },
      {
        q: 'Will Dogecoin reach a fixed supply?',
        a: 'Not under the current rules. The block reward stays at 10,000 DOGE. A code change would be required to cap it.',
      },
      {
        q: 'Is the DOGE/USD price the same on every app?',
        a: 'No. Apps add a spread. This page shows the exchange mid quote and does not take a cut.',
      },
    ],
  }),

  'ADA-USD': (rate, fmt) => page({
    title: 'ADA to USD: Cardano Stake versus Spendable ADA',
    description: 'Convert Cardano ADA to US dollars. Explains the eUTXO model, staking from a wallet, and why staked ADA is not locked the way Ethereum validators are.',
    h1: 'Cardano ADA to US Dollar, including staked coins',
    intro: `1 ADA is about ${fmt(rate)} USD. On Cardano you can delegate ADA to a stake pool and still spend it. The dollar value of a staked balance is the same ADA/USD rate. Delegation does not create a second price.`,
    aboutTitle: 'Cardano’s accounting is why wallet totals look odd',
    guide: { href: '/guides/crypto-market-cap-vs-volume', label: 'Market value versus the 24-hour volume of a coin' },
    sections: [
      {
        heading: 'eUTXO, not an account balance',
        paragraphs: [
          'Cardano uses an extended UTXO ledger, closer to bitcoin’s model than to Ethereum’s accounts. Your wallet total is the sum of unspent outputs. A stake key is registered on top of those outputs. Rewards land in a separate rewards address and have to be withdrawn before they are spendable outputs.',
          'So a portfolio screen can show “staked,” “rewards,” and “available” as three lines that all convert at this same ADA/USD rate. Do not apply a discount to staked ADA on Cardano. It is not locked in a 32-coin validator.',
        ],
      },
      {
        heading: 'Epochs and the quote',
        paragraphs: [
          'Stake changes take effect on epoch boundaries. An epoch is five days. The exchange price does not wait for the epoch. ADA/USD moves continuously on order books while your delegation snapshot is periodic.',
          `At this print, 1,000 ADA is about ${amt(fmt, rate, 1000)} USD. Staking yield, if any, is extra ADA credited later. It is not included in that product.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I unstake ADA before I convert the value to dollars?',
        a: 'You do not need to undelegate just to know the dollar value. You do need spendable ADA in a wallet or on an exchange before you can sell.',
      },
      {
        q: 'Are staking rewards in this ADA/USD number?',
        a: 'No. Rewards are additional ADA. Convert them at the same rate after they appear in the rewards address.',
      },
      {
        q: 'Why is Cardano’s fee a fixed formula?',
        a: 'The protocol uses a published min-fee formula in ADA, not an open gas auction. The fee is small relative to the coin price and is not part of this quote.',
      },
    ],
  }),

  'AVAX-USD': (rate, fmt) => page({
    title: 'AVAX to USD: C-Chain Price versus Subnet Gas',
    description: 'Convert Avalanche AVAX to US dollars. Separates the C-Chain spot price from subnet gas and validator stake.',
    h1: 'Avalanche AVAX to US Dollar on the C-Chain',
    intro: `1 AVAX is about ${fmt(rate)} USD. The liquid market people mean by “AVAX price” is the C-Chain, which runs Ethereum-style contracts. Subnets can charge gas in other tokens. That does not create a second AVAX/USD rate.`,
    aboutTitle: 'Which Avalanche balance this calculator is pricing',
    guide: { href: '/guides/cex-vs-dex-exchange-comparison', label: 'When an on-chain swap price diverges from the spot book' },
    sections: [
      {
        heading: 'C-Chain, P-Chain, X-Chain',
        paragraphs: [
          'Avalanche split work across chains. The C-Chain is where USDT, lending, and DEX trades happen, and it is the chain exchanges list as AVAX. The P-Chain is where validators post the 2,000 AVAX stake. The X-Chain is an older asset chain. Moving AVAX between them is an export/import, not a sale.',
          'A dollar conversion should use one price for all three, because they are the same asset. What changes is whether the coins are staked, bridging, or free on the C-Chain. Staked AVAX cannot be sold until the staking period ends.',
        ],
      },
      {
        heading: 'Worked sizes',
        paragraphs: [
          `Five AVAX is about ${amt(fmt, rate, 5)} USD and 50 AVAX is about ${amt(fmt, rate, 50)} USD at the mid quote. A validator stake of 2,000 AVAX is a much larger ticket, about ${amt(fmt, rate, 2000)} USD, and it is not the amount most visitors are converting.`,
          'C-Chain gas is paid in AVAX and is usually small. If a subnet bills you in its own gas token, you still value the AVAX itself with this rate.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is staked AVAX worth less per coin?',
        a: 'The coin price is the same. The stake is just unavailable until the staking period ends, so you cannot sell it at this quote until it unlocks.',
      },
      {
        q: 'Does this page price subnet tokens?',
        a: 'No. It prices AVAX only. A subnet token has its own market.',
      },
      {
        q: 'Why did my wallet AVAX balance change after a C-Chain to P-Chain transfer?',
        a: 'The coins moved chains inside Avalanche. That transfer is not a conversion to dollars and should not change the AVAX/USD rate you use.',
      },
    ],
  }),

  'SHIB-USD': (rate, fmt) => page({
    title: 'SHIB to USD: Unit Bias and a Million-Coin Check',
    description: 'Convert Shiba Inu to US dollars without losing zeros. Shows 1,000,000 SHIB in dollars and why the per-coin price looks tiny.',
    h1: 'Shiba Inu to US Dollar without dropping zeros',
    intro: `1 SHIB is about ${fmt(rate)} USD. The useful question is almost never the price of one coin. SHIB’s supply runs into the hundreds of trillions, so wallets and searchers work in millions of coins.`,
    aboutTitle: 'Quote SHIB in stacks, not in single coins',
    guide: { href: '/guides/crypto-market-cap-vs-volume', label: 'Unit price versus the value of the whole supply' },
    sections: [
      {
        heading: 'The zero problem',
        paragraphs: [
          'SHIB is an ERC-20 on Ethereum. One coin trading at a tiny fraction of a cent is a display choice that followed a very large supply, not a sign that the network “costs less” than bitcoin. Compare a position in dollars, not the number of decimal places.',
          `At this quote, 1,000,000 SHIB is about ${amt(fmt, rate, 1_000_000)} USD and 10,000,000 SHIB is about ${amt(fmt, rate, 10_000_000)} USD. If a website shows 0.00, it has rounded the per-coin price away. Switch to a millions row before you decide the holding is worthless.`,
        ],
      },
      {
        heading: 'Burns do not change the calculator',
        paragraphs: [
          'Transfers of SHIB can send a slice to a burn address. That reduces supply over time. It does not put a burn discount into today’s SHIB/USD quote. The quote is whatever buyers and sellers last agreed on the book.',
          'Gas to move SHIB is paid in ETH, not in SHIB. A wallet with SHIB and no ether cannot send the tokens, even when this page shows a healthy dollar value.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much is 1 million SHIB in USD?',
        a: `About ${amt(fmt, rate, 1_000_000)} USD at the current spot quote, before fees and before Ethereum gas.`,
      },
      {
        q: 'Why does my exchange show more decimals than this page?',
        a: 'Both can be the same price. Formatting differs once the number is smaller than a hundredth of a cent. Compare the value of a million coins, not the rounded unit price.',
      },
      {
        q: 'Is SHIB a dollar coin because the price looks like zero?',
        a: 'No. A very small unit price is not a peg. SHIB floats, and a large bag can still be worth a meaningful dollar amount.',
      },
    ],
  }),

  'PEPE-USD': (rate, fmt) => page({
    title: 'PEPE to USD: Meme Coin Liquidity Check',
    description: 'Convert Pepe to US dollars and see why a meme-coin quote can differ from the price you get on a large swap.',
    h1: 'Pepe to US Dollar: a quote is not a guaranteed fill',
    intro: `1 PEPE is about ${fmt(rate)} USD on the public spot book. PEPE is an Ethereum meme token with a very large supply. The printed price assumes a small trade.`,
    aboutTitle: 'Where a PEPE/USD calculator overstates what you can sell',
    guide: { href: '/guides/crypto-transaction-fees-and-spreads', label: 'How spreads and price impact change a payout' },
    sections: [
      {
        heading: 'Displayed price versus size',
        paragraphs: [
          'Order books for meme tokens are often deep at the touch and thin behind it. A calculator multiplies your bag by the last price. A market sell walks the book, so the average price can be worse than the last price once the order is larger than the visible size.',
          `As a reference only, 10,000,000 PEPE is about ${amt(fmt, rate, 10_000_000)} USD at the last print. Treat that as a ceiling, not a wire amount, until you see the exchange’s estimated proceeds.`,
        ],
      },
      {
        heading: 'Contract checks',
        paragraphs: [
          'Several tokens have used the PEPE name. The liquid market is the Ethereum ERC-20 that major exchanges list. A same-name token on another chain can show a different dollar figure or none at all. Match the contract, not the frog logo.',
          'Transfer tax tokens take a cut on every move. If a PEPE-named contract does that, your received amount will be lower than this page. The listed PEPE market this feed follows is the exchange spot market, which does not apply an on-transfer tax at the quote.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Will I receive this exact dollar amount if I sell PEPE?',
        a: 'Only for a small trade near the last price. Larger sales move the price. The exchange preview, not this multiply, is the figure that includes slippage.',
      },
      {
        q: 'Which PEPE is this?',
        a: 'The PEPEUSDT pair on the public Binance book, which tracks the major Ethereum PEPE market. It is not every token that copied the name.',
      },
      {
        q: 'Why is one PEPE worth a tiny fraction of a cent?',
        a: 'The supply is enormous, so the project chose a tiny unit. Convert millions of coins at a time or the dollar figure rounds to nothing.',
      },
    ],
  }),

  'SUI-USD': (rate, fmt) => page({
    title: 'SUI to USD: Object Model and the Spot Quote',
    description: 'Convert Sui to US dollars. Explains Sui’s object-based ledger, why gas is paid in SUI, and how that differs from the token price.',
    h1: 'Sui to US Dollar on an object-based ledger',
    intro: `1 SUI is about ${fmt(rate)} USD. Sui accounts hold objects, not a single balance number, and gas for those object updates is paid in SUI. The gas and the investment price are different measurements.`,
    aboutTitle: 'What the SUI/USD rate is, and is not, measuring',
    guide: { href: '/guides/how-crypto-exchange-rates-work', label: 'How order books set a live coin price' },
    sections: [
      {
        heading: 'Move objects versus an ETH-style account',
        paragraphs: [
          'Sui is built around the Move language. Coins, NFTs, and positions are objects with owners. A transaction mutates or transfers objects. You still add them up to know “how much SUI” you have, and that sum converts at the single SUI/USD rate on this page.',
          'Sponsored transactions can let an app pay gas for you. If a sponsor pays, you might move SUI without holding extra SUI for fees. The dollar value of the coins you hold does not change because someone else paid the gas.',
        ],
      },
      {
        heading: 'Unlocks and the quote',
        paragraphs: [
          'Early SUI distributions used vesting. Locked SUI is the same asset, so it marks at this same dollar rate, but it cannot be sold until it unlocks. A portfolio that marks locked coins at the spot price is describing value, not cash you can withdraw today.',
          `Ten SUI is about ${amt(fmt, rate, 10)} USD and 100 SUI is about ${amt(fmt, rate, 100)} USD at the mid quote. Vesting does not apply a different exchange rate. It applies a different availability date.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Does locked SUI use a different dollar price?',
        a: 'No. It uses this price for valuation. You just cannot sell the locked portion until the unlock.',
      },
      {
        q: 'Is SUI an Ethereum token?',
        a: 'No. Sui is its own network. Bridged representations on other chains can trade at a small premium or discount to this native quote.',
      },
      {
        q: 'What pays for Sui transactions?',
        a: 'Gas is denominated in SUI, unless an app sponsors the transaction and pays that gas for you.',
      },
    ],
  }),

  'LINK-USD': (rate, fmt) => page({
    title: 'LINK to USD: Oracle Token, Not Gas',
    description: 'Convert Chainlink LINK to US dollars. Explains what node operators are paid for and why LINK is not the gas token of Ethereum.',
    h1: 'Chainlink LINK to US Dollar',
    intro: `1 LINK is about ${fmt(rate)} USD. LINK pays Chainlink oracle nodes. It does not pay Ethereum gas. You can hold a large LINK position and still be unable to send it if the wallet has no ETH.`,
    aboutTitle: 'The service LINK is pricing, separate from the coin quote',
    guide: { href: '/guides/how-crypto-exchange-rates-work', label: 'Why two venues print two prices for one token' },
    sections: [
      {
        heading: 'What the token is for',
        paragraphs: [
          'Chainlink nodes write data, such as asset prices, into contracts that cannot fetch the web themselves. Node operators post LINK as stake and are paid in LINK for jobs. That utility explains demand. It does not set a formula that turns one LINK into a fixed number of dollars.',
          'The LINK/USD chart is still an order book of buyers and sellers. A day when many price feeds update is not automatically a day when LINK’s dollar price rises.',
        ],
      },
      {
        heading: 'ERC-20 practicalities',
        paragraphs: [
          `LINK on Ethereum is an ERC-20. At this quote, 50 LINK is about ${amt(fmt, rate, 50)} USD and 10 LINK is about ${amt(fmt, rate, 10)} USD. Sending it costs ETH gas, which you should price with the ETH/USD page, not by shaving this LINK quote.`,
          'Wrapped or bridged LINK on other networks can diverge when a bridge is slow or capped. This calculator follows the exchange LINKUSDT market, which tracks the primary Ethereum token.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does Chainlink’s ETH/USD feed match this page?',
        a: 'Not exactly. Chainlink publishes a decentralized ETH/USD (and other) reference for contracts. This page is a single-venue spot print for the LINK token itself, and a separate print for other coins.',
      },
      {
        q: 'Can I pay Ethereum gas with LINK?',
        a: 'No. Gas is ETH. LINK is the asset you are pricing, not the fuel.',
      },
      {
        q: 'Is staked LINK worth a different dollar amount?',
        a: 'The coin price is this quote. Staking changes whether you can transfer it, and it may add rewards later in LINK.',
      },
    ],
  }),

  'LTC-USD': (rate, fmt) => page({
    title: 'LTC to USD: Litecoin Blocks and the Dollar Quote',
    description: 'Convert Litecoin to US dollars. Covers the 2.5-minute blocks, 84 million cap, and why LTC often moves with bitcoin.',
    h1: 'Litecoin to US Dollar',
    intro: `1 LTC is about ${fmt(rate)} USD. Litecoin is Scrypt proof of work with a 2.5-minute target block and an 84 million coin cap, four times bitcoin’s block speed and four times its supply cap.`,
    aboutTitle: 'LTC/USD usually follows bitcoin, on a faster chain',
    guide: { href: '/guides/fiat-to-crypto-conversion-guide', label: 'How a coin sale becomes a bank deposit' },
    sections: [
      {
        heading: 'Why the design looks like bitcoin on a shorter clock',
        paragraphs: [
          'Litecoin copied bitcoin’s halving structure and changed the parameters. Blocks target 2.5 minutes instead of 10. The issuance cap is 84 million instead of 21 million. Halvings land on a similar calendar because the faster blocks were offset by a larger starting reward.',
          'That kinship is why LTC/USD and BTC/USD often move the same direction on the same day. They are still separate order books. Litecoin can lag or lead for a few hours when its own book is thin.',
        ],
      },
      {
        heading: 'Amounts',
        paragraphs: [
          `A single LTC is the unit most people convert. Five LTC is about ${amt(fmt, rate, 5)} USD and 20 LTC is about ${amt(fmt, rate, 20)} USD at this mid quote. Miner fees are typically a few cents and are not subtracted here.`,
          'Some payment processors still quote LTC because the confirmation target is shorter than bitcoin’s. Faster confirmation does not mean the dollar price is more stable.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Litecoin’s price just bitcoin divided by four?',
        a: 'No. The supply cap is four times larger, but demand is not one-fourth of bitcoin’s. The market sets LTC/USD on its own book.',
      },
      {
        q: 'How many confirmations before an exchange credits LTC?',
        a: 'Each exchange picks its own count. At 2.5 minutes a block, a handful of confirmations is often well under half an hour. That policy is not part of the price.',
      },
      {
        q: 'Does this quote include MWEB or a privacy balance?',
        a: 'The price is per LTC regardless of whether coins sit in a mimblewimble extension block. Exchanges may not accept MWEB coins. Check with the venue before you send them.',
      },
    ],
  }),

  'TRX-USD': (rate, fmt) => page({
    title: 'TRX to USD: Energy, Bandwidth, and Tether’s Rail',
    description: 'Convert TRON TRX to US dollars. Explains energy and bandwidth, and why so much USDT moves on TRON without changing the TRX price one-for-one.',
    h1: 'TRON TRX to US Dollar',
    intro: `1 TRX is about ${fmt(rate)} USD. On TRON, ordinary transfers spend bandwidth and smart-contract calls spend energy. Both resources are priced in TRX if you do not already hold them. The TRX/USD rate is the coin price, not the fee schedule.`,
    aboutTitle: 'TRX is the fuel behind a large slice of dollar-token transfers',
    guide: { href: '/guides/understanding-stablecoins-pegs', label: 'How USDT stays near one dollar on TRON' },
    sections: [
      {
        heading: 'Energy and bandwidth are not the coin price',
        paragraphs: [
          'Staking TRX grants bandwidth and energy. A wallet that has staked enough can send TRC-20 USDT without paying TRX per transfer. A wallet that has not will burn a small amount of TRX instead. Either way, the market price of one TRX is the number on this page.',
          'Most “TRON dollars” people move are USDT (TRC-20), not TRX. A million dollars of USDT changing hands raises fee demand for energy. It does not mean TRX itself is a dollar token.',
        ],
      },
      {
        heading: 'Sizing a TRX balance',
        paragraphs: [
          `People often keep TRX only as fuel. At this quote, 100 TRX is about ${amt(fmt, rate, 100)} USD and 1,000 TRX is about ${amt(fmt, rate, 1000)} USD. That fuel balance should be converted at this rate. The USDT sitting next to it should be converted at about one dollar each, on the stablecoin’s own page if you need a peg check.`,
          'TRON resource prices are set by the protocol and can be changed by governance. When energy gets more expensive in TRX terms, the dollar cost of a USDT send is energy-in-TRX times this TRX/USD rate.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is TRX the same as USDT on TRON?',
        a: 'No. TRX is the network coin. USDT TRC-20 is a dollar token that rides on TRON. They have different prices.',
      },
      {
        q: 'Why was TRX burned when I sent USDT?',
        a: 'The wallet did not have enough staked energy or bandwidth, so the protocol burned TRX to cover the contract call.',
      },
      {
        q: 'Does this page price TRC-20 tokens other than the gas?',
        a: 'It prices TRX only. Each TRC-20 has its own market.',
      },
    ],
  }),

  'BTC-EUR': (rate, fmt) => page({
    title: 'BTC to EUR: Bitcoin in Euros, SEPA Not Included',
    description: 'Convert Bitcoin to euros using the spot BTC price and the dollar-euro rate. SEPA fees and spreads are not included.',
    h1: 'Bitcoin to euro: spot value before a SEPA withdrawal',
    intro: `1 BTC is about ${fmt(rate)} EUR. That crosses the BTCUSDT print with a public USD/EUR rate. A European exchange will show a different euro figure once its own book and fees apply.`,
    aboutTitle: 'Euro bitcoin prices are a cross rate unless you trade a BTC/EUR book',
    guide: { href: '/guides/fiat-to-crypto-conversion-guide', label: 'Moving from bitcoin to a bank payment' },
    sections: [
      {
        heading: 'Two markets stuck together',
        paragraphs: [
          'A true BTC/EUR book exists on several European venues. This page does not read those books. It takes bitcoin’s dollar price and the euro’s dollar price and divides. When USD/EUR jumps during European hours and the bitcoin book is quiet, this euro figure moves even if bitcoin’s dollar price does not.',
          'That is still the right reference for “what is 1 BTC worth in euros right now” at mid-market. It is the wrong reference for the euro amount a broker will wire you.',
        ],
      },
      {
        heading: 'What SEPA changes',
        paragraphs: [
          `A 0.05 BTC sale is about ${amt(fmt, rate, 0.05)} EUR before costs. SEPA withdrawals are often free or a flat euro fee. The expensive part is usually the spread inside the app, not the bank transfer.`,
          'MiCA regulates many euro stablecoin issuers and crypto service providers. It does not freeze the BTC/EUR rate, and it does not make this calculator a licensed trading venue. CoinRates does not custody coins or send SEPA payments.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does a euro exchange not match this BTC/EUR number?',
        a: 'They are showing their own order book plus a fee. This page is a cross of the dollar bitcoin price and the dollar euro price, with no fee.',
      },
      {
        q: 'Does the quote update when the ECB publishes a rate?',
        a: 'No. Foreign-exchange mid rates move all day. An official ECB fixing is a once-a-day reference and will differ.',
      },
      {
        q: 'Is a euro stablecoin the same as this conversion?',
        a: 'No. Selling bitcoin for EURC or another euro token is a crypto trade. This page only prices bitcoin in euros.',
      },
    ],
  }),

  'ETH-EUR': (rate, fmt) => page({
    title: 'ETH to EUR: Ether Priced in Euros',
    description: 'Convert Ethereum to euros. Shows the cross rate from ETH/USD and EUR/USD, and keeps gas out of the euro price.',
    h1: 'Ether to euro, gas excluded',
    intro: `1 ETH is about ${fmt(rate)} EUR via the dollar cross. European brokers that run an ETH/EUR book can differ by a euro or two. Gas is still paid in ETH, then converted if you want a euro cost.`,
    aboutTitle: 'Pricing ether in euros without folding in the network fee',
    guide: { href: '/guides/understanding-ethereum-gas-fees', label: 'Turn a gwei gas price into a currency amount' },
    sections: [
      {
        heading: 'Cross rate, not a Paris or Frankfurt order book',
        paragraphs: [
          'This ETH/EUR number is ETH in dollars divided by the euro in dollars. It is a fair mid-market reference. It will not equal a bank’s card rate, and it will not equal an exchange that widens the pair because EUR deposits are slower than USDT deposits.',
          'If you actually trade ETH/EUR, your fill is that venue’s bid or ask. Use this page to see whether their quote is far from the cross. A gap of more than the usual spread is the broker’s margin.',
        ],
      },
      {
        heading: 'Gas in euro terms',
        paragraphs: [
          `Two ether are about ${amt(fmt, rate, 2)} EUR at the asset price. A standard Ethereum transfer might cost a few euros of ETH on a calm day and much more when base fee spikes. Add that euro gas estimate on top. Do not expect it to be inside the ETH/EUR rate.`,
          'Staking ether does not create a euro price. Staked or liquid-staking tokens can trade at a discount or premium to ETH. This page prices ETH itself, not stETH or any receipt token.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I put gas into euros?',
        a: 'Take the ETH spent on gas and multiply by this ETH/EUR rate. The rate page alone does not know your gas limit.',
      },
      {
        q: 'Will my euro neobank match this figure?',
        a: 'Card conversions add a retail FX margin. This page does not. Expect the bank to show you less euro per ETH.',
      },
      {
        q: 'Does MiCA set the ETH/EUR price?',
        a: 'No. MiCA sets rules for service providers and some stablecoins. The ether price is a market.',
      },
    ],
  }),

  'SOL-EUR': (rate, fmt) => page({
    title: 'SOL to EUR: Solana in Euros',
    description: 'Convert Solana to euros with a dollar cross rate. Notes the gap versus a European SOL/EUR order book.',
    h1: 'Solana to euro via the dollar cross',
    intro: `1 SOL is about ${fmt(rate)} EUR. Euro books for Solana are thinner than SOL/USDT, so a European app often synthesizes SOL/EUR the same way this page does, then adds a spread.`,
    aboutTitle: 'Thin euro books are why SOL/EUR apps disagree',
    guide: { href: '/guides/crypto-transaction-fees-and-spreads', label: 'What a spread costs on a fiat cash-out' },
    sections: [
      {
        heading: 'Liquidity sits in dollars and USDT',
        paragraphs: [
          'Solana’s deep pairs are SOL/USDT and SOL/USD. A direct SOL/EUR market, where it exists, is usually a smaller book that market makers hedge back into dollars. When that hedge is slow, the euro price on a local app can sit away from the cross you see here.',
          'Use the gap as a cost check. If an app’s SOL/EUR is persistently worse than this cross by more than a percent, you are paying the app, not “the market.”',
        ],
      },
      {
        heading: 'A euro stack',
        paragraphs: [
          `Forty SOL, the size often searched in dollars, is about ${amt(fmt, rate, 40)} EUR here. Ten SOL is about ${amt(fmt, rate, 10)} EUR. Solana network fees are negligible in euro terms next to either number.`,
          'This site does not on-ramp euros and does not speak to your bank. It only publishes the cross so you can compare.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is there a true SOL/EUR market?',
        a: 'On some exchanges, yes, and it is usually thinner than SOL/USDT. This page uses the dollar cross so it stays close to the deep book.',
      },
      {
        q: 'Why did SOL/EUR move while Solana news was quiet?',
        a: 'The euro moved against the dollar. A cross rate picks up FX even when the coin’s dollar price is flat.',
      },
      {
        q: 'Are staking rewards in this euro figure?',
        a: 'No. Native SOL staking pays extra SOL. Convert those rewards at this same rate after they arrive.',
      },
    ],
  }),

  'BTC-GBP': (rate, fmt) => page({
    title: 'BTC to GBP: Bitcoin in Pounds Sterling',
    description: 'Convert Bitcoin to British pounds using the spot dollar price and GBP. Bank Faster Payments fees are not included.',
    h1: 'Bitcoin to pounds sterling',
    intro: `1 BTC is about ${fmt(rate)} GBP. The pound market and the bitcoin market are separate. This page crosses them. A UK broker’s BTC/GBP screen includes their spread.`,
    aboutTitle: 'Pounds, Faster Payments, and the bitcoin price',
    guide: { href: '/guides/fiat-to-crypto-conversion-guide', label: 'From a coin balance to a bank payment' },
    sections: [
      {
        heading: 'What “bitcoin price in pounds” usually means',
        paragraphs: [
          'UK news sites often multiply a dollar bitcoin index by a GBP rate once a day. This page does that multiplication from live inputs, about every 25 seconds, using the public BTCUSDT book and a live dollar cable rate. It is closer to a trading screen than to a newspaper fixing, and it is still not a broker’s bid.',
          'Sterling can move a percent on a Bank of England day while bitcoin’s dollar price is flat. Your BTC/GBP figure will move with cable. That surprise is FX, not a bitcoin crash.',
        ],
      },
      {
        heading: 'Getting pounds out',
        paragraphs: [
          `A 0.02 BTC balance is about ${amt(fmt, rate, 0.02)} GBP before fees. UK exchanges that pay out by Faster Payments can be quick once the sale has settled on their platform. The sale price, not the payment rail, is where the haircut usually sits.`,
          'Financial promotions for crypto in the UK are regulated. This page is a calculator and a description of how the quote is built. It is not an invitation to invest and it does not arrange deals in bitcoin.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does this match the Bank of England’s bitcoin price?',
        a: 'The Bank does not publish a bitcoin price. It publishes sterling rates. We use a market cable rate, not a policy document.',
      },
      {
        q: 'Why is my UK app’s pound price lower?',
        a: 'The app is showing a bid with a spread. This page shows a mid cross with no spread.',
      },
      {
        q: 'Is GBP on this page the same as GBX or pence?',
        a: 'Figures are in pounds, not pence. A quote in pence would be 100 times larger.',
      },
    ],
  }),

  'ETH-GBP': (rate, fmt) => page({
    title: 'ETH to GBP: Ether in Pounds',
    description: 'Convert Ethereum to British pounds. The figure is a dollar cross, not a UK exchange’s ETH/GBP bid, and it excludes gas.',
    h1: 'Ether to pounds, before gas and before the broker spread',
    intro: `1 ETH is about ${fmt(rate)} GBP on the dollar cross. UK apps that list ETH/GBP directly are pricing their own book. Gas is extra and is paid in ether.`,
    aboutTitle: 'A pound price for ether that you can audit',
    guide: { href: '/guides/understanding-ethereum-gas-fees', label: 'Price a gas fee in money you actually spend' },
    sections: [
      {
        heading: 'Audit the cross yourself',
        paragraphs: [
          'Take the ETH/USD quote and divide by how many dollars one pound buys, or multiply by how many pounds one dollar buys, depending on the FX quote convention. The result should land on this page. If a UK platform is far from that result, the difference is their margin or a stale FX rate.',
          'Weekend FX is patchier than weekday cable. Ether trades all weekend. A Sunday ETH/GBP cross leans on a thinner pound market, so small gaps versus Friday’s bank rate are normal.',
        ],
      },
      {
        heading: 'Leave gas out of the headline',
        paragraphs: [
          `One ether and a half is about ${amt(fmt, rate, 1.5)} GBP here. A wallet send might add a pound or two of gas, or much more during a popular mint. Add it after you know the gas, using this same ETH/GBP rate to translate the ether spent on fees.`,
          'This calculator does not know your UK tax position. Disposing of ETH for pounds can be a taxable event. The rate is an input to that calculation, not tax advice.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How is ETH/GBP calculated on CoinRates?',
        a: 'Ether’s dollar spot price, divided by the pound’s dollar price. No UK venue’s spread is included.',
      },
      {
        q: 'Should gas be in this number?',
        a: 'No. Convert the ETH used as gas separately if you want a pound cost for a transaction.',
      },
      {
        q: 'Do pound stablecoins replace this page?',
        a: 'A token that targets one pound is a different asset. This page prices ether in pounds, not a sterling token in pounds.',
      },
    ],
  }),

  'BTC-INR': (rate, fmt) => page({
    title: 'BTC to INR: Bitcoin, Rupees, and the 1% TDS',
    description: 'Convert Bitcoin to Indian rupees at the spot cross. Notes the 1% TDS and 30% gain tax that a rupee sale can trigger. Not tax advice.',
    h1: 'Bitcoin to Indian rupees, before TDS',
    intro: `1 BTC is about ${fmt(rate)} INR at the mid-market cross. A sale on an Indian exchange is a different operation: the screen price includes their spread, and tax rules can withhold 1% under section 194S.`,
    aboutTitle: 'The rupee quote and the tax line are separate',
    guide: { href: '/guides/crypto-tax-guide-conversions', label: 'How conversions are treated for tax' },
    sections: [
      {
        heading: 'What this INR figure contains',
        paragraphs: [
          'CoinRates multiplies bitcoin’s dollar price by a public USD/INR rate. It does not read CoinDCX, WazirX, or any other local book. Local books often trade at a premium or discount to the offshore dollar price because banking rails in and out are limited. That premium is real, and it is not in this number.',
          'Use this page as the offshore reference. Then look at the local premium if you are buying or selling in rupees inside India. The gap between the two is the cost of moving money, not a data error.',
        ],
      },
      {
        heading: 'TDS is not a fee we subtracted',
        paragraphs: [
          'Under India’s virtual digital asset rules, a transfer can attract 1% tax deducted at source (section 194S), and gains are taxed at a flat 30% with no offset for most losses. Those rules change the rupees you keep. They do not change the market rate.',
          `Example, not a filing position: 0.01 BTC is about ${amt(fmt, rate, 0.01)} INR before any spread or withholding. One percent of that notional is the scale of TDS people are asking about. Confirm the current section with a chartered accountant before you rely on it.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'Does this BTC/INR price include 1% TDS?',
        a: 'No. It is the pre-tax market cross. TDS, if it applies to your transfer, comes off the rupees afterward.',
      },
      {
        q: 'Why is an Indian exchange higher than this page?',
        a: 'Onshore books often carry a premium because it is harder to arbitrage against dollar markets. This page is the offshore cross, without that premium.',
      },
      {
        q: 'Is this tax advice?',
        a: 'No. Section 194S and the 30% rate are public rules people ask about. Your liability depends on facts this site does not have.',
      },
    ],
  }),

  'ETH-INR': (rate, fmt) => page({
    title: 'ETH to INR: Ether in Rupees, Tax Separate',
    description: 'Convert Ethereum to Indian rupees at the offshore cross. TDS and the flat gain tax are not subtracted from the rate.',
    h1: 'Ether to Indian rupees',
    intro: `1 ETH is about ${fmt(rate)} INR on the dollar cross. Indian ETH/INR screens can sit at a premium. Gas, TDS, and the 30% gains tax are all outside this rate.`,
    aboutTitle: 'Do not bake Indian crypto tax into the ETH price',
    guide: { href: '/guides/crypto-tax-guide-conversions', label: 'Tax treatment of coin-to-coin and coin-to-rupee trades' },
    sections: [
      {
        heading: 'Premium versus rate',
        paragraphs: [
          'Ether’s deep book is offshore, mostly against USDT. Rupee pairs on FIU-registered platforms reflect how easy it is to fund and withdraw INR. When banking is tight, ETH/INR onshore rises above this cross. When it is loose, the premium shrinks. The calculator cannot see your platform’s banking queue.',
          'Compare both numbers before you sell. Selling onshore at a premium can pay more rupees than the offshore cross, and the tax line still applies to the rupees you actually received.',
        ],
      },
      {
        heading: 'Gas in rupees',
        paragraphs: [
          `Five ETH is about ${amt(fmt, rate, 5)} INR here. A token approval plus a swap might burn a few dollars of ETH. Convert that ETH gas at this same rate if you want a rupee cost. Do not subtract a flat “India fee” from the ether price itself.`,
          'The 1% TDS under section 194S, where it applies, is calculated on the transfer value. It is a withholding, not a change to the ETH/INR quote published here.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Should I use this rate or my Indian app’s rate?',
        a: 'Use this rate as the offshore reference and the app’s rate as the executable rupee price. The difference is the local premium and their spread.',
      },
      {
        q: 'Does staking ETH change the rupee price?',
        a: 'No. Rewards arrive as more ETH, or as a liquid-staking token with its own market. This page prices ETH only.',
      },
      {
        q: 'Is GST included?',
        a: 'No. Some platforms add GST on their service fee. That fee is theirs. It is not in this mid-market cross.',
      },
    ],
  }),

  'SOL-INR': (rate, fmt) => page({
    title: 'SOL to INR: Solana in Rupees',
    description: 'Convert Solana to Indian rupees using the offshore SOL price and USD/INR. Local rupee premiums and TDS are not included.',
    h1: 'Solana to Indian rupees',
    intro: `1 SOL is about ${fmt(rate)} INR at the offshore cross. Rupee markets for Solana are thinner than SOL/USDT, so an Indian app’s price can sit further from this page than BTC/INR does.`,
    aboutTitle: 'A thin rupee pair needs a reference, not a copy of bitcoin’s premium',
    guide: { href: '/guides/crypto-tax-guide-conversions', label: 'What a taxable disposal looks like' },
    sections: [
      {
        heading: 'Why SOL/INR gaps are wider',
        paragraphs: [
          'Market makers hedge Solana in dollars or USDT, then quote rupees. With less SOL/INR volume than bitcoin, the hedge is updated less tightly. A 1–3% gap versus this cross can persist without either price being “broken.”',
          'UPI and bank transfers fund the rupee exchange. They do not settle on Solana. Confusing a UPI top-up with an on-chain SOL transfer is how people expect the wrong clock. This page only does the currency math.',
        ],
      },
      {
        heading: 'Sizes in rupees',
        paragraphs: [
          `Ten SOL is about ${amt(fmt, rate, 10)} INR and 40 SOL is about ${amt(fmt, rate, 40)} INR before any local premium, spread, or withholding. Solana’s own network fee is negligible next to a TDS line, if TDS applies to your venue.`,
          'The same public tax framework people cite for bitcoin (1% TDS under section 194S, flat 30% on gains) is written for virtual digital assets generally, not for bitcoin alone. This is not advice on whether your SOL sale is covered.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why is SOL/INR on my app far from CoinRates?',
        a: 'The app is an onshore book plus a spread. Solana’s rupee book is thin, so the gap versus this offshore cross is often wider than for bitcoin.',
      },
      {
        q: 'Does this include 1% TDS?',
        a: 'No. Withholding, if your transfer is subject to it, is applied by the exchange or the buyer, not by this calculator.',
      },
      {
        q: 'Is a Solana memecoin included in the SOL price?',
        a: 'No. Those tokens have their own prices. This page is only the SOL coin in rupees.',
      },
    ],
  }),

  'BTC-CAD': (rate, fmt) => page({
    title: 'BTC to CAD: Bitcoin in Canadian Dollars',
    description: 'Convert Bitcoin to Canadian dollars. Contrasts the spot cross with a brokerage quote and notes Interac is a withdrawal rail, not a price.',
    h1: 'Bitcoin to Canadian dollars',
    intro: `1 BTC is about ${fmt(rate)} CAD. Canadian spot bitcoin ETFs, brokerage screens, and Interac-funded apps each show a different CAD figure. This one is the mid-market cross with no commission.`,
    aboutTitle: 'CAD bitcoin: ETF, exchange, and the cross rate',
    guide: { href: '/guides/fiat-to-crypto-conversion-guide', label: 'How a sale turns into a bank deposit' },
    sections: [
      {
        heading: 'Three Canadian prices',
        paragraphs: [
          'A Toronto-listed spot bitcoin ETF tracks a benchmark and trades only on market hours, in CAD, with a brokerage commission and a bid-ask on the shares. A Canadian crypto exchange quotes BTC/CAD around the clock and prices in its own spread. This page does neither. It crosses BTCUSDT with USD/CAD.',
          'When USDCAD is volatile, all three move. They should not match to the dollar. If the exchange is more than a small spread away from this cross, you are looking at their margin or at a stale FX rate in their app.',
        ],
      },
      {
        heading: 'Interac is not a rate',
        paragraphs: [
          `Interac e-Transfer is how many Canadians fund an account and withdraw dollars. It does not set BTC/CAD. A 0.1 BTC position is about ${amt(fmt, rate, 0.1)} CAD here, whether or not your bank’s Interac limit would let you withdraw that amount in one day.`,
          'Registered platforms answer to the CSA and FINTRAC. CoinRates is not a dealer, does not open accounts, and does not take Interac payments. The quote is for checking their price, not for placing a trade.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why doesn’t this match my Canadian ETF?',
        a: 'The ETF trades in share units during stock-market hours and can sit at a premium or discount to the coins. This page is the coin cross, all day.',
      },
      {
        q: 'Does Interac change the bitcoin price?',
        a: 'No. It only moves Canadian dollars between banks. The BTC/CAD rate is a market.',
      },
      {
        q: 'Is the quote in CAD or in US dollars labeled with a dollar sign?',
        a: 'The amounts on this page are Canadian dollars. A USD quote is on the BTC to USD page.',
      },
    ],
  }),

  'BTC-AUD': (rate, fmt) => page({
    title: 'BTC to AUD: Bitcoin in Australian Dollars',
    description: 'Convert Bitcoin to Australian dollars with the spot cross. Explains why an AUSTRAC-registered exchange will not match this mid quote.',
    h1: 'Bitcoin to Australian dollars',
    intro: `1 BTC is about ${fmt(rate)} AUD using bitcoin’s dollar price and the AUD/USD rate. Australian exchanges add a spread. This page does not.`,
    aboutTitle: 'The Aussie dollar and the bitcoin book move on different clocks',
    guide: { href: '/guides/how-crypto-exchange-rates-work', label: 'Bid, ask, and the mid price' },
    sections: [
      {
        heading: 'Sydney hours versus a 24-hour coin',
        paragraphs: [
          'AUD liquidity is best in the local business day. Bitcoin trades through the Sydney night. A BTC/AUD cross overnight leans on a quieter currency market, so the Aussie bitcoin price can drift even when US bitcoin desks are the ones moving the coin.',
          'Local exchanges registered with AUSTRAC quote their own BTC/AUD book. Arbitrage against dollar markets keeps them near this cross, but weekend banking gaps let a premium open up. The premium is not an error in the calculator.',
        ],
      },
      {
        heading: 'Checking a round amount',
        paragraphs: [
          `A 0.05 BTC clip is about ${amt(fmt, rate, 0.05)} AUD before fees. Spot bitcoin ETFs listed in Australia, where available, add share-market hours and a brokerage ticket on top of the coin price. Do not expect the ETF last sale to equal this cross after 4 p.m. Sydney time.`,
          'CoinRates does not provide a designated service under Australian AML rules and does not exchange AUD for bitcoin. The page is a reference rate.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why did BTC/AUD move when bitcoin’s USD chart was flat?',
        a: 'The Australian dollar moved. This page is a cross, so AUD/USD is inside the number.',
      },
      {
        q: 'Does AUSTRAC set the rate?',
        a: 'No. AUSTRAC registers exchanges for anti-money-laundering rules. It does not publish a bitcoin price.',
      },
      {
        q: 'Are exchange fees included?',
        a: 'No. Add the venue’s spread and any withdrawal fee after you read this mid quote.',
      },
    ],
  }),

  'ETH-BTC': (rate, fmt) => page({
    title: 'ETH to BTC: The Ether–Bitcoin Ratio',
    description: 'Convert ether to bitcoin. Explains the ETH/BTC ratio traders use as a relative-strength gauge, in BTC and in satoshis.',
    h1: 'Ether to bitcoin: the ratio, not a dollar price',
    intro: `1 ETH is about ${fmt(rate)} BTC, which is about ${Math.round(rate * 1e8).toLocaleString('en-US')} satoshis. ETH/BTC can fall on a day when both coins rise in dollars. The ratio is doing different work than ETH/USD.`,
    aboutTitle: 'How to read ETH/BTC without converting to dollars first',
    guide: { href: '/guides/crypto-market-cap-vs-volume', label: 'Comparing two coins without staring at the unit price' },
    sections: [
      {
        heading: 'A ratio hides the dollar move',
        paragraphs: [
          'If bitcoin rises 5% and ether rises 2% on the same day, both ETH/USD and BTC/USD are green and ETH/BTC is red. People who only watch dollar charts miss that ether lost ground to bitcoin. This pair is the chart that shows it.',
          'The other direction matters for swaps. A trader rotating from bitcoin into ether is buying this pair. The dollar value of the stack can be unchanged while ETH/BTC moves.',
        ],
      },
      {
        heading: 'Sats are the practical unit',
        paragraphs: [
          `Five ETH is about ${fmt(rate * 5)} BTC at this print. Quoting the same ratio in satoshis avoids a string of leading zeros. Wallets that swap ETH to WBTC or to native BTC will not hit this mid ratio exactly. They cross a pool or an order book and pay a fee.`,
          'There is no single “fair” ETH/BTC. The range over recent years has been wide. A calculator that shows today’s ratio is not a forecast that the ratio returns to an old level.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why is ETH/BTC down if my ETH is up in dollars?',
        a: 'Bitcoin rose by more than ether did. The ratio only cares about ether’s price divided by bitcoin’s price.',
      },
      {
        q: 'How many satoshis is 1 ETH?',
        a: `About ${Math.round(rate * 1e8).toLocaleString('en-US')} sats at this quote. One bitcoin is 100,000,000 sats.`,
      },
      {
        q: 'Does this include a wrapping fee into WBTC?',
        a: 'No. Wrapping or swapping charges a fee and can add a small premium or discount versus native BTC.',
      },
    ],
  }),

  'DOGE-USDT': (rate, fmt) => page({
    title: 'DOGE to USDT: Dogecoin against Tether',
    description: 'Convert Dogecoin to Tether. Explains the USDT peg, TRC-20 USDTRX confusion, and why DOGE/USDT is the main Dogecoin book.',
    h1: 'Dogecoin to Tether, the pair most DOGE actually trades',
    intro: `1 DOGE is about ${fmt(rate)} USDT. DOGE/USDT is the main Dogecoin market. USDT is designed to stay near one US dollar, so this quote is usually close to DOGE/USD and is not the same market.`,
    aboutTitle: 'USDT, USD, and the TRON ticker people mix up',
    guide: { href: '/guides/understanding-stablecoins-pegs', label: 'What keeps a dollar token near one dollar' },
    sections: [
      {
        heading: 'Why traders convert into USDT instead of dollars',
        paragraphs: [
          'Selling DOGE for USDT locks a dollar-shaped balance without a bank wire. You can buy back in minutes. Selling for actual USD waits on banking hours and withdrawal limits. The DOGE/USDT price is therefore the one market makers update first.',
          'When USDT trades at 0.998 or 1.002 dollars, DOGE/USDT and DOGE/USD drift apart by that same sliver. A “mismatch” of a few tenths of a percent is the stablecoin, not a broken DOGE feed.',
        ],
      },
      {
        heading: 'USDTRX is not a different coin',
        paragraphs: [
          `On TRON, Tether’s TRC-20 contract is often labeled USDTRX. The token is still USDT. A search for “DOGE to USDTRX” is this pair. One hundred DOGE is about ${amt(fmt, rate, 100)} USDT at the spot print. The TRON network fee for moving the USDT afterward is a separate TRX cost.`,
          'Tether publishes reserve reports. A peg can still wobble under stress. This calculator assumes the live DOGE/USDT book, not a promise that USDT equals one dollar in your bank.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is DOGE/USDT the same as DOGE/USD?',
        a: 'Almost, while USDT is near one dollar. They are different books. In a depeg they separate.',
      },
      {
        q: 'What is USDTRX?',
        a: 'A ticker some wallets use for TRC-20 Tether on TRON. The asset is USDT. The DOGE exchange rate matches DOGE/USDT.',
      },
      {
        q: 'Does this page redeem USDT for dollars?',
        a: 'No. Redemption is between Tether and its customers. This page only multiplies a DOGE amount by the USDT price.',
      },
    ],
  }),

  'DOGE-USDC': (rate, fmt) => page({
    title: 'DOGE to USDC: Dogecoin to Circle’s Dollar',
    description: 'Convert Dogecoin to USDC. Contrasts Circle’s cash-and-Treasury reserves with Tether and explains when DOGE/USDC should match DOGE/USDT.',
    h1: 'Dogecoin to USDC',
    intro: `1 DOGE is about ${fmt(rate)} USDC. USDC is issued by Circle and is aimed at holding one US dollar in cash and short-dated US Treasuries. DOGE/USDC should track DOGE/USDT while both tokens hold their pegs.`,
    aboutTitle: 'Pick USDC when the reserve model is the point, not the DOGE chart',
    guide: { href: '/guides/understanding-stablecoins-pegs', label: 'Fiat-backed dollars versus other peg designs' },
    sections: [
      {
        heading: 'Same dog, different dollar token',
        paragraphs: [
          'Moving from DOGE/USDT to DOGE/USDC does not hedge Dogecoin. You still leave a volatile coin. You only change which issuer owes the dollar claim. Circle’s USDC and Tether’s USDT have different reserve setups, different blockchains, and different histories of holding the peg.',
          'On a calm day the two DOGE pairs match to the quote precision of this page. During a stablecoin scare they will not. Check USDC’s own dollar price before you treat this DOGE/USDC figure as a DOGE/USD figure.',
        ],
      },
      {
        heading: 'Where the coins settle',
        paragraphs: [
          `USDC is native on several networks, including Ethereum. Dogecoin is its own chain. A DOGE-to-USDC trade happens on an exchange that lists both, or through a bridge product that can add a fee this calculator does not see. Five thousand DOGE is about ${amt(fmt, rate, 5000)} USDC at the mid quote, before that fee.`,
          'Monthly attestations for USDC describe reserves. They are not insurance on your Dogecoin sale, and CoinRates is not the issuer.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Should DOGE/USDC match DOGE/USDT?',
        a: 'Yes, within a few tenths of a percent, as long as both USDC and USDT are trading near one dollar.',
      },
      {
        q: 'Is USDC on every chain the same price?',
        a: 'Native USDC should be. A wrapped or unofficial copy can trade at a discount. Trust the official contract on that network.',
      },
      {
        q: 'Does Circle’s reserve make DOGE less volatile?',
        a: 'No. The reserve supports USDC. Dogecoin’s price still moves freely against it.',
      },
    ],
  }),

  'BTC-ZAR': (rate, fmt) => page({
    title: 'BTC to ZAR: Bitcoin in South African Rand',
    description: 'Convert Bitcoin to South African rand. Explains the USD/ZAR cross, local books on venues such as Luno and VALR, and the FSCA context.',
    h1: 'Bitcoin to South African rand',
    intro: `1 BTC is about ${fmt(rate)} ZAR. The rand is a volatile currency, so BTC/ZAR often moves hard on days when bitcoin’s dollar price is quiet. This page crosses the two. It is not a South African exchange’s order book.`,
    aboutTitle: 'Rand weakness and bitcoin strength both land in this pair',
    guide: { href: '/guides/fiat-to-crypto-conversion-guide', label: 'What a cash-out looks like after the sale' },
    sections: [
      {
        heading: 'Read the rand first',
        paragraphs: [
          'USD/ZAR can gap on local political or commodity news. Because this BTC/ZAR figure contains USD/ZAR, a weaker rand raises the bitcoin price in rand even if New York’s bitcoin chart is flat. South African readers who compare only BTC/USD will think the local apps “added a fee” when the currency moved.',
          'Luno, VALR, and other local books quote actual BTC/ZAR. They should orbit this cross. A lasting premium usually means it is hard to arb dollars against rand, not that one of the screens has a broken feed.',
        ],
      },
      {
        heading: 'Fractional bitcoin in rand',
        paragraphs: [
          `Small clips matter more when the unit price is in the millions of rand. At this quote, 0.001 BTC is about ${amt(fmt, rate, 0.001)} ZAR and 0.01 BTC is about ${amt(fmt, rate, 0.01)} ZAR, before a venue’s spread.`,
          'The FSCA has treated crypto assets as financial products, which is why local providers are licensed and supervised. That licensing does not fix the BTC/ZAR rate. CoinRates is not an FSCA-licensed provider and does not take rand deposits.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why is bitcoin up in rand and flat in dollars?',
        a: 'The rand weakened against the dollar. This pair includes that FX move.',
      },
      {
        q: 'Does this match Luno or VALR?',
        a: 'It should be close to their mid market. Their bid and ask include a spread, and their book can carry a local premium.',
      },
      {
        q: 'Is the figure in rand or in cents?',
        a: 'In rand. South African cents are not used for a full bitcoin quote.',
      },
    ],
  }),

  'BTC-IRT': (rate, fmt) => page({
    title: 'BTC to IRT: Bitcoin toman reference rate',
    description: 'Reference quote for one bitcoin in Iranian toman. CoinRates does not buy, sell, or transfer bitcoin or rials.',
    h1: 'Bitcoin to Iranian toman: a reference quote, not a transfer',
    intro: `1 BTC is about ${fmt(rate)} toman on this reference cross (global bitcoin price times a USD/IRT rate). One toman is 10 rials. CoinRates does not operate an exchange, does not move rials, and does not arrange purchases.`,
    aboutTitle: 'How to read a toman bitcoin figure without treating it as an offer',
    guide: { href: '/guides/how-crypto-exchange-rates-work', label: 'Why a reference rate is not a deal you can hit' },
    sections: [
      {
        heading: 'Toman, rial, and a free-market dollar',
        paragraphs: [
          'Prices in Iranian search results are usually written in toman, not rial. Quoting the same bitcoin in rials would look ten times larger and would be the wrong unit for those searches. This page stays in toman.',
          'The dollar leg is a free-market USD/IRT style rate, not an official central-bank fixing. When that unofficial dollar rate jumps, BTC/IRT jumps even if bitcoin’s dollar chart is unchanged. The page is showing both moves at once.',
        ],
      },
      {
        heading: 'What the calculator will not do',
        paragraphs: [
          `Fractional checks are the practical ones. At this reference print, 0.001 BTC is about ${amt(fmt, rate, 0.001)} toman and 0.01 BTC is about ${amt(fmt, rate, 0.01)} toman. Those are multiplications. They are not a payout, a P2P offer, or a guarantee anyone will trade at this number.`,
          'CoinRates never takes custody and never matches buyers with sellers. If a website or a chat uses this rate to ask you to send coins or rials, that request is not from us.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is this the official Central Bank bitcoin rate?',
        a: 'No. It is a reference cross of the public bitcoin dollar price and a toman-per-dollar rate. It is not an official fixing and not an offer.',
      },
      {
        q: 'Why are Iranian quotes in toman?',
        a: 'Everyday prices use toman. One toman equals 10 rials. A rial quote for one bitcoin would be ten times this figure.',
      },
      {
        q: 'Can CoinRates send bitcoin or receive rials?',
        a: 'No. The site only displays the arithmetic. It does not transfer funds.',
      },
    ],
  }),
};

export function formatEditorialRate(num) {
  if (num < 0.0001) return num.toFixed(8);
  if (num < 1) return num.toFixed(4);
  return num.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

export function getPairPageCopy(fromSym, toSym, rate, formatRate = formatEditorialRate) {
  const build = PAGES[`${fromSym}-${toSym}`];
  if (!build || !Number.isFinite(rate) || rate <= 0) return null;
  return build(rate, formatRate);
}

export function listIndexedPairs() {
  return Object.keys(PAGES);
}
