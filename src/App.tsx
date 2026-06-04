import React, { useState, useEffect, FormEvent, CSSProperties } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LegalDocs } from './components/LegalDocs';
import { CookieConsent } from './components/CookieConsent';
import { 
  ShieldAlert, 
  ShieldCheck, 
  TrendingUp, 
  Home, 
  Info, 
  ChevronRight, 
  CheckCircle2, 
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  RefreshCw,
  Mail,
  Phone,
  Settings,
  Shield,
  Clock,
  Check,
  ChevronDown,
  Building2,
  Trees
} from 'lucide-react';

// --- Precise Brand Logo from GitHub ---

export const Logo = ({ 
  className = "w-12 h-12",
  style = {},
  withBackground,
  variant
}: { 
  className?: string, 
  withBackground?: boolean,
  variant?: "default" | "danger" | "success",
  style?: CSSProperties
}) => {
  return (
    <img 
      src="https://github.com/michalpetrydes/web-obrazky-konecpodpojisteni.cz/blob/main/logo%20kopie.png?raw=true" 
      alt="Logo Konec podpojištění"
      className={className}
      style={{ height: 'auto', objectFit: 'contain', ...style }}
      referrerPolicy="no-referrer"
    />
  );
};

// --- Custom Subcomponents for Desktop-First Beautiful Web ---

const scrollToAudit = (e?: React.MouseEvent) => {
  if (e) e.preventDefault();
  const el = document.getElementById("audit-zdarma");
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

const Navbar = ({ onBrandClick }: { onBrandClick?: () => void }) => {
  const handleClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (onBrandClick) {
      onBrandClick();
    }
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#040c17]/80 backdrop-blur-xl border-b border-white/5" id="web-navigation">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
        <button 
          onClick={() => onBrandClick?.()} 
          className="flex items-center gap-3.5 shrink-0 hover:opacity-90 transition-opacity bg-transparent border-0 cursor-pointer p-0 text-left"
        >
          <Logo className="w-11 h-11 shrink-0" withBackground={false} />
          <span className="font-sans font-black text-sm sm:text-base lg:text-xl tracking-tight text-white uppercase shrink-0">
            konec podpojištění<span className="text-[#1ebd85]">.cz</span>
          </span>
        </button>
        <div className="hidden lg:flex items-center gap-6 xl:gap-8 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-300 ml-8 mr-auto shrink-0">
          <a href="#preco-audit" onClick={(e) => handleClick(e, 'preco-audit')} className="hover:text-[#1ebd85] transition-colors">Proč audit?</a>
          <a href="#kalkulacka" onClick={(e) => handleClick(e, 'kalkulacka')} className="hover:text-[#1ebd85] transition-colors">Kalkulačka rizik</a>
          <a href="#jak-se-branit" onClick={(e) => handleClick(e, 'jak-se-branit')} className="hover:text-[#1ebd85] transition-colors">Jak se bránit</a>
          <a href="#audit-zdarma" onClick={(e) => handleClick(e, 'audit-zdarma')} className="hover:text-[#1ebd85] transition-colors">Bezplatný audit</a>
        </div>
        <div className="shrink-0">
          <a 
            href="#audit-zdarma" 
            onClick={(e) => handleClick(e, 'audit-zdarma')}
            className="relative group overflow-hidden bg-gradient-to-r from-[#1ebd85] to-[#12865b] text-white px-6 py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all duration-300 shadow-lg shadow-[#1ebd85]/20 hover:scale-[1.03] active:scale-[0.98] block"
          >
            <span className="relative z-10 flex items-center gap-2">
              Konzultace zdarma <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </a>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => (
  <section className="relative pt-36 pb-24 px-6 overflow-hidden bg-gradient-to-b from-[#040c18] via-[#091b33] to-[#040c14]" id="hero-section">
    {/* Geometric Grid Background with Brand Blue & Emerald Glows */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,_rgba(30,189,133,0.08),_transparent_45%)]" />
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,_rgba(16,38,64,0.35),_transparent_50%)]" />
    
    <div className="max-w-7xl mx-auto relative z-10">
      <div className="grid grid-cols-12 gap-8 items-center">
        {/* Main Branding Card */}
        <div className="col-span-12 lg:col-span-7 space-y-8 text-left">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2.5 px-4.5 py-2 bg-[#10233d]/60 border border-white/10 rounded-full text-xs font-semibold uppercase tracking-wider text-[#1ebd85]"
          >
            <Logo className="w-5 h-5" withBackground={false} />
            <span>EXKLUZIVNÍ BEZPEČNOSTNÍ AUDIT NEMOVITOSTÍ</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.05]"
          >
            Máte svůj majetek <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#31d195] to-[#12865b] underline decoration-white/20 underline-offset-8">skutečně</span> ochráněný?
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg lg:text-xl text-slate-300 leading-relaxed max-w-2xl"
          >
            Inflace zvedla stavební náklady o více než <strong className="text-white text-bold">45 %</strong>. Vaše stávající pojištění už pravděpodobně nepokryje ani střechu nad hlavou. Ukončete podpojištění včas.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
          >
            <a 
              href="#kalkulacka" 
              className="group flex items-center justify-center gap-3 bg-[#1ebd85] hover:bg-[#1ebd85]/90 text-white px-8 py-4.5 rounded-2xl font-extrabold uppercase tracking-wider text-sm transition-all shadow-lg shadow-[#1ebd85]/20 hover:scale-[1.02] active:scale-[0.98]"
            >
              Simulátor krácení
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#preco-audit" 
              className="flex items-center justify-center gap-2 bg-[#10233d] border border-white/10 hover:border-white/20 text-white px-8 py-4.5 rounded-2xl font-bold uppercase tracking-wider text-xs transition-all hover:bg-[#10233d]/70"
            >
              Proč audit pojistky?
            </a>
          </motion.div>

          {/* Quick Stats Grid */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="grid grid-cols-2 gap-4 pt-12 border-t border-white/5"
          >
            <div className="flex items-center gap-4 bg-[#0a1b2f]/40 border border-white/5 p-5 rounded-2xl">
              <span className="text-3xl">🏚️</span>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400">Aktuální Realita v ČR</p>
                <p className="font-extrabold text-sm text-white transition-colors">75% nemovitostí je podpojištěno</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-[#0a1b2f]/40 border border-white/5 p-5 rounded-2xl">
              <span className="text-3xl">📉</span>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400">Průměrný Dopad</p>
                <p className="font-extrabold text-sm text-[#1ebd85]">Ztráta až 1.5 M Kč při škodě</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Visual Brand Block with Interactive Mockup */}
        <div className="col-span-12 lg:col-span-5 flex justify-center items-center relative h-full">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#1ebd85]/10 rounded-full blur-[100px] pointer-events-none" />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-[420px] bg-gradient-to-br from-[#0e223c] to-[#040c17] border border-white/10 rounded-[3rem] p-8 shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#1ebd85] to-transparent opacity-10 blur-xl group-hover:opacity-25 transition-opacity pointer-events-none" />
            <div className="flex flex-col items-center justify-center text-center p-4">
              <Logo 
                className="mx-auto mb-8" 
                style={{ width: '250px', height: 'auto', objectFit: 'contain' }} 
              />
              <h3 className="text-2xl font-extrabold text-white uppercase tracking-tight mb-2">
                Ochranný Štít
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed max-w-[280px] mb-6">
                Symbol jistoty a bezpečí. Naše metodika garantuje absolutní klid pro vaše bydlení.
              </p>
              <div className="inline-flex items-center gap-2 bg-[#1ebd85]/10 text-[#1ebd85] px-4 py-2 rounded-xl text-xs font-bold font-mono tracking-wider border border-[#1ebd85]/20">
                <Clock className="w-4 h-4" /> CERTIFIKOVANÝ PROGRAM
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
);

