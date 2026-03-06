"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const plans = [
  {
    tier: "Starter",
    monthlyPrice: 29,
    yearlyPrice: 24,
    desc: "Perfekt für Einsteiger, die flexibel bleiben wollen.",
    featured: false,
    features: [
      { text: "Zugang Mo–Fr, 07–22 Uhr", ok: true },
      { text: "Gerätetraining", ok: true },
      { text: "1 Gruppenkurs/Woche", ok: true },
      { text: "Umkleiden & Duschen", ok: true },
      { text: "Wellness & Sauna", ok: false },
      { text: "Personal Training", ok: false },
      { text: "Ernährungsberatung", ok: false },
      { text: "Member App", ok: true },
    ],
  },
  {
    tier: "Pro",
    monthlyPrice: 49,
    yearlyPrice: 39,
    desc: "Unser beliebtester Plan für ernsthafte Fitness-Enthusiasten.",
    featured: true,
    features: [
      { text: "Unbegrenzter Zugang 24/7", ok: true },
      { text: "Gerätetraining", ok: true },
      { text: "Unbegrenzte Gruppenkurse", ok: true },
      { text: "Umkleiden & Duschen", ok: true },
      { text: "Wellness & Sauna", ok: true },
      { text: "1 Personal Training/Monat", ok: true },
      { text: "Ernährungsberatung", ok: false },
      { text: "Member App + Trainingsplan", ok: true },
    ],
  },
  {
    tier: "Elite",
    monthlyPrice: 89,
    yearlyPrice: 72,
    desc: "Das komplette Paket für maximale Ergebnisse und Premium-Service.",
    featured: false,
    features: [
      { text: "Unbegrenzter Zugang 24/7", ok: true },
      { text: "Gerätetraining", ok: true },
      { text: "Unbegrenzte Gruppenkurse", ok: true },
      { text: "Umkleiden & Duschen", ok: true },
      { text: "Wellness & Sauna", ok: true },
      { text: "4 Personal Trainings/Monat", ok: true },
      { text: "Monatliche Ernährungsberatung", ok: true },
      { text: "Member App + individueller Plan", ok: true },
    ],
  },
];

const addons = [
  { name: "Personal Training (Einzelstunde)", price: "69 €" },
  { name: "10er-Karte Personal Training", price: "599 €" },
  { name: "Ernährungsberatung (Erstgespräch)", price: "Kostenlos" },
  { name: "Ernährungsplan erstellen", price: "79 €" },
  { name: "Fitness-Test & Analyse", price: "49 €" },
  { name: "Gastkarte (1 Tag)", price: "15 €" },
];

const faqs = [
  { q: "Gibt es eine Mindestlaufzeit?", a: "Beim Monatsabonnement gibt es keine Mindestlaufzeit – du kannst monatlich kündigen. Beim Jahresabo sparst du bis zu 20% und zahlst einmalig oder in Quartalsraten." },
  { q: "Kann ich das Studio erst testen?", a: "Ja! Du kannst jederzeit ein kostenloses Probetraining buchen. Melde dich einfach über unser Kontaktformular an." },
  { q: "Wie funktioniert das 24/7-Zugangsystem?", a: "Mit deiner Member-App oder -Karte hast du beim Pro und Elite Plan rund um die Uhr Zutritt zum Studio." },
  { q: "Kann ich mein Abonnement pausieren?", a: "Ja, bis zu 2 Mal pro Jahr für jeweils max. 4 Wochen (z.B. bei Urlaub oder Krankheit)." },
  { q: "Gibt es Rabatte für Studenten oder Familien?", a: "Ja! Studenten erhalten 20% Rabatt gegen Vorlage des Studentenausweises. Für Familientarife bitte direkt anfragen." },
];

