import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Users,
  Handshake,
  ShieldCheck,
  Cpu,
  Layers,
  Compass,
  Building2,
  Wifi,
  Briefcase,
} from "lucide-react";
import { site, navigation, contactHref, hasWhatsApp } from "@/config/site";
import { Header } from "@/components/header";
import {
  Logo,
  ContactLink,
  SectionLabel,
  WhatsAppIcon,
  ConsultingChartIcon,
  SolidMapPinIcon,
} from "@/components/shared";
import { BusinessDiagnostic } from "@/components/business-diagnostic";
import { HeroScrollScrubber } from "@/components/hero-scroll-scrubber";
import { Accordion } from "@/components/accordion";
import { Gallery } from "@/components/gallery";
import { Reveal } from "@/components/reveal";
import { ServiceInquiry } from "@/components/service-inquiry";
import { UnitCard } from "@/components/unit-card";

const heroPillars = [
  { href: "#solucoes", line1: "Contabilidade", line2: "Completa", icon: "calculator" as const },
  { href: "#diagnostico", line1: "Consultoria", line2: "Empresarial", icon: "chart" as const },
  { href: "#coworking", line1: "Coworking", line2: "e Salas de Reunião", icon: "users" as const },
  { href: "#contato", line1: "Suporte", line2: "Especializado", icon: "handshake" as const },
];

const brandPillars = [
  {
    icon: Compass,
    title: "Contabilidade estratégica",
    text: "Leitura clara dos números para orientar decisões seguras em cada fase da empresa.",
  },
  {
    icon: Cpu,
    title: "Rotina moderna e ágil",
    text: "Processos digitais integrados e triagem rápida pelo WhatsApp, sem burocracia desnecessária.",
  },
  {
    icon: Layers,
    title: "Gestão & estrutura juntos",
    text: "Contabilidade, consultoria empresarial e ambientes executivos sob a mesma marca.",
  },
  {
    icon: ShieldCheck,
    title: "Proximidade real",
    text: "Atendimento consultivo com presença física em Horizonte e Pacajus.",
  },
];

const coworkingHighlights = [
  { icon: Building2, label: "Endereço fiscal e comercial" },
  { icon: Briefcase, label: "Salas de reunião executivas" },
  { icon: Wifi, label: "Ambiente conectado para negócios" },
];

