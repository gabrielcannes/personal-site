/* Tudo que é texto repetido ou dado do site mora aqui.
   Trocar o número do WhatsApp, um link ou um serviço é editar só este arquivo. */

export const site = {
  name: 'Gabriel Cannes',
  title: 'Gabriel Cannes · AEO, SEO, sites e IA para pequenos negócios',
  description:
    'Faço pequenos e médios negócios aparecerem no Google e nas respostas de IA. AEO e SEO, criação de sites e atendimento com IA no WhatsApp.',
  ogTitle: 'Seu negócio na resposta',
  ogDescription: 'AEO e SEO, sites e IA para pequenos e médios negócios.',
  themeColor: '#060606',
  footer: 'Gabriel Cannes · AEO, SEO, sites e IA',
};

const whatsappNumber = '5551998491213';
const whatsappMessage = 'Olá! Gostaria de pedir um diagnóstico da minha marca.';

export const links = {
  whatsapp: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
  linkedin: 'https://www.linkedin.com/in/gabriel-coelho-cannes-406a84140',
};

/* Dados estruturados (schema.org) que vão no <head>. */
export const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: 'Desenvolvedor de software',
  sameAs: [links.linkedin],
  knowsAbout: ['AEO', 'SEO', 'Criação de sites', 'Inteligência artificial', 'Chatbots', 'Automação'],
};

/* Âncoras do menu do topo. */
export const nav = [
  { href: '#numeros', label: 'Números' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#sobre', label: 'Sobre' },
];

/* Faixa de credenciais logo abaixo da abertura. */
export const creds = ['Experiência em HP e Dell', 'Consultoria no Banrisul', 'Pós em AI Engineering'];

/* Seção "O que eu faço pelo seu negócio". */
export const services = [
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
];

/* Seção "Três passos, com antes e depois". */
export const steps = [
  {
    title: 'Diagnóstico',
    text: 'Faço no Google e nas IAs as perguntas que seu cliente faria e mostro onde o negócio aparece e onde não.',
  },
  {
    title: 'Ajustes',
    text: 'Corrijo o que estiver atrapalhando, do conteúdo à parte técnica. Como sou dev, não entrego só um relatório: eu implemento.',
  },
  { title: 'Medição', text: 'Repito as mesmas perguntas e comparamos o que mudou.' },
];

/* Lista da direita na seção "Quem faz". */
export const spec = [
  { name: 'HP', kind: 'multinacional' },
  { name: 'Dell', kind: 'multinacional' },
  { name: 'Banrisul', kind: 'consultoria' },
  { name: 'AI Engineering', kind: 'pós-graduação' },
];

/* Marcos da fila de usuários do ChatGPT (em km). Os scripts acendem cada um
   quando a fila animada passa da distância. */
export const queueMarks = [
  { km: 17600, title: '27 vezes', text: 'a distância de São Paulo a Pequim' },
  { km: 40075, title: 'Quase 12', text: 'voltas na Terra' },
  { km: 384400, title: 'Uma ida à Lua', text: 'e ainda sobram 96 mil km' },
];
