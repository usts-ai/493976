import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';

const IMG = {
  hero: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=2000&q=80',
  dash: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80',
  team: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
  design: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1200&q=80',
  code: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
  ui: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80',
};

const features = [
  {
    title: 'WordPress sécurisé',
    text: "Installation durcie, certificats SSL, sauvegardes et mises à jour maîtrisées par un expert CMS.",
    accent: 'from-[#00C9FF] to-[#007BFF]',
  },
  {
    title: 'Thème sur mesure',
    text: 'Design responsive pensé pour votre marque, fluide sur mobile et optimisé pour la conversion.',
    accent: 'from-[#FF6600] to-[#FF8533]',
  },
  {
    title: 'Contenus structurés',
    text: "Pages, articles et types personnalisés organisés pour une administration claire au quotidien.",
    accent: 'from-[#92FE9D] to-[#40E0D0]',
  },
  {
    title: 'Plugins adaptés',
    text: 'Formulaires, SEO, cache et sécurité sélectionnés selon vos besoins métier réels.',
    accent: 'from-[#7B1FA2] to-[#00C9FF]',
  },
];

const steps = [
  { n: '01', title: 'Cadrage', desc: 'Recueil des besoins et définition du périmètre fonctionnel.' },
  { n: '02', title: 'Maquettage', desc: 'Architecture des pages et validation visuelle avant développement.' },
  { n: '03', title: 'Intégration', desc: 'Thème WordPress, contenus et plugins configurés avec soin.' },
  { n: '04', title: 'Recette', desc: 'Tests multi-navigateurs, performances et accessibilité.' },
  { n: '05', title: 'Lancement', desc: "Mise en ligne sécurisée et formation à l'administration." },
  { n: '06', title: 'Pilotage', desc: 'Suivi, sauvegardes et évolution continue de la plateforme.' },
];

const projects = [
  { title: 'Portail corporate', tag: 'Thème custom', image: IMG.design },
  { title: 'Site vitrine premium', tag: 'Elementor + Gutenberg', image: IMG.ui },
  { title: 'Magazine digital', tag: 'CPT & SEO', image: IMG.code },
];