export default function Home() {
  const waHref = hasWhatsApp() ? contactHref() : site.instagram;

  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        {/* HERO — Scroll-Driven Full-Sequence Architectural Experience */}
        <section id="inicio" className="hero-scroll-track" tabIndex={-1} aria-labelledby="hero-title">
          <div className="hero">
            <div className="hero-media" aria-hidden="true">
              <HeroScrollScrubber poster={site.images.hero.src} frameCount={95} />
              <div className="hero-atmosphere" />
              {/* Sweeping diagonal sapphire silk sheen along the bottom-left edge */}
              <svg
                className="hero-left-fold"
                viewBox="0 0 640 460"
                preserveAspectRatio="none"
                fill="none"
              >
                <defs>
                  <linearGradient id="sl-left-fold" x1="0" y1="60" x2="480" y2="460" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#072863" stopOpacity="0.62" />
                    <stop offset="48%" stopColor="#031639" stopOpacity="0.82" />
                    <stop offset="100%" stopColor="#010C22" stopOpacity="0.92" />
                  </linearGradient>
                  <linearGradient id="sl-left-rim" x1="0" y1="400" x2="240" y2="460" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#1B66D1" stopOpacity="0.78" />
                    <stop offset="100%" stopColor="#1B66D1" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 50C170 155 370 300 640 460H0V50Z" fill="url(#sl-left-fold)" />
                <path d="M0 398C64 420 124 440 210 460H0V398Z" fill="url(#sl-left-rim)" opacity="0.55" />
              </svg>
            </div>

            <div className="container hero-inner">
              <div className="hero-copy">
                <h1 id="hero-title">
                  <span className="hero-line-top">Sua empresa</span>
                  <span className="hero-gold">cresce.</span>
                  <span className="hero-line-sl">
                    A <strong className="hero-brand">SL</strong> caminha
                  </span>
                  <span className="hero-line-end">
                    com{" "}
                    <span className="hero-underline-wrap">
                      você.
                      <svg className="hero-brush" viewBox="0 0 280 28" fill="none" aria-hidden="true">
                        <defs>
                          <linearGradient id="sl-brush-grad" x1="0" y1="20" x2="275" y2="8" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#E9A817" />
                            <stop offset="45%" stopColor="#FFD34D" />
                            <stop offset="82%" stopColor="#FFE589" />
                            <stop offset="100%" stopColor="#F5B81F" />
                          </linearGradient>
                        </defs>
                        <path
                          className="hero-brush-main"
                          pathLength={100}
                          d="M4 17.5C68 8.2 162 4.4 274 9.2"
                          stroke="url(#sl-brush-grad)"
                          strokeWidth="5.4"
                          strokeLinecap="round"
                        />
                        <path
                          className="hero-brush-sub"
                          pathLength={100}
                          d="M32 23.2C96 15.8 168 12.8 242 14.2"
                          stroke="url(#sl-brush-grad)"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          opacity="0.82"
                        />
                      </svg>
                    </span>
                  </span>
                </h1>

                <p className="hero-description">
                  Contabilidade estratégica, gestão e
                  <br className="hero-sub-break" /> espaços para conectar ideias e negócios.
                </p>

                <div className="hero-actions">
                  <ContactLink className="button-gold hero-btn-primary" icon="whatsapp">
                    Fale com a SL
                  </ContactLink>
                  <a href="#solucoes" className="button button-glass hero-btn-secondary">
                    <span>Conheça nossas soluções</span>
                    <ArrowRight size={19} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="hero-bottom-bar">
                <nav className="hero-pillars" aria-label="Pilares de atuação da SL">
                  {heroPillars.map(pillar => (
                    <a key={pillar.line1} href={pillar.href} className="hero-pillar">
                      <span className="hero-pillar-icon" aria-hidden="true">
                        {pillar.icon === "calculator" ? <Calculator size={30} strokeWidth={1.6} /> : null}
                        {pillar.icon === "chart" ? <ConsultingChartIcon size={30} /> : null}
                        {pillar.icon === "users" ? <Users size={30} strokeWidth={1.6} /> : null}
                        {pillar.icon === "handshake" ? <Handshake size={30} strokeWidth={1.6} /> : null}
                      </span>
                      <span className="hero-pillar-text">
                        {pillar.line1}
                        <br />
                        {pillar.line2}
                      </span>
                    </a>
                  ))}
                </nav>

                <div className="hero-units-badge">
                  <SolidMapPinIcon width={32} height={42} />
                  <span className="hero-units-divider" aria-hidden="true" />
                  <div className="hero-units-text">
                    <span className="hero-units-kicker">Unidades:</span>
                    <div className="hero-units-links">
                      {site.units.map((unit, idx) => (
                        <span key={unit.city} className="hero-unit-item">
                          <a href={`#unidade-${unit.city.toLowerCase()}`}>{unit.city}</a>
                          {idx < site.units.length - 1 ? <span aria-hidden="true">|</span> : null}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Minimal real-time golden scroll-scrubbing progress bar */}
            <div className="hero-scrub-indicator" data-hero-scrub-indicator data-scrolled="false" aria-hidden="true">
              <span className="hero-scrub-rail">
                <span className="hero-scrub-fill" data-hero-scrub-fill />
              </span>
            </div>

            {/* Sculpted 3D Metallic Gold Ribbon + Radiant Specular Flare + Sapphire Navy Wave */}
            <svg
              className="hero-wave"
              viewBox="0 0 1440 285"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="sl-gold-outer" x1="590" y1="285" x2="1440" y2="20" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#945708" />
                  <stop offset="22%" stopColor="#E19D1B" />
                  <stop offset="50%" stopColor="#FAD04C" />
                  <stop offset="76%" stopColor="#FFF4C2" />
                  <stop offset="92%" stopColor="#F5BD2C" />
                  <stop offset="100%" stopColor="#C48212" />
                </linearGradient>
                <linearGradient id="sl-gold-bevel" x1="650" y1="285" x2="1440" y2="48" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7C4604" />
                  <stop offset="35%" stopColor="#D38C14" />
                  <stop offset="72%" stopColor="#FCE184" />
                  <stop offset="100%" stopColor="#AD6D0B" />
                </linearGradient>
                <linearGradient id="sl-navy-wave" x1="780" y1="285" x2="1440" y2="70" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#02153B" />
                  <stop offset="55%" stopColor="#062762" />
                  <stop offset="100%" stopColor="#021130" />
                </linearGradient>
                <radialGradient id="sl-wave-flare-core" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1312 68) rotate(-13) scale(160 36)">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                  <stop offset="28%" stopColor="#FFF3B8" stopOpacity="0.9" />
                  <stop offset="62%" stopColor="#F8C22E" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#F8C22E" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="sl-wave-flare-halo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1312 68) scale(110 74)">
                  <stop offset="0%" stopColor="#FFF7D4" stopOpacity="0.85" />
                  <stop offset="45%" stopColor="#FFCB42" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#FFCB42" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="sl-wave-flare-pin" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1308 62) rotate(-11) scale(86 18)">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                  <stop offset="35%" stopColor="#FFF7D6" stopOpacity="0.88" />
                  <stop offset="70%" stopColor="#FFD24C" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#FFD24C" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Primary broad sculpted metallic gold ribbon */}
              <path
                d="M590 285C812 184 1110 74 1440 24V285H590Z"
                fill="url(#sl-gold-outer)"
              />
              {/* Secondary burnished gold bevel for 3D ribbon depth */}
              <path
                d="M652 285C860 192 1138 92 1440 46V285H652Z"
                fill="url(#sl-gold-bevel)"
              />
              {/* Deep sapphire-navy sculpted foreground wave */}
              <path
                d="M780 285C954 188 1175 90 1440 72V285H780Z"
                fill="url(#sl-navy-wave)"
              />
              {/* Crisp luminous highlight rim tracing the golden crest */}
              <path
                d="M782 283C956 186 1176 88 1440 70"
                stroke="#FFF6CA"
                strokeWidth="2.8"
                strokeOpacity="0.94"
              />
              {/* Radiant feathered golden-white specular gleam & elongated light streak along the crest */}
              <ellipse className="hero-wave-flare" cx="1310" cy="64" rx="195" ry="34" transform="rotate(-11 1310 64)" fill="url(#sl-wave-flare-core)" />
              <ellipse className="hero-wave-flare" cx="1310" cy="64" rx="112" ry="70" fill="url(#sl-wave-flare-halo)" />
              <ellipse className="hero-wave-flare" cx="1308" cy="62" rx="88" ry="20" transform="rotate(-11 1308 62)" fill="url(#sl-wave-flare-pin)" />
            </svg>
          </div>
        </section>

        {/* SIGNATURE FUNCTION — Interactive Business Diagnostic / Quick Routing */}
        <BusinessDiagnostic />

        {/* 01 / SOLUÇÕES — Structured Accordion Hub */}
        <section id="solucoes" className="section container solutions" tabIndex={-1} aria-labelledby="solutions-title">
          <Reveal className="section-intro">
            <SectionLabel>01 / Soluções</SectionLabel>
            <h2 id="solutions-title">
              Soluções para cada fase do seu <span className="navy-accent">negócio.</span>
            </h2>
            <p>
              Escolha sua frente de atuação, confira o escopo e monte seu atendimento direto com a equipe SL.
            </p>
          </Reveal>
          <Reveal>
            <Accordion services={site.services} />
          </Reveal>
        </section>

        {/* 02 / A SL — Modern Corporate Brand Positioning */}
        <section id="a-sl" className="about" tabIndex={-1} aria-labelledby="about-title">
          <div className="container">
            <div className="about-grid">
              <Reveal className="about-copy">
                <SectionLabel>02 / A SL</SectionLabel>
                <h2 id="about-title">
                  Marca moderna. <span className="navy-accent">Gestão estratégica.</span>
                </h2>
                <p className="about-lead">
                  A SL vai além do escritório tradicional: reúne inteligência contábil, visão empresarial e espaços
                  corporativos para quem empreende e constrói negócios sólidos.
                </p>

                <div className="brand-pillars">
                  {brandPillars.map(item => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="brand-pillar-item">
                        <span className="brand-pillar-icon" aria-hidden="true">
                          <Icon size={18} />
                        </span>
                        <div>
                          <h3>{item.title}</h3>
                          <p>{item.text}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <ContactLink className="button-navy" icon="arrow">
                  Conheça a SL de perto
                </ContactLink>
              </Reveal>

              <figure className="about-photo">
                <Image
                  src={site.images.about.src}
                  alt={site.images.about.alt}
                  fill
                  sizes="(max-width: 899px) 100vw, 55vw"
                />
                <figcaption>{site.images.about.caption}</figcaption>
                <span className="photo-corner" aria-hidden="true">
                  <ArrowUpRight size={30} strokeWidth={2.4} />
                </span>
              </figure>
            </div>
          </div>
        </section>

        {/* 03 / COWORKING — Executive Spaces Interactive Showcase */}
        <section id="coworking" className="coworking" tabIndex={-1} aria-labelledby="coworking-title">
          <div className="container coworking-grid">
            <Reveal className="coworking-copy">
              <SectionLabel light>03 / Coworking &amp; Espaços</SectionLabel>
              <h2 id="coworking-title">
                Espaços para conectar <span className="gold-text">ideias e negócios.</span>
              </h2>
              <p className="coworking-lead">
                Conheça a estrutura da SL para reuniões executivas, endereço fiscal e encontros corporativos em
                Horizonte e Pacajus.
              </p>

              <ul className="coworking-features">
                {coworkingHighlights.map(item => {
                  const Icon = item.icon;
                  return (
                    <li key={item.label}>
                      <Icon size={17} aria-hidden="true" />
                      <span>{item.label}</span>
                    </li>
                  );
                })}
              </ul>

              <ServiceInquiry
                topic="coworking"
                label="Consultar disponibilidade"
                className="button-gold"
                icon="arrow"
              />
            </Reveal>

            <Reveal className="coworking-media">
              <Gallery images={site.images.coworking} />
            </Reveal>
          </div>
        </section>

        {/* 04 / DÚVIDAS FREQUENTES */}
        <section id="duvidas" className="container section faq" tabIndex={-1} aria-labelledby="faq-title">
          <Reveal className="section-intro">
            <SectionLabel>04 / Dúvidas frequentes</SectionLabel>
            <h2 id="faq-title">
              Clareza desde o <span className="navy-accent">primeiro contato.</span>
            </h2>
            <p>Uma boa conversa é o ponto de partida para decisões seguras.</p>
          </Reveal>
          <Reveal>
            <Accordion questions={site.faq} />
          </Reveal>
        </section>

        {/* 05 / ONDE ESTAMOS — Interactive Units & Direct Channels */}
        <section id="contato" className="contact" tabIndex={-1} aria-labelledby="contact-title">
          <div className="container">
            <div className="contact-grid">
              <Reveal className="contact-intro">
                <SectionLabel>05 / Onde estamos</SectionLabel>
                <h2 id="contact-title">
                  Perto do seu <span className="navy-accent">negócio.</span>
                </h2>
                <p className="contact-description">
                  Unidades em Horizonte e Pacajus preparadas para receber sua empresa. Acesse o mapa, copie o endereço
                  ou fale direto com a unidade desejada.
                </p>
                <p className="unit-note">
                  Converse com a equipe sobre atendimento e disponibilidade de serviços em cada unidade.
                </p>
              </Reveal>

              <div className="units">
                {site.units.map(unit => (
                  <UnitCard key={unit.city} unit={unit} />
                ))}
              </div>
            </div>

            <div className="contact-channel">
              <div className="contact-channel-copy">
                <p className="channel-kicker">Atendimento consultivo direto</p>
                <h3>Conte o que sua empresa precisa hoje.</h3>
              </div>
              <div className="contact-channel-actions">
                <a href={waHref} className="button button-gold" target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={18} />
                  <span>{hasWhatsApp() ? "Conversar pelo WhatsApp" : "Converse pelo Instagram"}</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                {hasWhatsApp() ? (
                  <a
                    href={site.instagram}
                    className="button button-glass"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Instagram SL</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </section>

        {/* CLOSING CTA */}
        <section className="closing" aria-labelledby="closing-title">
          <div className="container closing-inner">
            <div className="closing-copy">
              <p className="closing-kicker">SL Contabilidade &amp; Coworking</p>
              <h2 id="closing-title">
                Sua empresa pronta para o <span className="gold-text">próximo nível?</span>
              </h2>
            </div>
            <ContactLink className="button-gold" icon="whatsapp">
              Fale com a SL
            </ContactLink>
          </div>
          <div className="closing-stripe" aria-hidden="true" />
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <Logo variant="dark" />
            <nav aria-label="Navegação do rodapé">
              {navigation.map(link => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                Instagram <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </nav>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} {site.name}. Horizonte e Pacajus · CE.</p>
            <p>{site.tagline}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
