# XINGYU 2027 — Guia de estilo da apresentação (V2)

Referência viva das decisões aprovadas na capa. Todo slide novo segue isto.

## Conceito
Apresentação executiva **tecnológica e cinematográfica**, em página web (16:9 base),
clique a clique. Visual inspirado em landing pages de fintech/IA: escuro, luz, vidro,
tipografia fina e grande. Informação sempre clara antes de efeito.

## Palco e telas
- Base 1920 × 1080. Tela mais larga (21:9, 32:9) **ganha largura**; mais alta ganha altura. Nunca há faixas pretas.
- Conteúdo útil centrado em até 1920 px; o fundo ocupa a tela inteira.
- Prioridade: monitor HD e ultrawide. Celular funciona, mas é secundário.

## Fundo (global, fixo em todos os slides)
1. Preto profundo `#060607`.
2. **Corredor de lâminas de luz** verticais nas laterais, centro escuro, no laranja da marca. Brilho oscila bem devagar. **Sem reação ao mouse** (pedido explícito).
3. **Vidro fosco (glassmorphism) na tela inteira** por cima da textura: blur leve (~5px), reflexo diagonal sutil, granulação leve. As lâminas precisam continuar visíveis através do vidro.
- **Proibido:** esferas/bolinhas, elementos decorativos flutuantes, parallax de mouse.
- **Fundo por slide:** `data-bg="dark"` apaga a textura de luz em fade out (tela preta + vidro sutil) para slides de informação. A capa usa a textura acesa.

## Marca
- Laranja oficial **#F98656** (amostrado da logo). Apoio: `#E0683A` (cobre), `#FFC9AE`/`#FFE6D8` (claros do degradê).
- Logo vetorizada da imagem oficial (`brand/paths.json`). No canto superior esquerdo **só o ícone** (diamante entre os "I"), sem o nome. Não repetir logo no centro.
- Degradê de destaque (números/anos): `#FFE6D8 → #FFC2A4 → #F98656 → #E0683A`.

## Tipografia
- Títulos: **Space Grotesk 300** (fina), grande, tracking negativo (-.02 a -.045em).
- Textos: **Inter 300/400**, cinza claro `#C9C6C2` / `#B4B7BE`.
- Selos pequenos ("OPERAÇÃO BRASIL"): Space Grotesk 500, 17px, caixa alta, tracking .26em, laranja da marca. **Sem pontinho/ícone ao lado.**
- Subtítulos em **frase normal** (não caixa alta espaçada) — ex.: "Planejamento & Reestruturação", com o "&" em laranja.
- Chinês: Noto Sans SC (mandarim) / Noto Sans TC (cantonês), tracking um pouco maior.

## Elementos fixos de interface
- Topo esquerdo: ícone da marca. Topo direito: **seletor de idiomas** em pílula de vidro com bandeiras vetoriais estilo iOS (🇧🇷 PT · 🇨🇳 中文 · 🇭🇰 粵語). **Aberta por padrão só no slide 1.** Nos demais fica recolhida no idioma ativo; se abrir (página aberta direto num slide do meio, ou clique), **fecha sozinha** depois de um tempinho; escolher um idioma aplica e recolhe. Voltar ao slide 1 reabre.
- Topo: **fita de progresso** laranja fina (trilho + trecho aceso, ponta com brilho), baseada em 40 slides.
- Rodapé direito: contador **atual → próximo — total**; etapas de animação dentro do slide aparecem como decimal (ex.: `02.1 → 02.2 — 40`).
- **Sem** menu de capítulos, **sem** "clique para avançar", **sem** texto no rodapé esquerdo.
- Linhas finas laterais ao redor de frases de apoio (estilo aprovado).

## Idiomas
- Todo texto visível tem chave `data-t` e tradução em `i18n.json` (zh = mandarim simplificado; yue = cantonês tradicional, com escrita cantonesa: 嘅, 哋, 唔…).
- Nome "XINGYU" e valores em R$ não são traduzidos.

## Animações (coreografia aprovada)
Entrada geral (só na abertura):
preto → fundo acende → lâminas nascem das bordas e crescem → vidro embaça → reflexo atravessa →
**logo em fade-in simples** (1,6s) → seletor: **PT surge, 中文 desliza saindo de trás dele, depois 粵語** →
título **letra a letra** (sobe, sai do desfoque, leve giro 3D) → subtítulo palavra a palavra →
frase de apoio: **texto primeiro, depois os dois risquinhos juntos, vindo das pontas e fechando em direção ao texto** →
numeração → **fita do topo abre do centro para as bordas** e o trecho aceso desliza até o progresso.
- Cada slide: todos os elementos entram animados; ao voltar a um slide, a entrada é mais rápida.
- Ao **voltar uma etapa**, o que sai desaparece rápido **antes** de o layout se reorganizar.
- Clique revela blocos em passos (`data-step`) antes de avançar o slide.
- Curvas suaves (ease-out longo); nada "seco", nada piscando. Respeita "reduzir movimento".

## Texto (regra do usuário)
- **Nunca** deixar texto longo com a segunda linha curtinha (viúva). Quebras orgânicas e equilibradas: `text-wrap: balance` + `<br>` manual quando fizer sentido (inclusive nas traduções).
- Frases de fechamento de slide: **centralizadas, sem risquinho lateral**, tamanho moderado (~32px).

## Sons
- Sintetizados (sem arquivo), baixos. Tique de contador enquanto o número corre.
- **Nada de "plim, plim, plim" repetido**: fechamentos em sequência usam toques curtos crescentes (carregando 1-2-3); toques neutros bem discretos nos passos; acorde cheio só no fechamento principal.
- Botão de som no canto inferior direito (preferência salva).

## Conteúdo
- Fonte: Google Doc "JANEIRO — O ANO COMEÇA PELO NEGÓCIO", aba **Guia 3** (40 slides).
- Não inventar dados; valores e textos conforme o guia.
- Muita representação visual (frameworks, diagramas, linhas, números grandes), sempre legível.
