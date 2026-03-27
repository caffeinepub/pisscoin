import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Toaster } from "@/components/ui/sonner";
import { Check, Copy, ExternalLink, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { SiX } from "react-icons/si";
import { toast } from "sonner";

const CA = "2pDdYPaT2Ww2aVPoa1mw2P8gokctwk8b4ifkNfBApump";
const X_COMMUNITY = "https://x.com/i/communities/2037316603373814109";

function CopyCA({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(CA);
    setCopied(true);
    toast.success("Contract address copied!");
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      type="button"
      data-ocid="ca.copy_button"
      onClick={handleCopy}
      className={`flex items-center gap-2 font-mono text-xs bg-black/20 hover:bg-black/30 transition-colors rounded-full px-3 py-1.5 ${className}`}
    >
      <span className="truncate max-w-[180px] sm:max-w-[260px]">{CA}</span>
      {copied ? (
        <Check className="w-3 h-3 shrink-0" />
      ) : (
        <Copy className="w-3 h-3 shrink-0" />
      )}
    </button>
  );
}

function MascotSVG() {
  return (
    <svg
      role="img"
      aria-label="$PISSCOIN mascot — a smiling golden liquid droplet with coins"
      viewBox="0 0 220 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      <title>$PISSCOIN Mascot</title>
      <path
        d="M110 20 C110 20 30 110 30 195 C30 256 64 295 110 295 C156 295 190 256 190 195 C190 110 110 20 110 20Z"
        fill="#F1F51A"
        stroke="#101010"
        strokeWidth="5"
      />
      <ellipse
        cx="80"
        cy="130"
        rx="18"
        ry="32"
        fill="white"
        fillOpacity="0.3"
        transform="rotate(-20 80 130)"
      />
      <circle cx="88" cy="185" r="14" fill="#101010" />
      <circle cx="132" cy="185" r="14" fill="#101010" />
      <circle cx="93" cy="180" r="5" fill="white" />
      <circle cx="137" cy="180" r="5" fill="white" />
      <path
        d="M88 215 Q110 235 132 215"
        stroke="#101010"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <circle
        cx="45"
        cy="160"
        r="16"
        fill="#E7F216"
        stroke="#101010"
        strokeWidth="3"
      />
      <text
        x="45"
        y="165"
        textAnchor="middle"
        fontSize="11"
        fill="#101010"
        fontWeight="bold"
      >
        $
      </text>
      <circle
        cx="178"
        cy="140"
        r="13"
        fill="#E7F216"
        stroke="#101010"
        strokeWidth="3"
      />
      <text
        x="178"
        y="145"
        textAnchor="middle"
        fontSize="10"
        fill="#101010"
        fontWeight="bold"
      >
        $
      </text>
      <circle
        cx="165"
        cy="230"
        r="10"
        fill="#79D83A"
        stroke="#101010"
        strokeWidth="2.5"
      />
      <text
        x="165"
        y="235"
        textAnchor="middle"
        fontSize="8"
        fill="#101010"
        fontWeight="bold"
      >
        $
      </text>
      <circle
        cx="50"
        cy="240"
        r="7"
        fill="#F1F51A"
        fillOpacity="0.6"
        stroke="#101010"
        strokeWidth="2"
      />
      <circle
        cx="185"
        cy="185"
        r="5"
        fill="#F1F51A"
        fillOpacity="0.5"
        stroke="#101010"
        strokeWidth="1.5"
      />
      <circle
        cx="35"
        cy="200"
        r="4"
        fill="white"
        fillOpacity="0.4"
        stroke="#101010"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "ABOUT", href: "#about" },
    { label: "HOW TO BUY", href: "#how-to-buy" },
    { label: "COMMUNITY", href: "#community" },
    { label: "CHART", href: "#chart" },
    { label: "FAQ", href: "#faq" },
  ];

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-piss-cream font-sans">
      <Toaster position="top-center" />

      {/* ── HEADER ── */}
      <header className="sticky top-0 z-50 bg-piss-header border-b border-black/10 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a
            href="#about"
            className="flex items-center gap-2.5"
            data-ocid="nav.link"
          >
            <div className="w-9 h-9 rounded-full bg-piss-yellow border-2 border-black flex items-center justify-center text-lg leading-none">
              💛
            </div>
            <span className="font-bricolage font-extrabold text-black text-sm tracking-widest uppercase">
              $PISSCOIN
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => scrollTo(link.href)}
                data-ocid="nav.link"
                className="text-[11px] font-bold tracking-widest uppercase text-black/70 hover:text-black transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              data-ocid="nav.primary_button"
              onClick={() => scrollTo("#chart")}
              className="hidden md:flex items-center gap-1.5 bg-piss-cta text-black text-xs font-bold tracking-widest uppercase rounded-full px-4 py-2 border-2 border-black hover:bg-piss-yellow transition-colors"
            >
              SWAP NOW
            </button>
            <button
              type="button"
              className="md:hidden p-1.5 rounded-md hover:bg-black/10"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-ocid="nav.toggle"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden bg-piss-header border-t border-black/10"
            >
              <div className="px-4 py-4 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <button
                    type="button"
                    key={link.href}
                    onClick={() => scrollTo(link.href)}
                    className="text-left text-xs font-bold tracking-widest uppercase text-black/70 hover:text-black py-1"
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => scrollTo("#chart")}
                  className="mt-2 bg-piss-cta text-black text-xs font-bold tracking-widest uppercase rounded-full px-4 py-2.5 border-2 border-black w-full"
                >
                  SWAP NOW
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── HERO ── */}
      <section
        id="about"
        className="relative overflow-hidden"
        style={{ background: "#F1F51A" }}
      >
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            role="presentation"
            aria-hidden="true"
            viewBox="0 0 1440 180"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
          >
            <path
              d="M0 80 Q180 20 360 80 Q540 140 720 80 Q900 20 1080 80 Q1260 140 1440 80 L1440 180 L0 180Z"
              fill="#79D83A"
            />
            <path
              d="M0 110 Q200 60 400 110 Q600 160 800 110 Q1000 60 1200 110 Q1320 140 1440 110 L1440 180 L0 180Z"
              fill="#57C24A"
            />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-48 md:pb-40">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block bg-black text-piss-cta text-[10px] font-bold tracking-[0.2em] uppercase rounded-full px-3 py-1 mb-4">
                🚀 NOW LIVE ON SOLANA
              </div>
              <h1 className="font-bricolage font-extrabold text-black uppercase leading-[0.95] text-5xl sm:text-6xl lg:text-7xl mb-5">
                $PISSCOIN:
                <br />
                <span className="text-black/80">THE ULTIMATE</span>
                <br />
                LIQUID GOLD!
              </h1>
              <p className="text-black/70 text-base sm:text-lg mb-6 max-w-md font-medium">
                The most gloriously degenerate meme coin on Solana. Pure liquid
                gold, zero apologies. Ape in or stay poor — your call.
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                <button
                  type="button"
                  data-ocid="hero.primary_button"
                  onClick={() => scrollTo("#chart")}
                  className="bg-black text-piss-cta font-bold text-sm tracking-widest uppercase rounded-full px-6 py-3 border-2 border-black hover:bg-black/80 transition-colors"
                >
                  SWAP NOW →
                </button>
                <a
                  href={X_COMMUNITY}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="hero.secondary_button"
                  className="flex items-center gap-2 bg-transparent text-black font-bold text-sm tracking-widest uppercase rounded-full px-6 py-3 border-2 border-black hover:bg-black/10 transition-colors"
                >
                  <SiX className="w-3.5 h-3.5" /> JOIN COMMUNITY
                </a>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold tracking-widest uppercase text-black/60">
                  CA:
                </span>
                <CopyCA className="text-black border-2 border-black/30" />
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -16, 0] }}
              transition={{
                duration: 4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              className="flex justify-center"
            >
              <div className="w-52 h-72 sm:w-64 sm:h-80 md:w-72 md:h-96">
                <MascotSVG />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SWAP + CHART ── */}
      <section id="chart" className="py-16 px-4 sm:px-6 bg-piss-dark">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-bricolage font-extrabold text-piss-cta uppercase text-3xl sm:text-4xl tracking-tight mb-8 text-center">
            TRADE $PISSCOIN
          </h2>
          <div className="flex flex-col md:flex-row gap-4">
            <div
              data-ocid="swap.card"
              className="md:w-[40%] rounded-2xl overflow-hidden border-2 border-white/10 bg-[#1E2226]"
            >
              <div className="px-4 py-3 border-b border-white/10 flex items-center gap-2">
                <span className="text-piss-cta font-bold text-xs uppercase tracking-widest">
                  ⚡ SWAP ON JUPITER
                </span>
              </div>
              <iframe
                src="https://jup.ag/swap/SOL-2pDdYPaT2Ww2aVPoa1mw2P8gokctwk8b4ifkNfBApump"
                allow="clipboard-write"
                className="w-full"
                style={{ height: "500px", border: "none" }}
                title="Jupiter Swap"
              />
            </div>

            <div
              data-ocid="chart.card"
              className="md:w-[60%] rounded-2xl overflow-hidden border-2 border-white/10 bg-[#1E2226]"
            >
              <div className="px-4 py-3 border-b border-white/10 flex items-center gap-2">
                <span className="text-piss-cta font-bold text-xs uppercase tracking-widest">
                  📊 LIVE CHART — DEXSCREENER
                </span>
              </div>
              <iframe
                src="https://dexscreener.com/solana/2pDdYPaT2Ww2aVPoa1mw2P8gokctwk8b4ifkNfBApump?embed=1&theme=dark&trades=0&info=0"
                className="w-full"
                style={{ height: "500px", border: "none" }}
                title="Dex Screener Chart"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW TO BUY ── */}
      <section id="how-to-buy" className="py-20 px-4 sm:px-6 bg-piss-cream">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="font-bricolage font-extrabold text-black uppercase text-3xl sm:text-4xl tracking-tight mb-3">
              HOW TO BUY $PISSCOIN
            </h2>
            <p className="text-black/60 text-base max-w-md mx-auto">
              Three easy steps to join the golden revolution
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                emoji: "👻",
                title: "Get Phantom Wallet",
                desc: "Download Phantom wallet from phantom.app. It's the go-to Solana wallet — available on iOS, Android, and as a browser extension.",
                link: "https://phantom.app",
                linkLabel: "Get Phantom →",
                isInternal: false,
              },
              {
                step: "02",
                emoji: "⚡",
                title: "Get SOL",
                desc: "Buy SOL on any exchange (Coinbase, Binance, Kraken) and send it to your Phantom wallet. You'll need SOL to swap for $PISSCOIN.",
                link: "https://coinbase.com",
                linkLabel: "Buy SOL →",
                isInternal: false,
              },
              {
                step: "03",
                emoji: "💛",
                title: "Swap on Jupiter",
                desc: "Head to Jupiter above, paste our CA, and swap your SOL for $PISSCOIN. Set slippage to 1-3% for best results.",
                link: "#chart",
                linkLabel: "Swap Now →",
                isInternal: true,
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                data-ocid={`how-to-buy.item.${i + 1}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white border-2 border-black rounded-2xl p-6 relative overflow-hidden hover:-translate-y-1 transition-transform"
              >
                <div className="absolute top-4 right-4 font-bricolage font-extrabold text-4xl text-black/8 tracking-tight">
                  {item.step}
                </div>
                <div className="text-4xl mb-4">{item.emoji}</div>
                <h3 className="font-bricolage font-extrabold text-black uppercase text-lg tracking-tight mb-2">
                  {item.title}
                </h3>
                <p className="text-black/60 text-sm leading-relaxed mb-4">
                  {item.desc}
                </p>
                {item.isInternal ? (
                  <button
                    type="button"
                    onClick={() => scrollTo(item.link)}
                    className="text-xs font-bold tracking-wider uppercase text-black bg-piss-cta rounded-full px-4 py-2 border-2 border-black hover:bg-piss-yellow transition-colors"
                  >
                    {item.linkLabel}
                  </button>
                ) : (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold tracking-wider uppercase text-black bg-piss-cta rounded-full px-4 py-2 border-2 border-black hover:bg-piss-yellow transition-colors"
                  >
                    {item.linkLabel} <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMMUNITY + FAQ ── */}
      <section
        id="community"
        className="py-20 px-4 sm:px-6"
        style={{ background: "#F3F4E6" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="font-bricolage font-extrabold text-black uppercase text-3xl sm:text-4xl tracking-tight mb-4">
                JOIN THE
                <br />
                $PISSCOIN
                <br />
                COMMUNITY
              </h2>
              <p className="text-black/60 text-base mb-8 leading-relaxed">
                We're building the most degenerate, most golden community in all
                of crypto. Come for the memes, stay for the gains. The
                revolution is liquid.
              </p>

              <div className="flex flex-col gap-3 mb-8">
                <a
                  href={X_COMMUNITY}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="community.primary_button"
                  className="flex items-center gap-3 bg-black text-piss-cta font-bold text-sm uppercase tracking-widest rounded-full px-6 py-4 border-2 border-black hover:bg-black/80 transition-colors w-full justify-center"
                >
                  <SiX className="w-4 h-4" /> JOIN X COMMUNITY
                </a>
                <a
                  href={`https://dexscreener.com/solana/${CA}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="community.secondary_button"
                  className="flex items-center gap-3 bg-transparent text-black font-bold text-sm uppercase tracking-widest rounded-full px-6 py-4 border-2 border-black hover:bg-black/10 transition-colors w-full justify-center"
                >
                  📊 VIEW ON DEXSCREENER
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Chain", value: "Solana" },
                  { label: "Symbol", value: "$PISSCOIN" },
                  { label: "Total Supply", value: "1B" },
                  { label: "Liquidity", value: "LOCKED 🔒" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white border-2 border-black rounded-xl p-3"
                  >
                    <div className="text-[10px] font-bold tracking-widest uppercase text-black/50 mb-0.5">
                      {stat.label}
                    </div>
                    <div className="font-bricolage font-extrabold text-black text-lg">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              id="faq"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h2 className="font-bricolage font-extrabold text-black uppercase text-3xl sm:text-4xl tracking-tight mb-6">
                FAQ
              </h2>
              <Accordion type="single" collapsible defaultValue="item-1">
                {[
                  {
                    id: "item-1",
                    question: "What is $PISSCOIN?",
                    answer:
                      "$PISSCOIN is the most gloriously degenerate meme coin on the Solana blockchain. It represents the purest form of liquid gold — a community-driven token built on vibes, memes, and the unstoppable force of internet culture.",
                  },
                  {
                    id: "item-2",
                    question: "How do I buy $PISSCOIN?",
                    answer:
                      "Easy! Get a Phantom wallet, buy some SOL on any major exchange, then use our Jupiter swap widget above to swap your SOL for $PISSCOIN. Set slippage to 1-3% for smooth trades.",
                  },
                  {
                    id: "item-3",
                    question: "What is the contract address?",
                    answer: `The official $PISSCOIN contract address is: ${CA}. Always verify the CA before buying — never trust unofficial sources.`,
                  },
                  {
                    id: "item-4",
                    question: "Is $PISSCOIN safe?",
                    answer:
                      "$PISSCOIN is a meme coin — always DYOR (do your own research). Liquidity is locked and the contract is publicly verifiable on-chain. As with all meme coins, only invest what you can afford to lose.",
                  },
                  {
                    id: "item-5",
                    question: "Where can I follow updates?",
                    answer:
                      "Follow us on X (Twitter) via our community link above. That's where all major announcements, memes, and community updates happen. Join the golden revolution!",
                  },
                ].map((item, i) => (
                  <AccordionItem
                    key={item.id}
                    value={item.id}
                    data-ocid={`faq.item.${i + 1}`}
                    className="border-2 border-black rounded-xl mb-2 overflow-hidden px-0"
                  >
                    <AccordionTrigger className="px-4 py-4 font-bricolage font-bold text-black text-sm uppercase tracking-wide hover:no-underline data-[state=open]:bg-piss-cta data-[state=open]:text-black">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="px-4 py-3 text-black/70 text-sm leading-relaxed border-t-2 border-black">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-piss-footer text-white py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-full bg-piss-yellow border-2 border-white/20 flex items-center justify-center text-lg">
                  💛
                </div>
                <span className="font-bricolage font-extrabold text-white text-sm tracking-widest uppercase">
                  $PISSCOIN
                </span>
              </div>
              <p className="text-white/50 text-xs leading-relaxed">
                The ultimate liquid gold on Solana. Community-driven,
                meme-powered, unstoppable.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-4">
                Quick Links
              </h4>
              <ul className="flex flex-col gap-2">
                {[
                  { label: "About", href: "#about" },
                  { label: "How to Buy", href: "#how-to-buy" },
                  { label: "Community", href: "#community" },
                  { label: "Chart", href: "#chart" },
                  { label: "FAQ", href: "#faq" },
                ].map((link) => (
                  <li key={link.href}>
                    <button
                      type="button"
                      onClick={() => scrollTo(link.href)}
                      data-ocid="footer.link"
                      className="text-white/50 hover:text-white text-xs uppercase tracking-widest transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-4">
                Social
              </h4>
              <div className="flex flex-col gap-3">
                <a
                  href={X_COMMUNITY}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="footer.link"
                  className="flex items-center gap-2 text-white/50 hover:text-white text-xs uppercase tracking-widest transition-colors"
                >
                  <SiX className="w-3.5 h-3.5" /> X Community
                </a>
                <a
                  href={`https://dexscreener.com/solana/${CA}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="footer.link"
                  className="flex items-center gap-2 text-white/50 hover:text-white text-xs uppercase tracking-widest transition-colors"
                >
                  📊 DexScreener
                </a>
                <a
                  href={`https://jup.ag/swap/SOL-${CA}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="footer.link"
                  className="flex items-center gap-2 text-white/50 hover:text-white text-xs uppercase tracking-widest transition-colors"
                >
                  ⚡ Jupiter
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-4">
                Disclaimer
              </h4>
              <p className="text-white/40 text-xs leading-relaxed">
                $PISSCOIN is a meme coin with no intrinsic value or financial
                return expectation. Always DYOR. Never invest more than you can
                afford to lose. This is not financial advice.
              </p>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 mb-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <span className="text-white/40 text-[10px] font-bold tracking-widest uppercase shrink-0">
              Contract Address:
            </span>
            <CopyCA className="text-white/60 hover:text-white" />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-white/30 text-xs">
            <span>
              © {new Date().getFullYear()} $PISSCOIN. All rights reserved.
            </span>
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/60 transition-colors"
            >
              Built with ❤️ using caffeine.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
