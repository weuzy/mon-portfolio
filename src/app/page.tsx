"use client";

import {
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform, type Variants } from "framer-motion";
import { ArrowUpRight, Github, Mail, MapPin, Phone, Send } from "lucide-react";

const heroStats = [
  { label: "Projets livrés", value: "+25", accentClass: "text-teal" },
  { label: "Stack maîtrisée", value: "13 techs", accentClass: "text-teal" },
  { label: "Années d'impact", value: "+6", accentClass: "text-teal" },
];

const portrait = {
  src: "/profil.png",
  alt: "Portrait d'Ousseynou Diop",
};

const languages = [
  { label: "Français", level: "Fluent", fill: 90 },
  { label: "Anglais", level: "Intermédiaire", fill: 60 },
  { label: "Wolof", level: "Native", fill: 100 },
];

const skillSets = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "Tailwind 4", "Angular", "Ionic", "Glass UI", "Wordpress"],
  },
  {
    title: "Backend",
    items: ["Laravel", "Symfony", "FastAPI", "Spring Boot", "API First", "GraphQL", "Express.js"],
  },
  {
    title: "Mobile",
    items: ["Flutter", "React Native", "Wallet Mobile", "Animations avancées"],
  },
  {
    title: "Outils & Design",
    items: ["Figma", "Framer", "Trello", "Lucidchart", "GitHub", "Adobe XD", "Branding"],
  },
];

const experiences = [
  {
    period: "Déc. 2025 — Fév. 2026",
    title: "Lead Flutter — Al Munaja",
    summary:
      "Application religieuse immersive autour des écrits de Cheikh S. El Hadji Malick Sy avec parcours spirituel guidé.",
    stack: ["Flutter", "Firebase", "Motion"],
  },
  {
    period: "Août 2025 — Oct. 2025",
    title: "Développeur Web — Media Fast",
    summary:
      "Sites vitrine premium et stratégie SEO pour artisans en Belgique et Wallonie avec cockpit de suivi.",
    stack: ["Next.js", "Laravel", "Wordpress", "SEO"],
  },
  {
    period: "Oct. 2023 — Fév. 2025",
    title: "Mobile Engineer — Universal Payment",
    summary:
      "Wallet inter-opérable permettant des transferts instantanés pour tous les opérateurs sénégalais.",
    stack: ["Flutter", "Spring Boot", "FinTech"],
  },
  {
    period: "Jan. 2022 — Mar. 2023",
    title: "Full-stack — Balise Systems",
    summary:
      "Suite digitale B2B pour connecter métiers et compétences, avec portail admin en temps réel.",
    stack: ["Symfony", "Angular", "Design System"],
  },
  {
    period: "Juin 2021 — Nov. 2021",
    title: "Full-stack — Innov'digital",
    summary:
      "start-Up de communication digitale spécialisée dans la conception, le développement de logiciels et la mise en place des solutions numériques",
    stack: ["Symfony", "Angular", "Wordpress", "Design System"],
  },
];

const projects = [
  {
    title: "FRAISEN CTY APIs",
    description:
      "Architecture Java Spring Boot pour réserver des journées champêtres, tickets et commandes agricoles en direct.",
    stack: ["Spring Boot", "PostgreSQL", "Flutter", "Stripe"],
    link: "https://play.google.com/store/apps/details?id=com.weuzydev.app_fraisen&pcampaignid=web_share",
    theme: "from-[#5f5bf7] to-[#44ffcc]",
  },
  {
    title: "Mooove Admin Platform",
    description:
      "Back-office de covoiturage pour orchestrer chauffeurs, trajets et paiements avec monitoring temps réel.",
    stack: ["Angular", "FastAPI", "Realtime"],
    link: "https://github.com/weuzy",
    theme: "from-[#44ffcc] to-[#ff8a45]",
  },
  {
    title: "AX Alin Xavier",
    description:
      "Site premium vision 360° pour les services de plomberie et chauffage AX (Alin Xavier) à Charleroi",
    stack: ["Next.js", "GSAP", "Headless CMS"],
    link: "https://axalinxavier.be/",
    theme: "from-[#5f5bf7] to-[#ff8a45]",
  },
  {
    title: "AL MUNAJA",
    description:
      "AL MUNAJA offre une expérience spirituelle magnifique autour des Écrits de Cheikh Seydi El Hadji Malick Sy (RTA). ",
    stack: ["Flutter", "Spring Boot", "Firebase"],
    link: "https://play.google.com/store/apps/details?id=com.weuzydev.almunaja&pcampaignid=web_share",
    theme: "from-[#18102c] to-[#5f5bf7]",
  },
];

