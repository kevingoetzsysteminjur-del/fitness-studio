"use client";

import { useEffect, useRef, useState } from "react";

const contactInfo = [
  { icon: "📍", label: "Adresse", value: "Hauptstraße 42\n10115 Berlin" },
  { icon: "📞", label: "Telefon", value: "+49 30 123 45 678" },
  { icon: "📧", label: "E-Mail", value: "info@ironpeak-fitness.de" },
];

const hours = [
  { day: "Montag – Freitag", time: "06:00 – 23:00 Uhr" },
  { day: "Samstag", time: "07:00 – 22:00 Uhr" },
  { day: "Sonntag", time: "08:00 – 20:00 Uhr" },
  { day: "Feiertage", time: "09:00 – 18:00 Uhr" },
];

const interests = [
  "Mitgliedschaft", "Probetraining", "Personal Training",
  "Kursanfrage", "Ernährungsberatung", "Sonstiges",
];

export default function KontaktPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", interest: "", message: "" });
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const inputClass =
    "w-full bg-white/[0.03] border border-white/8 rounded-lg px-4 py-3.5 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-[#ff4d00]/50 focus:bg-[#ff4d00]/[0.03] transition-colors";

  return (
    <>
      {/* HERO */}
      <section className="pt-36 pb-16 relative overflow-hidden grid-bg">
        <div className="absolute top-0 right-1/3 w-[500px] h-[400px] bg-[radial-gradient(circle,rgba(255,77,0,0.1)_0%,transparent_70%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <span className="text-[#ff4d00] text-xs font-bold tracking-[0.2em] uppercase">Kontakt</span>
          <h1 className="font-black uppercase text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.95] mt-2 mb-6">
            DEIN START<br />
            <span className="gradient-text">BEGINNT HIER.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl leading-relaxed">
            Schreib uns, ruf uns an oder komm einfach vorbei. Wir freuen uns darauf, dich kennenzulernen.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="py-16 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Left: Info */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Contact details */}
              <div ref={addRef} className="reveal">
                {contactInfo.map(({ icon, label, value }) => (
                  <div key={label} className="flex gap-4 mb-6">
                    <div className="w-11 h-11 bg-[#ff4d00]/10 border border-[#ff4d00]/20 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                      {icon}
                    </div>
                    <div>
                      <div className="text-[10px] font-bold tracking-[0.15em] uppercase text-gray-500 mb-0.5">{label}</div>
                      <div className="text-sm text-gray-200 whitespace-pre-line leading-relaxed">{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Hours */}
              <div ref={addRef} className="reveal bg-[#111] border border-white/5 rounded-xl p-6" style={{ transitionDelay: "100ms" }}>
                <h4 className="text-xs font-black tracking-[0.15em] uppercase text-gray-400 mb-4">Öffnungszeiten</h4>
                {hours.map(({ day, time }) => (
                  <div key={day} className="flex justify-between py-2.5 border-b border-white/5 last:border-0">
                    <span className="text-sm text-gray-400">{day}</span>
                    <span className="text-sm text-white font-semibold">{time}</span>
                  </div>
                ))}
                <div className="mt-4 flex items-center gap-2 text-xs text-[#ff4d00]">
                  <span className="w-2 h-2 rounded-full bg-[#ff4d00] animate-blink" />
                  Pro & Elite Mitglieder: 24/7 Zugang
                </div>
              </div>

              {/* Map placeholder */}
              <div ref={addRef} className="reveal bg-[#111] border border-white/5 rounded-xl overflow-hidden" style={{ transitionDelay: "200ms" }}>
                <div className="h-48 bg-gradient-to-br from-[#1a0500] to-[#0f0f0f] flex items-center justify-center relative grid-bg">
                  <div className="text-center z-10">
                    <div className="text-4xl mb-2">📍</div>
                    <div className="text-sm text-gray-400">Hauptstraße 42, Berlin</div>
                    <div className="text-xs text-gray-600 mt-1">U-Bahn: Mitte (200m)</div>
                  </div>
                </div>
                <div className="px-5 py-3 text-xs text-gray-500">
                  Parkplätze verfügbar · Barrierefreier Zugang
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div ref={addRef} className="reveal lg:col-span-3" style={{ transitionDelay: "150ms" }}>
              <div className="bg-[#111] border border-white/5 rounded-2xl p-8">
                {sent ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="text-6xl mb-6">🎉</div>
                    <h3 className="font-black uppercase text-2xl mb-3">Nachricht gesendet!</h3>
                    <p className="text-gray-400 max-w-sm">
                      Vielen Dank! Wir melden uns innerhalb von 24 Stunden bei dir.
                      Wir freuen uns darauf, dich bei IRONPEAK willkommen zu heißen.
                    </p>
                    <button
                      onClick={() => { setSent(false); setForm({ name: "", email: "", phone: "", interest: "", message: "" }); }}
                      className="mt-8 text-xs font-bold tracking-widest uppercase text-[#ff4d00] border border-[#ff4d00]/30 px-5 py-2 rounded hover:bg-[#ff4d00]/10 transition-colors"
                    >
                      Neue Nachricht
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="font-black uppercase text-2xl mb-2">Schreib uns</h2>
                    <p className="text-gray-400 text-sm mb-8">Wir antworten in der Regel innerhalb von 24 Stunden.</p>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold tracking-widest uppercase text-gray-500 mb-2">Name *</label>
                          <input
                            required
                            type="text"
                            placeholder="Max Mustermann"
                            className={inputClass}
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold tracking-widest uppercase text-gray-500 mb-2">Telefon</label>
                          <input
                            type="tel"
                            placeholder="+49 ..."
                            className={inputClass}
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold tracking-widest uppercase text-gray-500 mb-2">E-Mail *</label>
                        <input
                          required
                          type="email"
                          placeholder="max@beispiel.de"
                          className={inputClass}
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold tracking-widest uppercase text-gray-500 mb-2">Ich interessiere mich für</label>
                        <select
                          className={inputClass}
                          value={form.interest}
                          onChange={(e) => setForm({ ...form, interest: e.target.value })}
                          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23555' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 1rem center", appearance: "none" }}
                        >
                          <option value="" style={{ background: "#1a1a1a" }}>-- Bitte wählen --</option>
                          {interests.map((opt) => (
                            <option key={opt} value={opt} style={{ background: "#1a1a1a" }}>{opt}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold tracking-widest uppercase text-gray-500 mb-2">Nachricht *</label>
                        <textarea
                          required
                          rows={5}
                          placeholder="Erzähl uns von deinen Zielen und Fragen..."
                          className={inputClass}
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-[#ff4d00] to-[#ff8c00] text-white font-black tracking-widest uppercase py-4 rounded shadow-lg shadow-[#ff4d00]/25 hover:shadow-[#ff4d00]/50 hover:-translate-y-0.5 transition-all text-sm"
                      >
                        Nachricht senden &#8594;
                      </button>

                      <p className="text-[11px] text-gray-600 text-center">
                        Mit dem Absenden akzeptierst du unsere Datenschutzrichtlinie.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBETRAINING CTA */}
      <section className="py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#140600] via-[#080808] to-[#140600]" />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[500px] h-[300px] bg-[radial-gradient(ellipse,rgba(255,77,0,0.08)_0%,transparent_70%)]" />
        </div>
        <div className="max-w-2xl mx-auto px-6 relative z-10">
          <div className="text-5xl mb-4">🏆</div>
          <h2 ref={addRef} className="reveal font-black uppercase text-[clamp(1.8rem,4vw,2.8rem)] mb-4">
            Komm einfach vorbei!
          </h2>
          <p ref={addRef} className="reveal text-gray-400 text-lg" style={{ transitionDelay: "100ms" }}>
            Kein Vertrag, keine Verbindlichkeit. Überzeuge dich selbst und erlebe IRONPEAK hautnah.
          </p>
        </div>
      </section>
    </>
  );
}
