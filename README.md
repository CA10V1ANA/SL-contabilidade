# SL Contabilidade & Coworking

Primeira versão do site institucional, baseada no briefing e mockup “Dê direção ao seu negócio”. React, Next.js App Router, TypeScript, Tailwind CSS, Motion e Lucide. Página pré-renderizada; componentes cliente limitados às interações e revelações. Sem backend, login, pagamento ou formulário de envio fictício.

## Executar

Requer Node.js 20.9+ (validado com Node 24).

```powershell
npm.cmd ci
npm.cmd run dev
```

Abrir http://127.0.0.1:3000. Para produção local:

```powershell
npm.cmd run build
npm.cmd run start
```

## Verificações

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npx.cmd playwright install chromium
npm.cmd run test:e2e
```

Os testes usam o servidor de produção (e reutilizam a porta 3000 se já estiver ocupada pelo projeto). Ao alterar código, reconstrua e reinicie o servidor antes do teste. Cobrem 390px, 768px e 1440px, ausência de rolagem horizontal, axe WCAG A/AA, foco e Escape no menu, redimensionamento, acordeões por teclado, galeria, destinos de contato e movimento reduzido. As capturas ficam em `docs/screenshots/`. Auditoria automática não substitui avaliação com usuários e tecnologias assistivas.

## Conteúdo e pendências do cliente

Editar **src/config/site.ts**:

- `whatsapp`: configurado com o número confirmado pelo cliente, **+55 85 3336-4534** (`558533364534`). Os botões gerais de contato abrem o WhatsApp diretamente. Os CTAs de serviço abrem uma triagem curta; o visitante revisa e envia a mensagem pelo WhatsApp.
- `messages` e `src/config/service-inquiry.ts`: mensagens e perguntas por serviço. As respostas não são gravadas pelo site. No WhatsApp, a mensagem é preenchida para revisão; nenhum envio é automático.
- `units`: endereço e horário da unidade ativa em Horizonte. O link do Google Maps usa o endereço, a cidade e o estado, a menos que haja um `mapUrl` específico. Campos ausentes não são renderizados. Se mais unidades forem adicionadas no futuro, o seletor de unidade reaparece automaticamente.
- `images`: substituir as fotos ilustrativas por fotos autorizadas da equipe, atendimento e instalações. Atualizar descrição, legenda e dimensões. Nenhuma fotografia atual representa a SL.
- `services` e `faq`: validar o escopo e as condições de atendimento com o cliente.
- Logo oficial: presente em `public/images/sl-logo.webp` e ícones de aplicativo em `src/app/icon.png` e `src/app/apple-icon.png` (com fallback automático para monograma `SL` em caso de falha de rede).
- Domínio: confirmar antes de adicionar `metadataBase`, canonical, sitemap ou dados estruturados com URLs absolutas.

Sem WhatsApp, os CTAs chegam a `#contato`, onde o visitante encontra o Instagram real. Prazos, preços, depoimentos e métricas não foram inventados. Os contatos do coworking solicitam informações; não confirmam reservas.

## Imagens e licenças

Imagens conceituais e ilustrativas em WebP armazenadas localmente em `public/images/` (hero, pilares da marca, espaços de coworking e logo) e sequência de quadros do hero em `public/frames/hero/` (`frame_001.webp` a `frame_095.webp`). Manrope é distribuída pelo Fontsource (SIL Open Font License), servida localmente. Lucide usa licença ISC. Motion usa MIT.

## Organização

- `src/app`: layout, metadados/viewport, página de servidor e estilos (`globals.css`).
- `src/components`: cabeçalho com navegação e wayfinding, scrubber do hero, diagnóstico interativo, acordeões, vitrine de pilares (`BrandPillarsShowcase`), galeria, formulário de triagem (`ServiceInquiry`), cartões de unidade, revelações e imagem resiliente.
- `src/config/site.ts` e `src/config/service-inquiry.ts`: dados tipados, helpers de slug/índice e construção das mensagens do WhatsApp.
- `tests/site.spec.ts` e `tests/contact.spec.ts`: testes automatizados de navegador e unidade.
- `docs/design.md`: decisões visuais e direção técnica.

A rolagem é nativa; movimentos respeitam `prefers-reduced-motion`, `prefers-reduced-transparency` e `prefers-contrast`. Os diálogos usam `<dialog>` nativo com foco contido, fechamento por Escape ou clique no backdrop e devolução de foco ao gatilho. O conteúdo principal permanece visível sem JavaScript.

## Dependências

`npm audit --omit=dev` não encontrou vulnerabilidades nas dependências de produção na verificação inicial. Achados em ferramentas de desenvolvimento (`eslint` / `minimatch`) não afetam o código entregue ao navegador.
