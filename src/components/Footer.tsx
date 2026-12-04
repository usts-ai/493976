import React from 'react';
import { motion } from 'framer-motion';

const socials = [
  {
    name: 'LinkedIn',
    href: '#',
    path: 'M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zM8.5 8.5h3.8v2.1h.05c.53-1 1.82-2.05 3.75-2.05 4.01 0 4.75 2.64 4.75 6.07V24h-4v-7.5c0-1.79-.03-4.09-2.5-4.09-2.5 0-2.88 1.95-2.88 3.96V24h-4V8.5z',
  },
  {
    name: 'X',
    href: '#',
    path: 'M18.244 2H21.5l-7.5 8.57L22.5 22h-6.5l-5.1-6.66L5.3 22H2l8.04-9.18L1.5 2h6.66l4.6 6.1L18.244 2zm-1.14 18h1.8L7 3.9H5.08L17.104 20z',
  },
  {
    name: 'Instagram',
    href: '#',
    path: 'M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm11.5 1.5a1 1 0 110 2 1 1 0 010-2zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z',
  },
];

const cols = [
  {
    title: 'Plateforme',
    items: ['Installation WordPress', 'Thème sur mesure', 'Plugins métier', 'Mise en ligne'],
  },
  {
    title: 'Ressources',
    items: ['Documentation', 'Formation admin', 'Bonnes pratiques SEO', 'Sécurité SSL'],
  },
  {
    title: 'Légal',
    items: ['Mentions légales', 'Politique de confidentialité', 'Conditions', 'Cookies'],
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden bg-[#0A1628] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,201,255,0.12),_transparent_55%)]" />
      <div className="pointer-events-none absolute -bottom-24 left-1/2 h-48 w-[80%] -translate-x-1/2 rounded-full bg-[#FF6600]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-16 md:px-8 md:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a href="#hero" className="inline-flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#00C9FF] to-[#92FE9D]">
                <span className="font-[Syne] text-sm font-extrabold text-[#003366]">N</span>
              </span>
              <span className="font-[Syne] text-xl font-bold">
                Nexus<span className="text-[#FF6600]">Press</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm font-[Outfit] text-sm leading-relaxed text-white/60">
              Conception, développement et lancement de plateformes numériques WordPress
              sécurisées, performantes et pensées pour convertir.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  whileHover={{ y: -4, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-colors hover:border-[#00C9FF]/50 hover:bg-[#00C9FF]/15"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="font-[Syne] text-sm font-bold tracking-wide text-[#00C9FF]">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.items.map((item) => (
                  <li key={item}>
                    <a
                      href="#contact"
                      className="group inline-flex items-center gap-1 font-[Outfit] text-sm text-white/55 transition-colors hover:text-white"
                    >
                      <span className="h-px w-0 bg-[#FF6600] transition-all duration-300 group-hover:w-3" />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="font-[Outfit] text-xs text-white/40">
            © {new Date().getFullYear()} Nexus Press. Tous droits réservés.
          </p>
          <motion.a
            href="#hero"
            whileHover={{ y: -2 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-[Outfit] text-xs text-white/70 hover:border-[#92FE9D]/40 hover:text-white"
          >
            Retour en haut
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-current stroke-2">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </motion.a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
