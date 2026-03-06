"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

const trainers = [
  {
    name: "Felix Wagner",
    role: "Head Coach & Krafttraining",
    emoji: "💪",
    bio: "Mit über 12 Jahren Erfahrung im Kraftsport und einer Leidenschaft für Biomechanik hilft Felix Mitgliedern, ihr volles Potenzial zu entfalten.",
    specialties: ["Powerlifting", "Muskelaufbau", "Athletik"],
    certs: ["Certified Strength Coach", "Sports Nutrition", "NSCA-CSCS"],
    clients: 180,
    years: 12,
    instagram: "@felix_ironpeak",
  },
  {
    name: "Nina Schulz",
    role: "Ausdauer & HIIT Trainerin",
    emoji: "🏃",
    bio: "Ehemalige Triathlonathletin und Ausdauerexpertin. Ninas Kurse sind legendär für ihre Intensität und die unglaubliche Energie, die sie mitbringt.",
    specialties: ["HIIT", "Cardio", "Indoor Cycling"],
    certs: ["AFAA Group Fitness", "Triathlon Coach", "CPR/AED"],
    clients: 210,
    years: 8,
    instagram: "@nina_runs",
  },
  {
    name: "Maria Hoffmann",
    role: "Yoga & Wellness Coach",
    emoji: "🧘",
    bio: "Zertifizierte Yogalehrerin mit 500h RYT und Spezialisierung auf therapeutisches Yoga. Maria verbindet östliche Weisheit mit modernen Fitnessmethoden.",
    specialties: ["Vinyasa Yoga", "Pilates", "Meditation"],
    certs: ["500h RYT Yoga Alliance", "Pilates Instructor", "Meditation Guide"],
    clients: 140,
    years: 10,
    instagram: "@maria_wellness",
  },
  {
    name: "Kemal Arslan",
    role: "Kampfsport & Athletik",
    emoji: "🥊",
    bio: "Ehemaliger Profi-Kickboxer mit WKF-Weltmeisterschaftserfahrung. Kemal bringt Technik, Disziplin und Feuer in jedes Training.",
    specialties: ["Kickboxing", "MMA", "Selbstverteidigung"],
    certs: ["WKF Instructor", "Personal Trainer B-Lizenz", "Combat Sports Coach"],
    clients: 120,
    years: 15,
    instagram: "@kemal_fighter",
  },
  {
    name: "Sophie Braun",
    role: "Personal Trainer & Ernährung",
    emoji: "🥗",
    bio: "Sportwissenschaftlerin und zertifizierte Ernährungsberaterin. Sophie entwickelt ganzheitliche Programme, die Training und Ernährung perfekt kombinieren.",
    specialties: ["Personal Training", "Ernährung", "Gewichtsmanagement"],
    certs: ["M.Sc. Sportwissenschaft", "Ernährungsberaterin DGE", "Personal Trainer A-Lizenz"],
    clients: 95,
    years: 6,
    instagram: "@sophie_fit",
  },
  {
    name: "Lars Müller",
    role: "Funktionelles Training",
    emoji: "⚡",
    bio: "Spezialist für funktionelles Training und Rehabilitation. Lars hilft Athleten und Anfängern gleichermaßen, sich besser zu bewegen und Verletzungen zu vermeiden.",
    specialties: ["Functional Training", "Mobility", "Prävention"],
    certs: ["FMS Certified", "Sporttherapeut", "TRX Instructor"],
    clients: 130,
    years: 9,
    instagram: "@lars_functional",
  },
];

export default function TrainerPage() {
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
      <section className="pt-36 pb-20 relative overflow-hidden grid-bg">
        <div className="absolute top-0 left-1/3 w-[500px] h-[400px] bg-[radial-gradient(circle,rgba(255,77,0,0.1)_0%,transparent_70%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <span className="text-[#ff4d00] text-xs font-bold tracking-[0.2em] uppercase">Das Team</span>
          <h1 className="font-black uppercase text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.95] mt-2 mb-6">
            DEINE TRAINER.<br />
            <span className="gradient-text">DEINE HELDEN.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl leading-relaxed">
            Unser Team aus 6 leidenschaftlichen Experten ist täglich für dich da. Zertifiziert, motivierend, ergebnisorientiert.
          </p>
        </div>
      </section>

      {/* TEAM STATS */}
      <section className="py-10 bg-[#0d0d0d] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { num: "6", label: "Trainer im Team" },
              { num: "60+", label: "Zertifizierungen" },
              { num: "875+", label: "Betreute Kunden" },
              { num: "60+", label: "Jahre Gesamterfahrung" },
            ].map(({ num, label }) => (
              <div key={label} className="py-4">
                <div className="font-black text-4xl gradient-text mb-1">{num}</div>
                <div className="text-xs text-gray-500 uppercase tracking-widest">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINER GRID */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {trainers.map((t, i) => (
              <div
                ref={addRef}
                key={t.name}
                className="reveal card-hover bg-[#111] border border-white/5 rounded-2xl overflow-hidden"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {/* Avatar area */}
                <div className="h-64 bg-gradient-to-br from-[#1a0500] to-[#0a0a0a] flex items-center justify-center relative">
                  <span className="text-8xl opacity-25 select-none">{t.emoji}</span>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="text-xs text-[#ff4d00] font-bold tracking-widest uppercase">{t.role}</div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-black uppercase text-xl">{t.name}</h3>
                    <span className="text-xs text-gray-500 font-mono">{t.instagram}</span>
                  </div>

                  <p className="text-sm text-gray-400 leading-relaxed mb-5">{t.bio}</p>

                  {/* Specialties */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {t.specialties.map((s) => (
                      <span key={s} className="text-[10px] font-bold tracking-wide uppercase bg-[#ff4d00]/10 border border-[#ff4d00]/20 text-[#ff4d00] px-2.5 py-1 rounded">
                        {s}
                      </span>
                    ))}
                  </div>

                  {/* Certs */}
                  <div className="mb-5">
                    <div className="text-[10px] text-gray-600 uppercase tracking-widest mb-2 font-bold">Zertifizierungen</div>
                    {t.certs.map((c) => (
                      <div key={c} className="text-xs text-gray-400 flex items-center gap-2 py-0.5">
                        <span className="text-[#ff4d00] text-[10px]">✓</span> {c}
                      </div>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex gap-6 pt-5 border-t border-white/5">
                    <div>
                      <div className="font-black text-xl text-white">{t.clients}<span className="text-[#ff4d00]">+</span></div>
                      <div className="text-[10px] text-gray-500 uppercase tracking-widest">Kunden</div>
                    </div>
                    <div>
                      <div className="font-black text-xl text-white">{t.years}</div>
                      <div className="text-[10px] text-gray-500 uppercase tracking-widest">Jahre Erfahrung</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0d0d0d] text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 ref={addRef} className="reveal font-black uppercase text-[clamp(1.8rem,4vw,2.8rem)] mb-4">
            Bereit für dein <span className="gradient-text">Personal Training?</span>
          </h2>
          <p ref={addRef} className="reveal text-gray-400 mb-8" style={{ transitionDelay: "100ms" }}>
            Wähle deinen Wunschtrainer und starte mit einem kostenlosen Erstgespräch.
          </p>
          <Link
            href="/kontakt"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#ff4d00] to-[#ff8c00] text-white font-black tracking-widest uppercase px-8 py-4 rounded shadow-lg shadow-[#ff4d00]/25 hover:shadow-[#ff4d00]/50 hover:-translate-y-1 transition-all"
          >
            Trainer kontaktieren &#8594;
          </Link>
        </div>
      </section>
    </>
  );
}
