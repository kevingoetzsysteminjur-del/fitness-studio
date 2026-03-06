"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const categories = ["Alle", "Kraft", "Ausdauer", "Yoga & Wellness", "Kampfsport", "Gruppe"];

const courses = [
  {
    name: "Heavy Iron",
    category: "Kraft",
    tag: "Beliebt",
    icon: "🏋️",
    desc: "Maximaler Muskelaufbau mit Schwerpunkt auf Grundübungen. Squat, Deadlift, Bench Press – du wirst stärker als je zuvor.",
    duration: "75 Min",
    level: 3,
    levelLabel: "Fortgeschritten",
    trainer: "Felix Wagner",
    times: "Mo, Mi, Fr – 07:00 & 18:30",
  },
  {
    name: "HIIT Inferno",
    category: "Ausdauer",
    tag: "Neu",
    icon: "🔥",
    desc: "Hochintensives Intervalltraining, das deinen Stoffwechsel auf Hochtouren bringt. 45 Minuten, volle Kraft.",
    duration: "45 Min",
    level: 2,
    levelLabel: "Mittel",
    trainer: "Nina Schulz",
    times: "Di, Do – 06:30 & 19:00 | Sa – 10:00",
  },
  {
    name: "Power Yoga",
    category: "Yoga & Wellness",
    tag: "",
    icon: "🧘",
    desc: "Verbinde Kraft und Flexibilität in dieser anspruchsvollen Yoga-Klasse. Ideal zur Regeneration und Prävention.",
    duration: "60 Min",
    level: 1,
    levelLabel: "Alle Level",
    trainer: "Maria Hoffmann",
    times: "Mo, Mi, Sa – 09:00",
  },
  {
    name: "MMA Basics",
    category: "Kampfsport",
    tag: "Beliebt",
    icon: "🥊",
    desc: "Einführung in Mixed Martial Arts – Schlagen, Treten, Ringen. Fitness trifft auf Selbstverteidigung.",
    duration: "60 Min",
    level: 1,
    levelLabel: "Anfänger",
    trainer: "Kemal Arslan",
    times: "Di, Do – 19:30 | Sa – 11:00",
  },
  {
    name: "Cycle Rush",
    category: "Ausdauer",
    tag: "",
    icon: "🚴",
    desc: "Indoor-Cycling auf Profi-Rädern mit energetischer Musik und motivierenden Trainern. Volle Energie, maximaler Spaß.",
    duration: "50 Min",
    level: 2,
    levelLabel: "Mittel",
    trainer: "Nina Schulz",
    times: "Mo, Mi, Fr – 06:00 | Sa – 09:00",
  },
  {
    name: "Bootcamp X",
    category: "Gruppe",
    tag: "Top",
    icon: "💪",
    desc: "Militärisch inspiriertes Gruppentraining im Freien und in der Halle. Teamgeist trifft auf maximale Intensität.",
    duration: "60 Min",
    level: 3,
    levelLabel: "Fortgeschritten",
    trainer: "Felix Wagner",
    times: "Sa, So – 08:00",
  },
  {
    name: "Pilates Core",
    category: "Yoga & Wellness",
    tag: "",
    icon: "🌿",
    desc: "Gezielte Kräftigung der Körpermitte. Perfekt für Rückengesundheit, Haltung und mentale Entspannung.",
    duration: "55 Min",
    level: 1,
    levelLabel: "Alle Level",
    trainer: "Maria Hoffmann",
    times: "Di, Do – 10:00 | So – 11:00",
  },
  {
    name: "Kickboxing",
    category: "Kampfsport",
    tag: "Neu",
    icon: "🥋",
    desc: "Dynamisches Kickboxen für Kondition, Koordination und Stressabbau. Kein Sparring – nur du gegen den Sandsack.",
    duration: "60 Min",
    level: 2,
    levelLabel: "Mittel",
    trainer: "Kemal Arslan",
    times: "Mo, Mi – 20:00 | Sa – 13:00",
  },
];

