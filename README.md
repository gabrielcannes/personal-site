# gabriel-site

Site do Gabriel Cannes, feito com [Astro](https://astro.build). Gera HTML estático.

```sh
npm install
npm run dev      # servidor local com recarga automática
npm run build    # gera o site em dist/
npm run preview  # serve o dist/ pra conferir
```

## Antes de publicar

1. **Variáveis de ambiente** (na hospedagem, ou num `.env` copiado de `.env.example`):
   - `SITE_URL`: o domínio, ex. `https://gabrielcannes.com`. **Obrigatório em produção**:
     sem ele o build avisa e sai sem canonical, hreflang, `og:url` e sitemap.
   - `PUBLIC_GA_ID`: o ID do Google Analytics 4 (`G-…`). Vazio, o site não carrega analytics.
     Só entra no build de produção; no `npm run dev` os eventos aparecem no console.
   - `PUBLIC_GOOGLE_SITE_VERIFICATION`: opcional, se verificar o Search Console pela meta tag.
2. **Google Search Console**: adicionar o domínio, enviar `https://SEU-DOMINIO/sitemap.xml`
   e pedir indexação de `/` e `/en/`.
3. **Google Analytics**: em Admin → Eventos, marcar `generate_lead` como evento-chave.
   Pra ver os parâmetros nos relatórios, criar dimensões personalizadas (escopo evento)
   para `cta_location`, `section` e `page_language`.
4. **Conferir depois do deploy**: [Rich Results Test](https://search.google.com/test/rich-results)
   (dados estruturados), [PageSpeed Insights](https://pagespeed.web.dev) (velocidade e SEO)
   e a prévia de compartilhamento colando o link no WhatsApp/LinkedIn
   ([Post Inspector](https://www.linkedin.com/post-inspector/) força o LinkedIn a reler).

## Onde fica cada coisa

```
src/
├── pages/index.astro          versão em português (/)
├── pages/en/index.astro       versão em inglês (/en/)
├── layouts/BaseLayout.astro   <head>, metadados, fontes, CSS global e detecção de idioma
├── pages/404.astro            página de erro (bilíngue, fora da busca)
├── pages/robots.txt.ts        gera /robots.txt
├── pages/sitemap.xml.ts       gera /sitemap.xml com as duas versões (hreflang)
├── i18n/index.ts              lista de idiomas e getLang()
├── data/site.ts               textos e dados por idioma: WhatsApp, LinkedIn, serviços, passos…
├── data/schema.ts             dados estruturados (schema.org) do <head>
├── components/
│   ├── Page.astro             a página, seção por seção, de cima pra baixo (igual nos dois idiomas)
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
│   ├── lang-switch.js         guarda a escolha do link PT/EN
│   ├── analytics.js           eventos do Google Analytics (lista no topo do arquivo)
│   ├── word-reveal.js         frase da seção 2
│   ├── swarm.js               o enxame de quadradinhos (retrato, poeira, tráfego)
│   └── portrait-dots.js       o retrato em pontos usado pelo enxame
├── styles/
│   ├── scrollcraft.css        estilos base do motor de rolagem (não mexer)
│   └── global.css             fontes, cores da marca, botões, utilitários
└── lib/scrollcraft.js         motor de rolagem: lê os atributos data-sc-* do HTML
public/                        arquivos servidos como estão: fontes, fotos, ícones,
                               imagens de compartilhamento (og/) e site.webmanifest
```

## Idiomas (português e inglês)

- **Rotas**: português na raiz (`/`), inglês em `/en/`. As duas páginas usam o mesmo
  `components/Page.astro`; cada componente pega o idioma com
  `getLang(Astro.currentLocale)` e escolhe o texto num objeto `copy = { pt, en }`
  no topo do arquivo. Textos compartilhados ficam em `content.pt` / `content.en`
  em `data/site.ts`.
- **Detecção automática**: um script no `<head>` da raiz manda pra `/en/` quem não
  está num fuso horário de país lusófono (Brasil, Portugal, Angola…) **e** não usa o
  navegador em português. Robôs de busca não são redirecionados.
- **Escolha manual**: o link PT/EN do topo grava `localStorage.lang`, que passa a valer
  mais que a detecção.
- **Scripts**: números animados usam o `lang` do `<html>` (`1,2 bi` / `1.2B`), via
  `fmtBi`, `fmtMil` e `fmtInt` em `scripts/shared.js`.
- **SEO**: com `SITE_URL` definido, cada versão tem canonical própria e aponta para a
  outra com `hreflang`, no `<head>` e no `sitemap.xml`.

## SEO e analytics

- **`<head>`** (`layouts/BaseLayout.astro`): título e descrição por idioma, canonical,
  hreflang, Open Graph e Twitter com imagem 1200×630 (`public/og/og-pt.jpg` e
  `og-en.jpg`), ícones e dados estruturados (`data/schema.ts`: WebSite, WebPage e
  Person com os serviços).
- **Imagens de compartilhamento**: se mudar o título da abertura, refaça as duas imagens
  em `public/og/` (1200×630, JPEG, menos de 300 KB) e o texto alternativo `ogImageAlt`
  em `data/site.ts`.
- **Analytics**: o GA4 é carregado no `<head>`; os eventos ficam em
  `scripts/analytics.js`. Para medir um clique novo, basta pôr no elemento
  `data-track="nome_do_evento"` e os parâmetros em `data-track-<param>="valor"`.
- **Redirecionamento de idioma**: antes de mandar pra `/en/`, o script guarda de onde a
  pessoa veio; o GA recebe essa origem (`page_referrer`), então uma visita vinda do
  Google continua contando como Google, e não como o próprio site.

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
