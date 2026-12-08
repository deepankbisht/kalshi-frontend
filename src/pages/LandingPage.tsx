import { useState } from "react";
import { Link } from "react-router-dom";

// 1. Data Contract (First Principles: What is a binary prediction market contract?)
// Invariant: yesPrice + noPrice === 100 cents ($1.00 USD)
export interface MarketContract {
  id: string;
  title: string;
  category: "Economics" | "Crypto" | "Tech" | "Politics";
  yesPrice: number; // Price in cents (1 - 99)
  noPrice: number;  // Price in cents (100 - yesPrice)
  volume: string;
  endDate: string;
}

const FEATURED_MARKETS: MarketContract[] = [
  {
    id: "mkt-1",
    title: "US Federal Reserve to cut interest rates in next FOMC meeting?",
    category: "Economics",
    yesPrice: 72,
    noPrice: 28,
    volume: "$4.2M",
    endDate: "Dec 18, 2026",
  },
  {
    id: "mkt-2",
    title: "Bitcoin to hit $120,000 before end of Q1?",
    category: "Crypto",
    yesPrice: 58,
    noPrice: 42,
    volume: "$12.8M",
    endDate: "Mar 31, 2026",
  },
  {
    id: "mkt-3",
    title: "OpenAI to release GPT-5 before July?",
    category: "Tech",
    yesPrice: 41,
    noPrice: 59,
    volume: "$1.9M",
    endDate: "Jun 30, 2026",
  },
  {
    id: "mkt-4",
    title: "US inflation (CPI) YoY under 2.5% in next print?",
    category: "Economics",
    yesPrice: 64,
    noPrice: 36,
    volume: "$3.1M",
    endDate: "Dec 12, 2026",
  },
  {
    id: "mkt-5",
    title: "Ethereum market cap to surpass 40% of Bitcoin this year?",
    category: "Crypto",
    yesPrice: 19,
    noPrice: 81,
    volume: "$820K",
    endDate: "Dec 31, 2026",
  },
  {
    id: "mkt-6",
    title: "US Senate to pass Federal AI Licensing Act in 2026?",
    category: "Politics",
    yesPrice: 33,
    noPrice: 67,
    volume: "$940K",
    endDate: "Nov 30, 2026",
  },
];

const CATEGORIES = ["All", "Economics", "Crypto", "Tech", "Politics"] as const;

