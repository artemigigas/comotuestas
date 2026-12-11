/*
 * Copyright (c) 2026 Sanitarista Artemísia de Medeiros Burgos.
 * Todos os direitos reservados.
 */

import React, { useState, useEffect } from 'react';
import {
  Phone,
  MapPin,
  HeartHandshake,
  Compass,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Lock,
  CheckCircle2,
  X,
  Info,
  Users,
  Coffee,
  Mic,
  Navigation,
  ExternalLink,
} from 'lucide-react';

const MY_MAPS_ID = '1bx99VwelBTJwSqTBM7AP8U8A3FbXryg';
const MY_MAPS_BASE_URL = `https://www.google.com/maps/d/viewer?mid=${MY_MAPS_ID}`;

const EMERGENCY_CONTACTS = {
  units: [
    {
      name: 'Pronto Atendimento Cruzeiro do Sul (PACS)',
      address: 'Rua Professor Manoel Lobato, 151 — Santa Tereza, Porto Alegre',
      hours: 'Atendimento 24 horas • Porta aberta (demanda espontânea)',
      mapsUrl: 'https://maps.google.com/?q=Rua+Professor+Manoel+Lobato+151+Porto+Alegre',
    },
    {
      name: 'Plantão de Emergência em Saúde Mental IAPI',
      address: "Rua Três de Abril, 90 — Passo d'Areia, Porto Alegre",
      hours: 'Atendimento 24 horas • Porta aberta (demanda espontânea)',
      mapsUrl: 'https://maps.google.com/?q=Rua+Tres+de+Abril+90+Porto+Alegre',
    },
  ],
};

const SERVICES_DATA = [
  {
    id: 'us',
    name: 'Unidade de Saúde (US)',
    category: ['adultos', 'criancas', 'familiares'],
    hasProximityMap: true,
    proximityLabel: 'Ver Unidades de Saúde perto de mim no mapa',
    proximityHint:
      'Lembra: se estiveres fora do teu bairro, a US mais próxima acolhe e orienta qual é a tua US de referência pelo endereço (ou pelo 156+POA).',
    summary: 'A porta de entrada mais próxima da tua casa para conversar com uma equipe de saúde e iniciar o cuidado.',
    whatIs:
      'É o posto de saúde do teu território. Conta com médicos, enfermeiros, agentes comunitários e equipes multiprofissionais (eMulti) preparadas para acolher sofrimentos emocionais e articular o cuidado na rede.',
    whoFor: 'Crianças, adolescentes, adultos e idosos moradores de Porto Alegre.',
    howToAccess: 'Porta aberta (demanda espontânea), sem precisar de encaminhamento. Leva documento com foto e Cartão SUS, se tiveres.',
    whereToFind: 'Nas mais de 130 Unidades de Saúde espalhadas pelos bairros de Porto Alegre (consulta a tua US de referência pelo 156 ou aplicativo 156+POA).',
  },
  {
    id: 'esma',
    name: 'Equipe de Saúde Mental Adulto (ESMA)',
    category: ['adultos'],
    hasProximityMap: false,
    summary: 'Atendimento especializado em saúde mental para adultos com sofrimento psíquico moderado.',
    whatIs:
      'Equipes formadas por psicólogos, psiquiatras e outros profissionais que oferecem atendimento individual e em grupo articulado com a Unidade de Saúde.',
    whoFor: 'Pessoas adultas (a partir de 18 anos) que precisam de acompanhamento especializado além do cuidado básico.',
    howToAccess: 'Mediante avaliação e encaminhamento da tua Unidade de Saúde de referência.',
    whereToFind: 'Distribuídas nas regiões de saúde de Porto Alegre (Centro, Norte/Eixo Baltazar, Sul/Centro-Sul, Leste/Nordeste, Oeste, Partenon/Lomba do Pinheiro, Restinga/Extremo-Sul).',
  },
  {
    id: 'eesca',
    name: 'Equipe Especializada em Saúde da Criança e do Adolescente (EESCA)',
    category: ['criancas', 'familiares'],
    hasProximityMap: false,
    summary: 'Atenção especializada para questões emocionais, comportamentais e do desenvolvimento infantojuvenil.',
    whatIs:
      'Equipe multiprofissional focada no cuidado de crianças e adolescentes, trabalhando junto com a família, a escola e a Unidade de Saúde.',
    whoFor: 'Crianças e adolescentes até 17 anos com sofrimento emocional ou dificuldades no desenvolvimento.',
    howToAccess: 'Avaliação inicial na Unidade de Saúde do território, que realiza o encaminhamento.',
    whereToFind: 'Polos regionais de atendimento infantojuvenil vinculados às Coordenadorias de Saúde de Porto Alegre.',
  },
  {
    id: 'caps',
    name: 'Centro de Atenção Psicossocial (CAPS II / Adulto)',
    category: ['adultos'],
    hasProximityMap: false,
    summary: 'Cuidado intensivo e multiprofissional para pessoas com sofrimento psíquico grave e persistente.',
    whatIs:
      'Serviço aberto e comunitário que substitui o modelo hospitalocêntrico, oferecendo acolhimento diário, oficinas terapêuticas, atendimento individual, familiar e acompanhamento psiquiátrico.',
    whoFor: 'Adultos com transtornos mentais graves e persistentes que necessitam de cuidado contínuo e próximo.',
    howToAccess: 'Mediante avaliação e encaminhamento da tua Unidade de Saúde (US) de referência, que articula o cuidado com o serviço mais próximo do teu território.',
    whereToFind: 'Unidades regionais distribuídas nas regiões de saúde de Porto Alegre, conforme a área de abrangência da tua Unidade de Saúde.',
  },
  {
    id: 'capsi',
    name: 'CAPS Infantojuvenil (CAPSi)',
    category: ['criancas', 'familiares'],
    hasProximityMap: false,
    summary: 'Atenção psicossocial especializada para crianças e adolescentes em sofrimento psíquico intenso.',
    whatIs:
      'Espaço de cuidado diário com oficinas, grupos, atendimento familiar e articulação com escolas e rede de proteção.',
    whoFor: 'Crianças e adolescentes com sofrimento psíquico grave, autismo com comprometimento severo ou crises emocionais complexas.',
    howToAccess: 'Mediante avaliação inicial na Unidade de Saúde (US) do território, que realiza o encaminhamento para o serviço de referência da região.',
    whereToFind: 'Serviços regionais de atenção psicossocial infantojuvenil em Porto Alegre, referenciados pela tua Unidade de Saúde.',
  },
  {
    id: 'capsad',
    name: 'CAPS Álcool e Outras Drogas (CAPS AD)',
    category: ['alcool-drogas', 'familiares'],
    hasProximityMap: true,
    proximityLabel: 'Ver CAPS AD mais perto de mim no mapa',
    proximityHint:
      'Todos os CAPS AD são porta aberta: podes ir diretamente ao mais próximo de onde estás agora.',
    summary: 'Acolhimento e cuidado livre de julgamentos para quem enfrenta uso prejudicial de álcool ou outras drogas.',
    whatIs:
      'Atendimento multiprofissional baseado na redução de danos, autonomia e reconstrução de vínculos, com modalidades de atendimento diário e funcionamento 24h (CAPS AD III).',
    whoFor: 'Pessoas que buscam apoio para lidar com o uso de álcool ou outras drogas, além de orientação para seus familiares.',
    howToAccess: 'Porta aberta (demanda espontânea). Todos os CAPS AD atendem diretamente sem precisar de encaminhamento nem de abstinência prévia.',
    whereToFind: 'Unidades regionais de CAPS AD e CAPS AD III (24h) distribuídas nas regiões de Porto Alegre.',
  },
  {
    id: 'urgencia',
    name: 'Urgência e Emergência em Saúde Mental (24h)',
    category: ['urgencia', 'adultos', 'criancas', 'alcool-drogas'],
    hasProximityMap: true,
    proximityLabel: 'Ver emergências 24h perto de mim no mapa',
    proximityHint:
      'Atendimento imediato 24h sem necessidade de documento ou Cartão SUS.',
    summary: 'Atendimento imediato, dia e noite, para situações de crise aguda ou risco de autolesão.',
    whatIs:
      'Plantões especializados integrados aos prontos atendimentos municipais para estabilização clínica e psíquica em momentos de crise.',
    whoFor: 'Qualquer pessoa em crise emocional aguda, surto, abstinência grave ou risco imediato.',
    howToAccess: 'Porta aberta 24 horas (procura direta). Documento e Cartão SUS não são obrigatórios para o acolhimento de urgência.',
    whereToFind: 'PACS (Rua Prof. Manoel Lobato, 151) e Plantão IAPI (Rua Três de Abril, 90).',
  },
  {
    id: 'ua',
    name: 'Unidade de Acolhimento (UA)',
    category: ['alcool-drogas', 'reabilitacao'],
    hasProximityMap: false,
    summary: 'Acolhimento residencial transitório para pessoas em acompanhamento no CAPS AD em situação de vulnerabilidade.',
    whatIs:
      'Casa de acolhimento temporário com acompanhamento de equipe de saúde 24h para fortalecer a estabilidade e a autonomia.',
    whoFor: 'Pessoas acompanhadas pelo CAPS AD que precisam de um ambiente protegido por um período transitório.',
    howToAccess: 'Via equipe de referência do CAPS AD onde a pessoa já realiza acompanhamento.',
    whereToFind: 'Serviços integrados à Rede de Atenção Psicossocial de Porto Alegre.',
  },
  {
    id: 'srt',
    name: 'Serviço Residencial Terapêutico (SRT)',
    category: ['reabilitacao'],
    hasProximityMap: false,
    summary: 'Moradia assistida na cidade para reconstrução da autonomia após longas internações psiquiátricas.',
    whatIs:
      'Casas inseridas na comunidade que garantem o direito à moradia e ao convívio social com suporte de cuidadores e equipes de saúde.',
    whoFor: 'Pessoas egressas de longas internações psiquiátricas sem suporte familiar ou moradia.',
    howToAccess: 'Avaliação e regulação pela equipe técnica da Saúde Mental do município e CAPS de referência.',
    whereToFind: 'Moradias inseridas em diferentes bairros de Porto Alegre.',
  },
  {
    id: 'geracao',
    name: 'GerAção POA — Oficina de Saúde e Trabalho',
    category: ['reabilitacao', 'adultos'],
    hasProximityMap: false,
    summary: 'Inclusão social pelo trabalho, economia solidária, oficinas criativas e geração de renda.',
    whatIs:
      'Espaço de reabilitação psicossocial que promove autonomia, qualificação e produção coletiva em artesanato, serigrafia, costura e cultura.',
    whoFor: 'Usuários da Rede de Atenção Psicossocial em processo de reabilitação e busca por autonomia.',
    howToAccess: 'Encaminhamento pelos serviços da rede (CAPS, ESMA, Unidades de Saúde).',
    whereToFind: 'Rua Abdias do Nascimento, 215 — Santana, Porto Alegre.',
  },
];

