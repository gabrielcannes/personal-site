/* Tudo que é texto repetido ou dado do site mora aqui.
   Trocar o número do WhatsApp, um link ou um serviço é editar só este arquivo.
   Os textos têm uma versão por idioma: content.pt e content.en. */
import type { Lang } from '../i18n';

export const whatsappNumber = '5551998491213';
const linkedin = 'https://www.linkedin.com/in/gabriel-coelho-cannes-406a84140';
const whatsapp = (message: string) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

export const site = {
  name: 'Gabriel Cannes',
  themeColor: '#060606',
  /* foto usada nos dados estruturados (schema.org) */
  photo: { src: '/assets/gabriel.webp', width: 1254, height: 1034 },
};

const pt = {
  title: 'Gabriel Cannes · AEO, SEO, sites e IA para pequenos negócios',
  description:
    'Faço pequenos e médios negócios aparecerem no Google e nas respostas de IA. AEO e SEO, criação de sites e atendimento com IA no WhatsApp.',
  ogTitle: 'Seu negócio na resposta',
  ogDescription: 'AEO e SEO, sites e IA para pequenos e médios negócios.',
  /* imagem de compartilhamento (WhatsApp, LinkedIn, Google): public/og/ */
  ogImage: '/og/og-pt.jpg',
  ogImageAlt: 'Gabriel Cannes ao lado do título “Seu negócio na resposta.”',
  footer: 'Gabriel Cannes · AEO, SEO, sites e IA',

  links: {
    whatsapp: whatsapp('Olá! Gostaria de pedir um diagnóstico da minha marca.'),
    linkedin,
  },

  /* Dados estruturados (schema.org) que vão no <head>. */
  person: {
    jobTitle: 'Desenvolvedor de software',
    knowsAbout: ['AEO', 'SEO', 'Criação de sites', 'Inteligência artificial', 'Chatbots', 'Automação'],
  },

  /* Menu do topo: âncoras da home (#…) ou páginas (/blog). */
  nav: [
    { href: '#numeros', label: 'Números' },
    { href: '#servicos', label: 'Serviços' },
    { href: '#sobre', label: 'Sobre' },
    { href: '/blog', label: 'Blog' },
  ],

  /* Faixa de credenciais logo abaixo da abertura. */
  creds: ['Experiência em HP e Dell', 'Consultoria no Banrisul', 'Pós em AI Engineering'],

  /* Seção "O que eu faço pelo seu negócio". */
  services: [
    {
      title: 'Aparecer no Google e nas IAs',
      what: 'AEO e SEO, trabalhados juntos.',
      items: [
        'Vejo o que o Google e as IAs mostram hoje sobre o seu negócio',
        'Ajusto o conteúdo e a parte técnica pra sua marca ficar mais fácil de achar',
        'Depois a gente compara como era e como ficou',
      ],
    },
    {
      title: 'Sites',
      what: 'Pra quem ainda não tem site ou quer trocar o que já tem.',
      items: ['Rápido e bom de usar no celular', 'Escrito para pessoas e buscadores entenderem'],
    },
    {
      title: 'Agente de IA no WhatsApp',
      what: 'Atende seu cliente mesmo fora do horário.',
      items: [
        'Responde dúvidas e marca horários direto na conversa',
        'Automação das tarefas que se repetem todo dia',
        'Ajuda pra descobrir onde mais a IA vale a pena',
      ],
    },
  ],

  /* Seção "Três passos, com antes e depois". */
  steps: [
    {
      title: 'Diagnóstico',
      text: 'Faço no Google e nas IAs as perguntas que seu cliente faria e mostro onde o negócio aparece e onde não.',
    },
    {
      title: 'Ajustes',
      text: 'Corrijo o que estiver atrapalhando, do conteúdo à parte técnica. Como sou dev, não entrego só um relatório: eu implemento.',
    },
    {
      title: 'Acompanhamento',
      text: 'Acompanho a posição do seu negócio no Google e testo as mesmas perguntas nas IAs, pra ver o que mudou.',
    },
  ],

  /* Lista da direita na seção "Quem faz". */
  spec: [
    { name: 'HP', kind: 'multinacional' },
    { name: 'Dell', kind: 'multinacional' },
    { name: 'Banrisul', kind: 'consultoria' },
    { name: 'AI Engineering', kind: 'pós-graduação' },
  ],

  /* Marcos da fila de usuários do ChatGPT (em km). Os scripts acendem cada um
     quando a fila animada passa da distância. */
  queueMarks: [
    { km: 17600, title: '27 vezes', text: 'a distância de São Paulo a Pequim' },
    { km: 40075, title: 'Quase 12', text: 'voltas na Terra' },
    { km: 384400, title: 'Uma ida à Lua', text: 'e ainda sobram 96 mil km' },
  ],
};