const InfoSection = () => (
  <section id="preco-audit" className="py-24 px-6 bg-gradient-to-b from-[#040c14] to-[#061122]">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-3xl lg:text-5xl font-black text-white tracking-tight uppercase">
          Proč je stará pojistka <span className="text-red-500">hrozbou</span>?
        </h2>
        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs max-w-xl mx-auto">
          Inflace totálně přepsala pravidla trhu s pojištěním. Jakákoli smlouva starší než 3 roky vás dnes v tichosti finančně ohrožuje.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-[#0e223d]/40 border border-white/5 hover:border-[#1ebd85]/35 transition-all duration-300 rounded-[2rem] p-10 flex flex-col justify-between group">
          <div>
            <div className="w-14 h-14 bg-[#10233d] border border-white/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#1ebd85] transition-colors">
              <Home className="text-[#1ebd85] w-7 h-7 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-white uppercase tracking-tight mb-4 group-hover:text-[#1ebd85] transition-colors">Nedoceněný prostor</h3>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">
              Stavební materiály i lidská práce zdražily skokově o desítky procent. Pojištění stavěné před rokem 2024 nechává vaši nemovitost fatálně odkrytou.
            </p>
          </div>
        </div>

        <div className="bg-[#0e223d]/40 border border-white/5 hover:border-[#1ebd85]/35 transition-all duration-300 rounded-[2rem] p-10 flex flex-col justify-between group">
          <div>
            <div className="w-14 h-14 bg-[#10233d] border border-white/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#1ebd85] transition-colors">
              <TrendingUp className="text-[#1ebd85] w-7 h-7 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-white uppercase tracking-tight mb-4 group-hover:text-[#1ebd85] transition-colors">Past rekonstrukcí</h3>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">
              Nová střecha, solární panely nebo tepelné čerpadlo dramaticky zvedají reálnou hodnotu domu. Vy ale v pojistné smlouvě stále držíte původní levný limit.
            </p>
          </div>
        </div>

        <div className="bg-[#0e223d]/40 border border-white/5 hover:border-[#1ebd85]/35 transition-all duration-300 rounded-[2rem] p-10 flex flex-col justify-between group">
          <div>
            <div className="w-14 h-14 bg-[#10233d] border border-white/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#1ebd85] transition-colors">
              <RefreshCw className="text-[#1ebd85] w-7 h-7 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-white uppercase tracking-tight mb-4 group-hover:text-[#1ebd85] transition-colors">Krutá poměrová matematika</h3>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">
              Podpojištění se neuplatňuje pouze u úplného zničení. Máte-li dům podhodnocen o 50 %, pojišťovna vám proplatí pouhou polovinu škody i u drobné nehody!
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Calculator = () => {
  const [insuranceSum, setInsuranceSum] = useState(5000000);
  const [actualValue, setActualValue] = useState(10000000);
  const [damageSum, setDamageSum] = useState(1000000);

  const ratio = Math.min(1, insuranceSum / actualValue);
  const payout = Math.min(insuranceSum, damageSum * ratio);
  const gap = damageSum - payout;
  const isUnderinsured = ratio < 0.85;
  const underinsurancePercent = Math.round((1 - ratio) * 100);

  useEffect(() => {
    localStorage.setItem('calc_actualValue', String(actualValue));
    localStorage.setItem('calc_insuranceSum', String(insuranceSum));
    localStorage.setItem('calc_damageSum', String(damageSum));
    localStorage.setItem('calc_payout', String(payout));
    localStorage.setItem('calc_gap', String(gap));
    localStorage.setItem('calc_underinsurancePercent', String(underinsurancePercent));
  }, [actualValue, insuranceSum, damageSum, payout, gap, underinsurancePercent]);

  return (
    <section id="kalkulacka" className="py-24 bg-gradient-to-b from-[#061122] to-[#040c17] relative overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#1ebd85]/5 rounded-full blur-[140px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl lg:text-5xl font-black text-white tracking-tight uppercase">
            Simulátor krácení plnění pojišťovnou
          </h2>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">
            Vyzkoušejte si reálný dopad zákona o pojistné smlouvě na modelovém příkladu škody
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Inputs Panel */}
          <div className="lg:col-span-7 bg-[#0e223d]/60 border border-white/10 p-8 lg:p-12 rounded-[2.5rem] flex flex-col justify-between shadow-2xl">
            <div className="space-y-10">
              {/* Slider 1: Actual Value */}
              <div className="space-y-4">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">
                    Reálná cena nemovitosti
                  </span>
                  <span className="text-2xl font-black text-[#1ebd85] font-mono whitespace-nowrap">
                    {actualValue.toLocaleString()} Kč
                  </span>
                </div>
                <input 
                  type="range" 
                  min="1000000" 
                  max="25000000" 
                  step="250000"
                  value={actualValue}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setActualValue(val);
                    if (damageSum > val) setDamageSum(val);
                  }}
                  className="w-full h-2.5 bg-slate-800 rounded-full appearance-none cursor-pointer accent-[#1ebd85] outline-none"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-bold font-mono">
                  <span>1 000 000 Kč</span>
                  <span>10 000 000 Kč</span>
                  <span>25 000 000 Kč</span>
                </div>
              </div>

              {/* Slider 2: Insured Sum */}
              <div className="space-y-4">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">
                    Limit pojistné částky ve vaší smlouvě
                  </span>
                  <span className="text-2xl font-black text-white font-mono whitespace-nowrap">
                    {insuranceSum.toLocaleString()} Kč
                  </span>
                </div>
                <input 
                  type="range" 
                  min="500000" 
                  max="25000000" 
                  step="250000"
                  value={insuranceSum}
                  onChange={(e) => setInsuranceSum(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-800 rounded-full appearance-none cursor-pointer accent-white outline-none"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-bold font-mono">
                  <span>500 000 Kč</span>
                  <span>10 000 000 Kč</span>
                  <span>25 000 000 Kč</span>
                </div>
              </div>

              {/* Slider 3: Estimated Damage */}
              <div className="space-y-4">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">
                    Odhadovaná škoda (např. požár, potopa)
                  </span>
                  <span className="text-2xl font-black text-red-500 font-mono whitespace-nowrap">
                    {damageSum.toLocaleString()} Kč
                  </span>
                </div>
                <input 
                  type="range" 
                  min="100000" 
                  max={actualValue} 
                  step="100000"
                  value={damageSum}
                  onChange={(e) => setDamageSum(Math.min(actualValue, Number(e.target.value)))}
                  className="w-full h-2.5 bg-slate-800 rounded-full appearance-none cursor-pointer accent-red-500 outline-none"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-bold font-mono">
                  <span>100 000 Kč</span>
                  <span>Max limit reálné hodnoty</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 text-slate-400 text-xs font-semibold leading-relaxed flex items-start gap-3">
              <Info className="w-5 h-5 text-[#1ebd85] shrink-0 mt-0.5" />
              <span>
                Podle Občanského zákoníku má pojišťovna plné právo zkrátit pojistné plnění ve stejném poměru, v jakém je hodnota sjednaná k té skutečné.
              </span>
            </div>
          </div>

          {/* Real-time Dashboard Result Panel */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <motion.div 
              key={isUnderinsured ? 'underinsured' : 'safe'}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className={`p-10 rounded-[2.5rem] border transition-all flex-grow flex flex-col justify-between shadow-2xl relative overflow-hidden ${
                isUnderinsured 
                  ? 'bg-gradient-to-br from-red-950/40 to-slate-900 border-red-500/20' 
                  : 'bg-gradient-to-br from-[#1ebd85]/10 to-slate-900 border-[#1ebd85]/20'
              }`}
            >
              {isUnderinsured && (
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-3xl pointer-events-none" />
              )}
              
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border ${
                    isUnderinsured 
                      ? 'bg-red-500/10 border-red-500/20 text-red-500' 
                      : 'bg-[#1ebd85]/10 border-[#1ebd85]/35 text-[#1ebd85]'
                  }`}>
                    {isUnderinsured ? (
                      <Logo className="w-10 h-10" withBackground={false} variant="danger" />
                    ) : (
                      <Logo className="w-10 h-10" withBackground={false} variant="success" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-white uppercase tracking-tight">
                      {isUnderinsured ? 'Pojišťovna zkrátí plnění!' : 'Smlouva je v pořádku'}
                    </h3>
                    <p className={`text-xs font-bold uppercase tracking-wider ${
                      isUnderinsured ? 'text-red-400/80' : 'text-[#1ebd85]/80'
                    }`}>
                      Míra krytí: {Math.round(ratio * 100)} %
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-[#040c17]/60 border border-white/5 p-6 rounded-2xl">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1">
                      Odhadovaná výplata pojišťovny:
                    </span>
                    <span className={`text-3xl lg:text-4xl font-black font-mono tracking-tight ${
                      isUnderinsured ? 'text-red-400' : 'text-[#1ebd85]'
                    }`}>
                      {Math.floor(payout).toLocaleString()} Kč
                    </span>
                  </div>

                  {isUnderinsured && (
                    <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-2xl">
                      <span className="text-[10px] uppercase font-bold text-slate-300 tracking-wider block mb-1">
                        Vaše přímá finanční ztráta:
                      </span>
                      <span className="text-3xl lg:text-4xl font-black text-white font-mono tracking-tight block">
                        -{Math.floor(gap).toLocaleString()} Kč
                      </span>
                      <span className="text-xs font-bold text-red-400/90 leading-tight mt-2 block">
                        Tuto částku zaplatíte při rekonstrukci celou z vlastní kapsy.
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8">
                <a 
                  href="#audit-zdarma" 
                  className={`w-full py-4.5 rounded-2xl font-extrabold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all border ${
                    isUnderinsured 
                      ? 'bg-red-500 hover:bg-red-600 border-red-600 text-white shadow-lg shadow-red-500/10' 
                      : 'bg-[#1ebd85] hover:bg-[#12865b] border-emerald-600 text-white shadow-lg shadow-emerald-500/10'
                  }`}
                >
                  Sjednat bezplatnou nápravu <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Model Situation & Calc Explanation Panel */}
        <div className="mt-12 bg-[#0e223d]/40 border border-white/10 rounded-[2.5rem] p-8 lg:p-12 space-y-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/5 pb-6">
            <div>
              <h3 className="text-xl font-bold text-white uppercase tracking-tight">
                Modelový příklad s vysvětlením
              </h3>
              <p className="text-xs text-slate-400 font-medium font-sans">
                Jak přesně pojišťovny postupují při výpočtu krácení plnění
              </p>
            </div>
            <div className="bg-[#1ebd85]/10 border border-[#1ebd85]/20 text-[#1ebd85] px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
              Zákonný standard ČR
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 text-slate-300 text-sm leading-relaxed">
            {/* Left Column: Official Text */}
            <div className="space-y-4">
              <h4 className="text-xs font-extrabold uppercase text-white tracking-widest flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                Vzorový modelový příklad
              </h4>
              <p className="font-semibold text-slate-350 bg-[#040c17]/50 p-6 rounded-2xl border border-white/5 relative">
                <span className="text-xs text-[#1ebd85] font-black uppercase tracking-widest block mb-3">Představte si modelovou situaci:</span>
                Vlastníte dům, který má aktuální reálnou hodnotu <strong className="text-white">10 000 000 Kč</strong>. Vy ho máte ale ve staré smlouvě pojištěný pouze na <strong className="text-white">5 000 000 Kč</strong>. Vaše nemovitost je tedy podpojištěná o <strong className="text-red-400">50 %</strong>.
              </p>
              <div className="space-y-4 pl-4 border-l-2 border-[#1ebd85]/30">
                <p>
                  <strong className="text-white block text-xs uppercase tracking-wider mb-1">Při částečné škodě (např. vichřice zničí střechu za 1 000 000 Kč):</strong>
                  Pojišťovna vezme škodu (1 milion) a zkrátí ji o procento podpojištění (50 %). Vyplatí vám <strong className="text-[#1ebd85]">500 000 Kč</strong>. Zbytek opravy platíte ze svého.
                </p>
                <p className="pt-2">
                  <strong className="text-white block text-xs uppercase tracking-wider mb-1">Při totální škodě (dům kompletně lehne popelem – škoda je 10 000 000 Kč):</strong>
                  Pojišťovna uplatní 50% krácení na celkovou škodu 10 milionů, což vychází na 5 milionů Kč. Jelikož tato částka nepřesahuje sjednaný limit ve smlouvě (5 milionů), pojišťovna vám vyplatí plných <strong className="text-[#1ebd85]">5 000 000 Kč</strong>.
                </p>
              </div>
            </div>

            {/* Right Column: Calculator live interactive math */}
            <div className="space-y-4">
              <h4 className="text-xs font-extrabold uppercase text-white tracking-widest flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-[#1ebd85]"></span>
                Výpočet pro vaše nastavené hodnoty
              </h4>
              <div className="bg-[#040c17]/65 border border-white/10 p-6 rounded-2xl space-y-4">
                <div className="flex justify-between items-center text-xs pb-3 border-b border-white/5">
                  <span className="text-slate-400 font-bold uppercase">Podpojištění nemovitosti:</span>
                  <span className={`font-mono font-bold px-2 py-0.5 rounded text-xs ${underinsurancePercent > 0 ? 'bg-red-500/15 text-red-500' : 'bg-green-500/15 text-green-400'}`}>
                    {underinsurancePercent > 0 ? `${underinsurancePercent} %` : '0 % (Bez podpojištění)'}
                  </span>
                </div>
                <div className="space-y-3 text-xs leading-loose">
                  <p>
                    <span className="text-slate-400 font-medium block">Pravidlo výpočtu (poměr krytí):</span>
                    Sjednaný limit ({insuranceSum.toLocaleString()} Kč) / Reálná hodnota ({actualValue.toLocaleString()} Kč) = {' '}
                    <strong className="text-white font-mono">{(ratio * 100).toFixed(1)}% plnění</strong>.
                  </p>
                  <div className="pt-2">
                    <span className="text-slate-400 font-medium block">Aplikace na vaši zadanou škodu ({damageSum.toLocaleString()} Kč):</span>
                    {underinsurancePercent > 0 ? (
                      <div className="mt-1 space-y-2">
                        <span>
                          Pojišťovna vezme škodu ({damageSum.toLocaleString()} Kč) a zkrátí ji o procento podpojištění ({underinsurancePercent} %).
                        </span>
                        <span className="block">
                          Zkrácený nárok: <strong className="text-[#1ebd85] font-mono">{(damageSum * ratio).toLocaleString()} Kč</strong>.
                        </span>
                        {damageSum * ratio > insuranceSum ? (
                          <span className="block text-red-400 leading-normal">
                            Jelikož vypočtená částka přesahuje sjednaný limit ve vaší smlouvě ({insuranceSum.toLocaleString()} Kč), pojišťovna uplatní limit a vyplatí maximálně: <strong className="text-[#1ebd85] font-mono">{insuranceSum.toLocaleString()} Kč</strong>.
                          </span>
                        ) : (
                          <span className="block text-slate-300 leading-normal">
                            Jelikož tato částka nepřesahuje sjednaný limit ve smlouvě ({insuranceSum.toLocaleString()} Kč), pojišťovna vám vyplatí plných <strong className="text-[#1ebd85] font-mono">{Math.floor(payout).toLocaleString()} Kč</strong>.
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="text-slate-300">Vaše smlouva nemá podpojištění. Pojišťovna vám v případě škody vyplatí plných <strong className="text-[#1ebd85] font-mono">{damageSum.toLocaleString()} Kč</strong>.</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-[#10233d]/30 border border-white/5 p-4 rounded-xl text-xs text-slate-400 flex items-center gap-3">
                <span className="text-lg">💡</span>
                <span>
                  Posouvejte jezdce v simulátoru výše a sledujte, jak se výpočet a poměrové krácení okamžitě mění pro jakoukoli modelovou i reálnou výši škody.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
const DefenseSection = () => (
  <section id="jak-se-branit" className="py-24 px-6 bg-[#040c14]">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-12 items-stretch">
        <div className="flex-[1.5] bg-[#0e223d]/60 border border-white/10 rounded-[2.5rem] p-10 lg:p-12 flex flex-col justify-between shadow-2xl">
          <div>
            <h2 className="text-3xl lg:text-5xl font-black text-white tracking-tight uppercase mb-10">
              Jak se efektivně bránit?
            </h2>
            <div className="space-y-10">
              {[
                { 
                  title: "Automatická indexace", 
                  desc: "Zvolte dobrovolné navýšení limitů plnění v přímé vazbě na oficiální růst cen stavebního sektoru České národní banky." 
                },
                { 
                  title: "Dvouletý cyklus revize", 
                  desc: "Nové doplňky interiéru, doplňkové fotovoltaické systémy nebo bazén by měly okamžitě projít zrychleným auditem." 
                },
                { 
                  title: "Aktuální reprodukční cena", 
                  desc: "Smlouva musí být vždy sjednána na cenu nového postavení, nikoli na tzv. časovou nebo opotřebenou hodnotu." 
                }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#1ebd85] to-[#0d865b] text-white rounded-xl flex items-center justify-center font-black text-lg shadow-md shadow-[#1ebd85]/10">
                    0{i + 1}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold uppercase text-white mb-2 tracking-tight group-hover:text-[#1ebd85] transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-slate-400 font-medium text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="flex-1 grid grid-cols-2 gap-6">
          <div className="bg-[#0e223d]/40 border border-white/5 rounded-[2rem] flex flex-col items-center justify-center p-8 text-center">
            <span className="text-5xl font-black text-red-500 font-mono mb-2">75%</span>
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 leading-snug">
              Smluv sjednaných před rokem 2024 je zastaralých
            </span>
          </div>
          <div className="bg-[#10233d] border border-white/10 rounded-[2rem] flex flex-col items-center justify-center p-8 text-center text-white">
            <Logo className="w-16 h-16 mb-4" withBackground={false} />
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#1ebd85] leading-snug">
              Odborně certifikovaný postup
            </span>
          </div>
          <div 
            onClick={() => scrollToAudit()}
            role="button"
            className="col-span-2 bg-gradient-to-r from-[#1ebd85] to-[#12865b] rounded-[2rem] p-10 text-white relative overflow-hidden group shadow-lg shadow-[#1ebd85]/10 cursor-pointer transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] hover:brightness-105 hover:shadow-[#1ebd85]/20 text-left"
          >
            <div className="relative z-10 max-w-sm">
              <h4 className="text-2xl lg:text-3xl font-extrabold uppercase tracking-tight leading-none mb-4">
                Chraňte své životní úspory
              </h4>
              <p className="text-sm font-medium leading-relaxed text-blue-50">
                Preventivní revize existující smlouvy trvá jen pár okamžiků, ale ušetří i miliony korun.
              </p>
            </div>
            <ArrowRight className="absolute right-8 bottom-8 w-16 h-16 opacity-10 group-hover:translate-x-3 transition-transform duration-500" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

const LeadForm = () => {
  const [propertyType, setPropertyType] = useState('Rodinný dům');
  const [name, setName] = useState('');
  const [prijmeni, setPrijmeni] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);
  const [countdown, setCountdown] = useState(10);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleResetAll = () => {
    // Scroll smoothly to home page (top of the page)
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Clear react states so everything becomes clean immediately
    setSuccess(false);
    setName('');
    setPrijmeni('');
    setPhone('');
    setEmail('');
    setErrorMsg('');
    setIsSubmitting(false);
    
    // Clear temporary calculator tracking keys from localStorage
    localStorage.removeItem('calc_actualValue');
    localStorage.removeItem('calc_insuranceSum');
    localStorage.removeItem('calc_damageSum');
    localStorage.removeItem('calc_payout');
    localStorage.removeItem('calc_gap');
    localStorage.removeItem('calc_underinsurancePercent');
  };

  const handleResetOnlyForm = () => {
    setSuccess(false);
    setName('');
    setPrijmeni('');
    setPhone('');
    setEmail('');
    setErrorMsg('');
    setIsSubmitting(false);

    // Scroll softly to the thank-you block to align nicely on the form
    setTimeout(() => {
      const parentBlock = document.getElementById("audit-zdarma");
      if (parentBlock) {
        parentBlock.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  useEffect(() => {
    if (!success) return;

    // Scroll to the thank-you block softly
    const scrollT = setTimeout(() => {
      const parentBlock = document.getElementById("audit-zdarma");
      if (parentBlock) {
        parentBlock.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 150);

    setCountdown(10);
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleResetAll();
          return 10;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearTimeout(scrollT);
      clearInterval(interval);
    };
  }, [success]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!name || !prijmeni || !phone || !email) {
      setErrorMsg('Prosím vyplňte všechna povinná pole.');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);

    // Fetch calculator values from localStorage
    const actualValueStr = localStorage.getItem('calc_actualValue');
    const insuranceSumStr = localStorage.getItem('calc_insuranceSum');
    const damageSumStr = localStorage.getItem('calc_damageSum');
    const payoutStr = localStorage.getItem('calc_payout');
    const gapStr = localStorage.getItem('calc_gap');
    const underinsurancePercentStr = localStorage.getItem('calc_underinsurancePercent');

    const leadData = {
      name: `${name} ${prijmeni}`.trim(),
      jmeno: name,
      prijmeni: prijmeni,
      phone,
      telefon: phone,
      email,
      propertyType,
      typ_nemovitosti: propertyType,
      actualValue: actualValueStr ? Number(actualValueStr) : undefined,
      insuranceSum: insuranceSumStr ? Number(insuranceSumStr) : undefined,
      damageSum: damageSumStr ? Number(damageSumStr) : undefined,
      payout: payoutStr ? Number(payoutStr) : undefined,
      gap: gapStr ? Number(gapStr) : undefined,
      underinsurancePercent: underinsurancePercentStr ? Number(underinsurancePercentStr) : undefined
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      controller.abort();
    }, 10000); // 10 seconds timeout

    try {
      // Submit exclusively to our local Express server API, which handles fast background GAS forwarding and SMTP emails
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(leadData),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      if (!response.ok) {
        throw new Error('Chyba při odesílání.');
      }
      const data = await response.json();
      console.log('Server response:', data);
      setSuccess(true);
    } catch (err: any) {
      clearTimeout(timeoutId);
      console.error('Error submitting to node backend API:', err);
      if (err.name === 'AbortError') {
        setErrorMsg('Odesílání trvá příliš dlouho. Zkontrolujte připojení a zkuste to prosím znovu.');
      } else {
        setErrorMsg('Došlo k chybě při odesílání údajů. Zkuste to prosím znovu.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="audit-zdarma" className="py-24 px-6 bg-gradient-to-b from-[#040c17] to-[#01060d]">
      <div className="mx-auto max-w-4xl transition-all duration-500 ease-out">
        <div className="bg-gradient-to-br from-[#0e223d] to-[#040c17] border border-white/10 rounded-[3rem] p-5 sm:p-10 lg:p-16 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#1ebd85]/5 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="relative z-10 text-center mx-auto space-y-8 transition-all duration-500 ease-out max-w-2xl">
            <Logo className="w-16 h-16 mx-auto mb-2" withBackground={false} />
            
            {!success && (
              <div className="space-y-3">
                <h2 className="text-3xl lg:text-5xl font-black text-white uppercase tracking-tight">
                  Získejte pojistný audit zcela zdarma
                </h2>
                <p className="text-slate-450 text-sm lg:text-base text-slate-400 font-medium leading-relaxed">
                  Nezávazná a diskrétní revize smlouvy licencovaným odborníkem. Vyplňte formulář a my se vám ozveme do 24 hodin.
                </p>
              </div>
            )}

            <AnimatePresence mode="wait">
              {!success ? (
                <motion.form 
                  onSubmit={handleSubmit}
                  className="space-y-6 text-left"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <input type="hidden" name="typ_nemovitosti" value={propertyType} />
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'Rodinný dům', label: 'Rodinný dům', icon: <Home className="w-5 h-5 text-[#1ebd85]" /> },
                      { id: 'Byt', label: 'Byt', icon: <Building2 className="w-5 h-5 text-[#1ebd85]" /> },
                      { id: 'Jiná stavba', label: 'Jiná stavba', icon: <Trees className="w-5 h-5 text-[#1ebd85]" /> }
                    ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setPropertyType(t.id)}
                        className={`p-4 rounded-xl border font-bold text-[10px] md:text-xs uppercase tracking-wider flex flex-col items-center gap-2 transition-all cursor-pointer ${
                          propertyType === t.id 
                            ? 'bg-[#1ebd85]/20 border-[#1ebd85] text-white shadow-lg shadow-[#1ebd85]/10' 
                            : 'bg-[#10233d]/40 border-white/5 text-slate-400 hover:border-white/10 hover:text-white'
                        }`}
                      >
                        <div className={`p-2 rounded-lg ${propertyType === t.id ? 'bg-[#1ebd85]/20' : 'bg-[#10233d]/60'} transition-all`}>
                          {t.icon}
                        </div>
                        <span className="text-[10px] md:text-[11px] whitespace-nowrap">{t.label}</span>
                      </button>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-2">Jméno</label>
                        <input 
                          type="text" 
                          name="jmeno"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Napište jméno..." 
                          className="w-full bg-[#10233d]/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#1ebd85] placeholder-slate-600 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-2">Příjmení</label>
                        <input 
                          type="text" 
                          name="prijmeni"
                          value={prijmeni}
                          onChange={(e) => setPrijmeni(e.target.value)}
                          placeholder="Napište příjmení..." 
                          className="w-full bg-[#10233d]/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#1ebd85] placeholder-slate-600 transition-colors"
                        />
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-2">Telefonní Číslo</label>
                        <input 
                          type="tel" 
                          name="telefon"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+420 777 777 777" 
                          className="w-full bg-[#10233d]/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#1ebd85] placeholder-slate-600 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-2">E-mailová adresa</label>
                        <input 
                          type="email" 
                          name="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="jmeno@domena.cz" 
                          className="w-full bg-[#10233d]/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#1ebd85] placeholder-slate-600 transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {errorMsg && (
                    <p className="text-red-400 font-bold text-xs font-mono">{errorMsg}</p>
                  )}

                  <div className="pt-2">
                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4.5 bg-gradient-to-r from-[#31d195] to-[#12865b] text-white rounded-xl font-extrabold text-sm uppercase tracking-widest transition-all shadow-lg shadow-[#1ebd85]/20 hover:scale-[1.01] hover:opacity-95 disabled:hover:scale-100 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Odesílám...</span>
                        </>
                      ) : (
                        <span>Odeslat žádost o telefonický kontakt →</span>
                      )}
                    </button>
                  </div>
                  <p className="text-[10px] text-slate-500 font-medium text-center">
                    Kliknutím na tlačítko souhlasíte se zpracováním osobních údajů v souladu s GDPR.
                  </p>
                </motion.form>
              ) : (
                <motion.div 
                  className="space-y-6 w-full text-center py-6"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  key="booking-success"
                >
                  <div className="bg-[#1ebd85]/10 border border-[#1ebd85]/20 p-8 sm:p-12 rounded-[2.5rem] max-w-xl mx-auto shadow-2xl shadow-[#1ebd85]/5 space-y-6 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#1ebd85] to-[#12865b]" />
                    
                    <div className="w-16 h-16 bg-[#1ebd85]/20 text-[#1ebd85] rounded-full flex items-center justify-center mx-auto text-3xl">
                      🎉
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-2xl lg:text-3xl font-black text-white uppercase tracking-tight">
                        Děkujeme za odeslání údajů!
                      </h3>
                      <p className="text-sm font-semibold text-slate-200 leading-relaxed max-w-md mx-auto">
                        Vaše údaje byly úspěšně zaregistrovány do systému.
                      </p>
                      <p className="text-xs text-slate-400 leading-relaxed max-w-md mx-auto font-medium">
                        Náš licencovaný specialista se vám v co nejkratší době ozve na uvedené telefonní číslo a e-mail pro bezplatný a nezávazný rozbor vaší pojistné smlouvy.
                      </p>

                      <div className="pt-4 flex justify-center w-full">
                        <button
                          onClick={handleResetOnlyForm}
                          type="button"
                          className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-[#1ebd85] to-[#12865b] hover:opacity-95 text-white rounded-xl font-extrabold text-xs uppercase tracking-widest transition-all shadow-lg shadow-[#1ebd85]/20 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                        >
                          Chci odeslat další poptávku s jinými údaji →
                        </button>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/5 flex flex-col items-center gap-3">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                        <span className="w-2 h-2 bg-[#1ebd85] rounded-full animate-ping" />
                        Za <span className="text-white font-mono font-black text-sm">{countdown}</span> sekund vás přesměrujeme zpět...
                      </div>
                      <button
                        onClick={handleResetAll}
                        className="text-[10px] uppercase tracking-widest font-extrabold text-[#1ebd85] hover:text-white transition-colors underline cursor-pointer"
                      >
                        Zpět na kalkulačku ihned
                      </button>
                    </div>
                  </div>

                  {/* Velké tlačítko zpět pod oknem */}
                  <div className="pt-4 max-w-xl mx-auto flex justify-center">
                    <button
                      onClick={handleResetAll}
                      className="inline-flex items-center gap-2.5 px-8 py-4.5 bg-gradient-to-r from-[#31d195] to-[#12865b] hover:opacity-95 hover:scale-[1.01] active:scale-[0.99] text-white font-black text-xs sm:text-sm uppercase tracking-widest rounded-2xl transition-all shadow-xl shadow-[#1ebd85]/20 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Zpět na hlavní stránku
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ onNavigate, onBrandClick }: { onNavigate?: (tab: 'gdpr' | 'cookies' | 'terms') => void, onBrandClick?: () => void }) => (
  <footer className="py-16 bg-[#01060d] border-t border-white/5 px-6 shrink-0 z-10 relative">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <button 
        onClick={() => {
          onBrandClick?.();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }} 
        className="flex items-center gap-3.5 hover:opacity-90 transition-opacity bg-transparent border-0 cursor-pointer p-0 text-left"
      >
        <Logo className="w-10 h-10" withBackground={false} />
        <span className="font-black text-white text-lg lg:text-xl uppercase tracking-tight">
          konec podpojištění<span className="text-[#1ebd85]">.cz</span>
        </span>
      </button>
      <nav className="flex flex-wrap justify-center gap-8 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
        <button 
          onClick={() => onNavigate?.('gdpr')} 
          className="hover:text-white transition-colors bg-transparent border-0 cursor-pointer p-0 font-bold uppercase text-[11px] tracking-[0.2em] text-slate-500 focus:outline-none"
        >
          GDPR
        </button>
        <button 
          onClick={() => onNavigate?.('cookies')} 
          className="hover:text-white transition-colors bg-transparent border-0 cursor-pointer p-0 font-bold uppercase text-[11px] tracking-[0.2em] text-slate-500 focus:outline-none"
        >
          Zásady cookies
        </button>
        <button 
          onClick={() => onNavigate?.('terms')} 
          className="hover:text-white transition-colors bg-transparent border-0 cursor-pointer p-0 font-bold uppercase text-[11px] tracking-[0.2em] text-slate-500 focus:outline-none"
        >
          Všeobecné podmínky
        </button>
      </nav>
      <div className="flex items-center gap-3 bg-[#0a1424] border border-white/5 py-2 px-4 rounded-full">
        <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#1ebd85]">Audit aktivní</span>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 text-center">
      <p className="text-slate-600 text-[10px] font-bold uppercase tracking-widest">
        © {new Date().getFullYear()} KONEC PODPOJIŠTĚNÍ. VEŠKERÁ PRÁVA VYHRAZENA. VŠECHNY SLUŽBY JSOU NEZÁVAZNÉ A BEZPLATNÉ.
      </p>
    </div>
  </footer>
);

export default function App() {
  const [activeDoc, setActiveDoc] = useState<'main' | 'gdpr' | 'cookies' | 'terms'>('main');

  const handleNavigate = (tab: 'gdpr' | 'cookies' | 'terms') => {
    setActiveDoc(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#040c17] font-sans text-slate-200 selection:bg-[#1ebd85] selection:text-white">
      <Navbar onBrandClick={() => setActiveDoc('main')} />
      <main>
        {activeDoc === 'main' ? (
          <>
            <Hero />
            <InfoSection />
            <Calculator />
            <DefenseSection />
            <LeadForm />
          </>
        ) : (
          <LegalDocs activeTab={activeDoc} onTabChange={(tab) => setActiveDoc(tab)} onClose={() => setActiveDoc('main')} />
        )}
      </main>
      <Footer onNavigate={handleNavigate} onBrandClick={() => setActiveDoc('main')} />
      <CookieConsent onNavigate={handleNavigate} />
    </div>
  );
}
