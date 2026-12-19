export const WHATSAPP_NUMBER = '5583999999999';
export const GOOGLE_SHEET_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vQk9_iGZ56O_bZceSYPmQ2cloiGopdDUZWXPW4Ai-DH2MeR3Vyfhgy6FonSMrDRCA/pub?gid=552993219&single=true&output=csv';

export const GRADIENTS = [
  'from-[#0B2447] via-[#13386B] to-[#081A33]',
  'from-[#2A3B54] via-[#1C2A40] to-[#0B2447]',
  'from-[#3E3546] via-[#2B2433] to-[#0B2447]',
];

export const FALLBACK_PRODUCTS = [
  {
    id: 1,
    name: 'Conjunto Horizonte',
    category: 'conjuntos',
    badge: 'Pronta entrega',
    price: 159.9,
    description: 'Top alça dupla e legging cós alto em poliamida 260g zero transparência.',
    sizes: ['P', 'M', 'G'],
    colorLabel: 'Azul Marinho',
    image: '',
    gradient: GRADIENTS[0],
  },
  {
    id: 2,
    name: 'Legging Cós Alto Essential',
    category: 'leggings',
    badge: 'Poucas unidades',
    price: 109.9,
    description: 'Modelagem anatômica com cós alto que não escorrega durante o treino.',
    sizes: ['P', 'M', 'G', 'GG'],
    colorLabel: 'Preta',
    image: '',
    gradient: GRADIENTS[1],
  },
  {
    id: 3,
    name: 'Short Canelado Conforto',
    category: 'shorts',
    badge: 'Novidade',
    price: 79.9,
    description: 'Textura canelada com cós largo, não enrola na perna e tem secagem rápida.',
    sizes: ['P', 'M', 'G'],
    colorLabel: 'Rosa Queimado',
    image: '',
    gradient: GRADIENTS[2],
  },
];

export const CATEGORIES = [
  { id: 'todos', label: 'Todos' },
  { id: 'conjuntos', label: 'Conjuntos' },
  { id: 'leggings', label: 'Leggings' },
  { id: 'shorts', label: 'Shorts' },
  { id: 'tops', label: 'Tops' },
];

export const SIZE_GUIDE = [
  { size: 'P', fits: '36 – 38', bust: '82 – 88', waist: '64 – 70', hip: '90 – 96' },
  { size: 'M', fits: '40 – 42', bust: '89 – 95', waist: '71 – 77', hip: '97 – 103' },
  { size: 'G', fits: '44', bust: '96 – 102', waist: '78 – 84', hip: '104 – 110' },
  { size: 'GG', fits: '46 – 48', bust: '103 – 110', waist: '85 – 92', hip: '111 – 118' },
];

export const REVIEWS = [
  {
    text: '“A legging tem um caimento muito bom e não fica transparente no agachamento. Amei o cuidado na entrega.”',
    author: 'Camila M.',
    city: 'Solânea',
  },
  {
    text: '“Atendimento rápido pelo WhatsApp. Escolhi meu conjunto e combinamos a entrega para Bananeiras sem burocracia.”',
    author: 'Juliana S.',
    city: 'Bananeiras',
  },
  {
    text: '“Tecido confortável, fresco e firme ao mesmo tempo. Já virou meu favorito para treinar.”',
    author: 'Larissa R.',
    city: 'Guarabira',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'As peças ficam transparentes?',
    answer:
      'Não. Trabalhamos com poliamida encorpada de boa gramatura e modelagem testada para oferecer segurança no agachamento e no treino.',
  },
  {
    question: 'Como funciona a troca de tamanho?',
    answer:
      'Você tem até 7 dias corridos após o recebimento para solicitar a troca, desde que a peça esteja sem uso, sem lavagem e com a etiqueta.',
  },
  {
    question: 'Como funciona a entrega em Solânea, Bananeiras, Serraria e Guarabira?',
    answer:
      'Assim que você envia o pedido pelo WhatsApp, combinamos o melhor dia e horário de entrega para a sua cidade ou retirada em Solânea.',
  },
  {
    question: 'Quais são as formas de pagamento?',
    answer:
      'Aceitamos Pix (com 5% de desconto) e cartão de crédito em até 3x sem juros. O pagamento é combinado diretamente no WhatsApp.',
  },
];