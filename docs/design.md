# Direção visual

Sistema visual institucional da SL Contabilidade & Coworking — conceito “Sua empresa cresce. A SL caminha com você.”

| Decisão | Origem | Aplicação |
| --- | --- | --- |
| Azul-marinho (`#041536` / `#030e24`), dourado (`#f6bf2a`) e branco | Identidade visual SL | Hero, diagnóstico, vitrine da marca e coworking em azul-marinho; soluções, FAQ e unidades em fundo claro de alto contraste |
| Tipografia expressiva com escala fluida (`rem`) | Craft editorial | Manrope variável (`@fontsource-variable/manrope`), `font-optical-sizing: auto`, tracking por escala e `tabular-nums` em índices/contadores |
| Hero arquitetônico controlado pelo scroll | Experiência de marca | Sequência WebP renderizada em `<canvas>` com suavização independente de Hz, passo reduzido no mobile, respeito a `Save-Data` e `prefers-reduced-motion` |
| Diagnóstico interativo e acordeões numerados | Organização por necessidade | Roteamento por momento da empresa + unidade preferida, seguido de acordeões acessíveis com triagem contextual para WhatsApp |
| Vitrine fotográfica 02 / A SL em tela cheia | Storytelling da marca | Crossfade sobreposto sem frame vazio, arraste 1:1 com projeção de momento, indicadores visíveis e controle de pausa |
| Galeria executiva de coworking | Espaços SL | Abas WAI-ARIA com teclado, swipe 1:1, crossfade suave e overlay flexível livre de colisões |
| Foco, alvos de toque e preferências do sistema | Acessibilidade e interfaces fluidas | Controles semânticos (`<dialog>` nativo), alvos ≥ 44 px, `prefers-reduced-motion`, `prefers-reduced-transparency` e `prefers-contrast` |

Animações próprias em CSS e Motion (`motion@14.9.0`), unificadas sob `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, priorizando propriedades de compositor (`transform`, `opacity`, `clip-path`). Conteúdo comercial deriva exclusivamente do briefing; fotografias permanecem sinalizadas como ilustrativas até substituição pelas imagens oficiais do cliente.