const stackChips = [
  "Next.js",
  "Tailwind 4",
  "Framer Motion",
  "Flutter",
  "Spring Boot",
  "Laravel",
  "Symfony",
  "FastAPI",
  "Figma",
  "GSAP",
  "TypeScript",
  "PostgreSQL",
  "Mysql",
  "Angular",
  "React",
  "Firebase",
];

const contactInfo = [
  { icon: Mail, label: "Email", value: "diopp1017@gmail.com", href: "mailto:diopp1017@gmail.com" },
  { icon: Phone, label: "Téléphone", value: "+221 77 781 68 86", href: "tel:+221777816886" },
  { icon: Github, label: "GitHub", value: "github.com/weuzy", href: "https://github.com/weuzy" },
  {
    icon: MapPin,
    label: "Basé à",
    value: "Avenue Cheikh Anta Diop, Dakar",
  },
];

const alliances = [
  { name: "Innov'digital", label: "Communication 360°", logo: "/innovdigital_logo.jpeg" },
  { name: "Media Fast", label: "Marketing local", logo: "/mediafast_logo.webp" },
  { name: "Balise Systems", label: "Transformation digitale", logo: "/balisesystems_logo.png" },
  { name: "Al Munaja", label: "Khassida", logo: "/almunaja_logo.png" },
  { name: "FRAISEN CTY", label: "Ag-tech", logo: "/fraisen_logo.png" },
  { name: "UniPay", label: "Wallet mobile", logo: "/uniPay_logo.jpeg" },
  { name: "Afrikchica", label: "Restaurant premium", logo: "/afrikchica_logo.png" },
  { name: "Sonatel Academy", label: "Référent dev", logo: "/sonatel_academy_logo.png" },
  { name: "UCAD", label: "Maths-Physiques", logo: "/ucad_logo.png" },
];

const contactInitialState = {
  name: "",
  email: "",
  project: "",
  message: "",
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  show: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: custom * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  }),
};

export default function Home() {
  return (
    <main className="relative isolate overflow-hidden px-4 pb-24 pt-10 sm:px-8 lg:px-16">
      <VisualAtmosphere />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <AlliancesSection />
      <ExperienceSection />
      <ProjectsSection />
      <StackSection />
      <ContactSection />
      <footer className="mt-20 flex flex-col items-center gap-2 text-sm text-white/70">
        <p>© {new Date().getFullYear()} Ousseynou Diop — Expressions digitales d&rsquo;exception.</p>
        <p className="text-xs">Design & build avec Next.js 16, Tailwind 4 & Framer Motion.</p>
      </footer>
    </main>
  );
}

