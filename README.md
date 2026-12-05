# XINGYU 2027 — Planejamento & Reestruturação

Apresentação executiva interativa da reestruturação empresarial da Xingyu para 2027.

## Estrutura
- `XINGYU 2027 — Apresentação V2.html` — **apresentação atual** (abre direto no navegador, offline). Clique/setas avançam; `F` tela cheia.
- `v2/` — código-fonte da V2
  - `slides/` — um arquivo HTML por slide (`s01.html`, `s02.html`, …)
  - `deck.css` — sistema visual · `engine.js` — navegação, etapas, animações, idiomas, sons
  - `i18n.json` — traduções (mandarim simplificado e cantonês tradicional)
  - `brand/` — logo vetorizada e bandeiras · `fonts/` — Space Grotesk e Inter
  - `STYLE.md` — guia de estilo aprovado
  - `build.mjs` — gera o HTML final: `node v2/build.mjs`
- `src/` e os PDFs — primeira versão (mobile 4:5 e apresentação 16:9).

## Gerar
```bash
node v2/build.mjs
```
