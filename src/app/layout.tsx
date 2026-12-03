import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata: Metadata = {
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
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
