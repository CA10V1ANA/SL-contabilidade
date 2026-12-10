import { test, expect } from "@playwright/test";
import { site, contactHref, hasWhatsApp, formatIndex, slugifyUnit, type ContactTopic } from "../src/config/site";

test("WhatsApp só é usado quando configurado e mantém mensagens por serviço", () => {
  const original = site.whatsapp;
  try {
    site.whatsapp = undefined;
    expect(contactHref()).toBe("#contato");
    site.whatsapp = "número não confirmado";
    expect(hasWhatsApp()).toBe(false);
    expect(contactHref()).toBe("#contato");
    // Fixture apenas para testar construção de URL; nunca publicada na configuração.
    site.whatsapp = "5511999999999";
    for (const topic of Object.keys(site.messages) as ContactTopic[]) {
      const link = new URL(contactHref(topic));
      expect(link.hostname).toBe("wa.me");
      expect(link.searchParams.get("text")).toBe(site.messages[topic]);
    }
  } finally {
    site.whatsapp = original;
  }
});

test("helpers de slug de unidade e formatação de índice suportam piores casos", () => {
  expect(slugifyUnit("Horizonte")).toBe("horizonte");
  expect(slugifyUnit("São Gonçalo do Amarante")).toBe("sao-goncalo-do-amarante");
  expect(slugifyUnit("  Aquiraz — Eusébio! ")).toBe("aquiraz-eusebio");
  expect(slugifyUnit("   ")).toBe("unidade");

  expect(formatIndex(1)).toBe("01");
  expect(formatIndex(9)).toBe("09");
  expect(formatIndex(10)).toBe("10");
  expect(formatIndex(128)).toBe("128");
});