function AlliancesSection() {
  const duplicated = [...alliances, ...alliances];
  return (
    <section className="relative z-10 mx-auto mt-24 w-full max-w-6xl">
      <SectionHeader
        eyebrow="ALLIANCES"
        title="Marques & écoles qui ont fait confiance"
        description="Chaque collaboration a sculpté mon sens du détail, du branding aux plateformes critiques."
      />
      <div className="relative mt-12 overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-white/5 via-white/3 to-white/5 p-6">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(68,255,204,0.08),transparent_50%)]" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#030015] via-[#030015]/70 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#030015] via-[#030015]/70 to-transparent" />
        <motion.div
          className="flex gap-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 26, repeat: Infinity }}
        >
          {duplicated.map((ally, idx) => (
            <motion.div
              key={`${ally.name}-${idx}`}
              className="glass-layer relative flex min-w-[260px] items-center justify-center rounded-[30px] border border-white/10 px-8 py-7"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, delay: (idx % alliances.length) * 0.15, repeat: Infinity, repeatType: "mirror" }}
            >
              <div className="relative h-20 w-60">
                <Image
                  src={ally.logo}
                  alt={`${ally.name} logo`}
                  fill
                  sizes="240px"
                  className="object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.35)]"
                />
              </div>
              <span className="pointer-events-none absolute inset-0 rounded-[30px] border border-white/5" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function VisualAtmosphere() {
  return (
    <>
      <div className="orb orb--iris -top-32 left-6 h-72 w-72" />
      <div className="orb orb--teal top-20 right-10 h-64 w-64" />
      <div className="orb orb--sunset bottom-64 left-1/2 h-60 w-60" />
      <div className="noise" />
    </>
  );
}

function HeroSection() {
  return (
    <section className="relative z-10 mx-auto max-w-5xl space-y-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="glass-layer overflow-hidden rounded-[32px] border-white/10 px-8 py-12 shadow-2xl sm:px-12"
      >
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.85fr] lg:items-center">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.4em] text-white/60">
              <span className="h-[1px] w-12 bg-white/30" />
              Ousseynou Diop — Développeur web & mobile
            </div>
            <h1 className="text-balance text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              J&rsquo;imagine des expériences numériques <span className="text-teal">haut de gamme</span> qui
              transforment les marques africaines globales.
            </h1>
            <p className="text-lg text-white/80 sm:text-xl">
              Des APIs Spring Boot aux applications Flutter en passant par des plateformes Next.js animées,
              j&rsquo;orchestré des produits immersifs qui racontent une histoire et convertissent.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button href="#projects" variant="primary">
                Voir mes réalisations <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Button href="#contact" variant="secondary">
                Réserver un appel découverte
              </Button>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <ParallaxFrame>
              <motion.div
                className="relative overflow-hidden rounded-[36px] border border-white/15 bg-gradient-to-b from-white/20 to-transparent p-4"
                animate={{ scale: [0.99, 1, 0.99] }}
                transition={{ duration: 10, repeat: Infinity, repeatType: "mirror" }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(95,91,247,0.25),_transparent_55%)]" />
                <div className="relative overflow-hidden rounded-[30px] border border-white/15 bg-black/40">
                  <Image
                    src={portrait.src}
                    alt={portrait.alt}
                    width={520}
                    height={640}
                    className="h-full w-full object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030015] via-transparent to-transparent opacity-70" />
                  <div className="absolute bottom-6 left-1/2 flex w-[80%] -translate-x-1/2 items-center justify-between rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm uppercase tracking-[0.3em] text-white/70">
                    <span>Impact</span>
                    <span className="h-1 w-10 rounded-full bg-white" />
                    <span>Âme</span>
                  </div>
                </div>
                <div className="pointer-events-none absolute -left-3 top-6 rounded-full bg-white/20 px-3 py-1 text-xs uppercase tracking-[0.5em] text-white/80">
                  O.D
                </div>
              </motion.div>
            </ParallaxFrame>
            <motion.div
              className="relative flex flex-col gap-6 rounded-3xl border border-white/15 bg-white/5 p-8 backdrop-blur-3xl"
              animate={{ y: [0, -14, 0] }}
              transition={{ repeat: Infinity, duration: 8, ease: "easeInOut", delay: 0.2 }}
            >
              <p className="text-sm uppercase tracking-[0.3em] text-white/60">Focus actuel</p>
              <div>
                <p className="text-3xl font-semibold text-white">Plateformes premium & wallets mobiles</p>
                <p className="mt-2 text-white/70">+ performance + émotions + branding.</p>
              </div>
              <div className="pulse-ring" />
              <div className="grid gap-6 pt-6">
                {heroStats.map((stat) => (
                  <div key={stat.label} className="space-y-2">
                    <p className="text-sm text-white/50">{stat.label}</p>
                    <p className="text-2xl font-semibold text-white">
                      <span className={stat.accentClass}>{stat.value}</span>
                    </p>
                    <div className="h-px w-full bg-gradient-to-r from-white/0 via-white/20 to-white/0" />
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 text-sm text-white/70 sm:grid-cols-3">
        {languages.map((language) => (
          <div
            key={language.label}
            className="language-pill"
            style={{
              background: `linear-gradient(90deg, rgba(68,255,204,0.25) ${language.fill}%, rgba(255,255,255,0.06) ${language.fill}%)`,
            }}
          >
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/60">
              <span>{language.level}</span>
              <span>{language.fill}%</span>
            </div>
            <p className="mt-2 text-center text-base font-semibold text-white">{language.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="relative z-10 mx-auto mt-20 max-w-5xl">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="glass-layer rounded-[32px] border-white/10 px-8 py-12 sm:px-12"
      >
        <SectionHeader
          eyebrow="À PROPOS"
          title="Vision holistique et précision artisanale"
          description="Formé à l'UCAD et à la Sonatel Academy, je marie stratégie produit, excellence technique et storytelling visuel pour servir des acteurs ambitieux en Afrique, Europe et diaspora."
        />
        <div className="mt-10 grid gap-8 md:grid-cols-[1.3fr_1fr]">
          <div className="space-y-5 text-white/80">
            <p>
              Qu&rsquo;il s&rsquo;agisse d&rsquo;un wallet inter-opérable, d&rsquo;une plateforme e-commerce ou d&rsquo;une marque personnelle, je
              crée des interfaces sensorielles qui amplifient la confiance des utilisateurs. Mon approche combine
              design systems sur-mesure, performances mesurables et animations narratives (GSAP, Framer Motion).
            </p>
            <p>
              Grâce à une expérience transversale — APIs Java, Flutter, Next.js, design de bases de données — je prends
              en charge la chaîne complète : idéation, prototypage Figma, développement, tests, déploiement.
            </p>
          </div>
          <div className="grid gap-4 text-sm text-white/70">
            <CardHighlight title="Formations" items={["Maths-Physiques-Info · UCAD", "Référent dev web/mobile · Sonatel Academy"]} />
            <CardHighlight title="Expertises" items={["Conception site & app", "E-commerce & wallet", "Branding & graphisme"]} />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 mx-auto mt-24 max-w-5xl">
      <SectionHeader
        eyebrow="COMPÉTENCES"
        title="Technicité multi-stack & direction artistique"
        description="Une base solide sur les frameworks modernes, couplée à une sensibilité design pour livrer des parcours cohérents."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {skillSets.map((set, idx) => (
          <motion.div
            key={set.title}
            custom={idx}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="glass-layer rounded-3xl border-white/10 p-8"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-white">{set.title}</h3>
              <span className="text-sm text-white/60">{set.items.length} expertises</span>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {set.items.map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="relative z-10 mx-auto mt-24 max-w-5xl">
      <SectionHeader
        eyebrow="EXPÉRIENCES"
        title="Timeline immersive"
        description="Des missions sur-mesure pour fintechs, retail, communication et projets communautaires."
      />
      <div className="mt-10 space-y-6">
        {experiences.map((exp, idx) => (
          <motion.div
            key={exp.title}
            custom={idx}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="glass-layer relative grid gap-4 rounded-3xl border-white/10 p-6 sm:grid-cols-[200px_1fr]"
          >
            <div className="text-sm text-white/60">{exp.period}</div>
            <div>
              <h3 className="text-2xl font-semibold text-white">{exp.title}</h3>
              <p className="mt-3 text-white/75">{exp.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                {exp.stack.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="relative z-10 mx-auto mt-24 max-w-6xl">
      <SectionHeader
        eyebrow="PROJETS PHARES"
        title="Expériences signature"
        description="Chaque projet raconte une histoire : APIs haute fiabilité, apps mobiles sensibles, sites immersifs."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {projects.map((project, idx) => (
          <motion.article
            key={project.title}
            custom={idx}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className={`relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br ${project.theme} p-[1px]`}
          >
            <div className="glass-layer h-full rounded-[26px] p-8 text-white">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-2xl font-semibold">{project.title}</h3>
                <Link
                  href={project.link}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/30"
                  target="_blank"
                >
                  <ArrowUpRight className="h-5 w-5" />
                </Link>
              </div>
              <p className="mt-4 text-white/80">{project.description}</p>
              <div className="mt-6 flex flex-wrap gap-2 text-xs">
                {project.stack.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function StackSection() {
  return (
    <section id="stack" className="relative z-10 mx-auto mt-24 max-w-5xl">
      <SectionHeader
        eyebrow="STACK TECHNIQUE"
        title="Écosystème connecté"
        description="Je compose des stacks hybrides pour allier performances temps réel et émotions visuelles."
      />
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="glass-layer rounded-[32px] border-white/10 px-8 py-10"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {stackChips.map((chip) => (
            <div
              key={chip}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white transition hover:border-white/50"
            >
              <span className="relative z-10 text-sm">{chip}</span>
              <span className="pointer-events-none absolute inset-0 scale-0 bg-white/10 transition group-hover:scale-100" />
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function ContactSection() {
  const [form, setForm] = useState(contactInitialState);
  const [errors, setErrors] = useState<Partial<Record<keyof typeof contactInitialState, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [showErrors, setShowErrors] = useState(false);

  const validate = (fields: typeof contactInitialState) => {
    const newErrors: Partial<Record<keyof typeof contactInitialState, string>> = {};
    if (!fields.name.trim()) newErrors.name = "Indiquez votre nom";
    if (!fields.email.trim()) {
      newErrors.email = "Email requis";
    } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,}$/i.test(fields.email.trim())) {
      newErrors.email = "Format email invalide";
    }
    if (!fields.project.trim()) newErrors.project = "Décrivez le projet";
    if (fields.message.trim().length < 20) newErrors.message = "Message trop court (20 caractères min.)";
    return newErrors;
  };

  const handleChange = (field: keyof typeof contactInitialState) => (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (showErrors) {
      setErrors(validate({ ...form, [field]: value }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validate(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setShowErrors(true);
      setStatus("error");
      return;
    }
    setStatus("sending");
    setErrors({});
    setShowErrors(false);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || "Impossible d'envoyer ce message pour le moment.");
      }
      setStatus("success");
      setForm(contactInitialState);
      setTimeout(() => setStatus("idle"), 4000);
    } catch (error) {
      console.error("contact submit", error);
      setStatus("error");
      setShowErrors(true);
    }
  };

  return (
    <section id="contact" className="relative z-10 mx-auto mt-24 max-w-5xl">
      <SectionHeader
        eyebrow="CONTACT"
        title="Prêt à activer votre prochaine expérience ?"
        description="Je réponds sous 24h pour imaginer avec vous un parcours digital iconique."
      />
      <div className="mt-10 grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
        <motion.form
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="glass-layer rounded-[30px] border-white/10 p-8"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Nom complet">
              <input
                placeholder="Votre nom"
                className={`contact-input ${errors.name ? "contact-input--error" : ""}`}
                value={form.name}
                onChange={handleChange("name")}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "error-name" : undefined}
              />
              {errors.name && (
                <p id="error-name" className="text-xs text-sunset">
                  {errors.name}
                </p>
              )}
            </Field>
            <Field label="Email">
              <input
                type="email"
                placeholder="contact@marque.com"
                className={`contact-input ${errors.email ? "contact-input--error" : ""}`}
                value={form.email}
                onChange={handleChange("email")}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "error-email" : undefined}
              />
              {errors.email && (
                <p id="error-email" className="text-xs text-sunset">
                  {errors.email}
                </p>
              )}
            </Field>
          </div>
          <Field label="Projet">
            <input
              placeholder="Wallet fintech, plateforme retail, etc."
              className={`contact-input ${errors.project ? "contact-input--error" : ""}`}
              value={form.project}
              onChange={handleChange("project")}
              aria-invalid={Boolean(errors.project)}
              aria-describedby={errors.project ? "error-project" : undefined}
            />
            {errors.project && (
              <p id="error-project" className="text-xs text-sunset">
                {errors.project}
              </p>
            )}
          </Field>
          <Field label="Message">
            <textarea
              rows={4}
              placeholder="Décrivez votre ambition"
              className={`contact-input ${errors.message ? "contact-input--error" : ""}`}
              value={form.message}
              onChange={handleChange("message")}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "error-message" : undefined}
            />
            {errors.message && (
              <p id="error-message" className="text-xs text-sunset">
                {errors.message}
              </p>
            )}
          </Field>
          <div className="mt-6 flex flex-col gap-3">
            <button
              className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-widest text-deep-night transition hover:gap-4 disabled:pointer-events-none disabled:opacity-60"
              type="submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Envoi..." : "Envoyer le message"} <Send className="h-4 w-4" />
            </button>
            <p className="min-h-[1.5rem] text-xs text-white/70" aria-live="polite">
              {status === "success" && "Message envoyé. Je reviens vers vous en moins de 24h."}
              {status === "error" && showErrors && "Vérifiez les champs requis avant d'envoyer."}
            </p>
          </div>
        </motion.form>
        <motion.div
          variants={fadeUp}
          custom={1}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="glass-layer rounded-[30px] border-white/10 p-8"
        >
          <div className="space-y-6">
            {contactInfo.map((info) => (
              <div key={info.label} className="flex items-start gap-4">
                <div className="rounded-2xl bg-white/10 p-3">
                  <info.icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-white/60">{info.label}</p>
                  {info.href ? (
                    <a
                      href={info.href}
                      target={info.href.startsWith("http") ? "_blank" : undefined}
                      rel={info.href.startsWith("http") ? "noreferrer" : undefined}
                      className="text-lg font-semibold text-white"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-lg font-semibold text-white">{info.value}</p>
                  )}
                </div>
              </div>
            ))}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-white/60">Disponibilités</p>
              <p className="mt-3 text-2xl font-semibold text-white">Télétravail · Missions premium</p>
              <p className="mt-2 text-white/70">Afrique · Europe · Remote</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="space-y-3 text-white"
    >
      <p className="text-xs uppercase tracking-[0.5em] text-white/60">{eyebrow}</p>
      <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
      <p className="max-w-3xl text-base text-white/75 sm:text-lg">{description}</p>
    </motion.div>
  );
}

function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80">
      {children}
    </span>
  );
}

function CardHighlight({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="glass-layer rounded-2xl border-white/10 px-4 py-4">
      <p className="text-xs uppercase tracking-[0.4em] text-white/60">{title}</p>
      <ul className="mt-3 space-y-2 text-sm text-white/80">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Button({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: "primary" | "secondary" }) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-wider transition";
  if (variant === "secondary") {
    return (
      <Link href={href} className={`${base} border border-white/20 text-white hover:border-white/60`}>
        {children}
      </Link>
    );
  }
  return (
    <Link href={href} className={`${base} bg-white text-deep-night hover:bg-white/80`}>
      {children}
    </Link>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-2 text-sm text-white/70">
      {label}
      {children}
    </label>
  );
}

function ParallaxFrame({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const motionX = useMotionValue(0);
  const motionY = useMotionValue(0);
  const rotateY = useSpring(useTransform(motionX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 160,
    damping: 20,
    mass: 0.5,
  });
  const rotateX = useSpring(useTransform(motionY, [-0.5, 0.5], [8, -8]), {
    stiffness: 160,
    damping: 20,
    mass: 0.5,
  });

  const handleMove = (event: ReactMouseEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const relativeX = (event.clientX - rect.left) / rect.width - 0.5;
    const relativeY = (event.clientY - rect.top) / rect.height - 0.5;
    motionX.set(relativeX);
    motionY.set(relativeY);
  };

  const reset = () => {
    motionX.set(0);
    motionY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className="parallax-wrapper"
      style={{ rotateX, rotateY }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
    >
      {children}
    </motion.div>
  );
}