export default function PreisePage() {
  const [yearly, setYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const revealRefs = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.08 }
    );
    revealRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const addRef = (el: HTMLElement | null) => {
    if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el);
  };

  return (
    <>
      {/* HERO */}
      <section className="pt-36 pb-20 relative overflow-hidden grid-bg text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[radial-gradient(circle,rgba(255,77,0,0.1)_0%,transparent_70%)] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <span className="text-[#ff4d00] text-xs font-bold tracking-[0.2em] uppercase">Mitgliedschaft</span>
          <h1 className="font-black uppercase text-[clamp(2.5rem,7vw,5rem)] leading-[0.95] mt-2 mb-6">
            INVESTIERE IN<br />
            <span className="gradient-text">DICH SELBST</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed mb-8">
            Faire Preise, transparente Konditionen, keine versteckten Kosten. Wähle den Plan, der zu dir passt.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-4 bg-[#111] border border-white/8 rounded-full px-6 py-3">
            <span className={`text-sm font-bold transition-colors ${!yearly ? "text-white" : "text-gray-500"}`}>Monatlich</span>
            <button
              onClick={() => setYearly(!yearly)}
              className="relative w-12 h-6 rounded-full transition-colors duration-300"
              style={{ background: yearly ? "#ff4d00" : "rgba(255,255,255,0.1)" }}
            >
              <span
                className="absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 shadow"
                style={{ left: yearly ? "calc(100% - 20px)" : "4px" }}
              />
            </button>
            <span className={`text-sm font-bold transition-colors ${yearly ? "text-white" : "text-gray-500"}`}>
              Jährlich
            </span>
            {yearly && (
              <span className="bg-[#ff4d00]/15 border border-[#ff4d00]/30 text-[#ff4d00] text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">
                Bis zu 20% sparen
              </span>
            )}
          </div>
        </div>
      </section>

      {/* PRICING CARDS */}
      <section className="py-12 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {plans.map((plan, i) => (
              <div
                ref={addRef}
                key={plan.tier}
                className={`reveal rounded-2xl p-8 relative overflow-hidden transition-all duration-500 ${
                  plan.featured
                    ? "bg-gradient-to-b from-[#1a0500] to-[#0d0800] border border-[#ff4d00]/40 shadow-2xl shadow-[#ff4d00]/10 scale-[1.03]"
                    : "bg-[#111] border border-white/5 card-hover"
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {plan.featured && (
                  <div className="absolute top-5 right-5 bg-gradient-to-r from-[#ff4d00] to-[#ff8c00] text-white text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-full">
                    Beliebteste Wahl
                  </div>
                )}

                <div className="text-xs font-bold tracking-[0.15em] uppercase text-[#ff4d00] mb-4">{plan.tier}</div>

                <div className="flex items-end gap-1 mb-1">
                  <span className="text-gray-400 font-bold text-xl self-start mt-2">€</span>
                  <span className="font-black text-6xl text-white leading-none">
                    {yearly ? plan.yearlyPrice : plan.monthlyPrice}
                  </span>
                  <span className="text-gray-500 text-sm mb-2">/Monat</span>
                </div>

                {yearly && (
                  <div className="text-xs text-gray-500 mb-1">
                    Jährlich abgerechnet — du sparst{" "}
                    <span className="text-[#ff4d00] font-bold">
                      {((plan.monthlyPrice - plan.yearlyPrice) * 12)} €/Jahr
                    </span>
                  </div>
                )}

                <p className="text-sm text-gray-400 leading-relaxed mb-6 pt-2">{plan.desc}</p>

                <div className="h-px bg-white/6 mb-6" />

                <ul className="flex flex-col gap-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f.text} className="flex items-center gap-3 text-sm">
                      <span
                        className={`w-4.5 h-4.5 rounded-full flex items-center justify-center text-[10px] font-black flex-shrink-0 ${
                          f.ok
                            ? "bg-[#ff4d00]/15 border border-[#ff4d00]/30 text-[#ff4d00]"
                            : "bg-white/3 border border-white/8 text-gray-600"
                        }`}
                      >
                        {f.ok ? "✓" : "✕"}
                      </span>
                      <span className={f.ok ? "text-gray-300" : "text-gray-600"}>{f.text}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/kontakt"
                  className={`block text-center font-black tracking-widest uppercase text-sm py-3.5 rounded transition-all ${
                    plan.featured
                      ? "bg-gradient-to-r from-[#ff4d00] to-[#ff8c00] text-white shadow-lg shadow-[#ff4d00]/25 hover:shadow-[#ff4d00]/50 hover:-translate-y-0.5"
                      : "bg-white/5 border border-white/10 text-white hover:bg-[#ff4d00] hover:border-[#ff4d00]"
                  }`}
                >
                  {plan.tier === "Starter" ? "Starter werden" : plan.tier === "Pro" ? "Pro werden" : "Elite werden"}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADD-ONS */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={addRef} className="reveal mb-12">
            <span className="text-[#ff4d00] text-xs font-bold tracking-[0.2em] uppercase">Extras</span>
            <h2 className="font-black uppercase text-[clamp(1.8rem,4vw,3rem)] leading-tight mt-2">
              Zusatzleistungen<br />
              <span className="gradient-text">à la carte</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {addons.map((a, i) => (
              <div
                ref={addRef}
                key={a.name}
                className="reveal card-hover bg-[#111] border border-white/5 rounded-xl px-6 py-5 flex justify-between items-center"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <span className="text-sm text-gray-300">{a.name}</span>
                <span className="font-black text-[#ff4d00] text-sm ml-4 whitespace-nowrap">{a.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-[#0d0d0d]">
        <div className="max-w-3xl mx-auto px-6">
          <div ref={addRef} className="reveal mb-10 text-center">
            <span className="text-[#ff4d00] text-xs font-bold tracking-[0.2em] uppercase">FAQ</span>
            <h2 className="font-black uppercase text-[clamp(1.8rem,4vw,2.8rem)] leading-tight mt-2">
              Häufige Fragen
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {faqs.map((faq, i) => (
              <div
                ref={addRef}
                key={i}
                className="reveal bg-[#111] border border-white/5 rounded-xl overflow-hidden"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                >
                  <span className="font-bold text-sm pr-4">{faq.q}</span>
                  <span className={`text-[#ff4d00] font-black text-lg transition-transform duration-300 flex-shrink-0 ${openFaq === i ? "rotate-45" : ""}`}>
                    +
                  </span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 text-sm text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
