"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

const features = [
  { icon: "🏋️", title: "State-of-the-Art Equipment", desc: "Über 200 moderne Geräte für jeden Trainingsbereich – Kraft, Ausdauer und Mobility." },
  { icon: "🔥", title: "25+ Kurse pro Woche", desc: "Von HIIT über Yoga bis Kampfsport. Für jeden Level und jeden Geschmack." },
  { icon: "👥", title: "Zertifizierte Trainer", desc: "Unser Team aus 12 Experten steht dir mit persönlicher Beratung zur Seite." },
  { icon: "🥗", title: "Ernährungsberatung", desc: "Individuelle Ernährungspläne, die deine Fitnessziele optimal unterstützen." },
  { icon: "🧘", title: "Wellness & Sauna", desc: "Entspanne nach dem Training in unserem Wellness-Bereich mit Sauna und Dampfbad." },
  { icon: "📱", title: "Member App", desc: "Buche Kurse, tracke deinen Fortschritt und verwalte deine Mitgliedschaft – alles in einer App." },
];

const testimonials = [
  { name: "Markus R.", since: "Mitglied seit 2022", text: "Durch IRONPEAK habe ich in 8 Monaten 18kg abgenommen und mehr Muskeln aufgebaut als je zuvor. Die Trainer sind einfach top!", initials: "MR" },
  { name: "Sandra K.", since: "Mitglied seit 2021", text: "Das Studio ist immer sauber, die Atmosphäre motivierend und die Kurse abwechslungsreich. Ich trainiere hier seit 3 Jahren und komme jeden Tag gerne.", initials: "SK" },
  { name: "Tom B.", since: "Mitglied seit 2023", text: "Personal Training mit Coach Felix hat mein Leben verändert. Professionell, motivierend und wirklich auf meine Ziele zugeschnitten.", initials: "TB" },
];

export default function HomePage() {
  const revealRefs = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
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
      <section className="min-h-screen flex items-center relative overflow-hidden grid-bg">
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(255,77,0,0.12)_0%,transparent_70%)] rounded-full animate-pulse-glow pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(255,100,0,0.07)_0%,transparent_70%)] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 pt-28 pb-20 relative z-10 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#ff4d00]/10 border border-[#ff4d00]/25 rounded-full px-4 py-1.5 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d00] animate-blink" />
              <span className="text-[#ff4d00] text-xs font-bold tracking-[0.15em] uppercase">
                Neu in 2025 — Erweiterte Trainingsfläche
              </span>
            </div>

            <h1 className="font-black uppercase leading-[0.93] mb-6 text-[clamp(3.5rem,9vw,7rem)]">
              <span className="block text-white">FORGE</span>
              <span className="block gradient-text-animated">YOUR</span>
              <span className="block text-outline">LIMITS</span>
            </h1>

            <p className="text-gray-400 text-lg leading-relaxed max-w-xl mb-10">
              IRONPEAK ist mehr als ein Fitness-Studio. Es ist ein Ort, wo du dich neu erfindest –
              mit modernsten Geräten, leidenschaftlichen Trainern und einer Community, die dich pusht.
            </p>

            <div className="flex flex-wrap gap-4 mb-14">
              <Link
                href="/preise"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#ff4d00] to-[#ff8c00] text-white font-black tracking-widest uppercase text-sm px-8 py-4 rounded shadow-xl shadow-[#ff4d00]/25 hover:shadow-[#ff4d00]/50 hover:-translate-y-1 transition-all"
              >
                Mitglied werden &#8594;
              </Link>
              <Link
                href="/kurse"
                className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-white font-bold tracking-widest uppercase text-sm px-8 py-4 rounded hover:border-[#ff4d00]/40 hover:bg-[#ff4d00]/5 hover:-translate-y-1 transition-all"
              >
                Kurse entdecken
              </Link>
            </div>

            <div className="flex flex-wrap gap-10">
              {[
                { num: "2.500", suffix: "+", label: "Aktive Mitglieder" },
                { num: "12", suffix: "", label: "Top-Trainer" },
                { num: "1.800m²", suffix: "", label: "Trainingsfläche" },
                { num: "99", suffix: "%", label: "Weiterempfehlung" },
              ].map(({ num, suffix, label }) => (
                <div key={label}>
                  <span className="block font-black text-3xl text-white leading-none">
                    {num}<span className="text-[#ff4d00]">{suffix}</span>
                  </span>
                  <span className="text-xs text-gray-500 uppercase tracking-widest">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
          <span className="text-[10px] text-gray-600 tracking-[0.2em] uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-[#ff4d00] to-transparent" />
        </div>
      </section>

      {/* WHY IRONPEAK */}
      <section className="py-24 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={addRef} className="reveal mb-14">
            <span className="text-[#ff4d00] text-xs font-bold tracking-[0.2em] uppercase">Warum IRONPEAK</span>
            <h2 className="font-black uppercase text-[clamp(2rem,5vw,3.5rem)] leading-tight mt-2">
              Alles was du brauchst,<br />
              <span className="gradient-text">unter einem Dach</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <div
                ref={addRef}
                key={f.title}
                className="reveal card-hover bg-[#111] border border-white/5 rounded-xl p-7 group relative overflow-hidden"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#ff4d00] to-[#ff8c00] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                <span className="text-4xl mb-4 block">{f.icon}</span>
                <h3 className="font-black uppercase text-base mb-2 tracking-wide">{f.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="py-20 bg-gradient-to-r from-[#140600] via-[#080808] to-[#140600] border-y border-[#ff4d00]/15 relative overflow-hidden text-center">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[500px] h-[300px] bg-[radial-gradient(ellipse,rgba(255,77,0,0.1)_0%,transparent_70%)]" />
        </div>
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <h2 ref={addRef} className="reveal font-black uppercase text-[clamp(1.8rem,4vw,3rem)] leading-tight mb-4">
            Dein erstes Training?<br />
            <span className="gradient-text">Kostenlos & unverbindlich.</span>
          </h2>
          <p ref={addRef} className="reveal text-gray-400 mb-8 text-lg" style={{ transitionDelay: "100ms" }}>
            Buche jetzt dein kostenloses Probetraining und überzeuge dich selbst.
          </p>
          <Link
            href="/kontakt"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#ff4d00] to-[#ff8c00] text-white font-black tracking-widest uppercase px-10 py-4 rounded shadow-xl shadow-[#ff4d00]/25 hover:shadow-[#ff4d00]/50 hover:-translate-y-1 transition-all"
          >
            Probetraining buchen &#8594;
          </Link>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={addRef} className="reveal mb-14">
            <span className="text-[#ff4d00] text-xs font-bold tracking-[0.2em] uppercase">Erfolgsgeschichten</span>
            <h2 className="font-black uppercase text-[clamp(2rem,5vw,3.5rem)] leading-tight mt-2">
              Was unsere Mitglieder<br />
              <span className="gradient-text">über uns sagen</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                ref={addRef}
                key={t.name}
                className="reveal card-hover bg-[#111] border border-white/5 rounded-xl p-7"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="text-[#ff4d00] tracking-widest text-sm mb-4">★★★★★</div>
                <p className="text-gray-300 text-sm leading-relaxed italic mb-6">&quot;{t.text}&quot;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#ff4d00] to-[#ff8c00] flex items-center justify-center font-black text-sm text-white flex-shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-bold text-sm">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.since}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
