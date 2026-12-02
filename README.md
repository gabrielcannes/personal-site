# gabriel-site

Site do Gabriel Cannes, feito com [Astro](https://astro.build). Gera HTML estático.

```sh
npm install
npm run dev      # servidor local com recarga automática
npm run build    # gera o site em dist/
npm run preview  # serve o dist/ pra conferir
```

## Onde fica cada coisa

```
src/
├── pages/index.astro          a página, seção por seção, de cima pra baixo
├── layouts/BaseLayout.astro   <head>, metadados, fontes e CSS global
├── data/site.ts               textos e dados: WhatsApp, LinkedIn, serviços, passos…
├── components/
│   ├── Hud.astro              barra fixa do topo, com o contador ao vivo
│   ├── WhatsAppButton.astro   botão amarelo do WhatsApp
│   ├── CtaBlock.astro         botão grande + dica embaixo
│   └── sections/              uma seção da página por arquivo, com seu próprio CSS
│       ├── Hero.astro             1. abertura com a foto
│       ├── Why.astro              2. a frase que acende palavra por palavra
│       ├── Numbers.astro          3. menu dos dados + intro, agrupa:
│       │   ├── Datum.astro            molde de uma tela de dado
│       │   ├── GoogleDatum.astro      grade de 4 bilhões de pessoas
│       │   ├── ChatGptDatum.astro     a fila que passa da Lua
│       │   └── Traffic.astro          4. visitas ao vivo
│       ├── Punch.astro
│       ├── Services.astro         5. serviços
│       ├── How.astro              6. como funciona
│       ├── About.astro            7. quem faz
│       └── Diagnostico.astro      8. chamada final e rodapé
├── scripts/                   comportamento (JavaScript), um arquivo por efeito
│   ├── main.js                entrada: liga tudo na ordem certa
│   ├── shared.js              cores, taxas de visita e funções pequenas
│   ├── reduced-motion.js      desliga pins e entradas pra quem pede menos movimento
│   ├── live-counter.js        contadores [data-live]
│   ├── google-grid.js         canvas da grade do Google
│   ├── moon-queue.js          canvas da fila até a Lua
│   ├── data-tabs.js           marca a aba ativa do menu dos dados
│   ├── word-reveal.js         frase da seção 2
│   ├── swarm.js               o enxame de quadradinhos (retrato, poeira, tráfego)
│   └── portrait-dots.js       o retrato em pontos usado pelo enxame
├── styles/
│   ├── scrollcraft.css        estilos base do motor de rolagem (não mexer)
│   └── global.css             fontes, cores da marca, botões, utilitários
└── lib/scrollcraft.js         motor de rolagem: lê os atributos data-sc-* do HTML
public/                        arquivos servidos como estão (fontes e fotos)
```

## Como o comportamento funciona

- **`<html class="js motion">`**: um script no `<head>` marca se há JavaScript e se a
  pessoa aceita movimento. O CSS e os scripts mudam de comportamento a partir disso
  (sem `.motion`, nada fica preso na tela e o enxame não roda).
- **Rolagem**: o motor `scrollcraft` lê atributos no HTML, como
  `data-sc-act="pin"` (seção presa enquanto rola), `data-sc-in` (aparece ao entrar)
  e `data-sc-reveal` (cortina). A documentação completa está no topo de
  `src/lib/scrollcraft.js`.
- **Efeitos próprios**: cada um está em `src/scripts/` e é ligado por `main.js`.
  O comentário no topo de cada arquivo diz qual elemento ele usa.
- **CSS**: cada componente tem um `<style is:global>` com as regras da sua seção,
  inclusive as versões de celular. É global (e não escopado) porque o motor e os
  scripts mexem nesses elementos por classe e porque algumas regras dependem das
  classes `.js`/`.motion` no `<html>`.