export default function KursePage() {
  const [active, setActive] = useState("Alle");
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

  const filtered = active === "Alle" ? courses : courses.filter((c) => c.category === active);

  return (
    <>
      {/* HERO */}
      <section className="pt-36 pb-20 relative overflow-hidden grid-bg">
        <div className="absolute top-0 right-1/4 w-[500px] h-[400px] bg-[radial-gradient(circle,rgba(255,77,0,0.1)_0%,transparent_70%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <span className="text-[#ff4d00] text-xs font-bold tracking-[0.2em] uppercase">Kursangebot</span>
          <h1 className="font-black uppercase text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.95] mt-2 mb-6">
            TRAINIERE SMART,<br />
            <span className="gradient-text">WERDE STÄRKER</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl leading-relaxed mb-10">
            25+ Kurse pro Woche, designed von Profis für echte Ergebnisse. Finde deinen perfekten Kurs.
          </p>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 text-xs font-bold tracking-widest uppercase rounded-full border transition-all ${
                  active === cat
                    ? "bg-[#ff4d00] border-[#ff4d00] text-white"
                    : "bg-transparent border-white/10 text-gray-400 hover:border-[#ff4d00]/40 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* COURSES GRID */}
      <section className="py-16 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((course, i) => (
              <div
                ref={addRef}
                key={course.name}
                className="reveal card-hover bg-[#111] border border-white/5 rounded-xl overflow-hidden flex flex-col"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                {/* Card image area */}
                <div className="h-44 bg-gradient-to-br from-[#1a0800] to-[#0f0f0f] flex items-center justify-center relative">
                  <span className="text-6xl opacity-30">{course.icon}</span>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent" />
                  {course.tag && (
                    <span className="absolute top-4 left-4 bg-[#ff4d00] text-white text-[10px] font-black tracking-widest uppercase px-2.5 py-1 rounded">
                      {course.tag}
                    </span>
                  )}
                  {/* Difficulty dots */}
                  <div className="absolute top-4 right-4 flex gap-1">
                    {[1, 2, 3].map((d) => (
                      <div
                        key={d}
                        className={`w-2 h-2 rounded-full ${d <= course.level ? "bg-[#ff4d00]" : "bg-white/15"}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-black uppercase text-xl">{course.name}</h3>
                    <span className="text-xs bg-[#ff4d00]/10 text-[#ff4d00] border border-[#ff4d00]/20 px-2 py-0.5 rounded font-bold whitespace-nowrap">
                      {course.category}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed mb-5 flex-1">{course.desc}</p>

                  <div className="flex gap-5 text-xs text-gray-500 mb-5">
                    <span className="flex items-center gap-1.5">
                      <span className="text-[#ff4d00]">⏱</span> {course.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="text-[#ff4d00]">📊</span> {course.levelLabel}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="text-[#ff4d00]">👤</span> {course.trainer}
                    </span>
                  </div>

                  <div className="text-xs text-gray-600 mb-5 leading-relaxed">
                    <span className="text-gray-500 font-semibold">Zeiten: </span>{course.times}
                  </div>

                  <Link
                    href="/kontakt"
                    className="text-center bg-white/5 border border-white/8 hover:bg-[#ff4d00] hover:border-[#ff4d00] text-white text-xs font-black tracking-widest uppercase py-2.5 rounded transition-all"
                  >
                    Kurs buchen
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCHEDULE TEASER */}
      <section className="py-20 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 ref={addRef} className="reveal font-black uppercase text-[clamp(1.8rem,4vw,2.8rem)] mb-4">
            Dein persönlicher <span className="gradient-text">Trainingsplan</span>
          </h2>
          <p ref={addRef} className="reveal text-gray-400 mb-8" style={{ transitionDelay: "100ms" }}>
            Nicht sicher, welcher Kurs zu dir passt? Lass dich von einem unserer Trainer kostenlos beraten.
          </p>
          <Link
            href="/kontakt"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#ff4d00] to-[#ff8c00] text-white font-black tracking-widest uppercase px-8 py-4 rounded shadow-lg shadow-[#ff4d00]/25 hover:shadow-[#ff4d00]/50 hover:-translate-y-1 transition-all"
          >
            Kostenlose Beratung &#8594;
          </Link>
        </div>
      </section>
    </>
  );
}