const en: typeof pt = {
  title: 'Gabriel Cannes · AEO, SEO, websites and AI for small businesses',
  description:
    'I help small and mid-sized businesses show up on Google and in AI answers. AEO and SEO, websites, and AI customer service on WhatsApp.',
  ogTitle: 'Your business in the answer',
  ogDescription: 'AEO and SEO, websites and AI for small and mid-sized businesses.',
  ogImage: '/og/og-en.jpg',
  ogImageAlt: 'Gabriel Cannes next to the headline “Your business in the answer.”',
  footer: 'Gabriel Cannes · AEO, SEO, websites and AI',

  links: {
    whatsapp: whatsapp("Hi! I’d like to request an audit of my brand."),
    linkedin,
  },

  person: {
    jobTitle: 'Software developer',
    knowsAbout: ['AEO', 'SEO', 'Web development', 'Artificial intelligence', 'Chatbots', 'Automation'],
  },

  nav: [
    { href: '#numeros', label: 'Numbers' },
    { href: '#servicos', label: 'Services' },
    { href: '#sobre', label: 'About' },
  ],

  creds: ['Experience at HP and Dell', 'Consulting for Banrisul', 'Postgrad in AI Engineering'],

  services: [
    {
      title: 'Show up on Google and in AI',
      what: 'AEO and SEO, done together.',
      items: [
        'I check what Google and AI tools show about your business today',
        'I fix the content and the technical side so your brand is easier to find',
        'Then we compare before and after',
      ],
    },
    {
      title: 'Websites',
      what: "For those who don’t have a website yet or want to replace the one they have.",
      items: ['Fast and easy to use on mobile', 'Written for both people and search engines to understand'],
    },
    {
      title: 'AI agent on WhatsApp',
      what: 'Answers your customers even after hours.',
      items: [
        'Answers questions and books appointments right in the chat',
        'Automates the tasks you repeat every day',
        'Helps you find where else AI is worth it',
      ],
    },
  ],

  steps: [
    {
      title: 'Audit',
      text: 'I ask Google and AI tools the questions your customers would ask, and show where your business shows up and where it doesn’t.',
    },
    {
      title: 'Fixes',
      text: 'I fix whatever is getting in the way, from content to the technical side. I’m a developer, so you don’t just get a report: I implement it.',
    },
    {
      title: 'Tracking',
      text: 'I track where your business ranks on Google and run the same questions through AI tools, to see what changed.',
    },
  ],

  spec: [
    { name: 'HP', kind: 'multinational' },
    { name: 'Dell', kind: 'multinational' },
    { name: 'Banrisul', kind: 'consulting' },
    { name: 'AI Engineering', kind: 'postgraduate' },
  ],

  queueMarks: [
    { km: 17600, title: '27 times', text: 'the distance from São Paulo to Beijing' },
    { km: 40075, title: 'Almost 12', text: 'laps around the Earth' },
    { km: 384400, title: 'A trip to the Moon', text: 'with 96,000 km to spare' },
  ],
};

export const content: Record<Lang, typeof pt> = { pt, en };
