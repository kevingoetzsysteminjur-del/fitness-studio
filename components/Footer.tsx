import Link from "next/link";

const footerLinks = {
  Studio: [
    { label: "Startseite", href: "/" },
    { label: "Über uns", href: "/#ueber-uns" },
    { label: "Unser Team", href: "/trainer" },
    { label: "Kontakt", href: "/kontakt" },
  ],
  Angebote: [
    { label: "Kurse & Training", href: "/kurse" },
    { label: "Mitgliedschaft", href: "/preise" },
    { label: "Personal Training", href: "/kurse" },
    { label: "Ernährungsberatung", href: "/kurse" },
  ],
  Info: [
    { label: "Öffnungszeiten", href: "/kontakt" },
    { label: "Impressum", href: "#" },
    { label: "Datenschutz", href: "#" },
    { label: "AGB", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-[#ff4d00]/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-[#ff4d00] to-[#ff8c00] rounded-lg flex items-center justify-center font-black text-lg text-white">
                IP
              </div>
              <span className="font-black text-xl tracking-wider uppercase">
                IRON<span className="text-[#ff4d00]">PEAK</span>
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed max-w-[220px]">
              Dein Premium-Fitness-Studio im Herzen der Stadt. Stärker werden, Tag für Tag.
            </p>
            <div className="flex gap-3 mt-5">
              {["f", "in", "ig", "yt"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 bg-white/5 border border-white/8 rounded-lg flex items-center justify-center text-xs font-bold text-gray-400 hover:bg-[#ff4d00] hover:border-[#ff4d00] hover:text-white hover:-translate-y-0.5 transition-all"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h5 className="text-xs font-bold tracking-[0.15em] uppercase text-white mb-5">{title}</h5>
              <ul className="flex flex-col gap-3">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-gray-500 hover:text-[#ff4d00] transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} IRONPEAK Fitness Studio. Alle Rechte vorbehalten.
          </p>
          <p className="text-xs text-gray-600">
            Made with <span className="text-[#ff4d00]">&#9829;</span> in Deutschland
          </p>
        </div>
      </div>
    </footer>
  );
}
