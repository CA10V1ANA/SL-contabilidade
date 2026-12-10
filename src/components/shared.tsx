import { ArrowUpRight } from "lucide-react";
import { contactHref, type ContactTopic } from "@/config/site";
import { ResilientImage } from "./resilient-image";

export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm0 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.4-4.2-1.15l-.3-.17-3.12.82.83-3.04-.2-.31a8.188 8.188 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24Z"
      />
      <path d="M9.56 7.53c-.19-.41-.38-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.43 1.03 2.6.13.17 1.74 2.79 4.3 3.8 2.13.84 2.56.67 3.02.63.46-.04 1.49-.61 1.7-1.2.21-.59.21-1.09.15-1.2-.06-.1-.23-.17-.48-.29-.25-.13-1.49-.74-1.72-.82-.23-.08-.4-.13-.57.13-.17.25-.65.82-.8.99-.15.17-.29.19-.55.06-.25-.13-1.06-.39-2.03-1.25-.75-.67-1.25-1.49-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.55-1.36-.77-1.88Z" />
    </svg>
  );
}

export function ConsultingChartIcon({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M5 26.5h22" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <rect x="7" y="19" width="3.5" height="7.5" rx="0.8" stroke="currentColor" strokeWidth="1.6" />
      <rect x="14" y="15" width="3.5" height="11.5" rx="0.8" stroke="currentColor" strokeWidth="1.6" />
      <rect x="21" y="11" width="3.5" height="15.5" rx="0.8" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M6.5 14.5L13.5 9.5L17.5 11.5L25 5.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 5.5h4.2v4.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SolidMapPinIcon({ width = 34, height = 44 }: { width?: number; height?: number }) {
  return (
    <svg width={width} height={height} viewBox="0 0 36 46" fill="none" aria-hidden="true" className="hero-units-pin">
      <path
        d="M18 1.5C8.89 1.5 1.5 8.89 1.5 18C1.5 29.8 15.6 42.6 17.1 43.9C17.62 44.36 18.38 44.36 18.9 43.9C20.4 42.6 34.5 29.8 34.5 18C34.5 8.89 27.11 1.5 18 1.5ZM18 23.8C14.8 23.8 12.2 21.2 12.2 18C12.2 14.8 14.8 12.2 18 12.2C21.2 12.2 23.8 14.8 23.8 18C23.8 21.2 21.2 23.8 18 23.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ContactLink({
  children = "Fale com a SL",
  topic = "general",
  unitCity,
  className = "",
  icon = "arrow",
}: {
  children?: React.ReactNode;
  topic?: ContactTopic;
  unitCity?: string;
  className?: string;
  icon?: "whatsapp" | "arrow";
}) {
  const href = contactHref(topic, unitCity);
  const external = href.startsWith("http");
  return (
    <a
      className={`button ${className}`}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {icon === "whatsapp" ? <WhatsAppIcon size={20} /> : null}
      <span>{children}</span>
      {icon === "arrow" ? <ArrowUpRight size={17} aria-hidden="true" /> : null}
    </a>
  );
}

export function Logo({
  onClick,
  variant = "dark",
  asStatic = false,
}: {
  onClick?: () => void;
  variant?: "dark" | "light";
  asStatic?: boolean;
} = {}) {
  const content = (
    <>
      <ResilientImage
        src="/images/sl-logo.webp"
        alt=""
        width={64}
        height={64}
        loading="eager"
        className="logo-emblem"
        fallbackClassName="logo-emblem logo-emblem-fallback"
        fallback="SL"
      />
      <span className="logo-divider" aria-hidden="true" />
      <span className="logo-caption">
        Contabilidade
        <br />
        &amp; Coworking
      </span>
    </>
  );

  if (asStatic) {
    return (
      <div className={`logo logo-${variant}`} role="img" aria-label="SL Contabilidade e Coworking">
        {content}
      </div>
    );
  }

  return (
    <a
      className={`logo logo-${variant}`}
      href="#inicio"
      onClick={onClick}
      aria-label="SL Contabilidade e Coworking — início"
    >
      {content}
    </a>
  );
}

export function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`section-label ${light ? "section-label-light" : ""}`}>{children}</p>;
}
