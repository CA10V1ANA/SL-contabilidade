"use client";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight, ChevronDown, Calculator, TrendingUp, Building2, Briefcase } from "lucide-react";
import { navigation, contactHref, formatIndex, site, type ServiceTopic } from "@/config/site";
import { Logo, WhatsAppIcon } from "./shared";

const solutionShortcuts: {
  href: string;
  title: string;
  desc: string;
  icon: typeof TrendingUp;
  serviceId?: ServiceTopic;
}[] = [
  { href: "#diagnostico", title: "Diagnóstico Rápido SL", desc: "Descubra a trilha ideal para o momento da sua empresa", icon: TrendingUp },
  { href: "#solucoes", title: "Contabilidade & Abertura", desc: "Abertura de CNPJ, rotina fiscal, tributária e trabalhista", icon: Calculator, serviceId: "accounting" },
  { href: "#solucoes", title: "Consultoria Empresarial", desc: "Gestão financeira e planejamento tributário estratégico", icon: Briefcase, serviceId: "consulting" },
  { href: "#coworking", title: "Coworking & Salas", desc: "Endereço fiscal e salas executivas em Horizonte e Pacajus", icon: Building2 },
];

type HeaderSurface = "hero" | "dark" | "light";
const transparentSectionIds = ["a-sl"];
const lightSectionIds = ["solucoes", "duvidas", "contato"];
const navSectionIds = ["solucoes", "a-sl", "coworking", "contato"] as const;

