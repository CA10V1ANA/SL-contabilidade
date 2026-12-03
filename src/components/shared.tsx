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

export function SLBrandMark({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const letterFill = variant === "dark" ? "#FFFFFF" : "#06183B";
  return (
    <svg className="logo-svg" viewBox="0 0 108 54" fill="none" aria-hidden="true">
      {/* Stylized slanted SL monogram with rising gold growth curve & bars */}
      <path
        d="M8.5 39.8c2.9 3.6 7.7 5.4 13.7 5.4 9.1 0 15.6-4.5 16.9-11.9 1.1-6.2-2.5-9.8-10.3-11.6l-4.2-1c-3.4-.8-4.7-1.9-4.3-4 .4-2.3 2.6-3.8 6.3-3.8 3.6 0 6.5 1.3 8.8 3.4l5.7-7.4C37.8 6 33.1 4.2 27.1 4.2c-9 0-15.6 4.6-16.8 11.9-1 6.1 2.7 9.7 10.1 11.4l4.4 1c3.5.9 4.7 1.9 4.3 4.1-.4 2.4-2.7 3.9-6.5 3.9-4.2 0-7.7-1.7-10.1-4.5l-4 7.8Z"
        fill={letterFill}
      />
      <path
        d="M42.8 44.5h25.4l1.6-9.1H54.4l5.6-30.2H49.3l-6.5 39.3Z"
        fill={letterFill}
      />
      {/* Gold rising accent bars */}
      <rect x="73" y="34" width="5.2" height="10.5" rx="1.2" fill="#F6BF2A" />
      <rect x="80.8" y="27.5" width="5.2" height="17" rx="1.2" fill="#F6BF2A" />
      <rect x="88.6" y="19.5" width="5.2" height="25" rx="1.2" fill="#F6BF2A" />
      {/* Luminous sweeping gold growth fin */}
      <path
        d="M57 32.5C68 24 79.5 13 94.5 6.5c-1.8 11.5-8.5 18.8-20.5 23.2"
        stroke="#F6BF2A"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M84.5 6.2l11.2-.8-3.4 10.5"
        stroke="#F6BF2A"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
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
      {icon === "whatsapp" ? <WhatsAppIcon size={18} /> : null}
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
      <SLBrandMark variant={variant} />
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
