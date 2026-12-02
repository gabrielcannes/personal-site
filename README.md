# gabrielcannes.com.br

Site profissional de **Gabriel Cannes**: AEO, SEO, criação de sites e atendimento com IA
no WhatsApp para pequenos e médios negócios.

**Produção:** <https://gabrielcannes.com.br> · versão em inglês em <https://gabrielcannes.com.br/en/>

Página única, bilíngue (português e inglês), gerada como HTML estático com
[Astro](https://astro.build). A interação é guiada pela rolagem, com efeitos em canvas,
e o site continua leve: sem framework no navegador, CSS embutido no HTML, fontes
variáveis cortadas aos eixos em uso e imagens em AVIF com WebP de reserva.

---

## Sumário

- [Stack](#stack)
- [Desenvolvimento](#desenvolvimento)
- [Configuração](#configuração)
- [Publicação](#publicação)
- [Arquitetura](#arquitetura)
- [Idiomas](#idiomas)
- [SEO](#seo)
- [Analytics](#analytics)
- [Performance](#performance)
- [Acessibilidade e movimento](#acessibilidade-e-movimento)
- [Convenções](#convenções)

## Stack

| Camada     | Escolha                                                              |
| ---------- | -------------------------------------------------------------------- |
| Framework  | Astro 7, saída estática (`dist/`)                                    |
| JavaScript | Vanilla, módulos ES, sem dependências no navegador                   |
| Rolagem    | `scrollcraft`, motor próprio guiado por atributos `data-sc-*`        |
| Efeitos    | Canvas 2D (`swarm`, `google-grid`, `moon-queue`)                     |
| Fontes     | Archivo e Geist Mono, variáveis, servidas do próprio domínio         |
| Analytics  | Google Analytics 4, eventos próprios                                 |

## Desenvolvimento

Requer Node.js 22.23.4 ou mais recente (exigência do Astro 7).

```sh
npm install
npm run dev       # servidor local com recarga automática (http://localhost:4321)
npm run build     # gera o site estático em dist/
npm run preview   # serve o dist/ para conferir antes de publicar
```

No `npm run dev` o Google Analytics não é carregado: os eventos aparecem no console
do navegador como `[analytics] …`.

## Configuração

O endereço de produção, `https://gabrielcannes.com.br`, está definido em
[astro.config.mjs](astro.config.mjs). Ele alimenta canonical, hreflang, `og:url`,
imagens de compartilhamento, dados estruturados, `robots.txt` e `sitemap.xml`.

As variáveis abaixo são opcionais. Configure na hospedagem, ou num `.env` local
copiado de [.env.example](.env.example).

| Variável                          | Uso                                                                                     |
| --------------------------------- | --------------------------------------------------------------------------------------- |
| `PUBLIC_GA_ID`                    | ID do fluxo da Web no GA4 (`G-XXXXXXXXXX`). Vazio: o site não carrega analytics.        |
| `PUBLIC_GOOGLE_SITE_VERIFICATION` | Conteúdo da meta tag do Search Console. Desnecessário se a verificação for por DNS.     |
| `SITE_URL`                        | Sobrescreve o domínio de produção, por exemplo num deploy de prévia.                    |

## Publicação

O build gera arquivos estáticos em `dist/`, que podem ser servidos por qualquer
hospedagem estática.

### Checklist do primeiro deploy

1. **Domínio**: servir o site em `https://gabrielcannes.com.br` e redirecionar com 301
   `http://` e `www.gabrielcannes.com.br` para ele. A canonical aponta para o endereço
   sem `www`.
2. **Variáveis**: definir `PUBLIC_GA_ID` na hospedagem antes do build.
3. **Google Search Console**
   - Adicionar a propriedade de domínio `gabrielcannes.com.br` (verificação por DNS).
   - Enviar o sitemap `https://gabrielcannes.com.br/sitemap.xml`.
   - Pedir indexação de `https://gabrielcannes.com.br/` e `https://gabrielcannes.com.br/en/`.
4. **Google Analytics 4**
   - Em *Administrador → Fluxos de dados*, conferir se a URL do fluxo é
     `https://gabrielcannes.com.br`.
   - Em *Administrador → Eventos*, marcar `generate_lead` como **evento-chave**.
   - Em *Administrador → Definições personalizadas*, criar dimensões no escopo de evento
     para `cta_location`, `section`, `language` e `page_language`.
   - Vincular o GA4 ao Search Console (*Administrador → Vinculações de produtos*) para ver
     as consultas de busca dentro do GA.
5. **Validação**
   - [Rich Results Test](https://search.google.com/test/rich-results?url=https%3A%2F%2Fgabrielcannes.com.br%2F)
     para os dados estruturados.
   - [PageSpeed Insights](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fgabrielcannes.com.br%2F)
     para velocidade, acessibilidade e SEO.
   - Prévia de compartilhamento: colar o link no WhatsApp e no LinkedIn
     ([Post Inspector](https://www.linkedin.com/post-inspector/) força o LinkedIn a reler).
   - Abrir `/robots.txt` e `/sitemap.xml` e conferir os endereços completos.

## Arquitetura

```
src/
├── pages/
│   ├── index.astro            versão em português (/)
│   ├── en/index.astro         versão em inglês (/en/)
│   ├── 404.astro              página de erro (bilíngue, fora da busca)
│   ├── robots.txt.ts          gera /robots.txt
│   └── sitemap.xml.ts         gera /sitemap.xml com hreflang
├── layouts/BaseLayout.astro   <head>: metadados, SEO, GA4, fontes e detecção de idioma
├── i18n/index.ts              idiomas suportados e getLang()
├── data/
│   ├── site.ts                textos e dados por idioma: contatos, serviços, passos…
│   └── schema.ts              dados estruturados (schema.org, JSON-LD)
├── components/
│   ├── Page.astro             a página, seção por seção (igual nos dois idiomas)
│   ├── Hud.astro              barra fixa do topo, com contador ao vivo
│   ├── WhatsAppButton.astro   botão de contato principal
│   ├── CtaBlock.astro         chamada grande com dica
│   └── sections/              uma seção por arquivo, cada uma com seu CSS
│       ├── Hero.astro             1. abertura com a foto
│       ├── Why.astro              2. frase revelada palavra por palavra
│       ├── Numbers.astro          3. dados, agrupa:
│       │   ├── Datum.astro            molde de uma tela de dado
│       │   ├── GoogleDatum.astro      grade de 4 bilhões de pessoas
│       │   ├── ChatGptDatum.astro     fila até a Lua
│       │   └── Traffic.astro          4. visitas ao vivo
│       ├── Punch.astro
│       ├── Services.astro         5. serviços
│       ├── How.astro              6. como funciona
│       ├── About.astro            7. quem faz
│       └── Diagnostico.astro      8. chamada final e rodapé
├── scripts/                   comportamento, um arquivo por efeito
│   ├── main.js                ponto de entrada: inicializa tudo na ordem certa
│   ├── shared.js              cores, taxas de visita e utilitários
│   ├── reduced-motion.js      modo sem movimento
│   ├── live-counter.js        contadores [data-live]
│   ├── google-grid.js         canvas da grade do Google
│   ├── moon-queue.js          canvas da fila até a Lua
│   ├── data-tabs.js           aba ativa do menu de dados
│   ├── lang-switch.js         guarda a escolha PT/EN
│   ├── analytics.js           eventos do GA4
│   ├── word-reveal.js         revelação da frase da seção 2
│   ├── swarm.js               enxame de pontos: retrato, poeira e tráfego
│   └── portrait-dots.js       retrato em pontos usado pelo enxame
├── styles/
│   ├── scrollcraft.css        base do motor de rolagem (não editar)
│   └── global.css             fontes, cores da marca, botões, utilitários
└── lib/scrollcraft.js         motor de rolagem (documentação no topo do arquivo)

public/                        servido como está: fontes, fotos, ícones,
                               imagens de compartilhamento (og/) e site.webmanifest
```

## Idiomas

- **Rotas**: português na raiz (`/`) e inglês em `/en/`. As duas usam o mesmo
  `components/Page.astro`. Cada componente obtém o idioma com
  `getLang(Astro.currentLocale)` e escolhe o texto num objeto `copy = { pt, en }`.
  Textos compartilhados ficam em `content.pt` e `content.en`, em `data/site.ts`.
- **Detecção automática**: um script no `<head>` da raiz redireciona para `/en/` quem não
  está num fuso de país lusófono **e** não usa o navegador em português. Robôs de busca
  não são redirecionados, então cada idioma é indexado no próprio endereço.
- **Escolha manual**: o link PT/EN grava `localStorage.lang`, que prevalece sobre a
  detecção.
- **Números**: formatados conforme o `lang` do `<html>` (`1,2 bi` / `1.2B`) por
  `fmtBi`, `fmtMil` e `fmtInt`, em `scripts/shared.js`.

## SEO

| Recurso                | Onde                                | Detalhe                                                                  |
| ---------------------- | ----------------------------------- | ------------------------------------------------------------------------ |
| Título e descrição     | `data/site.ts`                      | Por idioma                                                               |
| Canonical e hreflang   | `layouts/BaseLayout.astro`          | `pt-BR`, `en` e `x-default` (→ `/`)                                       |
| Open Graph e Twitter   | `layouts/BaseLayout.astro`          | Imagem 1200×630 por idioma em `public/og/`                               |
| Dados estruturados     | `data/schema.ts`                    | `WebSite`, `WebPage` e `Person` com os serviços (`Offer`) e contato      |
| Sitemap                | `pages/sitemap.xml.ts`              | Duas URLs com alternates hreflang                                        |
| Robots                 | `pages/robots.txt.ts`               | Libera tudo e aponta o sitemap                                           |
| Página 404             | `pages/404.astro`                   | `noindex, follow`                                                        |

Ao mudar o título da abertura, refazer as imagens em `public/og/` (1200×630, JPEG,
até 300 KB) e atualizar o texto alternativo `ogImageAlt` em `data/site.ts`.

## Analytics

O GA4 só é carregado no build de produção e com `PUBLIC_GA_ID` definido. Os eventos são
disparados por [src/scripts/analytics.js](src/scripts/analytics.js) e todos levam
`page_language`.

| Evento                   | Quando                                                        | Parâmetros      |
| ------------------------ | ------------------------------------------------------------- | --------------- |
| `generate_lead`          | Clique num botão do WhatsApp (**evento-chave**)               | `cta_location`: `header`, `hero`, `traffic`, `final` |
| `linkedin_click`         | Clique no LinkedIn                                            | `cta_location`: `how`, `footer` |
| `language_switch`        | Troca pelo link PT/EN                                         | `language`      |
| `section_view`           | Seção no centro da tela por 0,5 s, uma vez por visita         | `section`       |
| `language_auto_redirect` | A detecção automática enviou a visita para `/en/`             | `language`      |

- **Novo evento de clique**: basta adicionar ao elemento `data-track="nome_do_evento"`
  e os parâmetros como `data-track-<param>="valor"`. Nenhum JavaScript é necessário.
- **Origem preservada no redirecionamento**: antes de enviar para `/en/`, o site guarda
  o `document.referrer` e o repassa ao GA como `page_referrer`. Uma visita vinda do
  Google continua atribuída ao Google.

## Performance

- **CSS embutido** no HTML: a primeira pintura não espera nenhum arquivo extra.
- **JavaScript** num único módulo (~15 KB comprimido), carregado sem bloquear a página.
- **Fontes variáveis cortadas** aos eixos usados: Archivo com peso 400–900 e largura
  100–125%, Geist Mono com peso 400–600. Para outro peso ou largura, gere a fonte de
  novo a partir do arquivo original com
  `fonttools varLib.instancer <fonte> wght=MIN:MAX wdth=MIN:MAX`.
- **Imagens** em AVIF, com WebP de reserva, e versão menor para celular via `<picture>`.
- **Canvas econômico**: densidade de pixels limitada, e o laço dos pontos fica parado
  quando nada na tela muda.

## Acessibilidade e movimento

- Um script no `<head>` adiciona `js` e `motion` ao `<html>`. Sem `.motion`
  (`prefers-reduced-motion: reduce`), nenhuma seção fica presa na tela e o enxame não
  roda; o conteúdo continua completo.
- Sem JavaScript, todo o conteúdo aparece (fallback em `<noscript>`).
- Link "Pular para o conteúdo" no início da página; canvases decorativos com
  `aria-hidden`.

## Convenções

- **Textos e dados** ficam em `data/site.ts`; o texto de cada seção fica no objeto
  `copy` do próprio componente.
- **CSS** de cada seção fica no componente, em `<style is:global>`. É global porque o
  motor de rolagem e os scripts atuam nos elementos por classe, e algumas regras dependem
  de `.js` e `.motion` no `<html>`.
- **Comportamento** fica em `src/scripts/`, um arquivo por efeito, ligado por `main.js`.
  O comentário no topo de cada arquivo indica os elementos que ele usa.
- **Rolagem**: atributos como `data-sc-act="pin"`, `data-sc-in` e `data-sc-reveal`;
  referência completa no topo de `src/lib/scrollcraft.js`.
