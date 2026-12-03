import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  TrendingUp,
  Users,
  Handshake,
  MapPin,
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
import { Logo, ContactLink, SectionLabel, WhatsAppIcon } from "@/components/shared";
import { BusinessDiagnostic } from "@/components/business-diagnostic";
import { Accordion } from "@/components/accordion";
import { Gallery } from "@/components/gallery";
import { Reveal } from "@/components/reveal";
import { ServiceInquiry } from "@/components/service-inquiry";
import { UnitCard } from "@/components/unit-card";

const heroPillars = [
  { href: "#solucoes", label: "Contabilidade Completa", icon: Calculator },
  { href: "#diagnostico", label: "Consultoria Empresarial", icon: TrendingUp },
  { href: "#coworking", label: "Coworking e Salas de Reunião", icon: Users },
  { href: "#contato", label: "Suporte Especializado", icon: Handshake },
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
        {/* HERO — Deep Executive Navy + Luminous Gold Architectural Identity */}
        <section id="inicio" className="hero" tabIndex={-1} aria-labelledby="hero-title">
          <div className="hero-media" aria-hidden="true">
            <Image
              src={site.images.hero.src}
              alt=""
              fill
              priority
              sizes="(max-width: 899px) 100vw, 75vw"
              className="hero-photo"
            />
            <div className="hero-vignette" />
          </div>

          <div className="container hero-inner">
            <div className="hero-copy">
              <h1 id="hero-title">
                Sua empresa
                <br />
                <span className="hero-gold">cresce.</span>
                <br />
                A <strong className="hero-brand">SL</strong> caminha
                <br />
                com{" "}
                <span className="hero-underline-wrap">
                  você.
                  <svg className="hero-brush" viewBox="0 0 260 20" fill="none" aria-hidden="true">
                    <path
                      d="M4 14.5C72 6.5 162 4 254 9.5"
                      stroke="#F6BF2A"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M46 18C108 13.5 178 12.5 232 14.5"
                      stroke="#F6BF2A"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      opacity="0.72"
                    />
                  </svg>
                </span>
              </h1>
              <p className="hero-description">{site.tagline}</p>

              <div className="hero-actions">
                <ContactLink className="button-gold" icon="whatsapp">
                  Fale com a SL
                </ContactLink>
                <a href="#solucoes" className="button button-glass">
                  <span>Conheça nossas soluções</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="hero-bottom-bar">
              <nav className="hero-pillars" aria-label="Pilares de atuação da SL">
                {heroPillars.map(pillar => {
                  const Icon = pillar.icon;
                  return (
                    <a key={pillar.label} href={pillar.href} className="hero-pillar">
                      <Icon size={24} strokeWidth={1.65} aria-hidden="true" />
                      <span>{pillar.label}</span>
                    </a>
                  );
                })}
              </nav>

              <div className="hero-units-badge">
                <MapPin size={26} className="hero-units-pin" aria-hidden="true" />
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

          {/* Sweeping Navy & Gold Architectural Curve matching brand reference */}
          <svg
            className="hero-wave"
            viewBox="0 0 1440 210"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="sl-gold-ribbon" x1="520" y1="210" x2="1440" y2="10" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#D69412" />
                <stop offset="45%" stopColor="#F6BF2A" />
                <stop offset="78%" stopColor="#FFE58F" />
                <stop offset="100%" stopColor="#E6A91A" />
              </linearGradient>
              <linearGradient id="sl-navy-wave" x1="720" y1="180" x2="1440" y2="40" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#041536" />
                <stop offset="100%" stopColor="#071F4D" />
              </linearGradient>
            </defs>
            <path
              d="M690 210C885 124 1140 42 1440 0V210H690Z"
              fill="url(#sl-gold-ribbon)"
              opacity="0.96"
            />
            <path
              d="M752 210C935 135 1175 58 1440 24V210H752Z"
              fill="url(#sl-navy-wave)"
            />
          </svg>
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
