import React from 'react';
import { motion } from 'motion/react';
import { Shield, FileText, Cookie, ArrowLeft, Check } from 'lucide-react';

interface LegalDocsProps {
  activeTab: 'gdpr' | 'cookies' | 'terms';
  onTabChange: (tab: 'gdpr' | 'cookies' | 'terms') => void;
  onClose: () => void;
}

export const LegalDocs: React.FC<LegalDocsProps> = ({ activeTab, onTabChange, onClose }) => {

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const tabs = [
    { id: 'gdpr', label: 'GDPR', icon: Shield },
    { id: 'cookies', label: 'Zásady cookies', icon: Cookie },
    { id: 'terms', label: 'Všeobecné podmínky', icon: FileText },
  ] as const;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#040c17] via-[#091b33] to-[#040c14] text-slate-200 pt-32 pb-24 px-6 relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#1ebd85]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[400px] h-[400px] bg-[#10233d]/30 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 space-y-8">
        {/* Back Button */}
        <div className="flex items-center justify-between">
          <button
            onClick={onClose}
            className="group inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#10233d] border border-white/10 hover:border-white/20 hover:bg-[#10233d]/80 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Zpět na hlavní stránku
          </button>

          <span className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1ebd85]/10 border border-[#1ebd85]/20 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-[#1ebd85]">
            Právní informace / Dokumenty
          </span>
        </div>

        {/* Tab Navigation */}
        <div className="bg-[#050e18]/80 border border-white/5 p-2 rounded-2xl sm:rounded-3xl grid grid-cols-3 gap-1.5 sm:gap-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3 px-1 sm:px-4 rounded-xl sm:rounded-2xl transition-all text-center select-none cursor-pointer text-xs sm:text-sm font-bold uppercase tracking-wider sm:tracking-widest ${
                  isActive
                    ? 'bg-gradient-to-r from-[#1ebd85] to-[#12865b] text-white shadow-lg shadow-[#1ebd85]/10'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Document Container */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-[#050e18]/60 border border-white/5 rounded-[2rem] p-8 sm:p-12 shadow-2xl relative"
        >
          {activeTab === 'gdpr' && (
            <div className="space-y-8 text-slate-300 text-sm leading-relaxed">
              <div className="space-y-3">
                <span className="text-[#1ebd85] text-xs font-bold uppercase tracking-widest">Zásady ochrany osobních údajů</span>
                <h1 className="text-2xl sm:text-4.5xl font-black text-white uppercase tracking-tight leading-[1.1]">
                  GDPR a ochrana osobních údajů
                </h1>
                <p className="text-xs text-slate-400">Poslední aktualizace: 2. června 2026</p>
              </div>

              <div className="h-px bg-white/5" />

              <div className="space-y-4">
                <h3 className="text-white font-extrabold text-base uppercase tracking-wider">1. Správce osobních údajů</h3>
                <p>
                  Provozovatelem internetového portálu <strong>konecpodpojisteni.cz</strong> a správcem vašich osobních údajů je:
                </p>
                <div className="bg-[#10233d]/40 border border-white/5 rounded-2xl p-6 space-y-2 text-xs">
                  <p><strong className="text-white font-bold">Michal Petrydes</strong></p>
                  <p>Kontaktní e-mail: <a href="mailto:michal@michalpetrydes.cz" className="text-[#1ebd85] hover:underline font-bold">michal@michalpetrydes.cz</a></p>
                  <p>Účel: Poskytování bezplatných, nezávazných konzultací a auditů pojištění nemovitostí.</p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-white font-extrabold text-base uppercase tracking-wider">2. Jaké osobní údaje zpracováváme</h3>
                <p>Zpracováváme pouze údaje nezbytné pro možnost telefonického nebo e-mailového kontaktování klienta za účelem vyhodnocení pojistného auditu:</p>
                <ul className="space-y-2">
                  <li className="flex gap-2.5 items-start">
                    <Check className="w-4 h-4 text-[#1ebd85] shrink-0 mt-0.5" />
                    <span><strong>Jméno a příjmení:</strong> Pro správné oslovení a identifikaci při kontaktu.</span>
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <Check className="w-4 h-4 text-[#1ebd85] shrink-0 mt-0.5" />
                    <span><strong>Telefonní číslo:</strong> Pro realizaci bezplatné telefonické konzultace a upřesnění parametrů podpojištění.</span>
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <Check className="w-4 h-4 text-[#1ebd85] shrink-0 mt-0.5" />
                    <span><strong>E-mailová adresa:</strong> Pro odeslání potvrzení rezervace termínu schůzky a výsledků kalkulace.</span>
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <Check className="w-4 h-4 text-[#1ebd85] shrink-0 mt-0.5" />
                    <span><strong>Parametry nemovitosti v kalkulátoru:</strong> (např. typ majetku, odhadovaná hodnota nemovitosti, stávající pojistná částka). Tyto hodnoty slouží výhradně pro výpočet podpojištění v simulačním algoritmu.</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-white font-extrabold text-base uppercase tracking-wider">3. Zákonný důvod a účel zpracování</h3>
                <p>Zpracování osobních údajů probíhá na základě těchto právních titulů:</p>
                <ul className="space-y-2.5 list-disc pl-5">
                  <li><strong>Plnění nezávazné smlouvy / služby na vaši žádost:</strong> Vyplněním kontaktního formuláře požadujete bezplatný pojišťovací audit a telefonické kontaktování.</li>
                  <li><strong>Oprávněný zájem:</strong> Zajištění řádného fungování kalkulátoru, obrana proti spamu a technické zabezpečení webu.</li>
                  <li><strong>Váš výslovný souhlas:</strong> Pro případné budoucí marketingové nabídky, pokud je samostatně odsouhlasíte.</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-white font-extrabold text-base uppercase tracking-wider">4. Doba uchování vašich údajů</h3>
                <p>
                  Vaše osobní údaje uchováváme po dobu nezbytnou k vyřízení vašeho požadavku (zpracování auditu nemovitosti a následná telefonická konzultace), nejdéle však <strong>5 let</strong> pro případ následné komunikace nebo obhajoby našich právních zájmů, pokud příslušné zákony nevyžadují delší uchovávání.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-white font-extrabold text-base uppercase tracking-wider">5. Kdo má k údajům přístup (Příjemci)</h3>
                <p>
                  Osobní údaje jsou v bezpečí. Přístup k nim má pouze správce (Michal Petrydes) a nezbytní smluvní partneři zabezpečující technický provoz (poskytovatel hostingu, e-mailová platforma pro přenos zpráv a kalendářový systém Cal.com pro scheduling schůzek). Údaje zásadně neprodáváme ani neposkytujeme žádným třetím stranám pro reklamní kampaně bez vašeho vyjádřeného vědomí.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-white font-extrabold text-base uppercase tracking-wider">6. Práva subjektů údajů</h3>
                <p>Podle nařízení GDPR máte plné právo kdykoliv:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                  <div className="bg-[#10233d]/20 border border-white/5 rounded-xl p-4">
                    <strong className="text-white block mb-1">Právo na přístup a opravu</strong>
                    Můžete se dotázat, jaké údaje o vás zpracováváme a požadovat jejich opravu, pokud jsou nepřesné.
                  </div>
                  <div className="bg-[#10233d]/20 border border-white/5 rounded-xl p-4">
                    <strong className="text-white block mb-1">Právo na výmaz ("být zapomenut")</strong>
                    Můžete požádat o okamžité smazání svých kontaktních údajů z naší databáze zasláním e-mailu správci.
                  </div>
                  <div className="bg-[#10233d]/20 border border-white/5 rounded-xl p-4">
                    <strong className="text-white block mb-1">Právo vznést námitku</strong>
                    Máte právo nesouhlasit se zpracováním prováděným na základě oprávněného zájmu.
                  </div>
                  <div className="bg-[#10233d]/20 border border-white/5 rounded-xl p-4">
                    <strong className="text-white block mb-1">Právo na odvolání souhlasu</strong>
                    Kdykoliv můžete odvolat svůj dobrovolný souhlas, aniž by tím byla dotčena zákonnost zpracování před jeho odvoláním.
                  </div>
                </div>
                <p className="text-xs text-slate-400 mt-2">
                  Pro uplatnění jakéhokoliv z těchto práv kontaktujte správce na e-mailové adrese <strong>michal@michalpetrydes.cz</strong>. Máte rovněž právo podat stížnost u Úřadu pro ochranu osobních údajů (ÚOOÚ).
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-white font-extrabold text-base uppercase tracking-wider">7. Zabezpečení vašich informací</h3>
                <p>
                  Data jsou přenášena výhradně šifrovaným protokolem HTTPS. Servery, na kterých jsou e-maily a data zpracovávány, jsou umístěny v zabezpečených evropských datových centrech s nepřetržitým monitoringem. Používáme moderní bezpečnostní opatření, abychom zamezili neoprávněnému přístupu, změně či zneužití vašich osobních informací.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'cookies' && (
            <div className="space-y-8 text-slate-300 text-sm leading-relaxed">
              <div className="space-y-3">
                <span className="text-[#1ebd85] text-xs font-bold uppercase tracking-widest">Zásady používání souborů cookies</span>
                <h1 className="text-2xl sm:text-4.5xl font-black text-white uppercase tracking-tight leading-[1.1]">
                  Zásady cookies
                </h1>
                <p className="text-xs text-slate-400">Poslední aktualizace: 2. června 2026</p>
              </div>

              <div className="h-px bg-white/5" />

              <div className="space-y-4">
                <h3 className="text-white font-extrabold text-base uppercase tracking-wider">Co jsou soubory cookies?</h3>
                <p>
                  Cookies jsou malé textové soubory, které navštívené webové stránky ukládají do vašeho počítače, tabletu nebo chytrého telefonu. Umožňují webu zapamatovat si informace o vaší návštěvě, například vaše kalkulační parametry, aby pro vás byl další nákup nebo návštěva snazší a užitečnější.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-white font-extrabold text-base uppercase tracking-wider">Jaké cookies používáme a proč</h3>
                <p>Naše webové stránky používají následující kategorie cookies:</p>

                <div className="space-y-3.5 pt-2">
                  <div className="border border-white/5 rounded-2xl p-5 bg-[#10233d]/25 space-y-1">
                    <span className="inline-block px-2.5 py-0.5 bg-sky-500/10 border border-sky-500/20 text-sky-400 font-bold uppercase tracking-widest rounded text-[9px]">Nezbytné cookies</span>
                    <strong className="text-white block text-sm">Technické a funkční</strong>
                    <p className="text-xs text-slate-300">
                      Tyto soubory cookies jsou nezbytné pro správné fungování webu a jeho základních funkcí (např. uložení rozpracovaných čísel do kalkulátoru, navigace a správné zobrazení interaktivních prvků). Bez nich by web nemohl bezchybně fungovat.
                    </p>
                  </div>

                  <div className="border border-white/5 rounded-2xl p-5 bg-[#10233d]/25 space-y-1">
                    <span className="inline-block px-2.5 py-0.5 bg-[#1ebd85]/10 border border-[#1ebd85]/20 text-[#1ebd85] font-bold uppercase tracking-widest rounded text-[9px]">Analytické cookies</span>
                    <strong className="text-white block text-sm">Výkonnostní statistiky</strong>
                    <p className="text-xs text-slate-300">
                      Pomáhají nám pochopit, jak návštěvníci interagují s webem (podíl podpodjištění v kalkulačce, míra dokončení formulářů). Měření je zcela anonymizované a data slouží pro průběžné zlepšování rozhraní a odezvy webu.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-white font-extrabold text-base uppercase tracking-wider">Možnosti kontroly a zakázání cookies</h3>
                <p>
                  Většina internetových prohlížečů přijímá cookies automaticky již ve výchozím nastavení. Máte však možnost nastavení svého prohlížeče změnit a ukládání cookies zakázat, případně nastavit, aby vás prohlížeč na odeslání cookies vždy upozornil.
                </p>
                <p>
                  Upozorňujeme, že zakázání nezbytných souborů cookies může negativně ovlivnit funkčnost kalkulačky pro výpočet podpojištění a omezit plynulost uživatelského zážitku při rezervacích schůzek.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-white font-extrabold text-base uppercase tracking-wider">Vymazání cookies</h3>
                <p>
                  Uložené soubory cookies můžete ze svého zařízení kdykoliv smazat prostřednictvím historie prohlížení ve vašem prohlížeči (stisknutím klávesové zkratky Ctrl + Shift + Delete).
                </p>
              </div>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="space-y-8 text-slate-300 text-sm leading-relaxed">
              <div className="space-y-3">
                <span className="text-[#1ebd85] text-xs font-bold uppercase tracking-widest">Všeobecné obchodní podmínky</span>
                <h1 className="text-2xl sm:text-4.5xl font-black text-white uppercase tracking-tight leading-[1.1]">
                  Všeobecné podmínky užívání
                </h1>
                <p className="text-xs text-slate-400">Poslední aktualizace: 2. června 2026</p>
              </div>

              <div className="h-px bg-white/5" />

              <div className="space-y-4">
                <h3 className="text-white font-extrabold text-base uppercase tracking-wider">1. Úvodní ustanovení</h3>
                <p>
                  Tyto Všeobecné podmínky upravují používání webového kalkulátoru a sjednávání konzultací na portálu <strong>konecpodpojisteni.cz</strong>. Vstupem na tyto stránky, zadáním hodnot do kalkulačky nebo registrací k bezplatné konzultaci vyjadřujete bezvýhradný souhlas s těmito podmínkami.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-white font-extrabold text-base uppercase tracking-wider">2. Bezplatnost a nezávaznost služeb</h3>
                <p>
                  Všechny služby, výpočty a konzultace poskytované na tomto portálu jsou pro klienty <strong>zcela bezplatné a nezávazné</strong>. Výpočet simulátoru podpojištění ani odeslání kontaktního formuláře vás nezavazuje k uzavření jakékoliv smlouvy ani k placení jakýchkoliv poplatků.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-white font-extrabold text-base uppercase tracking-wider">3. Povaha výpočtů a kalkulačky</h3>
                <p>
                  Výstupy a výpočty kalkulačky krácení plnění na tomto webu mají <strong>čistě informativní, ilustrační a modelový charakter</strong>. Jsou založeny na matematických poměrech vycházejících z obecných metodik pojišťoven k určování podpojištění.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-white font-extrabold text-base uppercase tracking-wider">4. Práva a povinnosti uživatelů</h3>
                <p>
                  Uživatel se zavazuje uvádět v kontaktním a rezervačním formuláři pouze pravdivé a aktuální osobní a kontaktní údaje. Je zakázáno zneužívat formuláře k posílání nevyžádaných obchodních sdělení (spamu) či k poškozování bezpečnosti portálu.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-white font-extrabold text-base uppercase tracking-wider">5. Omezení odpovědnosti</h3>
                <p>
                  Provozovatel nenese odpovědnost za jakékoliv případné přímé či nepřímé finanční, materiální či nemajetkové škody vzniklé na základě spoléhání se na modelové výstupy kalkulačky bez dodatečné odborné konzultace. Doporučujeme vždy situaci zkonzultovat individuálně.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-white font-extrabold text-base uppercase tracking-wider">6. Závěrečná ustanovení</h3>
                <p>
                  Provozovatel si vyhrazuje právo tyto podmínky i funkčnost kalkulačky kdykoliv bez předchozího upozornění aktualizovat či měnit. Tyto podmínky jsou platné a účinné od 2. června 2026.
                </p>
              </div>
            </div>
          )}

          {/* Quick Back Inline Link */}
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6">
            <button
              onClick={onClose}
              className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              Zpět na webovou kalkulačku
            </button>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
              konecpodpojisteni.cz
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
