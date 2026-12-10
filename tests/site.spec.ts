import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const width of [390, 768, 1440]) {
  test(`layout e acessibilidade em ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Sua empresa");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("cresce.");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("A SL caminha");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    for (const id of ["diagnostico", "solucoes", "a-sl", "coworking", "duvidas", "contato"]) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(800);
    await page.screenshot({ path: `docs/screenshots/home-${width}.png`, fullPage: true });
    const accessibility = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    expect(accessibility.violations).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("diagnóstico interativo direciona serviço e unidade para o modal", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/#diagnostico");
  await page.getByRole("button", { name: "Pacajus", exact: true }).click();
  await page.getByRole("tab", { name: /Busco gestão e consultoria/ }).click();
  await expect(page.getByRole("tabpanel")).toContainText("Consultoria & Gestão SL");
  await expect(page.getByRole("tabpanel")).toContainText("Unidade Pacajus");
  await page.getByRole("button", { name: "Conversar sobre consultoria" }).click();
  const dialog = page.getByRole("dialog", { name: "Como a SL pode apoiar sua gestão?" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByLabel(/Unidade de interesse/)).toHaveValue("Pacajus");
  await expect(dialog.locator(".inquiry-preview")).toContainText("Unidade de interesse: Pacajus");
  await dialog.getByRole("button", { name: "Fechar formulário" }).click();
  await expect(dialog).toBeHidden();
});

test("acordeões, galeria, dropdown e destinos de contato", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");

  // Dropdown de Soluções no cabeçalho
  const dropdownTrigger = page.getByRole("button", { name: "Soluções" });
  await dropdownTrigger.click();
  await expect(dropdownTrigger).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#solutions-popover")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dropdownTrigger).toHaveAttribute("aria-expanded", "false");

  // Acordeão de serviços
  const accounting = page.getByRole("button", { name: "02 Cuidar da contabilidade" });
  await accounting.click();
  await expect(accounting).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("button", { name: "Converse sobre sua contabilidade" })).toBeVisible();
  await accounting.press("Enter");
  await expect(accounting).toHaveAttribute("aria-expanded", "false");

  // Acordeão de FAQ
  const faq = page.getByRole("button", { name: "Como solicitar uma proposta?" });
  await faq.focus();
  await faq.press("Space");
  await expect(faq).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText("Selecione o serviço de seu interesse")).toBeVisible();

  // Vitrine de pilares 02 / A SL (foto em tela cheia + setas minimalistas + navbar transparente)
  const pillarsSection = page.locator("#a-sl");
  await pillarsSection.scrollIntoViewIfNeeded();
  await expect(pillarsSection.getByRole("heading", { level: 2, name: "Contabilidade estratégica" })).toBeVisible();
  await pillarsSection.getByRole("button", { name: "Próximo pilar" }).click();
  await expect(pillarsSection.getByRole("heading", { level: 2, name: "Rotina moderna e ágil" })).toBeVisible();
  await pillarsSection.getByRole("button", { name: "Próximo pilar" }).click();
  await expect(pillarsSection.getByRole("heading", { level: 2, name: "Gestão & estrutura juntos" })).toBeVisible();
  await pillarsSection.getByRole("button", { name: "Pilar anterior" }).click();
  await expect(pillarsSection.getByRole("heading", { level: 2, name: "Rotina moderna e ágil" })).toBeVisible();

  await page.evaluate(() => {
    const el = document.getElementById("a-sl");
    if (el) window.scrollTo({ top: el.offsetTop + 10, behavior: "instant" });
  });
  await expect(page.locator("header.header")).not.toHaveClass(/on-dark|on-light/);
  await page.evaluate(() => {
    const el = document.getElementById("coworking");
    if (el) window.scrollTo({ top: el.offsetTop + 10, behavior: "instant" });
  });
  await expect(page.locator("header.header")).toHaveClass(/on-dark/);

  // Galeria de coworking (abas + controles)
  await page.getByRole("button", { name: "Próxima imagem" }).click();
  await expect(page.locator(".gallery-controls")).toContainText("02 / 02");
  await page.getByRole("button", { name: "Imagem anterior" }).click();
  await expect(page.locator(".gallery-controls")).toContainText("01 / 02");

  // Links internos válidos
  for (const anchor of await page.locator('a[href^="#"]').all()) {
    const href = await anchor.getAttribute("href");
    expect(await page.locator(href!).count()).toBe(1);
  }

  // WhatsApp links válidos
  await expect(page.getByRole("link", { name: "Conversar pelo WhatsApp" })).toHaveAttribute(
    "href",
    /^https:\/\/wa\.me\/558533364534\?text=/,
  );
  for (const anchor of await page.locator('a[href*="wa.me"]').all()) {
    const url = new URL((await anchor.getAttribute("href"))!);
    expect(url.pathname).toBe("/558533364534");
    expect(url.searchParams.get("text")).toMatch(/^Olá, SL!/);
  }
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
  for (const anchor of await page.getByRole("link", { name: "Fale com a SL", exact: true }).all()) {
    await expect(anchor).toHaveAttribute("href", /^https:\/\/wa\.me\/558533364534\?text=/);
  }
});

test("menu móvel: foco, Escape, seleção e redimensionamento", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Abrir menu" });
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(page.getByRole("button", { name: "Fechar menu" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  expect(await page.evaluate(() => !!document.activeElement?.closest("dialog"))).toBe(true);
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await dialog.getByRole("link", { name: "03 Coworking", exact: true }).click();
  await expect(dialog).not.toBeVisible();
  await expect(page.locator("#coworking")).toBeFocused();
  await trigger.click();
  await dialog.getByRole("link", { name: "SL Contabilidade e Coworking — início" }).click();
  await expect(dialog).not.toBeVisible();
  await expect(page.locator("#inicio")).toBeFocused();
  await trigger.click();
  await page.setViewportSize({ width: 1440, height: 1000 });
  await expect(dialog).not.toBeVisible();
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe("hidden");
});

test("scroll-scrub do hero, movimento reduzido e conteúdo sem JavaScript", async ({ browser, page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const canvas = page.locator("canvas.hero-canvas");
  await expect(canvas).toHaveCount(1);
  await expect(canvas).toHaveClass(/is-ready/);
  await expect(canvas).toHaveAttribute("data-frame", "0");

  // Mid-way through the sticky hero runway: sequence advances and navbar stays 100% transparent
  await page.evaluate(() => {
    const track = document.querySelector<HTMLElement>(".hero-scroll-track");
    if (track) window.scrollTo({ top: Math.round((track.offsetHeight - window.innerHeight) * 0.5), behavior: "instant" });
  });
  await expect
    .poll(async () => Number((await canvas.getAttribute("data-frame")) ?? "0"), { timeout: 5000 })
    .toBeGreaterThanOrEqual(35);
  expect(await page.locator("header.header").evaluate(el => getComputedStyle(el).backgroundColor)).toBe("rgba(0, 0, 0, 0)");

  // Upon finishing the hero scroll runway (100%), navbar immediately gets frosted dark coloration
  await page.evaluate(() => {
    const track = document.querySelector<HTMLElement>(".hero-scroll-track");
    if (track) window.scrollTo({ top: Math.max(0, track.offsetHeight - window.innerHeight), behavior: "instant" });
  });
  await expect
    .poll(async () => Number((await canvas.getAttribute("data-frame")) ?? "0"), { timeout: 5000 })
    .toBeGreaterThanOrEqual(85);
  await expect(page.locator("header.header")).toHaveClass(/on-dark/);

  // Light sections below switch smoothly to on-light
  await page.evaluate(() => {
    const el = document.getElementById("solucoes");
    if (el) window.scrollTo({ top: el.offsetTop + 40, behavior: "instant" });
  });
  await expect(page.locator("header.header")).toHaveClass(/on-light/);

  // Scroll back to top and verify smooth rewind to frame 0 and transparent navbar again
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect
    .poll(async () => Number((await canvas.getAttribute("data-frame")) ?? "99"), { timeout: 5000 })
    .toBeLessThanOrEqual(2);
  await expect(page.locator("header.header")).not.toHaveClass(/on-dark|on-light/);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await page.locator("html").evaluate(el => getComputedStyle(el).scrollBehavior)).toBe("auto");
  await expect(page.locator("canvas.hero-canvas")).toHaveCount(0);

  const context = await browser.newContext({ javaScriptEnabled: false });
  const staticPage = await context.newPage();
  await staticPage.goto("http://127.0.0.1:3000");
  await expect(staticPage.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(staticPage.getByRole("heading", { name: "Perto do seu negócio." })).toBeVisible();
  await context.close();
});

test("pins e endereços direcionam ao Maps da unidade correta", async ({ page, context }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await context.route("https://www.google.com/maps/search/**", route =>
    route.fulfill({
      contentType: "text/html",
      body: "<title>Maps — destino de teste</title>",
    }),
  );
  await page.goto("/#contato");
  for (const [city, address] of [
    ["Horizonte", "Av. Juvenal de Castro, 316"],
    ["Pacajus", "Rua Poeta Pedro Cesario, 212"],
  ]) {
    const link = page.getByRole("link", { name: city + ": ver no mapa (Google Maps, nova aba)" });
    await expect(link).toContainText(address);
    await expect(link.locator(".unit-heading svg")).toBeVisible();
    await expect(link.locator("..")).toContainText("Segunda a sexta, das 8h às 17h");
    const popupPromise = context.waitForEvent("page");
    await link.locator(".unit-heading svg").click();
    const popup = await popupPromise;
    await popup.waitForLoadState("domcontentloaded");
    const url = new URL(popup.url());
    expect(url.origin).toBe("https://www.google.com");
    expect(url.pathname).toBe("/maps/search/");
    expect(url.searchParams.get("api")).toBe("1");
    expect(url.searchParams.get("query")).toBe(address + ", Centro, " + city + " - CE");
    await popup.close();
  }
});

test("cada serviço abre seu formulário e monta a mensagem sem disparar o envio", async ({ page, context }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await context.route("https://wa.me/**", route =>
    route.fulfill({ contentType: "text/html", body: "<title>WhatsApp de teste</title>" }),
  );
  await page.goto("/#solucoes");
  const cases = [
    {
      trigger: "Vamos tirar sua ideia do papel",
      title: "Vamos tirar sua empresa do papel?",
      label: "Em que etapa você está?",
      value: "Já defini a atividade",
      summary: "Etapa",
    },
    {
      accordion: "02 Cuidar da contabilidade",
      trigger: "Converse sobre sua contabilidade",
      title: "Que apoio contábil você precisa?",
      label: "Com o que podemos ajudar?",
      value: "Imposto de Renda",
      summary: "Necessidade",
    },
    {
      accordion: "03 Conhecer o coworking",
      trigger: "Encontre seu próximo espaço",
      title: "Qual espaço funciona pra você?",
      label: "O que você quer consultar?",
      value: "Sala de reunião",
      summary: "Interesse",
    },
    {
      accordion: "04 Consultoria empresarial",
      trigger: "Falar sobre consultoria empresarial",
      title: "Como a SL pode apoiar sua gestão?",
      label: "Qual é o foco principal?",
      value: "Planejamento tributário",
      summary: "Foco",
    },
  ];
  for (const item of cases) {
    if (item.accordion) await page.getByRole("button", { name: item.accordion }).click();
    const trigger = page.getByRole("button", { name: item.trigger, exact: true });
    await trigger.click();
    const dialog = page.getByRole("dialog", { name: item.title });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("Contabilidade", { exact: false }).first()).toBeVisible();
    await expect(dialog.locator("img.logo-emblem")).toBeVisible();
    expect(await dialog.locator("img.logo-emblem").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    const question = dialog.getByLabel(item.label, { exact: true });
    const send = dialog.getByRole("button", { name: "Continuar no WhatsApp" });
    await send.click();
    expect(context.pages()).toHaveLength(1);
    await expect(question).toBeFocused();
    await question.selectOption(item.value);
    await dialog.getByLabel(/Unidade de interesse/).selectOption("Pacajus");
    await dialog.getByLabel(/Quer acrescentar algo/).fill("Quero saber como funciona.");
    if (item.summary === "Etapa") {
      const accessibility = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
      expect(accessibility.violations).toEqual([]);
    }
    const popupPromise = context.waitForEvent("page");
    await send.click();
    const popup = await popupPromise;
    await popup.waitForLoadState("domcontentloaded");
    const url = new URL(popup.url());
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/558533364534");
    expect([...url.searchParams.keys()]).toEqual(["text"]);
    const message = url.searchParams.get("text");
    expect(message).toContain(`${item.summary}: ${item.value}`);
    expect(message).toContain("Unidade de interesse: Pacajus");
    expect(message).toContain("Detalhes: Quero saber como funciona.");
    await popup.close();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    await trigger.click();
    await expect(question).toHaveValue("");
    await dialog.getByRole("button", { name: "Fechar formulário" }).click();
  }
  await page.getByRole("button", { name: "Consultar disponibilidade" }).click();
  await expect(page.getByRole("dialog", { name: "Qual espaço funciona pra você?" })).toBeVisible();
});

test("robustez em 320px/2560px, teclado em tablists, pausa/dots em A SL e UX do modal", async ({ page }) => {
  // 1. Pior largura estreita (320px): zero rolagem horizontal em todas as seções
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const id of ["inicio", "diagnostico", "solucoes", "a-sl", "coworking", "duvidas", "contato"]) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }

  // 2. Desktop compacto (920px): dropdown nunca vaza pela borda esquerda/direita e devolve foco no Escape
  await page.setViewportSize({ width: 920, height: 900 });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  const solutionsTrigger = page.getByRole("button", { name: "Soluções" });
  await solutionsTrigger.click();
  const popover = page.locator("#solutions-popover");
  await expect(popover).toBeVisible();
  const popBox = await popover.boundingBox();
  expect(popBox).not.toBeNull();
  expect(popBox!.x).toBeGreaterThanOrEqual(0);
  expect(popBox!.x + popBox!.width).toBeLessThanOrEqual(920);
  await page.keyboard.press("Escape");
  await expect(solutionsTrigger).toBeFocused();

  // Deep-link do dropdown abre o serviço correspondente no acordeão
  await solutionsTrigger.click();
  await popover.getByRole("link", { name: /Consultoria Empresarial/ }).click();
  await expect(page.getByRole("button", { name: "04 Consultoria empresarial" })).toHaveAttribute("aria-expanded", "true");

  // 3. Coworking grid em 1440px e ultrawide 2560px sem estouro do container
  for (const width of [1440, 2560]) {
    await page.setViewportSize({ width, height: 900 });
    await page.locator("#coworking").scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    const gridBox = await page.locator(".coworking-grid").boundingBox();
    const galleryBox = await page.locator(".gallery").boundingBox();
    expect(gridBox).not.toBeNull();
    expect(galleryBox).not.toBeNull();
    expect(galleryBox!.x + galleryBox!.width).toBeLessThanOrEqual(gridBox!.x + gridBox!.width + 1);
  }

  // 4. Navegação por teclado WAI-ARIA em BusinessDiagnostic e Gallery
  await page.setViewportSize({ width: 1440, height: 900 });
  const activeDiagTab = page.locator('#diagnostico [role="tab"][aria-selected="true"]');
  await activeDiagTab.focus();
  await page.keyboard.press("End");
  await expect(page.locator("#diag-tab-coworking")).toBeFocused();
  await expect(page.locator("#diag-tab-coworking")).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Home");
  await expect(page.locator("#diag-tab-opening")).toBeFocused();

  const activeGalleryTab = page.locator('#coworking [role="tab"][aria-selected="true"]');
  await activeGalleryTab.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".gallery-controls")).toContainText("02 / 02");

  // 5. Vitrine 02 / A SL: pausa explícita, contador e indicadores de pilar
  const pauseBtn = page.getByRole("button", { name: "Pausar apresentação automática" });
  await pauseBtn.click();
  await expect(page.getByRole("button", { name: "Retomar apresentação automática" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: /Ir para pilar 04/ }).click();
  await expect(page.locator(".about-counter")).toHaveText("04 / 04");
  await expect(page.locator("#a-sl").getByRole("heading", { level: 2, name: "Proximidade real" })).toBeVisible();

  // 6. Modal de triagem: validação inline, contador de caracteres e fechamento pelo backdrop
  await page.getByRole("button", { name: "Consultar disponibilidade" }).click();
  const dialog = page.getByRole("dialog", { name: "Qual espaço funciona pra você?" });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator(".inquiry-char-count")).toHaveText("0/300");
  await dialog.getByRole("button", { name: "Continuar no WhatsApp" }).click();
  await expect(dialog.locator(".inquiry-error")).toBeVisible();
  await dialog.getByLabel(/Quer acrescentar algo/).fill("Sala executiva");
  await expect(dialog.locator(".inquiry-char-count")).toHaveText("14/300");
  await dialog.click({ position: { x: 2, y: 2 } });
  // Clique fora do conteúdo (no elemento dialog quando clicado na margem/backdrop)
  await dialog.evaluate((el: HTMLDialogElement) => {
    el.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
  await expect(dialog).toBeHidden();
});