export function LandingPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [heroChoice, setHeroChoice] = useState<"YES" | "NO">("YES");
  const [tradeAmount, setTradeAmount] = useState<number>(100);

  // Filtered market list based on active category pill
  const filteredMarkets = selectedCategory === "All"
    ? FEATURED_MARKETS
    : FEATURED_MARKETS.filter((m) => m.category === selectedCategory);

  // Hero Interactive Calculator calculations (First Principles: Payout Math)
  const heroYesPrice = 72; // cents
  const heroNoPrice = 28;  // cents
  const activePriceCents = heroChoice === "YES" ? heroYesPrice : heroNoPrice;
  const numContracts = Math.floor((tradeAmount * 100) / activePriceCents);
  const potentialPayout = (numContracts * 1.0).toFixed(2);
  const potentialProfit = Math.max(0, parseFloat(potentialPayout) - tradeAmount).toFixed(2);
  const returnOnInvestment = tradeAmount > 0 
    ? (((parseFloat(potentialPayout) - tradeAmount) / tradeAmount) * 100).toFixed(0)
    : "0";

  return (
    <div className="min-h-screen bg-black text-white px-4 sm:px-6 lg:px-8 py-10 max-w-7xl mx-auto space-y-24">
      
      {/* 1. HERO SECTION */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-8">
        {/* Left Column: Headline & Call To Action */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/20 text-xs font-semibold text-[#00DD94]">
            <span className="w-2 h-2 rounded-full bg-[#00DD94] animate-pulse" />
            REGULATED EVENT CONTRACTS
          </div>

          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-none">
            Trade what you <br />
            <span className="text-[#00DD94]">believe.</span>
          </h1>

          <p className="text-zinc-400 text-lg sm:text-xl max-w-xl leading-relaxed">
            Direct financial contracts on real-world events. Price reflects market consensus probability from 1¢ to 99¢. Winning contracts settle at exactly $1.00.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link
              to="/signup"
              className="bg-[#00DD94] text-black font-bold px-8 py-3.5 rounded-xl hover:bg-[#00c584] transition-all transform hover:-translate-y-0.5 shadow-lg shadow-[#00DD94]/10"
            >
              Start Trading
            </Link>
            <a
              href="#markets"
              className="border border-zinc-800 text-zinc-300 font-semibold px-8 py-3.5 rounded-xl hover:bg-zinc-900 hover:text-white transition-all"
            >
              Explore Markets
            </a>
          </div>

          <div className="flex items-center gap-8 pt-6 border-t border-zinc-900 text-sm text-zinc-500">
            <div>
              <span className="block text-xl font-bold text-white">$240M+</span>
              <span>Total Volume</span>
            </div>
            <div className="w-px h-8 bg-zinc-800" />
            <div>
              <span className="block text-xl font-bold text-white">0.02s</span>
              <span>Execution Latency</span>
            </div>
            <div className="w-px h-8 bg-zinc-800" />
            <div>
              <span className="block text-xl font-bold text-white">100%</span>
              <span>Fully Collateralized</span>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Interactive Market Preview & Calculator */}
        <div className="lg:col-span-5 bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-7 shadow-2xl relative">
          <div className="flex items-center justify-between text-xs text-zinc-400 mb-3">
            <span className="bg-zinc-900 px-2.5 py-1 rounded-md font-mono text-zinc-300">FED-RATE-CUT</span>
            <span className="text-emerald-400 flex items-center gap-1 font-medium">● Live Market</span>
          </div>

          <h3 className="text-xl font-bold text-white mb-4 leading-snug">
            US Federal Reserve to cut interest rates in next FOMC meeting?
          </h3>

          {/* Probability Bar */}
          <div className="space-y-1.5 mb-6">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-[#00DD94]">Yes 72%</span>
              <span className="text-rose-400">No 28%</span>
            </div>
            <div className="w-full h-2.5 bg-zinc-900 rounded-full overflow-hidden flex">
              <div style={{ width: "72%" }} className="bg-[#00DD94]" />
              <div style={{ width: "28%" }} className="bg-rose-500" />
            </div>
          </div>

          {/* Side Selector Buttons */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            <button
              type="button"
              onClick={() => setHeroChoice("YES")}
              className={`py-3 px-4 rounded-xl border text-center transition-all ${
                heroChoice === "YES"
                  ? "border-[#00DD94] bg-[#00DD94]/15 text-[#00DD94] font-bold ring-1 ring-[#00DD94]"
                  : "border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:border-zinc-700"
              }`}
            >
              <span className="block text-xs uppercase tracking-wider">Buy Yes</span>
              <span className="text-lg font-bold text-white">72¢</span>
            </button>

            <button
              type="button"
              onClick={() => setHeroChoice("NO")}
              className={`py-3 px-4 rounded-xl border text-center transition-all ${
                heroChoice === "NO"
                  ? "border-rose-500 bg-rose-500/15 text-rose-400 font-bold ring-1 ring-rose-500"
                  : "border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:border-zinc-700"
              }`}
            >
              <span className="block text-xs uppercase tracking-wider">Buy No</span>
              <span className="text-lg font-bold text-white">28¢</span>
            </button>
          </div>

          {/* Interactive Payout Simulator */}
          <div className="bg-zinc-900/70 border border-zinc-800/80 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>Investment Amount ($)</span>
              <div className="flex gap-2">
                {[50, 100, 250].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setTradeAmount(amt)}
                    className={`px-2 py-0.5 rounded text-xs transition-colors ${
                      tradeAmount === amt
                        ? "bg-zinc-700 text-white font-bold"
                        : "bg-zinc-800 text-zinc-400 hover:text-white"
                    }`}
                  >
                    ${amt}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center bg-black border border-zinc-800 rounded-lg px-3 py-2">
              <span className="text-zinc-500 mr-2 font-mono">$</span>
              <input
                type="number"
                min="1"
                max="10000"
                value={tradeAmount}
                onChange={(e) => setTradeAmount(Math.max(1, Number(e.target.value) || 0))}
                className="bg-transparent text-white font-mono w-full focus:outline-none"
              />
            </div>

            <div className="pt-2 border-t border-zinc-800/80 space-y-1.5 text-xs">
              <div className="flex justify-between text-zinc-400">
                <span>Contracts Acquired</span>
                <span className="font-mono text-zinc-200">{numContracts} contracts</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Potential Payout (settles @ $1.00)</span>
                <span className="font-mono text-white font-semibold">${potentialPayout}</span>
              </div>
              <div className="flex justify-between font-bold pt-1 text-sm">
                <span className="text-[#00DD94]">Net Potential Profit</span>
                <span className="font-mono text-[#00DD94]">
                  +${potentialProfit} ({returnOnInvestment}%)
                </span>
              </div>
            </div>
          </div>

          <Link
            to="/signup"
            className="mt-4 block w-full text-center bg-zinc-800 hover:bg-zinc-700 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
          >
            Trade this Market →
          </Link>
        </div>
      </section>

      {/* 2. LIVE MARKETS EXPLORER */}
      <section id="markets" className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-white">Trending Markets</h2>
            <p className="text-zinc-400 text-sm mt-1">Real-time probabilities determined by continuous order books.</p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-white text-black font-semibold shadow"
                    : "bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Markets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMarkets.map((market) => (
            <div
              key={market.id}
              className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 hover:border-zinc-700 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-zinc-500 mb-2.5">
                  <span className="font-semibold text-zinc-400 uppercase tracking-wide">
                    {market.category}
                  </span>
                  <span>Ends {market.endDate}</span>
                </div>

                <h4 className="text-base font-bold text-white group-hover:text-zinc-200 line-clamp-2 leading-snug mb-4">
                  {market.title}
                </h4>
              </div>

              <div className="space-y-4">
                {/* Visual probability bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-[#00DD94]">{market.yesPrice}% chance</span>
                    <span className="text-zinc-500">{market.noPrice}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden flex">
                    <div style={{ width: `${market.yesPrice}%` }} className="bg-[#00DD94]" />
                    <div style={{ width: `${market.noPrice}%` }} className="bg-zinc-700" />
                  </div>
                </div>

                {/* Yes/No Action Buttons */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    className="py-2.5 px-3 rounded-lg bg-emerald-950/30 border border-emerald-500/40 text-[#00DD94] hover:bg-emerald-900/40 transition-colors text-sm font-semibold flex items-center justify-between"
                  >
                    <span>Yes</span>
                    <span className="font-mono">{market.yesPrice}¢</span>
                  </button>

                  <button
                    type="button"
                    className="py-2.5 px-3 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:bg-zinc-850 hover:border-zinc-700 transition-colors text-sm font-semibold flex items-center justify-between"
                  >
                    <span>No</span>
                    <span className="font-mono">{market.noPrice}¢</span>
                  </button>
                </div>

                <div className="flex items-center justify-between text-xs text-zinc-500 pt-1">
                  <span>Vol: {market.volume}</span>
                  <span className="text-zinc-400 hover:underline cursor-pointer">Order book →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. HOW IT WORKS (First Principles Breakdown) */}
      <section className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 sm:p-12 space-y-10">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold text-white">How 100xMarket Works</h2>
          <p className="text-zinc-400 text-base mt-2">
            Prediction markets are financial contracts based on real-world outcomes. No bookmakers. You trade directly against other market participants.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3 bg-zinc-900/40 border border-zinc-800/80 p-6 rounded-2xl">
            <span className="inline-block text-sm font-mono font-bold text-[#00DD94] bg-emerald-950/50 px-3 py-1 rounded-md border border-emerald-500/30">
              Step 01
            </span>
            <h3 className="text-lg font-bold text-white">Choose an Event</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Every market resolves to a clear, unambiguous binary outcome: YES or NO. From economic prints to policy votes.
            </p>
          </div>

          <div className="space-y-3 bg-zinc-900/40 border border-zinc-800/80 p-6 rounded-2xl">
            <span className="inline-block text-sm font-mono font-bold text-[#00DD94] bg-emerald-950/50 px-3 py-1 rounded-md border border-emerald-500/30">
              Step 02
            </span>
            <h3 className="text-lg font-bold text-white">Buy at Market Price</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Contract prices fluctuate between $0.01 and $0.99 reflecting market probability. If you think an event is 80% likely and it trades at 60¢, buying Yes offers positive expected value.
            </p>
          </div>

          <div className="space-y-3 bg-zinc-900/40 border border-zinc-800/80 p-6 rounded-2xl">
            <span className="inline-block text-sm font-mono font-bold text-[#00DD94] bg-emerald-950/50 px-3 py-1 rounded-md border border-emerald-500/30">
              Step 03
            </span>
            <h3 className="text-lg font-bold text-white">Settle at $1.00</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              When the event resolves, winning contracts pay exactly $1.00 cash each. You can also sell your position anytime prior to resolution to lock in gains.
            </p>
          </div>
        </div>
      </section>

      {/* 4. FOOTER / CALL TO ACTION */}
      <section className="text-center py-12 border-t border-zinc-900 space-y-6">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
          Ready to put your convictions to work?
        </h2>
        <p className="text-zinc-400 max-w-lg mx-auto text-sm sm:text-base">
          Join thousands of traders hedging risks and forecasting the future with real financial contracts.
        </p>
        <div>
          <Link
            to="/signup"
            className="inline-block bg-[#00DD94] text-black font-bold px-10 py-4 rounded-xl hover:bg-[#00c584] transition-all transform hover:-translate-y-0.5"
          >
            Create Free Account
          </Link>
        </div>
      </section>
    </div>
  );
}