const stats = [
  { value: '100%', label: 'Responsive' },
  { value: 'SSL', label: 'Sécurité active' },
  { value: 'WP', label: 'Expert CMS' },
  { value: 'SEO', label: 'Bases solides' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 48 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const SectionReveal: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      variants={{
        hidden: { opacity: 0, y: 40 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const Home: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scaleHero = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7FAFC] font-[Outfit] text-[#0A1628]">
      <Header />

      <section
        id="hero"
        ref={heroRef}
        className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-28 md:items-center md:pb-24 md:pt-24"
      >
        <motion.div style={{ y: yImg, scale: scaleHero }} className="absolute inset-0">
          <img
            src={IMG.hero}
            alt="Espace de développement web moderne"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#003366]/92 via-[#0A1628]/78 to-[#003366]/55" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,_rgba(0,201,255,0.25),_transparent_50%)]" />
        </motion.div>

        <motion.div
          style={{ opacity: opacityHero }}
          className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="mb-4 font-[Outfit] text-xs font-semibold uppercase tracking-[0.28em] text-[#00C9FF] md:text-sm"
          >
            Plateforme numérique WordPress
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl font-[Syne] text-[2.6rem] font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Nexus
            <span className="bg-gradient-to-r from-[#00C9FF] via-[#92FE9D] to-[#FF6600] bg-clip-text text-transparent">
              Press
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7 }}
            className="mt-5 max-w-xl font-[Outfit] text-base leading-relaxed text-white/75 md:text-lg"
          >
            Concevoir, développer et lancer une expérience web WordPress immersive,
            sécurisée et ultra-responsive.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.6 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#FF6600] to-[#FF8533] px-7 py-3.5 font-[Outfit] text-sm font-semibold text-white shadow-[0_12px_40px_rgba(255,102,0,0.4)]"
            >
              Lancer ma plateforme
            </motion.a>
            <motion.a
              href="#expertise"
              whileHover={{ x: 4 }}
              className="inline-flex items-center justify-center gap-2 px-2 py-3 font-[Outfit] text-sm font-medium text-white/85"
            >
              Découvrir {"l'expertise"}
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-2">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 md:block"
        >
          <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/30 p-1.5">
            <div className="h-2 w-1 rounded-full bg-[#00C9FF]" />
          </div>
        </motion.div>
      </section>

      <section className="relative z-10 -mt-8 md:-mt-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-5 md:grid-cols-4 md:gap-4 md:px-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-white/60 bg-white/90 p-5 shadow-[0_20px_60px_rgba(0,51,102,0.08)] backdrop-blur-md md:p-6"
            >
              <p className="font-[Syne] text-2xl font-extrabold text-[#003366] md:text-3xl">{s.value}</p>
              <p className="mt-1 font-[Outfit] text-xs text-[#0A1628]/55 md:text-sm">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="expertise" className="relative px-5 py-20 md:px-8 md:py-28">
        <div className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-[#00C9FF]/10 blur-3xl" />
        <div className="mx-auto max-w-7xl">
          <SectionReveal>
            <p className="font-[Outfit] text-xs font-semibold uppercase tracking-[0.25em] text-[#FF6600]">
              Expertise
            </p>
            <h2 className="mt-3 max-w-2xl font-[Syne] text-3xl font-extrabold tracking-tight text-[#003366] md:text-5xl">
              Une plateforme WordPress construite pour performer
            </h2>
            <p className="mt-4 max-w-2xl font-[Outfit] text-base text-[#0A1628]/65 md:text-lg">
              Installation sécurisée, thème sur mesure, contenus structurés et plugins
              sélectionnés — le tout orchestré pour un lancement sans friction.
            </p>
          </SectionReveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <motion.article
                key={f.title}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-3xl border border-[#003366]/06 bg-white p-6 shadow-[0_16px_50px_rgba(0,51,102,0.06)] md:p-7"
              >
                <div
                  className={`mb-5 h-1.5 w-12 rounded-full bg-gradient-to-r ${f.accent} transition-all duration-500 group-hover:w-20`}
                />
                <h3 className="font-[Syne] text-xl font-bold text-[#003366]">{f.title}</h3>
                <p className="mt-3 font-[Outfit] text-sm leading-relaxed text-[#0A1628]/60">
                  {f.text}
                </p>
                <div
                  className={`pointer-events-none absolute -bottom-16 -right-16 h-32 w-32 rounded-full bg-gradient-to-br ${f.accent} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-20`}
                />
              </motion.article>
            ))}
          </div>

          <SectionReveal className="mt-16 overflow-hidden rounded-[2rem] md:rounded-[2.5rem]">
            <div className="relative grid items-center gap-0 lg:grid-cols-2">
              <div className="relative min-h-[260px] overflow-hidden sm:min-h-[340px]">
                <motion.img
                  src={IMG.dash}
                  alt={"Interface d'administration et analytics"}
                  className="absolute inset-0 h-full w-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.8 }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#003366]/30 to-transparent" />
              </div>
              <div className="bg-[#003366] px-7 py-10 text-white md:px-12 md:py-14">
                <h3 className="font-[Syne] text-2xl font-bold md:text-3xl">
                  Back-office WordPress maîtrisé
                </h3>
                <p className="mt-4 font-[Outfit] text-sm leading-relaxed text-white/70 md:text-base">
                  Gestion des contenus, médias, utilisateurs et rôles dans une interface
                  claire. Formation incluse pour piloter votre site en toute autonomie.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    'Rôles et permissions configurés',
                    'Médiathèque optimisée',
                    'Flux éditorial simplifié',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 font-[Outfit] text-sm text-white/85">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00C9FF] to-[#92FE9D]">
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-[#003366] stroke-[3]">
                          <path d="M5 12l5 5L20 7" />
                        </svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      <section
        id="parcours"
        className="relative overflow-hidden bg-[#0A1628] px-5 py-20 text-white md:px-8 md:py-28"
      >
        <div className="pointer-events-none absolute left-1/4 top-0 h-64 w-64 rounded-full bg-[#7B1FA2]/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-[#00C9FF]/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <SectionReveal>
            <p className="font-[Outfit] text-xs font-semibold uppercase tracking-[0.25em] text-[#92FE9D]">
              Parcours
            </p>
            <h2 className="mt-3 max-w-2xl font-[Syne] text-3xl font-extrabold tracking-tight md:text-5xl">
              Du cadrage au lancement, un flux limpide
            </h2>
          </SectionReveal>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step, i) => (
              <motion.div
                key={step.n}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-30px' }}
                variants={fadeUp}
                whileHover={{ scale: 1.02 }}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors hover:border-[#00C9FF]/35 hover:bg-white/[0.07] md:p-7"
              >
                <span className="bg-gradient-to-br from-[#00C9FF] to-[#92FE9D] bg-clip-text font-[Syne] text-4xl font-extrabold text-transparent">
                  {step.n}
                </span>
                <h3 className="mt-3 font-[Syne] text-xl font-bold">{step.title}</h3>
                <p className="mt-2 font-[Outfit] text-sm leading-relaxed text-white/55">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="realisations" className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionReveal>
            <p className="font-[Outfit] text-xs font-semibold uppercase tracking-[0.25em] text-[#FF6600]">
              Réalisations
            </p>
            <h2 className="mt-3 max-w-2xl font-[Syne] text-3xl font-extrabold tracking-tight text-[#003366] md:text-5xl">
              Des expériences web qui marquent
            </h2>
          </SectionReveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {projects.map((p, i) => (
              <motion.article
                key={p.title}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
                className="group relative overflow-hidden rounded-[1.75rem]"
              >
                <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[3/4]">
                  <motion.img
                    src={p.image}
                    alt={p.title}
                    className="h-full w-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.7 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/35 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-95" />
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                    <span className="inline-block rounded-full bg-[#00C9FF]/20 px-3 py-1 font-[Outfit] text-[11px] font-semibold uppercase tracking-wider text-[#00C9FF]">
                      {p.tag}
                    </span>
                    <h3 className="mt-3 font-[Syne] text-2xl font-bold text-white">{p.title}</h3>
                    <span className="mt-3 inline-flex items-center gap-2 font-[Outfit] text-sm text-white/70 transition-transform group-hover:translate-x-1">
                      Voir le projet
                      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-2">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <SectionReveal className="mt-16 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#003366] to-[#0A1628] p-1">
            <div className="grid items-center gap-0 lg:grid-cols-5">
              <div className="relative min-h-[220px] overflow-hidden rounded-[1.75rem] lg:col-span-2 lg:min-h-[320px]">
                <img
                  src={IMG.team}
                  alt="Équipe collaborant sur un projet digital"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="px-6 py-8 text-white lg:col-span-3 lg:px-10 lg:py-12">
                <h3 className="font-[Syne] text-2xl font-bold md:text-3xl">
                  Porté par un expert WordPress
                </h3>
                <p className="mt-4 max-w-xl font-[Outfit] text-sm leading-relaxed text-white/65 md:text-base">
                  Le besoin est clair : une plateforme construite sur WordPress, sécurisée,
                  performante et administrée facilement. Le cadrage précise les détails
                  fonctionnels — nous livrons {"l'expérience"}.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {['PHP 8.x', 'MySQL', 'Gutenberg', 'Elementor', 'Cache & SSL'].map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/15 bg-white/5 px-4 py-2 font-[Outfit] text-xs text-white/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      <section id="lancement" className="px-5 pb-8 md:px-8">
        <SectionReveal>
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] md:rounded-[2.5rem]">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00C9FF] via-[#92FE9D] to-[#FF6600] opacity-90" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,_rgba(255,255,255,0.35),_transparent_45%)]" />
            <div className="relative px-7 py-14 text-center md:px-16 md:py-20">
              <motion.h2
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="font-[Syne] text-3xl font-extrabold tracking-tight text-[#003366] md:text-5xl"
              >
                Prêt à lancer votre plateforme ?
              </motion.h2>
              <p className="mx-auto mt-4 max-w-lg font-[Outfit] text-sm text-[#003366]/75 md:text-base">
                De la maquette à la mise en ligne, nous orchestrons chaque étape pour un
                go-live serein et une expérience utilisateur mémorable.
              </p>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="mt-8 inline-flex rounded-full bg-[#003366] px-8 py-4 font-[Outfit] text-sm font-semibold text-white shadow-[0_16px_40px_rgba(0,51,102,0.35)]"
              >
                Planifier le cadrage
              </motion.a>
            </div>
          </div>
        </SectionReveal>
      </section>

      <section id="contact" className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionReveal>
            <p className="font-[Outfit] text-xs font-semibold uppercase tracking-[0.25em] text-[#FF6600]">
              Contact
            </p>
            <h2 className="mt-3 font-[Syne] text-3xl font-extrabold tracking-tight text-[#003366] md:text-4xl">
              Parlons de votre prochain site WordPress
            </h2>
            <p className="mt-4 font-[Outfit] text-base text-[#0A1628]/60">
              Démo visuelle — les champs ci-dessous illustrent le parcours, sans envoi réel.
            </p>
            <div className="mt-8 space-y-4">
              {[
                { label: 'Email', value: 'hello@nexuspress.fr' },
                { label: 'Téléphone', value: '+33 1 23 45 67 89' },
                { label: 'Studio', value: 'Paris — Remote Europe' },
              ].map((row) => (
                <div key={row.label} className="flex items-baseline gap-4 border-b border-[#003366]/10 pb-3">
                  <span className="w-24 shrink-0 font-[Outfit] text-xs uppercase tracking-wider text-[#003366]/45">
                    {row.label}
                  </span>
                  <span className="font-[Syne] text-base font-semibold text-[#003366]">{row.value}</span>
                </div>
              ))}
            </div>
          </SectionReveal>

          <SectionReveal>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="rounded-3xl border border-[#003366]/08 bg-white p-6 shadow-[0_24px_60px_rgba(0,51,102,0.08)] md:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block sm:col-span-1">
                  <span className="mb-1.5 block font-[Outfit] text-xs font-medium text-[#003366]/55">
                    Prénom
                  </span>
                  <input
                    type="text"
                    placeholder="Alex"
                    className="w-full rounded-xl border border-[#003366]/12 bg-[#F7FAFC] px-4 py-3 font-[Outfit] text-sm outline-none transition focus:border-[#00C9FF] focus:ring-2 focus:ring-[#00C9FF]/20"
                  />
                </label>
                <label className="block sm:col-span-1">
                  <span className="mb-1.5 block font-[Outfit] text-xs font-medium text-[#003366]/55">
                    Email
                  </span>
                  <input
                    type="email"
                    placeholder="vous@entreprise.fr"
                    className="w-full rounded-xl border border-[#003366]/12 bg-[#F7FAFC] px-4 py-3 font-[Outfit] text-sm outline-none transition focus:border-[#00C9FF] focus:ring-2 focus:ring-[#00C9FF]/20"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block font-[Outfit] text-xs font-medium text-[#003366]/55">
                    Projet
                  </span>
                  <textarea
                    rows={4}
                    placeholder="Décrivez votre plateforme WordPress..."
                    className="w-full resize-none rounded-xl border border-[#003366]/12 bg-[#F7FAFC] px-4 py-3 font-[Outfit] text-sm outline-none transition focus:border-[#00C9FF] focus:ring-2 focus:ring-[#00C9FF]/20"
                  />
                </label>
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-5 w-full rounded-full bg-gradient-to-r from-[#FF6600] to-[#FF8533] py-3.5 font-[Outfit] text-sm font-semibold text-white shadow-[0_12px_32px_rgba(255,102,0,0.3)]"
              >
                Envoyer (démo)
              </motion.button>
            </form>
          </SectionReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