const QUIZ_QUESTIONS = [
  {
    id: 'bem_estar',
    text: 'Nos últimos dias, tu tens conseguido sentir momentos de tranquilidade ou bem-estar no teu dia a dia?',
    invertScore: true,
  },
  {
    id: 'sono_energia',
    text: 'Tens sentido cansaço constante, falta de energia ou dificuldade para dormir bem?',
    invertScore: false,
  },
  {
    id: 'sobrecarga',
    text: 'Tens sentido que as tarefas e preocupações estão pesadas demais para dar conta?',
    invertScore: false,
  },
  {
    id: 'rede_apoio',
    text: 'Quando algo te preocupa, tu consegues conversar ou pedir apoio para alguém de confiança?',
    invertScore: true,
  },
  {
    id: 'prazer',
    text: 'Tens encontrado tempo para fazer coisas de que tu gostas ou que te fazem bem?',
    invertScore: true,
  },
  {
    id: 'risco_autolesao',
    text: 'Nos últimos dias, tu tiveste pensamentos de te machucar ou vontade de não estar mais vivo?',
    isRiskQuestion: true,
  },
];

const SCALE_OPTIONS = [
  { label: 'Nunca', value: 0 },
  { label: 'Raramente', value: 1 },
  { label: 'Às vezes', value: 2 },
  { label: 'Frequentemente', value: 3 },
  { label: 'Quase sempre', value: 4 },
];

const AUTONOMY_CARDS = [
  {
    id: 'recepcao',
    tag: 'Na porta do serviço',
    situation:
      'Tu chegaste na Unidade de Saúde do teu bairro, mas na hora de falar na recepção bateu a vergonha: "E se acharem que não é nada demais?"',
    prompt: 'O que tu escolherias fazer nesse momento?',
    choices: [
      {
        label: 'Dizer apenas que preciso conversar sobre como estou me sentindo',
        feedback:
          'Tu não precisas chegar com um diagnóstico pronto nem contar toda a tua história no balcão. Dizer que estás passando por um momento difícil e precisas de acolhimento já abre espaço para uma conversa reservada.',
        actionTip: 'Frase-chave: "Olá, gostaria de passar pelo acolhimento para conversar sobre minha saúde mental."',
      },
      {
        label: 'Pedir para alguém de confiança ir junto comigo',
        feedback:
          'Ir acompanhado não diminui a tua autonomia — pelo contrário, é uma escolha cuidadosa. Ter alguém ao lado ajuda a sustentar a espera e a lembrar do que tu queres falar.',
        actionTip: 'Dica: Combina antes com essa pessoa se tu queres que ela entre contigo ou apenas espere na sala.',
      },
    ],
  },
  {
    id: 'dar-conta',
    tag: 'Autonomia vs. Isolamento',
    situation:
      'Tu estás acostumado a resolver tudo sozinho e pensas: "Vou esperar passar, pedir ajuda agora é admitir que perdi o controle."',
    prompt: 'Como tu enxergas esse pensamento hoje?',
    choices: [
      {
        label: 'Buscar cuidado cedo é uma forma de manter minha autonomia',
        feedback:
          'Exato. Autonomia não é se virar no limite da exaustão; é reconhecer o próprio corpo e acionar os recursos da tua cidade antes que o sofrimento vire uma crise aguda.',
        actionTip: 'Lembra: O SUS de Porto Alegre trabalha com cuidado em liberdade e construído junto contigo.',
      },
      {
        label: 'Ainda tenho medo de perder voz sobre o meu próprio tratamento',
        feedback:
          'Esse receio é legítimo, mas na Rede de Atenção Psicossocial o plano de cuidado é pactuado contigo. Tu tens direito de perguntar, entender os encaminhamentos e dizer o que faz sentido na tua rotina.',
        actionTip: 'Direito teu: Pergunta sempre "Quais são as opções de acompanhamento que temos aqui no território?"',
      },
    ],
  },
  {
    id: 'sem-papel',
    tag: 'Direito ao acesso',
    situation:
      'Tu precisas de acolhimento hoje, mas estás sem o Cartão SUS na mão ou não sabes exatamente qual é a tua Unidade de Saúde de referência.',
    prompt: 'Qual é o teu próximo passo?',
    choices: [
      {
        label: 'Ir mesmo assim até a Unidade mais próxima ou consultar no 156',
        feedback:
          'A falta de papel nunca pode impedir o primeiro acolhimento. Com teu nome completo e data de nascimento a equipe localiza teu cadastro na hora — e em urgências 24h (PACS ou IAPI), o atendimento é garantido mesmo sem documento.',
        actionTip: 'Atalho rápido: No app 156+POA ou ligando 156 tu descobres na hora tua US de referência pelo CEP.',
      },
      {
        label: 'Deixar para outra semana quando eu organizar os documentos',
        feedback:
          'Adiar o cuidado por burocracia faz o peso acumular. Se hoje tu conseguiste reunir energia para buscar apoio, aproveita esse movimento agora — a burocracia se resolve depois do acolhimento.',
        actionTip: 'Passo mínimo de hoje: Anota no celular 2 coisas que têm tirado teu sono ou tua paz.',
      },
    ],
  },
  {
    id: 'alcool-estigma',
    tag: 'Sem julgamento',
    situation:
      'O uso de álcool ou outras drogas está pesando na tua vida, mas tu achas que só podes procurar o CAPS AD depois que conseguires parar por conta própria.',
    prompt: 'O que faz mais sentido nesse cenário?',
    choices: [
      {
        label: 'Procurar o CAPS AD do jeito que eu estou hoje',
        feedback:
          'Tu não precisas estar em abstinência para ser acolhido. Todos os CAPS AD funcionam de porta aberta e trabalham com redução de danos, respeitando o teu tempo e os teus objetivos sem sermão.',
        actionTip: 'Acesso direto: Não precisa de encaminhamento médico para ir ao CAPS AD.',
      },
      {
        label: 'Conversar primeiro na minha Unidade de Saúde',
        feedback:
          'Também é um caminho totalmente válido. A equipe da tua US pode te acolher e fazer a ponte com o CAPS AD se tu quiseres.',
        actionTip: 'Tu decides por qual porta prefere entrar na rede.',
      },
    ],
  },
];

const EDUCATIONAL_TABS = [
  {
    id: 'autocuidado',
    title: 'Autocuidado real',
    subtitle: 'Pequenos gestos que sustentam o cotidiano sem cobrança de perfeição.',
    items: [
      {
        heading: 'Respeita o teu ritmo de descanso',
        body: 'Sono irregular afeta diretamente o humor e a capacidade de lidar com problemas. Tenta criar um ritual simples para desacelerar antes de dormir.',
      },
      {
        heading: 'Não precisa dar conta de tudo hoje',
        body: 'Quando a mente está sobrecarregada, dividir uma tarefa grande em passos mínimos já reduz a sensação de paralisia.',
      },
      {
        heading: 'Movimento e pausa ao ar livre',
        body: 'Uma caminhada curta pela praça ou pela orla, beber água e fazer pausas longe das telas ajudam o corpo a sair do estado de alerta.',
      },
    ],
  },
  {
    id: 'falar',
    title: 'Falar faz bem',
    subtitle: 'Como pedir ajuda ou acolher alguém próximo sem julgamentos.',
    items: [
      {
        heading: 'Se tu precisas de apoio',
        body: 'Tu não precisas ter todas as palavras prontas. Começar dizendo "não estou num dia bom, posso conversar contigo?" já abre espaço.',
      },
      {
        heading: 'Se tu queres acolher alguém',
        body: 'Escuta mais do que aconselha. Evita frases como "isso é falta de força" ou "tem gente pior". Pergunta: "Como posso estar contigo agora?"',
      },
      {
        heading: 'O SUS também é lugar de escuta',
        body: 'Tu não precisas esperar uma crise grave para procurar a Unidade de Saúde do teu bairro. Conversar cedo evita que o sofrimento cresça.',
      },
    ],
  },
  {
    id: 'mitos',
    title: 'Mitos e verdades',
    subtitle: 'Informação segura para combater o preconceito sobre saúde mental.',
    items: [
      {
        heading: 'Mito: "Procurar psicólogo ou CAPS é coisa de quem perdeu o controle"',
        body: 'Verdade: Buscar cuidado é um gesto de responsabilidade consigo mesmo. Quanto antes o acompanhamento começa, mais leve tende a ser o caminho.',
      },
      {
        heading: 'Mito: "Quem fala em suicídio só quer chamar atenção"',
        body: 'Verdade: Toda fala sobre desejo de morrer ou autolesão é um pedido legítimo de ajuda e deve ser levada a sério com acolhimento imediato.',
      },
      {
        heading: 'Mito: "Tratamento em saúde mental significa internação"',
        body: 'Verdade: A rede do SUS de Porto Alegre prioriza o cuidado em liberdade, perto de casa, da família e da comunidade.',
      },
    ],
  },
  {
    id: 'coletiva',
    title: 'Saúde mental é coletiva',
    subtitle: 'Ninguém adoece ou se recupera isolado do mundo ao redor.',
    items: [
      {
        heading: 'Território e pertencimento',
        body: 'Ter acesso a cultura, lazer, moradia digna, trabalho e espaços comunitários faz parte direta da saúde emocional.',
      },
      {
        heading: 'Grupos e convivência na rede',
        body: 'Muitas Unidades de Saúde e CAPS oferecem grupos de caminhada, artesanato, rodas de conversa e práticas integrativas.',
      },
      {
        heading: 'Cuidar de quem cuida',
        body: 'Familiares e cuidadores também cansam. A rede municipal oferece espaços de orientação para quem acompanha pessoas em sofrimento.',
      },
    ],
  },
];