export function Header() {
  const [surface, setSurface] = useState<HeaderSurface>("hero");
  const [activeSection, setActiveSection] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let rafId = 0;
    const heroTrack = document.getElementById("inicio");
    const heroStage = heroTrack?.querySelector<HTMLElement>(".hero") ?? null;
    const transparentEls = transparentSectionIds
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const lightEls = lightSectionIds
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const navEls = navSectionIds
      .map(id => ({ id, el: document.getElementById(id) }))
      .filter((entry): entry is { id: (typeof navSectionIds)[number]; el: HTMLElement } => !!entry.el);

    const syncSurface = () => {
      rafId = 0;
      const probeY = 44;

      let nextActive = "";
      const wayfindingY = 160;
      for (const entry of navEls) {
        const rect = entry.el.getBoundingClientRect();
        if (rect.top <= wayfindingY && rect.bottom > wayfindingY) {
          nextActive = `#${entry.id}`;
          break;
        }
      }
      setActiveSection(prev => (prev === nextActive ? prev : nextActive));

      if (heroTrack && heroStage) {
        const trackRect = heroTrack.getBoundingClientRect();
        const stageRect = heroStage.getBoundingClientRect();
        const stillScrubbingHero = stageRect.top >= -4 && trackRect.bottom > stageRect.height + 6;
        if (stillScrubbingHero) {
          setSurface(prev => (prev === "hero" ? prev : "hero"));
          return;
        }
      }

      const onTransparentSection = transparentEls.some(el => {
        const rect = el.getBoundingClientRect();
        return rect.top <= probeY && rect.bottom > probeY;
      });
      if (onTransparentSection) {
        setSurface(prev => (prev === "hero" ? prev : "hero"));
        return;
      }

      const onLightSection = lightEls.some(el => {
        const rect = el.getBoundingClientRect();
        return rect.top <= probeY && rect.bottom > probeY;
      });
      const nextSurface: HeaderSurface = onLightSection ? "light" : "dark";
      setSurface(prev => (prev === nextSurface ? prev : nextSurface));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncSurface);
    };
    syncSurface();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        dropdownTriggerRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!dropdownRef.current?.contains(event.target as Node)) setDropdownOpen(false);
    };
    const onFocusOut = (event: FocusEvent) => {
      const nextTarget = event.relatedTarget as Node | null;
      if (nextTarget && !dropdownRef.current?.contains(nextTarget)) {
        setDropdownOpen(false);
      }
    };
    const node = dropdownRef.current;
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    node?.addEventListener("focusout", onFocusOut);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
      node?.removeEventListener("focusout", onFocusOut);
    };
  }, [dropdownOpen]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const media = window.matchMedia("(min-width: 900px)");
    const resize = () => {
      if (media.matches) dialog.current?.close();
    };
    media.addEventListener("change", resize);
    return () => {
      document.body.style.overflow = previous;
      media.removeEventListener("change", resize);
    };
  }, [open]);

  function close(href?: string) {
    dialog.current?.close();
    if (href?.startsWith("#")) {
      requestAnimationFrame(() => {
        const target = document.querySelector<HTMLElement>(href);
        target?.focus({ preventScroll: true });
        target?.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
      });
    }
  }

  const waHref = contactHref();
  const waExternal = waHref.startsWith("http");
  const headerClass = surface === "light" ? "header on-light" : surface === "dark" ? "header on-dark" : "header";

  return (
    <header className={headerClass}>
      <div className="container header-inner">
        <Logo variant={surface === "light" ? "light" : "dark"} />
        <nav className="desktop-nav" aria-label="Navegação principal">
          <div className="nav-dropdown" ref={dropdownRef}>
            <button
              ref={dropdownTriggerRef}
              type="button"
              className={`nav-dropdown-trigger ${dropdownOpen ? "is-open" : ""} ${activeSection === "#solucoes" ? "is-current" : ""}`}
              aria-expanded={dropdownOpen}
              aria-controls="solutions-popover"
              onClick={() => setDropdownOpen(current => !current)}
            >
              <span>Soluções</span>
              <ChevronDown size={15} aria-hidden="true" />
            </button>
            <div
              id="solutions-popover"
              className="nav-popover"
              data-open={dropdownOpen ? "true" : "false"}
              aria-hidden={!dropdownOpen}
              inert={!dropdownOpen}
            >
              <div className="nav-popover-grid">
                {solutionShortcuts.map(item => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.title}
                      href={item.href}
                      className="nav-popover-item"
                      onClick={() => {
                        setDropdownOpen(false);
                        if (item.serviceId) {
                          window.dispatchEvent(new CustomEvent("sl:open-service", { detail: item.serviceId }));
                        }
                      }}
                    >
                      <span className="nav-popover-icon" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                      <span className="nav-popover-copy">
                        <strong>{item.title}</strong>
                        <small>{item.desc}</small>
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
          {navigation
            .filter(link => link.href !== "#solucoes")
            .map(link => (
              <a
                key={link.href}
                href={link.href}
                aria-current={activeSection === link.href ? "location" : undefined}
              >
                {link.label}
              </a>
            ))}
        </nav>

        <a
          className="button button-gold header-cta"
          href={waHref}
          target={waExternal ? "_blank" : undefined}
          rel={waExternal ? "noopener noreferrer" : undefined}
        >
          <span>Vamos conversar</span>
          <WhatsAppIcon size={17} />
        </a>

        <button
          ref={trigger}
          type="button"
          className="menu-trigger"
          aria-label="Abrir menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => {
            dialog.current?.showModal();
            setOpen(true);
          }}
        >
          <Menu aria-hidden="true" />
        </button>
      </div>

      <dialog
        ref={dialog}
        id="mobile-menu"
        className="mobile-menu"
        aria-label="Menu de navegação"
        onClick={event => {
          if (event.target === dialog.current) close();
        }}
        onClose={() => {
          setOpen(false);
          trigger.current?.focus();
        }}
      >
        <div className="mobile-menu-top">
          <Logo variant="dark" onClick={() => close("#inicio")} />
          <button
            type="button"
            className="menu-trigger"
            aria-label="Fechar menu"
            onClick={() => close()}
            autoFocus
          >
            <X aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Navegação móvel">
          {navigation.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={activeSection === link.href ? "location" : undefined}
              onClick={() => close(link.href)}
            >
              <span>{formatIndex(index + 1)}</span>
              {link.label}
              <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </nav>
        <a
          className="button button-gold mobile-menu-cta"
          href={waHref}
          target={waExternal ? "_blank" : undefined}
          rel={waExternal ? "noopener noreferrer" : undefined}
          onClick={() => close(waHref)}
        >
          <span>Vamos conversar</span>
          <WhatsAppIcon size={18} />
        </a>
        <p>{site.tagline}</p>
      </dialog>
    </header>
  );
}
