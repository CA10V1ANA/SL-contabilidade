import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { contactHref, type ContactTopic } from "@/config/site";

export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.5a9.5 9.5 0 0 0-8.28 14.15L2.5 21.5l5.02-1.18A9.5 9.5 0 1 0 12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.4 8.7c-.24-.53-.5-.54-.73-.55h-.62c-.22 0-.57.08-.87.41-.3.33-1.14 1.11-1.14 2.71s1.17 3.15 1.33 3.37c.16.22 2.26 3.62 5.58 4.92 2.76 1.09 3.32.87 3.92.82.6-.06 1.93-.79 2.2-1.55.27-.76.27-1.41.19-1.55-.08-.14-.3-.22-.62-.38-.33-.16-1.93-.95-2.23-1.06-.3-.11-.52-.16-.73.16-.22.33-.84 1.06-1.03 1.28-.19.22-.38.24-.71.08-.33-.16-1.38-.51-2.63-1.62-.97-.87-1.63-1.94-1.82-2.26-.19-.33-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.22-.33.33-.54.11-.22.05-.41-.03-.57-.08-.16-.71-1.76-.99-2.37Z"
        fill="currentColor"
      />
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
      <Image
        src="/images/sl-logo.webp"
        alt=""
        width={64}
        height={64}
        priority
        className="logo-emblem"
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