function ProximityMapButton({ label = 'Ver o mais próximo de mim no mapa', hint, variant = 'primary' }) {
  const [locating, setLocating] = useState(false);

  const handleOpenNearMe = () => {
    const fallbackUrl = `${MY_MAPS_BASE_URL}&ll=-30.0346,-51.2177&z=12`;

    if (!navigator.geolocation) {
      window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocating(false);
        const { latitude, longitude } = position.coords;
        const centeredUrl = `${MY_MAPS_BASE_URL}&ll=${latitude},${longitude}&z=15`;
        window.open(centeredUrl, '_blank', 'noopener,noreferrer');
      },
      () => {
        setLocating(false);
        window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
      },
      { enableHighAccuracy: true, timeout: 6000, maximumAge: 60000 }
    );
  };

  return (
    <div className="pt-1">
      <button
        type="button"
        onClick={handleOpenNearMe}
        disabled={locating}
        className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer active:scale-[0.99] disabled:opacity-70 ${
          variant === 'primary'
            ? 'bg-[#2C5373] hover:bg-[#22425C] text-white shadow-xs'
            : 'bg-white hover:bg-[#F5ECE0] text-[#2C5373] border border-[#2C5373]/35'
        }`}
      >
        <Navigation className={`w-4 h-4 shrink-0 ${locating ? 'animate-pulse' : ''}`} />
        <span>{locating ? 'Localizando teu ponto...' : label}</span>
        <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
      </button>

      {hint && (
        <p className="text-[11px] sm:text-xs text-[#6B5A4E] mt-2 leading-relaxed">
          {hint}
        </p>
      )}
    </div>
  );
}

function TwilightParallaxBackdrop({ scrollProgress }) {
  const t = Math.min(1, scrollProgress * 5.2);

  const sunTranslateX = `calc(${-t * 58}vw)`;
  const sunTranslateY = t * 185;
  const sunScale = 1 + t * 0.16;

  const cloudLeftX = t * 75;
  const cloudRightX = -t * 95;
  const horizonY = t * 14;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      <div
        style={{
          transform: `translate3d(${sunTranslateX}, ${sunTranslateY}px, 0) scale(${sunScale})`,
        }}
        className="z-0 absolute top-[12%] sm:top-[14%] right-[8%] sm:right-[14%] will-change-transform transition-transform duration-100 ease-out"
      >
        <div className="w-48 h-48 sm:w-80 sm:h-80 rounded-full bg-radial from-[#FFE7BA]/65 via-[#F29C6B]/28 to-transparent blur-2xl" />
        <div className="absolute inset-0 m-auto w-20 h-20 sm:w-32 sm:h-32 rounded-full bg-gradient-to-b from-[#FFF5DE] via-[#FAD09E] to-[#E88D5A] shadow-[0_0_55px_rgba(255,214,153,0.8)]" />
      </div>

      <svg
        viewBox="0 0 360 140"
        fill="none"
        style={{ transform: `translate3d(${cloudLeftX}px, ${t * 20}px, 0)` }}
        className="z-[5] absolute top-14 -left-14 w-52 sm:w-96 opacity-25 text-[#FCEAD2] will-change-transform transition-transform duration-150 ease-out"
      >
        <path
          d="M20 115C10 115 4 106 8 96C14 82 32 76 48 80C56 52 88 34 120 40C148 45 168 65 174 88C190 80 212 84 222 98C234 94 250 100 254 112H20V115Z"
          fill="currentColor"
        />
      </svg>

      <svg
        viewBox="0 0 380 150"
        fill="none"
        style={{ transform: `translate3d(${cloudRightX}px, ${t * 14}px, 0)` }}
        className="z-[5] absolute top-10 -right-16 w-60 sm:w-[420px] opacity-25 text-[#F7D7BE] will-change-transform transition-transform duration-150 ease-out"
      >
        <path
          d="M40 125C25 125 16 114 22 100C30 82 54 74 74 80C86 44 128 22 170 30C206 37 232 64 240 94C262 84 290 90 304 108C320 102 342 110 348 124H40V125Z"
          fill="currentColor"
        />
      </svg>

      <div
        style={{ transform: `translate3d(0, ${horizonY}px, 0)` }}
        className="z-10 absolute bottom-2 sm:bottom-4 left-0 right-0 flex justify-between items-end px-3 sm:px-14 will-change-transform transition-transform duration-100 ease-out"
      >
        <div className="hidden sm:block order-2 mr-[10%] mb-3 opacity-35">
          <div className="w-44 h-2 rounded-full bg-[#FCEAD2]/70 blur-[2px]" />
          <div className="w-28 h-1.5 rounded-full bg-[#FCEAD2]/50 mx-auto mt-1.5 blur-[1px]" />
        </div>

        <svg
          viewBox="0 0 260 120"
          fill="none"
          className="w-36 sm:w-56 h-auto text-[#7D4332]"
        >
          <path d="M56 96L59 14H67L70 96H56Z" fill="currentColor" />
          <rect x="54" y="12" width="18" height="3" rx="1" fill="currentColor" />
          <rect x="51" y="74" width="24" height="24" rx="1" fill="currentColor" />
          <rect x="74" y="80" width="12" height="7" fill="currentColor" />
          <path d="M84 98V62L116 48L148 62V98H84Z" fill="currentColor" />
          <path d="M104 54V45L116 40L128 45V54H104Z" fill="currentColor" />
          <circle cx="34" cy="90" r="11" fill="currentColor" />
          <circle cx="20" cy="93" r="8" fill="currentColor" />
          <circle cx="162" cy="89" r="12" fill="currentColor" />
          <circle cx="178" cy="92" r="9" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}

function CardFlourish() {
  return (
    <svg
      viewBox="0 0 120 24"
      fill="none"
      className="w-24 h-5 mx-auto mb-3 text-[#B66549]"
      aria-hidden="true"
    >
      <path
        d="M12 15C28 15 44 16 56 12C62 10 64 5 59 5C54 5 54 12 62 14C72 16 90 15 108 14"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ImmediateRiskAlert({ onReset, compact = false }) {
  return (
    <div
      role="alert"
      aria-live="assertive"
      className="bg-[#FDF4F2] border-2 border-[#B8332A] rounded-3xl p-5 sm:p-8 text-[#362922] card-paper-shadow"
    >
      <div className="flex items-start gap-3.5 mb-5">
        <div className="p-2.5 rounded-full bg-[#B8332A] text-white shrink-0 mt-0.5">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <div>
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#B8332A] mb-1">
            Atenção • Proteção e Ajuda Imediata
          </span>
          <h3 className="text-xl sm:text-3xl font-bold text-[#362922] leading-tight">
            Tu não precisas passar por isso sozinho.
          </h3>
          <p className="mt-2 text-sm sm:text-base text-[#4A3B32] leading-relaxed">
            Se tu estás pensando em tirar a própria vida, te machucar ou sentes que podes perder o controle da situação, procura apoio presencial agora. Não esperes consulta agendada.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 my-5 sm:my-6">
        <a
          href="tel:192"
          className="flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-[#B8332A] text-white hover:bg-[#9C2921] active:scale-[0.99] transition-all"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider bg-white/20 px-2.5 py-1 rounded-full">
              Emergência Médica
            </span>
            <Phone className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold font-editorial">Ligar 192 — SAMU</div>
            <p className="text-xs sm:text-sm text-white/90 mt-1">
              Risco imediato à vida, ferimento ou impossibilidade de ir com segurança até um serviço.
            </p>
          </div>
        </a>

        <a
          href="tel:188"
          className="flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-white border border-[#E8B4B0] text-[#362922] hover:bg-[#FAF6F0] active:scale-[0.99] transition-all"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider bg-[#F3ECE2] text-[#5C4B41] px-2.5 py-1 rounded-full">
              Apoio Emocional 24h
            </span>
            <Phone className="w-5 h-5 text-[#2C5373]" />
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold font-editorial text-[#2C5373]">
              Ligar 188 — CVV
            </div>
            <p className="text-xs sm:text-sm text-[#5C4B41] mt-1">
              Conversa gratuita e sigilosa 24h. Recurso complementar para quando precisas falar com alguém.
            </p>
          </div>
        </a>
      </div>

      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8B4B0] mb-5 sm:mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <h4 className="font-semibold text-sm sm:text-base text-[#362922] flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#B8332A] shrink-0" />
            Emergências em Saúde Mental 24h em Porto Alegre (Porta Aberta)
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 mb-4">
          {EMERGENCY_CONTACTS.units.map((unit) => (
            <div key={unit.name} className="p-3.5 rounded-xl bg-[#FAF6F0] border border-[#E6DDD2]">
              <p className="font-semibold text-sm text-[#362922]">{unit.name}</p>
              <p className="text-xs sm:text-sm text-[#5C4B41] mt-1">{unit.address}</p>
              <p className="text-xs font-medium text-[#2C5373] mt-1.5">{unit.hours}</p>
              <a
                href={unit.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#B66549] hover:underline mt-2 py-1"
              >
                Abrir rota no mapa <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>

        <ProximityMapButton
          label="Abrir mapa da rede perto de mim agora"
          variant="secondary"
        />

        <p className="text-xs text-[#5C4B41] mt-3">
          <strong>Importante:</strong> Documento de identificação e Cartão SUS <strong>não são obrigatórios</strong> para o acolhimento de urgência.
        </p>
      </div>

      {!compact && (
        <div className="bg-[#F3ECE2]/80 rounded-2xl p-4 sm:p-5 border border-[#E6DDD2] text-xs sm:text-sm space-y-2.5">
          <h4 className="font-semibold text-[#362922]">
            Se tu estás acompanhando alguém em crise agora:
          </h4>
          <ul className="space-y-1.5 text-[#4A3B32] list-disc pl-5">
            <li>Não deixes a pessoa sozinha; chama alguém de confiança para estar junto.</li>
            <li>Se for seguro, afasta medicamentos, objetos cortantes ou outros meios de autolesão.</li>
            <li>Evita julgamentos, cobranças ou frases que diminuam o sofrimento.</li>
            <li>
              Depois da estabilização na urgência, a <strong>Unidade de Saúde</strong>, a{' '}
              <strong>ESMA</strong> ou o <strong>CAPS</strong> garantem a continuidade do cuidado.
            </li>
          </ul>
        </div>
      )}

      {onReset && (
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#5C4B41] hover:text-[#362922] px-4 py-2.5 rounded-full border border-[#E6DDD2] bg-white cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Voltar ao início
          </button>
        </div>
      )}
    </div>
  );
}

function CrisisModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-[#1F2D3A]/65 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Atendimento de Urgência em Saúde Mental"
    >
      <div className="relative w-full max-w-3xl sm:my-8 bg-[#FAF6F0] rounded-t-3xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl border-t sm:border border-[#E6DDD2] max-h-[92vh] overflow-y-auto">
        <div className="w-12 h-1.5 bg-[#DCD3C6] rounded-full mx-auto mb-3 sm:hidden" />

        <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E6DDD2]">
          <span className="text-xs sm:text-sm font-semibold text-[#5C4B41]">
            Rede de Urgência • Porto Alegre 24h
          </span>
          <button
            type="button"
            onClick={onClose}
            className="p-2.5 rounded-full bg-[#F3ECE2] hover:bg-[#E8DFD3] text-[#362922] transition-colors cursor-pointer"
            aria-label="Fechar janela de emergência"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <ImmediateRiskAlert compact={false} />
      </div>
    </div>
  );
}

function AutonomyCardDeck({ scrollProgress }) {
  const [cardIndex, setCardIndex] = useState(0);
  const [selectedChoiceIdx, setSelectedChoiceIdx] = useState(null);

  const currentCard = AUTONOMY_CARDS[cardIndex];
  const chosenOption =
    selectedChoiceIdx !== null ? currentCard.choices[selectedChoiceIdx] : null;

  const handleNextCard = () => {
    setSelectedChoiceIdx(null);
    setCardIndex((prev) => (prev + 1) % AUTONOMY_CARDS.length);
  };

  const handlePrevCard = () => {
    setSelectedChoiceIdx(null);
    setCardIndex((prev) => (prev - 1 + AUTONOMY_CARDS.length) % AUTONOMY_CARDS.length);
  };

  const cloudDrift = Math.min(40, scrollProgress * 90);

  return (
    <section id="cartas-autonomia" className="relative pt-8 pb-16 sm:pt-12 sm:pb-24 px-4 overflow-hidden">
      <svg
        viewBox="0 0 360 140"
        fill="none"
        style={{ transform: `translate3d(${cloudDrift}px, 0, 0)` }}
        className="pointer-events-none hidden md:block absolute top-28 -left-16 w-80 opacity-45 text-[#EFE7DC] will-change-transform transition-transform duration-200 ease-out"
        aria-hidden="true"
      >
        <path
          d="M20 115C10 115 4 106 8 96C14 82 32 76 48 80C56 52 88 34 120 40C148 45 168 65 174 88C190 80 212 84 222 98C234 94 250 100 254 112H20V115Z"
          fill="currentColor"
        />
      </svg>
      <svg
        viewBox="0 0 380 150"
        fill="none"
        style={{ transform: `translate3d(${-cloudDrift}px, 0, 0)` }}
        className="pointer-events-none hidden md:block absolute top-10 -right-16 w-96 opacity-45 text-[#EFE7DC] will-change-transform transition-transform duration-200 ease-out"
        aria-hidden="true"
      >
        <path
          d="M40 125C25 125 16 114 22 100C30 82 54 74 74 80C86 44 128 22 170 30C206 37 232 64 240 94C262 84 290 90 304 108C320 102 342 110 348 124H40V125Z"
          fill="currentColor"
        />
      </svg>

      <div className="max-w-lg mx-auto relative">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#3D2E25]">
            Baralho do Cuidado
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#6B5A4E]">
            Carta {cardIndex + 1} de {AUTONOMY_CARDS.length} • {currentCard.tag}
          </p>
        </div>

        <div className="relative mx-auto max-w-[440px]">
          <svg
            viewBox="0 0 48 48"
            fill="none"
            className="hidden sm:block absolute -top-5 -right-9 w-11 h-11 text-[#B66549]"
            aria-hidden="true"
          >
            <path d="M8 10C22 14 32 24 36 38" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M16 6C28 10 36 18 40 30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>

          <svg
            viewBox="0 0 48 48"
            fill="none"
            className="hidden sm:block absolute -bottom-5 -left-9 w-11 h-11 text-[#B66549]"
            aria-hidden="true"
          >
            <path d="M12 10C16 24 26 34 40 38" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M8 18C12 30 20 38 32 42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#9E563E] rounded-[28px] rotate-2 translate-x-1.5 translate-y-1.5 opacity-85"
          />

          <div className="relative bg-gradient-to-b from-[#C77E63] to-[#A65A41] p-3.5 sm:p-4 rounded-[28px] card-paper-shadow">
            <div className="bg-[#F9F4EC] rounded-[20px] px-5 py-7 sm:px-8 sm:py-9 border border-[#E5D5C5]">
              <CardFlourish />

              <h3 className="text-center font-editorial font-bold text-2xl sm:text-[26px] text-[#3D2E25] leading-snug mb-4">
                Sem armadura para pedir ajuda
              </h3>

              <p className="text-center text-sm sm:text-[15px] text-[#4A3B32] leading-relaxed mb-7">
                {currentCard.situation}
              </p>

              {!chosenOption ? (
                <div className="space-y-2.5 pt-2 border-t border-[#E8DDD0]">
                  {currentCard.choices.map((choice, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedChoiceIdx(idx)}
                      className="w-full text-center px-4 py-3.5 rounded-2xl bg-white/80 hover:bg-[#EFE5D8] active:scale-[0.99] border border-[#E2D4C5] hover:border-[#B66549] transition-all duration-200 cursor-pointer text-xs sm:text-sm font-semibold text-[#3D2E25] leading-snug"
                    >
                      {choice.label}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="pt-4 border-t border-[#E8DDD0] space-y-3.5 text-left">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#B66549]">
                      Caminho escolhido
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedChoiceIdx(null)}
                      className="text-xs font-semibold text-[#6B5A4E] hover:text-[#3D2E25] underline cursor-pointer"
                    >
                      Voltar às opções
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm text-[#3D2E25] leading-relaxed">
                    {chosenOption.feedback}
                  </p>

                  <div className="p-3.5 rounded-xl bg-[#EFE5D8]/85 border border-[#DFCBB8] text-xs text-[#3D2E25] font-medium leading-relaxed">
                    {chosenOption.actionTip}
                  </div>
                </div>
              )}

              <div className="mt-6 pt-4 border-t border-[#E8DDD0] flex items-center justify-between">
                <button
                  type="button"
                  onClick={handlePrevCard}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#6B5A4E] hover:text-[#3D2E25] py-1.5 px-2 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Anterior
                </button>

                <button
                  type="button"
                  onClick={handleNextCard}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B66549] hover:text-[#8F472F] py-1.5 px-2 cursor-pointer"
                >
                  <span>Próxima carta</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CareRouter() {
  const [step, setStep] = useState(1);
  const [who, setWho] = useState(null);
  const [need, setNeed] = useState(null);
  const [risk, setRisk] = useState(null);

  const resetRouter = () => {
    setStep(1);
    setWho(null);
    setNeed(null);
    setRisk(null);
  };

  const getRecommendation = () => {
    if (need === 'alcool') {
      return {
        title: 'CAPS Álcool e Outras Drogas (CAPS AD) ou Unidade de Saúde',
        badge: 'Porta Aberta • Acolhimento sem julgamento',
        description:
          'Para situações ligadas ao uso de álcool ou outras drogas, todos os CAPS AD funcionam de porta aberta (alguns 24h) para acolhimento direto, e tu também podes conversar com a tua Unidade de Saúde de referência. Não é necessário estar em abstinência para pedir ajuda.',
        steps: [
          'Procura diretamente um CAPS AD (atendimento por demanda espontânea, sem precisar de encaminhamento).',
          'Se preferires começar perto de casa, vai até a tua Unidade de Saúde (US) de referência e pede acolhimento.',
          'Familiares também podem procurar o CAPS AD ou a Unidade de Saúde para receber orientação.',
        ],
        serviceIds: ['capsad', 'us', 'ua'],
        mapButtonLabel: 'Ver CAPS AD e US mais próximos no mapa',
      };
    }

    if (who === 'jovem') {
      return {
        title: 'Unidade de Saúde (US) de Referência do Território',
        badge: 'Porta de Entrada Infantojuvenil • Porto Alegre',
        description:
          'O cuidado de crianças e adolescentes começa pelo acolhimento na Unidade de Saúde de referência do bairro, que avalia a situação junto com a família e direciona para a EESCA ou para o CAPSi mais próximo do território quando necessário.',
        steps: [
          'Vai até a Unidade de Saúde (US) de referência do endereço da criança ou adolescente (consulta pelo 156 ou app 156+POA).',
          'A equipe da US realiza o primeiro acolhimento e encaminha para o serviço especializado mais próximo da região, se indicado.',
          'Em situações de crise aguda ou risco imediato, procura a Emergência em Saúde Mental 24h.',
        ],
        serviceIds: ['us', 'eesca', 'capsi'],
        mapButtonLabel: 'Ver Unidades de Saúde perto de mim no mapa',
      };
    }

    if (who === 'outro' || need === 'orientacao') {
      return {
        title: 'Unidade de Saúde (US) de Referência • Orientação a Familiares',
        badge: 'Cuidar de quem está ao teu lado',
        description:
          'Apoiar alguém em sofrimento exige escuta e também suporte para ti. A Unidade de Saúde de referência acolhe familiares e orienta os caminhos mais próximos na rede — e, nos casos ligados a álcool e outras drogas, os CAPS AD também atendem de porta aberta.',
        steps: [
          'Procura a Unidade de Saúde (US) de referência do território para conversar com a equipe sobre a situação.',
          'Se a pessoa já faz acompanhamento em um serviço especializado, a família pode participar dos espaços de orientação.',
          'Evita forçar ou julgar; oferece companhia para ir junto até o primeiro atendimento.',
        ],
        serviceIds: ['us', 'caps', 'capsad'],
        mapButtonLabel: 'Ver serviços da rede perto de mim no mapa',
      };
    }

    if (need === 'continuo') {
      return {
        title: 'Unidade de Saúde (US) de Referência como Ordenadora do Cuidado',
        badge: 'Acolhimento no Território • Encaminhamento para Rede Especializada',
        description:
          'Para quadros que exigem acompanhamento regular em saúde mental, a tua Unidade de Saúde de referência é a porta de entrada mais próxima da tua casa: a equipe avalia o teu momento e te direciona para a ESMA ou para o CAPS mais próximo do teu território.',
        steps: [
          'Começa pela tua Unidade de Saúde (US) de referência (consulta pelo 156 ou app 156+POA), sem precisar de encaminhamento prévio.',
          'A partir da avaliação no território, a equipe articula a continuidade com a ESMA ou o CAPS da tua região.',
        ],
        serviceIds: ['us', 'esma', 'caps'],
        mapButtonLabel: 'Ver Unidades de Saúde perto de mim no mapa',
      };
    }

    return {
      title: 'Unidade de Saúde (US) de Referência do Teu Bairro',
      badge: 'Porta Aberta • Perto da Tua Casa',
      description:
        'Para ansiedade, tristeza persistente, insônia ou sobrecarga emocional, a Unidade de Saúde mais próxima da tua casa é o melhor lugar para começar. Lá tu conversas com uma equipe que acolhe o teu momento e direciona para o serviço mais adequado no teu território.',
      steps: [
        'Vai até a tua Unidade de Saúde de referência (consulta pelo 156 ou app 156+POA).',
        'Explica na recepção ou acolhimento que estás buscando conversar sobre tua saúde emocional.',
        'Se houver necessidade de acompanhamento especializado, a própria equipe da US faz o encaminhamento para o serviço mais próximo.',
      ],
      serviceIds: ['us', 'esma', 'caps'],
      mapButtonLabel: 'Ver Unidades de Saúde perto de mim no mapa',
    };
  };

  return (
    <section id="caminhos" className="py-14 sm:py-20 px-4 bg-[#F3ECE1]/85 border-y border-[#E6DDD0]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#2C5373] bg-[#2C5373]/10 px-4 py-1.5 rounded-full mb-3.5">
            <Compass className="w-3.5 h-3.5" /> Sem pressa, no teu tempo
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#3D2E25] leading-tight">
            Não sabes por onde começar?{' '}
            <span className="text-[#B66549]">A gente caminha junto.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5C4B41] max-w-xl mx-auto leading-relaxed">
            Responde a três perguntas leves para descobrir qual porta do SUS de Porto Alegre acolhe melhor o que tu estás vivendo hoje.
          </p>
        </div>

        <div className="bg-[#FAF6F0] rounded-3xl p-6 sm:p-10 border border-[#E2D5C5] card-paper-shadow">
          {risk !== 'sim' && step <= 3 && (
            <div className="flex items-center justify-between mb-6 sm:mb-8">
              <div className="flex items-center gap-2">
                {[1, 2, 3].map((num) => (
                  <span
                    key={num}
                    className={`h-2 rounded-full transition-all duration-500 ${
                      num === step
                        ? 'w-9 bg-[#B66549]'
                        : num < step
                        ? 'w-5 bg-[#B66549]/45'
                        : 'w-5 bg-[#DFD4C7]'
                    }`}
                  />
                ))}
                <span className="text-xs font-medium text-[#6B5A4E] ml-2">
                  Passo {step} de 3
                </span>
              </div>

              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5C4B41] hover:text-[#3D2E25] py-1 px-2 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" /> Voltar
                </button>
              )}
            </div>
          )}

          {step === 1 && (
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#3D2E25] mb-6">
                Para quem tu estás buscando cuidado ou orientação?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
                {[
                  {
                    id: 'adulto',
                    title: 'Para mim',
                    desc: 'Pessoa adulta (18 anos ou mais)',
                  },
                  {
                    id: 'jovem',
                    title: 'Criança ou adolescente',
                    desc: 'Até 17 anos de idade',
                  },
                  {
                    id: 'outro',
                    title: 'Para outra pessoa',
                    desc: 'Familiar, amigo ou alguém próximo',
                  },
                ].map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => {
                      setWho(option.id);
                      setStep(2);
                    }}
                    className="text-left p-5 rounded-2xl bg-white hover:bg-[#F5ECE0] hover:-translate-y-0.5 active:scale-[0.99] border border-[#E2D5C5] hover:border-[#B66549] transition-all duration-300 cursor-pointer flex flex-row sm:flex-col items-center sm:items-start justify-between gap-3 min-h-[76px] sm:min-h-[124px]"
                  >
                    <div>
                      <span className="font-bold text-base sm:text-lg text-[#3D2E25] block">
                        {option.title}
                      </span>
                      <span className="text-xs sm:text-sm text-[#6B5A4E] mt-1 sm:mt-2 block leading-relaxed">
                        {option.desc}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#B66549] sm:hidden shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#3D2E25] mb-6">
                O que mais se aproxima do que está pesando agora?
              </h3>
              <div className="space-y-3">
                {[
                  {
                    id: 'emocional',
                    title: 'Sofrimento emocional, ansiedade ou tristeza persistente',
                    desc: 'Cansaço mental, angústia, dificuldade para dormir ou lidar com o dia a dia.',
                  },
                  {
                    id: 'continuo',
                    title: 'Um problema de saúde mental que exige acompanhamento',
                    desc: 'Alterações importantes de comportamento, sofrimento intenso ou continuidade de tratamento.',
                  },
                  {
                    id: 'alcool',
                    title: 'Questões relacionadas ao álcool ou outras drogas',
                    desc: 'Uso prejudicial, dependência, desejo de reduzir/interromper ou apoio familiar.',
                  },
                  {
                    id: 'orientacao',
                    title: 'Quero apenas orientação e informações',
                    desc: 'Entender como apoiar alguém ou conhecer os serviços disponíveis.',
                  },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setNeed(item.id);
                      setStep(3);
                    }}
                    className="w-full text-left p-4 sm:p-5 rounded-2xl bg-white hover:bg-[#F5ECE0] hover:-translate-y-0.5 active:scale-[0.99] border border-[#E2D5C5] hover:border-[#B66549] transition-all duration-300 cursor-pointer flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="font-bold text-base sm:text-lg text-[#3D2E25]">
                        {item.title}
                      </div>
                      <div className="text-xs sm:text-sm text-[#6B5A4E] mt-1">{item.desc}</div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-[#B66549] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#3D2E25] mb-2">
                Existe uma situação de risco imediato ou crise acontecendo agora?
              </h3>
              <p className="text-xs sm:text-sm text-[#6B5A4E] mb-6">
                Por exemplo: pensamentos de autolesão, risco de suicídio, surto agudo ou perigo físico.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setRisk('nao');
                    setStep(4);
                  }}
                  className="p-5 rounded-2xl bg-white hover:bg-[#F5ECE0] active:scale-[0.99] border border-[#E2D5C5] hover:border-[#2C5373] text-left cursor-pointer transition-all duration-300"
                >
                  <span className="block font-bold text-base sm:text-lg text-[#3D2E25]">
                    Não
                  </span>
                  <span className="text-xs text-[#6B5A4E] mt-1.5 block leading-relaxed">
                    Busco orientação e acompanhamento na rede.
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setRisk('incerteza');
                    setStep(4);
                  }}
                  className="p-5 rounded-2xl bg-white hover:bg-[#F5ECE0] active:scale-[0.99] border border-[#E2D5C5] hover:border-[#2C5373] text-left cursor-pointer transition-all duration-300"
                >
                  <span className="block font-bold text-base sm:text-lg text-[#3D2E25]">
                    Não tenho certeza
                  </span>
                  <span className="text-xs text-[#6B5A4E] mt-1.5 block leading-relaxed">
                    Quero ver os caminhos e também os contatos de urgência.
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setRisk('sim');
                    setStep(4);
                  }}
                  className="p-5 rounded-2xl bg-[#FDF4F2] hover:bg-[#B8332A] active:scale-[0.99] text-[#B8332A] hover:text-white border border-[#E8B4B0] hover:border-[#B8332A] text-left cursor-pointer transition-all duration-300"
                >
                  <span className="block font-bold text-base sm:text-lg">
                    Sim, preciso de ajuda agora
                  </span>
                  <span className="text-xs opacity-90 mt-1.5 block leading-relaxed">
                    Ver atendimento imediato 24 horas.
                  </span>
                </button>
              </div>
            </div>
          )}

          {step === 4 && risk === 'sim' && <ImmediateRiskAlert onReset={resetRouter} />}

          {step === 4 && risk !== 'sim' && (
            <div className="bg-white rounded-2xl p-5 sm:p-8 border border-[#E2D5C5]">
              {(() => {
                const rec = getRecommendation();
                const relatedServices = SERVICES_DATA.filter((s) =>
                  rec.serviceIds.includes(s.id)
                );

                return (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-semibold tracking-wide text-[#2C5373] bg-[#2C5373]/10 px-3.5 py-1 rounded-full">
                        {rec.badge}
                      </span>
                      <button
                        type="button"
                        onClick={resetRouter}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C4B41] hover:text-[#3D2E25] py-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Refazer perguntas
                      </button>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-[#3D2E25] mb-3">
                      {rec.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#4A3B32] leading-relaxed mb-6">
                      {rec.description}
                    </p>

                    <div className="bg-[#FAF6F0] rounded-2xl p-4 sm:p-5 border border-[#E2D5C5] mb-6">
                      <h4 className="font-semibold text-xs sm:text-sm uppercase tracking-wider text-[#6B5A4E] mb-3">
                        Como dar o primeiro passo:
                      </h4>
                      <ul className="space-y-2.5 mb-4">
                        {rec.steps.map((st, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm text-[#3D2E25]">
                            <CheckCircle2 className="w-4 h-4 text-[#2C5373] shrink-0 mt-0.5" />
                            <span>{st}</span>
                          </li>
                        ))}
                      </ul>

                      <ProximityMapButton
                        label={rec.mapButtonLabel}
                        hint="Abre o mapa da rede de Porto Alegre centralizado onde tu estás agora."
                      />
                    </div>

                    <div className="space-y-3 mb-6">
                      <h4 className="font-semibold text-xs sm:text-sm uppercase tracking-wider text-[#6B5A4E]">
                        Serviços relacionados na rede:
                      </h4>
                      {relatedServices.map((srv) => (
                        <div
                          key={srv.id}
                          className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E2D5C5]"
                        >
                          <div className="font-bold text-base text-[#B66549]">
                            {srv.name}
                          </div>
                          <p className="text-xs sm:text-sm text-[#5C4B41] mt-1">
                            {srv.howToAccess}
                          </p>
                          <p className="text-xs text-[#3D2E25]/85 mt-1.5">
                            <strong>Onde:</strong> {srv.whereToFind}
                          </p>
                        </div>
                      ))}
                    </div>

                    {risk === 'incerteza' && (
                      <div className="p-4 rounded-2xl bg-[#FDF4F2] border border-[#E8B4B0] text-xs sm:text-sm mb-4">
                        <p className="font-semibold text-[#B8332A]">
                          Como tu marcaste dúvida sobre haver uma crise:
                        </p>
                        <p className="text-[#3D2E25] mt-1">
                          Se o sofrimento apertar muito agora, lembra que o <strong>PACS</strong> (Rua Prof. Manoel Lobato, 151) e o <strong>Plantão IAPI</strong> (Rua Três de Abril, 90) atendem 24 horas sem agendamento, ou liga <strong>188 (CVV)</strong> / <strong>192 (SAMU)</strong>.
                        </p>
                      </div>
                    )}

                    <p className="text-xs text-[#6B5A4E] flex items-start gap-1.5">
                      <Info className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        Esta orientação é informativa e não substitui avaliação presencial por uma equipe de saúde.
                      </span>
                    </p>
                  </>
                );
              })()}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function EmotionalQuiz() {
  const [started, setStarted] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [riskTriggered, setRiskTriggered] = useState(false);
  const [finished, setFinished] = useState(false);

  const handleSelectOption = (question, optionValue) => {
    const updated = { ...answers, [question.id]: optionValue };
    setAnswers(updated);

    if (question.isRiskQuestion && optionValue > 0) {
      setRiskTriggered(true);
      setFinished(true);
      return;
    }

    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setFinished(true);
    }
  };

  const resetQuiz = () => {
    setStarted(false);
    setCurrentIdx(0);
    setAnswers({});
    setRiskTriggered(false);
    setFinished(false);
  };

  const getReflectiveFeedback = () => {
    let totalScore = 0;
    QUIZ_QUESTIONS.forEach((q) => {
      if (q.isRiskQuestion) return;
      const raw = answers[q.id] ?? 0;
      totalScore += q.invertScore ? 4 - raw : raw;
    });

    if (totalScore <= 6) {
      return {
        title: 'Teus sinais apontam para um bom equilíbrio neste momento',
        intro:
          'Mesmo com os desafios do dia a dia, tu tens conseguido preservar espaços de descanso, vínculo e bem-estar. Cuidar da saúde mental também é manter o que já te faz bem.',
        tips: [
          'Continua reservando momentos para o lazer, o sono e as pessoas importantes para ti.',
          'Fica atento às mudanças na tua rotina: perceber sinais cedo ajuda a evitar sobrecarga.',
          'Se em algum momento precisares conversar, a Unidade de Saúde (US) de referência do teu bairro está de portas abertas.',
        ],
      };
    }

    if (totalScore <= 13) {
      return {
        title: 'Que tal olhar com mais carinho para ti nestes dias?',
        intro:
          'Tuas respostas sugerem que o cansaço ou as preocupações podem estar ocupando mais espaço do que deveriam. Reservar uma pausa para cuidar do teu bem-estar emocional pode fazer diferença.',
        tips: [
          'Compartilha o que estás sentindo com alguém de confiança — dividir o peso alivia.',
          'Tenta proteger pequenos horários de descanso e atividades que te tragam respiro.',
          'Procura orientação na tua Unidade de Saúde (US) de referência se sentires que o cansaço não passa.',
        ],
      };
    }

    return {
      title: 'Tu não precisas carregar esse peso sozinho',
      intro:
        'Tua experiência nos últimos dias indica um nível importante de sobrecarga ou desgaste emocional. Este é um bom momento para buscar acolhimento e conversar com uma equipe de saúde.',
      tips: [
        'Procura a tua Unidade de Saúde (US) de referência para conversar sem precisar de agendamento prévio — lá a equipe direciona para o serviço mais próximo do teu território.',
        'Em situações ligadas ao álcool ou outras drogas, todos os CAPS AD também atendem de porta aberta.',
        'Se houver crise aguda ou risco imediato, procura a Emergência em Saúde Mental 24h (PACS ou Plantão IAPI).',
      ],
    };
  };

  return (
    <section id="termometro" className="py-14 sm:py-20 px-4">
      <div className="max-w-2xl mx-auto">
        {!started && !finished && (
          <div className="text-center bg-white rounded-3xl p-7 sm:p-12 border border-[#E2D5C5] card-paper-shadow">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#B66549] bg-[#B66549]/12 px-4 py-1.5 rounded-full mb-4">
              <Coffee className="w-3.5 h-3.5" /> Uma pausa sem cobranças
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#3D2E25] leading-tight">
              Como anda o teu{' '}
              <span className="text-[#2C5373]">clima interno?</span>
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#5C4B41] leading-relaxed">
              Um momento silencioso de reflexão com 6 perguntas simples sobre o teu sono, tua energia e teus vínculos. Não é teste nem diagnóstico — é só um convite para te escutar.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-[#2C5373] bg-[#2C5373]/10 px-4 py-2 rounded-full text-left sm:text-center">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span>100% anônimo • Não pedimos nome ou CPF. Nada fica gravado.</span>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => setStarted(true)}
                className="inline-flex items-center justify-center gap-2 bg-[#B66549] hover:bg-[#9E5238] active:scale-[0.99] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 cursor-pointer w-full sm:w-auto min-h-[52px]"
              >
                <span>Fazer essa pausa agora</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {started && !finished && (
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E2D5C5] card-paper-shadow">
            <div className="flex items-center justify-between text-xs font-semibold text-[#6B5A4E] mb-6">
              <span>
                Pergunta {currentIdx + 1} de {QUIZ_QUESTIONS.length}
              </span>
              <button
                type="button"
                onClick={resetQuiz}
                className="hover:text-[#3D2E25] py-1 px-2 cursor-pointer"
              >
                Cancelar
              </button>
            </div>

            <h3 className="text-lg sm:text-2xl font-bold text-[#3D2E25] leading-snug mb-7">
              {QUIZ_QUESTIONS[currentIdx].text}
            </h3>

            <div className="space-y-2.5 sm:space-y-3">
              {SCALE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleSelectOption(QUIZ_QUESTIONS[currentIdx], opt.value)}
                  className="w-full text-left px-5 py-3.5 sm:py-4 rounded-2xl bg-[#FAF6F0] hover:bg-[#EFE5D8] active:scale-[0.99] border border-[#E2D5C5] hover:border-[#B66549] font-medium text-[#3D2E25] transition-all duration-200 cursor-pointer flex items-center justify-between min-h-[52px]"
                >
                  <span>{opt.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#B66549]" />
                </button>
              ))}
            </div>
          </div>
        )}

        {finished && riskTriggered && <ImmediateRiskAlert onReset={resetQuiz} />}

        {finished && !riskTriggered && (
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E2D5C5] card-paper-shadow">
            {(() => {
              const fb = getReflectiveFeedback();
              return (
                <>
                  <span className="inline-block text-xs font-semibold tracking-wide text-[#2C5373] bg-[#2C5373]/10 px-3.5 py-1 rounded-full mb-4">
                    Devolutiva Acolhedora
                  </span>
                  <h3 className="text-xl sm:text-3xl font-bold text-[#3D2E25] mb-3">
                    {fb.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4A3B32] leading-relaxed mb-6">
                    {fb.intro}
                  </p>

                  <div className="bg-[#FAF6F0] rounded-2xl p-4 sm:p-5 border border-[#E2D5C5] mb-5">
                    <h4 className="font-semibold text-xs sm:text-sm uppercase tracking-wider text-[#6B5A4E] mb-3">
                      Algumas atitudes que podem ajudar:
                    </h4>
                    <ul className="space-y-2.5">
                      {fb.tips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-[#3D2E25]">
                          <HeartHandshake className="w-4 h-4 text-[#B66549] shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#F3ECE2]/90 rounded-2xl p-4 sm:p-5 border border-[#DFCBB8] mb-6">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-full bg-[#B66549]/15 text-[#B66549] shrink-0 mt-0.5">
                        <Mic className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm sm:text-[15px] text-[#3D2E25] leading-relaxed font-medium">
                          Que tal registrar o que tu sentiste durante essa experiência e compartilhar esse relato com um profissional de saúde? Pode ser escrevendo ou gravando um áudio no teu telefone. Assim, tu poderás expressar melhor teus sentimentos e receber o acolhimento e o cuidado de que precisas.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#E6DDD0]">
                    <a
                      href="#caminhos"
                      className="inline-flex items-center justify-center gap-2 bg-[#B66549] hover:bg-[#9E5238] text-white text-sm font-semibold px-6 py-3.5 rounded-full transition-colors w-full sm:w-auto min-h-[48px]"
                    >
                      <span>Ver onde buscar atendimento</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>

                    <button
                      type="button"
                      onClick={resetQuiz}
                      className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-[#5C4B41] hover:text-[#3D2E25] py-2 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" /> Fazer novamente
                    </button>
                  </div>

                  <p className="text-xs text-[#6B5A4E] mt-6">
                    <strong>Lembra:</strong> tu não precisas esperar chegar ao limite para procurar ajuda. Este questionário é educativo, não substitui avaliação profissional e não realiza diagnóstico.
                  </p>
                </>
              );
            })()}
          </div>
        )}
      </div>
    </section>
  );
}

function ServiceDirectory() {
  const [selectedFilter, setSelectedFilter] = useState('todos');
  const [expandedId, setExpandedId] = useState('us');

  const filters = [
    { id: 'todos', label: 'Todos os serviços' },
    { id: 'adultos', label: 'Adultos' },
    { id: 'criancas', label: 'Crianças e Adolescentes' },
    { id: 'alcool-drogas', label: 'Álcool e Outras Drogas' },
    { id: 'urgencia', label: 'Urgência 24h' },
    { id: 'reabilitacao', label: 'Reabilitação e Moradia' },
  ];

  const filteredServices =
    selectedFilter === 'todos'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((s) => s.category.includes(selectedFilter));

  return (
    <section id="rede-sus" className="py-14 sm:py-20 px-4 bg-[#F3ECE1]/85 border-t border-[#E6DDD0]">
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#2C5373] bg-[#2C5373]/10 px-4 py-1.5 rounded-full mb-3.5">
            <Users className="w-3.5 h-3.5" /> Rede de Atenção Psicossocial
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#3D2E25] leading-tight">
            As portas abertas de{' '}
            <span className="text-[#B66549]">Porto Alegre</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5C4B41] leading-relaxed">
            Sem siglas difíceis: toca em cada espaço para conhecer quem acolhe, como funciona e onde encontrar pelo SUS.
          </p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setSelectedFilter(f.id)}
              className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                selectedFilter === f.id
                  ? 'bg-[#2C5373] text-white shadow-xs'
                  : 'bg-[#FAF6F0] text-[#3D2E25] border border-[#E2D5C5] hover:bg-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          {filteredServices.map((srv) => {
            const isExpanded = expandedId === srv.id;
            return (
              <div
                key={srv.id}
                className={`rounded-3xl border transition-all duration-300 ${
                  isExpanded
                    ? 'bg-white border-[#B66549]/60 card-paper-shadow'
                    : 'bg-[#FAF6F0]/90 border-[#E2D5C5] hover:bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : srv.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer"
                  aria-expanded={isExpanded}
                >
                  <div>
                    <h3 className="text-base sm:text-xl font-bold text-[#3D2E25]">
                      {srv.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B5A4E] mt-1.5 leading-relaxed">
                      {srv.summary}
                    </p>
                  </div>
                  <span className="p-2 rounded-full bg-[#F3ECE1] text-[#B66549] shrink-0 mt-0.5">
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {isExpanded && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-[#E8DDD0] space-y-3 text-xs sm:text-sm">
                    <div>
                      <span className="font-bold text-[#2C5373] block">O que é:</span>
                      <p className="text-[#4A3B32] mt-0.5 leading-relaxed">{srv.whatIs}</p>
                    </div>
                    <div>
                      <span className="font-bold text-[#2C5373] block">Para quem é:</span>
                      <p className="text-[#4A3B32] mt-0.5">{srv.whoFor}</p>
                    </div>
                    <div>
                      <span className="font-bold text-[#2C5373] block">Como acessar:</span>
                      <p className="text-[#4A3B32] mt-0.5">{srv.howToAccess}</p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#FAF6F0] border border-[#E2D5C5]">
                      <span className="font-bold text-[#3D2E25] flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#B66549] shrink-0" /> Onde encontrar:
                      </span>
                      <p className="text-[#5C4B41] mt-1">{srv.whereToFind}</p>

                      {srv.hasProximityMap && (
                        <div className="mt-3 pt-3 border-t border-[#E8DDD0]">
                          <ProximityMapButton
                            label={srv.proximityLabel}
                            hint={srv.proximityHint}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function EducationalPillsWithSunset({ scrollProgress = 0, onOpenCrisis }) {
  const [activeTab, setActiveTab] = useState(EDUCATIONAL_TABS[0].id);
  const currentTab = EDUCATIONAL_TABS.find((t) => t.id === activeTab);

  const sunsetT = Math.min(1, Math.max(0, (scrollProgress - 0.68) / 0.32));

  const sunY = -55 + sunsetT * 88;
  const sunScale = 1 + sunsetT * 0.12;
  const glowOpacity = 0.25 + sunsetT * 0.55;

  return (
    <div
      className="relative overflow-hidden transition-colors duration-300"
      style={{
        background: `linear-gradient(
          180deg,
          #FAF6F0 0%,
          rgba(249, 232, 212, ${0.35 + sunsetT * 0.55}) 48%,
          rgba(235, 179, 138, ${0.28 + sunsetT * 0.62}) 82%,
          rgba(204, 128, 96, ${0.22 + sunsetT * 0.55}) 100%
        )`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          style={{
            opacity: glowOpacity,
            transform: `translate3d(0, ${sunY * 0.6}px, 0)`,
          }}
          className="absolute bottom-16 left-1/2 -translate-x-1/2 w-[520px] sm:w-[860px] h-[280px] sm:h-[380px] rounded-full bg-radial from-[#FFD89C] via-[#F29C6B]/45 to-transparent blur-3xl will-change-transform transition-transform duration-150 ease-out"
        />

        <div
          style={{
            transform: `translate3d(-50%, ${sunY}px, 0) scale(${sunScale})`,
            opacity: 0.45 + sunsetT * 0.55,
          }}
          className="z-0 absolute bottom-[92px] sm:bottom-[86px] left-1/2 w-28 h-28 sm:w-40 sm:h-40 rounded-full bg-gradient-to-b from-[#FFF3D6] via-[#F8BE82] to-[#E27B53] shadow-[0_0_55px_rgba(242,156,107,0.65)] will-change-transform transition-transform duration-150 ease-out"
        />

        <div className="z-10 absolute bottom-[78px] sm:bottom-[72px] left-0 right-0 flex flex-col items-center">
          <div className="w-full max-w-5xl px-4 sm:px-10 flex items-end justify-between">
            <svg
              viewBox="0 0 220 90"
              fill="none"
              style={{ opacity: 0.22 + sunsetT * 0.28 }}
              className="w-32 sm:w-48 h-auto text-[#5C3124] -mb-1"
            >
              <path d="M46 86L49 12H56L59 86H46Z" fill="currentColor" />
              <rect x="44" y="10" width="16" height="3" rx="1" fill="currentColor" />
              <rect x="42" y="66" width="21" height="22" rx="1" fill="currentColor" />
              <path d="M70 88V56L98 43L126 56V88H70Z" fill="currentColor" />
              <path d="M88 49V41L98 36L108 41V49H88Z" fill="currentColor" />
              <circle cx="28" cy="80" r="9" fill="currentColor" />
              <circle cx="140" cy="79" r="10" fill="currentColor" />
            </svg>

            <div
              style={{ opacity: 0.35 + sunsetT * 0.55 }}
              className="mx-auto mb-1 flex flex-col items-center gap-1"
            >
              <div className="w-28 sm:w-44 h-1.5 rounded-full bg-[#FFF2D6]/85 blur-[1px]" />
              <div className="w-16 sm:w-24 h-1 rounded-full bg-[#FFF2D6]/60 blur-[1px]" />
            </div>

            <div className="w-20 sm:w-36" />
          </div>

          <div
            style={{ opacity: 0.2 + sunsetT * 0.35 }}
            className="w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#7A4433] to-transparent"
          />
        </div>
      </div>

      <section className="relative z-10 pt-14 sm:pt-20 pb-24 sm:pb-32 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-4xl font-bold text-[#3D2E25] leading-tight">
              Palavras para{' '}
              <span className="text-[#B66549]">desarmar o peso</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5C4B41]">
              Leituras curtas sobre autocuidado, escuta e direitos no cuidado em saúde mental.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-6 sm:mb-8">
            {EDUCATIONAL_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#B66549] text-white shadow-xs'
                    : 'bg-white/95 text-[#3D2E25] border border-[#E2D5C5] hover:border-[#B66549]'
                }`}
              >
                {tab.title}
              </button>
            ))}
          </div>

          {currentTab && (
            <div className="bg-white/95 backdrop-blur-xs rounded-3xl p-6 sm:p-10 border border-[#E2D5C5] card-paper-shadow">
              <p className="text-base sm:text-lg font-medium text-[#2C5373] mb-6 text-center font-editorial italic">
                {currentTab.subtitle}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                {currentTab.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-[#FAF6F0] border border-[#E2D5C5] flex flex-col justify-between"
                  >
                    <h3 className="text-base sm:text-lg font-bold text-[#3D2E25] mb-2.5 leading-snug">
                      {item.heading}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C4B41] leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <footer className="relative z-10 bg-[#EFE2D2]/85 backdrop-blur-xs text-[#3D2E25] py-7 px-4 border-t border-[#C9A890]/50">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-5 text-xs sm:text-sm">
            <div className="text-right pr-4 border-r border-[#B89B84] leading-tight">
              <span className="block text-[#5C4B41]">Secretaria Municipal</span>
              <span className="block font-semibold text-[#3D2E25]">de Saúde</span>
            </div>

            <div className="pr-4 border-r border-[#B89B84] leading-tight">
              <span className="block text-[11px] uppercase tracking-wider text-[#6B5A4E]">
                Prefeitura de
              </span>
              <span className="block font-editorial font-bold text-base text-[#3D2E25]">
                Porto Alegre
              </span>
            </div>

            <div className="flex items-center gap-1.5 font-editorial font-extrabold text-xl tracking-tight text-[#3D2E25]">
              <span>SUS</span>
              <span className="inline-flex items-center justify-center w-5 h-5 bg-[#3D2E25] text-[#FAF6F0] text-xs font-bold rounded-xs">
                +
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm">
            <span className="font-semibold text-[#5C4B41]">Contato de urgência:</span>
            <a
              href="tel:192"
              className="inline-flex items-center gap-1.5 font-bold text-[#3D2E25] hover:text-[#B66549]"
            >
              <Phone className="w-3.5 h-3.5 text-[#B66549]" /> SAMU 192
            </a>
            <a
              href="tel:188"
              className="inline-flex items-center gap-1.5 font-bold text-[#3D2E25] hover:text-[#B66549]"
            >
              <Phone className="w-3.5 h-3.5 text-[#B66549]" /> CVV 188
            </a>
            <button
              type="button"
              onClick={onOpenCrisis}
              className="text-xs font-semibold text-[#9E4B32] underline hover:text-[#7A3520] cursor-pointer"
            >
              Endereços 24h
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  const [crisisModalOpen, setCrisisModalOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
          setScrollProgress(progress);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div id="topo" className="min-h-screen flex flex-col warm-paper text-[#3D2E25]">
      <CrisisModal isOpen={crisisModalOpen} onClose={() => setCrisisModalOpen(false)} />

      <div className="relative twilight-sky text-[#FAF4EC]">
        <TwilightParallaxBackdrop scrollProgress={scrollProgress} />

        <header className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-3 flex items-center justify-between gap-4">
          <a href="#topo" className="block group">
            <span className="font-editorial font-bold text-lg sm:text-xl text-[#FCEAD2] tracking-tight block leading-none">
              Como Tu Estás?
            </span>
            <span className="text-[11px] sm:text-xs font-medium text-[#FCEAD2]/80 mt-0.5 block">
              SUS Porto Alegre
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#FAF4EC]/90">
            <a href="#cartas-autonomia" className="hover:text-[#FCEAD2] transition-colors">
              Baralho do Cuidado
            </a>
            <a href="#caminhos" className="hover:text-[#FCEAD2] transition-colors">
              Onde buscar ajuda
            </a>
            <a href="#termometro" className="hover:text-[#FCEAD2] transition-colors">
              Fazer uma pausa
            </a>
            <a href="#rede-sus" className="hover:text-[#FCEAD2] transition-colors">
              Rede SUS
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setCrisisModalOpen(true)}
            className="md:hidden inline-flex items-center gap-1.5 bg-[#9E5238]/90 hover:bg-[#8A442C] text-[#FAF4EC] text-xs font-semibold px-3.5 py-2 rounded-full border border-[#FCEAD2]/30 cursor-pointer"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Ajuda 24h</span>
          </button>
        </header>

        <section className="relative z-10 max-w-3xl mx-auto px-4 pt-10 pb-24 sm:pt-14 sm:pb-32 text-center">
          <div className="relative inline-block">
            <h1 className="font-editorial font-bold text-4xl sm:text-6xl text-[#FCEAD2] tracking-tight leading-tight drop-shadow-xs">
              Como Tu Estás?
            </h1>

            <svg
              viewBox="0 0 44 44"
              fill="none"
              className="hidden sm:block absolute -top-3 -right-10 w-9 h-9 text-[#FCEAD2]/90"
              aria-hidden="true"
            >
              <path d="M8 14L22 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M12 22L28 16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M14 30L30 28" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </div>

          <p className="font-editorial font-bold text-2xl sm:text-4xl text-white mt-1.5 drop-shadow-xs">
            Chega sem pressa.
          </p>

          <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-[#FAF4EC]/95 max-w-xl mx-auto leading-relaxed font-medium drop-shadow-xs">
            Tu não precisas dar conta de tudo sozinho nem saber o nome dos serviços para ser acolhido — aqui tu encontras respiro e caminhos seguros na rede pública da nossa cidade.
          </p>

          <div className="relative mt-8 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <svg
              viewBox="0 0 40 36"
              fill="none"
              className="hidden sm:block w-8 h-8 text-[#9E5238]/85 -mr-1"
              aria-hidden="true"
            >
              <path d="M28 8L12 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M26 16L8 22" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M28 24L14 30" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>

            <a
              href="#caminhos"
              className="inline-flex items-center justify-center bg-[#A85B43] hover:bg-[#934D37] active:scale-[0.99] text-[#FAF4EC] font-semibold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-md transition-all w-full sm:w-auto min-h-[50px]"
            >
              Encontrar onde buscar ajuda
            </a>

            <a
              href="#termometro"
              className="inline-flex items-center justify-center bg-white/18 hover:bg-white/28 active:scale-[0.99] text-white border border-white/80 font-semibold text-sm sm:text-base px-7 py-3.5 rounded-full backdrop-blur-xs transition-all w-full sm:w-auto min-h-[50px]"
            >
              Fazer uma pausa agora
            </a>
          </div>
        </section>

        <div className="relative z-30 max-w-5xl mx-auto px-4 flex justify-end -mb-5 sm:-mb-6">
          <button
            type="button"
            onClick={() => setCrisisModalOpen(true)}
            className="inline-flex items-center gap-2 bg-[#A85B43] hover:bg-[#934D37] active:scale-[0.98] text-[#FAF4EC] text-xs sm:text-sm font-semibold px-5 py-3 rounded-full shadow-lg border border-[#FCEAD2]/35 transition-all cursor-pointer"
          >
            <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Tu precisas de ajuda agora?</span>
          </button>
        </div>

        <div className="relative z-10 w-full overflow-hidden leading-none" aria-hidden="true">
          <svg
            viewBox="0 0 1440 72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-10 sm:h-16"
            preserveAspectRatio="none"
          >
            <path
              d="M0 32C280 74 560 -8 860 34C1120 70 1300 44 1440 24V72H0V32Z"
              fill="#FAF6F0"
            />
          </svg>
        </div>
      </div>

      <main className="flex-1">
        <AutonomyCardDeck scrollProgress={scrollProgress} />
        <CareRouter />
        <EmotionalQuiz />
        <ServiceDirectory />
      </main>

      <EducationalPillsWithSunset
        scrollProgress={scrollProgress}
        onOpenCrisis={() => setCrisisModalOpen(true)}
      />
    </div>
  );
}