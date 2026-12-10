import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#041536",
};

const siteOrigin = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://127.0.0.1:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: "SL Contabilidade & Coworking | Sua empresa cresce. A SL caminha com você.",
  description:
    "Contabilidade estratégica, gestão e espaços para conectar ideias e negócios. Conheça as soluções da SL em contabilidade, consultoria empresarial, abertura de empresas e coworking em Horizonte e Pacajus, Ceará.",
  applicationName: "SL Contabilidade & Coworking",
  openGraph: {
    title: "SL Contabilidade & Coworking",
    description:
      "Sua empresa cresce. A SL caminha com você. Contabilidade estratégica, gestão e espaços para conectar ideias e negócios.",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/hero-space.webp",
        width: 1280,
        height: 720,
        alt: "SL Contabilidade & Coworking — ambiente corporativo moderno",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SL Contabilidade & Coworking",
    description:
      "Sua empresa cresce. A SL caminha com você. Contabilidade estratégica, gestão e espaços para conectar ideias e negócios.",
    images: ["/images/hero-space.webp"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
