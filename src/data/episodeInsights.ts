export interface MindMapSubIdea {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
  startSec: number;
  turnId: number;
}

export interface HostMindMapAddition {
  id: string;
  speakerId: 'host1' | 'host2';
  speakerName: 'André' | 'Paulo';
  angleLabel: string;
  contribution: string;
  quote: string;
  timestamp: string;
  startSec: number;
  turnId: number;
}

export interface MindMapBranch {
  id: string;
  order: number;
  title: string;
  scaleLabel: string;
  danThesis: string;
  keyMetric: string;
  primaryTimestamp: string;
  primaryStartSec: number;
  primaryTurnId: number;
  danSubIdeas: MindMapSubIdea[];
  hostAdditions: HostMindMapAddition[];
}

export interface ExpertiseEvidence {
  timestamp: string;
  startSec: number;
  turnId: number;
  quote: string;
  context: string;
}

export interface ExpertisePillar {
  id: string;
  title: string;
  summary: string;
  keyIndicators: string[];
  evidences: ExpertiseEvidence[];
}

export interface InterviewerExpertiseProfile {
  speakerId: 'host1' | 'host2';
  name: string;
  role: string;
  headline: string;
  overview: string;
  pillars: ExpertisePillar[];
}

export interface GlossaryEntry {
  term: string;
  category:
    | 'Tráfego Pago & Meta Ads'
    | 'VSL, Copy & Funis'
    | 'IA, Agentes & Arquitetura'
    | 'Nutracêuticos & Negócios';
  definition: string;
  episodeContext: string;
  timestamps: { label: string; startSec: number; turnId: number }[];
}

export const MIND_MAP_CENTER = {
  title: 'Dan (@odanvs) — Operação Wave',
  subtitle: 'Escala de US$ 100K a US$ 300K/dia em Tráfego Direto nos EUA',
  summary:
    'Mapa estruturado com as ideias centrais de Dan ao longo da entrevista e as camadas estratégicas e técnicas que André e Paulo somaram em cada frente.',
};

export const MIND_MAP_BRANCHES: MindMapBranch[] = [
  {
    id: 'branch-traffic-scale',
    order: 1,
    title: 'Tráfego Direto, Afiliação & Nutra Global',
    scaleLabel: 'Escala 1 · Modelo de Negócio & Receita',
    danThesis:
      'Operar como afiliado de alta escala nos EUA em subnichos de saúde elimina dor de cabeça logística e foca 100% em compra de mídia com CPA validado.',
    keyMetric: 'US$ 100K–300K/dia · 20+ gestores',
    primaryTimestamp: '01:24',
    primaryStartSec: 84,
    primaryTurnId: 7,
    danSubIdeas: [
      {
        id: 'ts-1',
        title: 'Estrutura enxuta de mídia vs. produtor',
        detail:
          'Mais de 70 colaboradores (20+ gestores de tráfego) rodando Facebook, YouTube, TikTok e Taboola sem assumir logística, SAC ou estoque.',
        timestamp: '01:24',
        startSec: 84,
        turnId: 7,
      },
      {
        id: 'ts-2',
        title: 'Subnichos perenes de saúde nos EUA',
        detail:
          'Foco em suplementos para disfunção erétil, emagrecimento, memória e diabetes com tíquete médio em torno de US$ 250 por compra.',
        timestamp: '01:56',
        startSec: 116,
        turnId: 9,
      },
      {
        id: 'ts-3',
        title: 'Eficiência de chargeback e escala direta',
        detail:
          'Lá fora o pedido de reembolso/chargeback (ex.: PayPal) é mais ágil; por isso manter o foco em VSL, copy e mídia reduz atritos operacionais.',
        timestamp: '04:25',
        startSec: 265,
        turnId: 20,
      },
    ],
    hostAdditions: [
      {
        id: 'ts-h1',
        speakerId: 'host1',
        speakerName: 'André',
        angleLabel: 'Ponte Produtor ↔ Afiliado & Pós-compra',
        contribution:
          'Contextualizou a transição do mercado brasileiro para o global e questionou o que muda no dia a dia quando o player escolhe operar apenas como afiliado ou produtor.',
        quote:
          'Tem essa transformação hoje no mercado global: o cara começa como afiliado, depois vira produtor. O que muda no dia a dia da operação?',
        timestamp: '04:25',
        startSec: 265,
        turnId: 19,
      },
      {
        id: 'ts-h2',
        speakerId: 'host2',
        speakerName: 'Paulo',
        angleLabel: 'Impacto do TikTok Shop & Social Commerce',
        contribution:
          'Trouxe o contraponto das lives e compras nativas no TikTok Shop — levantando se a confiança no checkout dentro do app reduz a tração do tráfego direto tradicional.',
        quote:
          'O TikTok Shop ajudou ou piorou o tráfego direto? Hoje muitas pessoas confiam nas lives e compram direto dentro do aplicativo.',
        timestamp: '40:41',
        startSec: 2441,
        turnId: 156,
      },
    ],
  },
  {
    id: 'branch-vsl-funnel',
    order: 2,
    title: 'Engenharia de VSL, Leads & Métricas do Funil',
    scaleLabel: 'Escala 2 · Conversão & Copywriting',
    danThesis:
      'Receber ofertas já validadas pelos produtores e concentrar o time de copy em novas leads, microleads e otimização cirúrgica de blocos da VSL.',
    keyMetric: 'VSLs ~1h · Microleads & Retenção',
    primaryTimestamp: '06:53',
    primaryStartSec: 413,
    primaryTurnId: 27,
    danSubIdeas: [
      {
        id: 'vf-1',
        title: 'Otimização em cima do que já vende',
        detail:
          'Time de copywriters foca em trocar os primeiros minutos (leads/microleads) e ajustar quedas de retenção em blocos específicos da VSL.',
        timestamp: '06:53',
        startSec: 413,
        turnId: 27,
      },
      {
        id: 'vf-2',
        title: 'Diagnóstico precoce sem queimar caixa',
        detail:
          'A Wave não espera fechar ciclo completo para cortar erro: acompanha CTR, CPC e retenção inicial para identificar exatamente onde está o furo.',
        timestamp: '12:57',
        startSec: 777,
        turnId: 44,
      },
      {
        id: 'vf-3',
        title: 'Cultura local e mecanismos americanos',
        detail:
          'Mesmo com cultura universal de dor, acertar hábitos locais dos EUA (como mecanismos ligados ao consumo cotidiano americano) multiplica a conversão.',
        timestamp: '16:26',
        startSec: 986,
        turnId: 59,
      },
    ],
    hostAdditions: [
      {
        id: 'vf-h1',
        speakerId: 'host2',
        speakerName: 'Paulo',
        angleLabel: 'Ceticismo sobre VSLs de 1 Hora',
        contribution:
          'Trouxe a objeção popular das redes sociais ("quem aguenta assistir 1 hora de VSL?"), abrindo espaço para Dan explicar o papel da consciência de compra e do ritmo narrativo.',
        quote:
          'Eu já vi um Reel de um cara falando: "Quem que vai aguentar ficar uma hora na VSL?" Isso me gerou uma dúvida real.',
        timestamp: '28:38',
        startSec: 1718,
        turnId: 113,
      },
      {
        id: 'vf-h2',
        speakerId: 'host1',
        speakerName: 'André',
        angleLabel: 'Arquitetura VSL vs. Quiz & Ticket Médio',
        contribution:
          'Mapeou a jornada pós-clique comparando VSL direta versus quiz pré-venda e conectou a necessidade de VSL longa à construção de valor em tickets médios mais altos (~US$ 250).',
        quote:
          'O que converte mais: o quiz antes ou cair direto na VSL? E a VSL longa é usada para agregar valor num produto mais caro?',
        timestamp: '26:35',
        startSec: 1595,
        turnId: 104,
      },
    ],
  },
  {
    id: 'branch-ai-creatives',
    order: 3,
    title: 'Criativos 100% IA, Avatares & Saturação',
    scaleLabel: 'Escala 3 · Produção Audiovisual Sintética',
    danThesis:
      'Quase 100% dos anúncios rodam com avatares gerados por IA; trocar apenas o perfil do avatar (etnia, idade, estilo) com a mesma copy desbloqueia novos públicos.',
    keyMetric: '100% IA · 80% variações validadas',
    primaryTimestamp: '18:18',
    primaryStartSec: 1098,
    primaryTurnId: 69,
    danSubIdeas: [
      {
        id: 'ai-1',
        title: 'Mesma copy, múltiplos avatares',
        detail:
          'Testes sistemáticos mantendo cenário e roteiro idênticos enquanto alternam avatares (médico, idoso, asiático, mulher, homem, tatuado) aumentam a identificação.',
        timestamp: '20:52',
        startSec: 1252,
        turnId: 75,
      },
      {
        id: 'ai-2',
        title: 'Regra 80/20 em produção de criativos',
        detail:
          '80% do esforço vai para 10 tipos de variações sobre criativos já validados (hook, formato, avatar) e apenas 20% para ideias inéditas do zero.',
        timestamp: '44:03',
        startSec: 2643,
        turnId: 167,
      },
    ],
    hostAdditions: [
      {
        id: 'ai-h1',
        speakerId: 'host2',
        speakerName: 'Paulo',
        angleLabel: 'Algoritmo de Segmentação por Criativo',
        contribution:
          'Explicou o mecanismo técnico por trás da estratégia do Dan: a atualização da Meta passou a usar o próprio criativo como vetor principal de segmentação de audiência.',
        quote:
          'Teve uma atualização do Facebook que favorece muito isso: hoje o algoritmo segmenta a partir do próprio criativo.',
        timestamp: '21:51',
        startSec: 1311,
        turnId: 82,
      },
      {
        id: 'ai-h2',
        speakerId: 'host1',
        speakerName: 'André',
        angleLabel: 'Senso de Pertencimento & Realismo',
        contribution:
          'Contrastou o mito do mercado ("criativo de IA não converte") com a psicologia do consumidor baseada em pertencimento e identificação visual imediata.',
        quote:
          'A pessoa se identifica pelo senso de pertencimento — mas ainda existe aquele mito de que criativo com IA não converte igual pessoa real.',
        timestamp: '21:38',
        startSec: 1298,
        turnId: 80,
      },
      {
        id: 'ai-h3',
        speakerId: 'host2',
        speakerName: 'Paulo',
        angleLabel: 'Ponte com Formatos de Native Ads',
        contribution:
          'Conectou a estética dos criativos sintéticos de alta conversão aos formatos editoriais/curiosos já consagrados em redes de Native Ads.',
        quote:
          'É muito parecido com o tipo de criativo que sempre funcionou bem para Native Ads.',
        timestamp: '25:18',
        startSec: 1518,
        turnId: 92,
      },
    ],
  },
  {
    id: 'branch-big-niches',
    order: 4,
    title: 'Big Nichos, GLP-1 (Mounjaro) & Branding Global',
    scaleLabel: 'Escala 4 · Mercado, Tendências & Posicionamento',
    danThesis:
      'O avanço de medicamentos reais como Mounjaro e novos formatos (gummies) eleva a régua do consumidor; o marketing vencedor traduz a transformação desejada.',
    keyMetric: 'Mounjaro · Gummies · Marcas Globais',
    primaryTimestamp: '31:36',
    primaryStartSec: 1896,
    primaryTurnId: 124,
    danSubIdeas: [
      {
        id: 'bn-1',
        title: 'Sofisticação do consumo e desejo',
        detail:
          'O público não compra o composto em si, mas o resultado prometido (emagrecer, não sentir fome) — novas formas como gummies reduzem fricção de uso.',
        timestamp: '31:36',
        startSec: 1896,
        turnId: 124,
      },
      {
        id: 'bn-2',
        title: 'Pesquisa de tendências por rede de contatos',
        detail:
          'Além de ferramentas de espionagem, networking direto com produtores e players internacionais antecipa quais ofertas estão escalando.',
        timestamp: '34:51',
        startSec: 2091,
        turnId: 141,
      },
    ],
    hostAdditions: [
      {
        id: 'bn-h1',
        speakerId: 'host1',
        speakerName: 'André',
        angleLabel: 'Eficácia Real vs. Promessa de Oferta',
        contribution:
          'Ponderou que a explosão do Mounjaro também vem do fato de entregar resultado real tangível, elevando a exigência sobre ofertas paralelas.',
        quote:
          'A causa principal da força do Mounjaro é funcionar e entregar resultado real — não é só a oferta, ele realmente resolve.',
        timestamp: '32:42',
        startSec: 1962,
        turnId: 131,
      },
      {
        id: 'bn-h2',
        speakerId: 'host2',
        speakerName: 'Paulo',
        angleLabel: 'Benchmarking EUA (AG1, IM8) vs. Brasil (WePink)',
        contribution:
          'Expandiu a visão de curto prazo de afiliado para construção de marca nos EUA (AG1, IM8 com David Beckham), comparando com o modelo brasileiro apoiado em influenciadores como a WePink.',
        quote:
          'Lá fora tem esse boom de marcas como AG1 e IM8 (do David Beckham), enquanto no Brasil quase sempre precisa de um rosto por trás, como a WePink.',
        timestamp: '36:49',
        startSec: 2209,
        turnId: 144,
      },
    ],
  },
  {
    id: 'branch-andromeda',
    order: 5,
    title: 'Algoritmo Andromeda, Leilão & Meta AI',
    scaleLabel: 'Escala 5 · Engenharia de Mídia Paga',
    danThesis:
      'Métodos rígidos antigos como a "Escala Baiana" perderam espaço; hoje a otimização exige leitura estatística da entrega do Meta e orçamento inteligente para teste.',
    keyMetric: 'Andromeda · Budget por conjunto',
    primaryTimestamp: '46:24',
    primaryStartSec: 2784,
    primaryTurnId: 171,
    danSubIdeas: [
      {
        id: 'an-1',
        title: 'Fim da Escala Baiana & teste com eficiência',
        detail:
          'Testar criativos de forma isolada a US$ 200 cada exige US$ 2.000 para 10 peças; entender a dinâmica de conjunto permite testar mais gastando menos.',
        timestamp: '51:09',
        startSec: 3069,
        turnId: 184,
      },
      {
        id: 'an-2',
        title: 'Sinais de dopamina e retenção nativa',
        detail:
          'A Meta analisa sinais finos de reação do usuário ao conteúdo (modelos abertos e ferramentas de retenção) para decidir quem recebe entrega.',
        timestamp: '48:51',
        startSec: 2931,
        turnId: 177,
      },
    ],
    hostAdditions: [
      {
        id: 'an-h1',
        speakerId: 'host2',
        speakerName: 'Paulo',
        angleLabel: 'Diagnóstico Técnico do Gerenciador no Andromeda',
        contribution:
          'Detalhou o comportamento prático no gerenciador: ao subir 10–20 criativos no Andromeda, a plataforma concentra verba em 1 vencedor, e pausar os que não gastam pode derrubar toda a campanha.',
        quote:
          'No Andromeda você sobe 10 ou 20 criativos, ele escolhe um para gastar tudo e os outros ficam zerados — e se você pausa o que não gastou, corre o risco de matar a campanha inteira.',
        timestamp: '48:12',
        startSec: 2892,
        turnId: 176,
      },
      {
        id: 'an-h2',
        speakerId: 'host2',
        speakerName: 'Paulo',
        angleLabel: 'Futuro da Meta AI em Variações Automáticas',
        contribution:
          'Conectou a nova rede de vídeos sintéticos da Meta AI à possibilidade futura do próprio anunciante subir um único vídeo e a plataforma gerar variações personalizadas por usuário.',
        quote:
          'Com a nova rede da Meta AI gerando vídeos pelo interesse do usuário, penso que logo você sobe um anúncio e eles mesmos criam as variações automaticamente.',
        timestamp: '51:39',
        startSec: 3099,
        turnId: 185,
      },
    ],
  },
  {
    id: 'branch-agents-architecture',
    order: 6,
    title: 'Lovable, Claude Code, Agentes & Back-end Escalável',
    scaleLabel: 'Escala 6 · Tecnologia Interna & Engenharia de IA',
    danThesis:
      'Imersões internas de Lovable e Claude Code transformaram gestores, copies e RH em criadores de ferramentas próprias integradas às APIs do Facebook e RedTrack.',
    keyMetric: 'Gather + APIs + Claude Code',
    primaryTimestamp: '54:44',
    primaryStartSec: 3284,
    primaryTurnId: 193,
    danSubIdeas: [
      {
        id: 'ag-1',
        title: 'Ferramentas internas criadas pelos times',
        detail:
          'Após imersão técnica, cada squad passou a conectar painéis próprios via API do Meta e RedTrack para acelerar análise e rotina diária.',
        timestamp: '54:44',
        startSec: 3284,
        turnId: 193,
      },
      {
        id: 'ag-2',
        title: 'Memória em Graph (Obsidian) e passo atrás na arquitetura',
        detail:
          'Quando percebeu risco de colapso num sistema grande de dados, Dan contratou um arquiteto sênior por duas semanas apenas para desenhar a base antes de codar.',
        timestamp: '01:06:40',
        startSec: 4000,
        turnId: 233,
      },
    ],
    hostAdditions: [
      {
        id: 'ag-h1',
        speakerId: 'host2',
        speakerName: 'Paulo',
        angleLabel: 'Engenharia de Harness, Looping & Knowledge Graph',
        contribution:
          'Elevou o debate técnico explicando por que agentes falham em projetos grandes (esquecimento/alucinação) e como Agent Harness, Looping e Graph resolvem memória e orquestração.',
        quote:
          'O maior problema hoje da IA é que ela esquece e delira em projeto grande. Isso se resolve com arquitetura: engenharia de harness, looping e graph.',
        timestamp: '58:12',
        startSec: 3492,
        turnId: 200,
      },
      {
        id: 'ag-h2',
        speakerId: 'host2',
        speakerName: 'Paulo',
        angleLabel: 'Benchmarking GPT Codex vs. Claude Code',
        contribution:
          'Trouxe comparação prática assinando ambos os planos de R$ 500, destacando a evolução do GPT Codex e os recursos de controle de computador sem consumo extra de cota.',
        quote:
          'Assinei os dois planos de R$ 500 — Claude e GPT Codex — e para o meu uso estão pau a pau, inclusive com o Codex controlando o computador.',
        timestamp: '01:01:29',
        startSec: 3689,
        turnId: 218,
      },
      {
        id: 'ag-h3',
        speakerId: 'host2',
        speakerName: 'Paulo',
        angleLabel: 'Filas & Concorrência no Back-end vs. Vibe Coding',
        contribution:
          'Alertou sobre o abismo entre prototipar tela e aguentar produção: um app de foto com 2.000 usuários simultâneos exige arquitetura de back-end, workers e filas.',
        quote:
          'Se você cria um app que tira foto e 2.000 pessoas usam na mesma hora, precisa de back-end escalável e sistema de filas para não travar.',
        timestamp: '01:04:26',
        startSec: 3866,
        turnId: 228,
      },
      {
        id: 'ag-h4',
        speakerId: 'host1',
        speakerName: 'André',
        angleLabel: 'Contrastes de Uso (Assistente Pessoal vs. Operação)',
        contribution:
          'Contrastou o uso superficial da maioria dos usuários ("usar IA como diário") com o salto produtivo de quem integra voz contínua e contexto real de negócios.',
        quote:
          'A maioria ainda usa só como diário ou pergunta banal, enquanto quem domina a arquitetura entra num nível totalmente diferente.',
        timestamp: '59:41',
        startSec: 3581,
        turnId: 205,
      },
    ],
  },
  {
    id: 'branch-leadership',
    order: 7,
    title: 'Cultura de Performance (Wave 2024 vs. 2026) & Visão',
    scaleLabel: 'Escala 7 · Gestão, Sócio & Próximo Ciclo',
    danThesis:
      'Entre 2024 e 2026 a operação amadureceu da gestão emocional para uma empresa de cash flow e performance rígida, com sociedade sólida ao lado de Lucas Barboni.',
    keyMetric: '70+ pessoas · Cash Flow & Rigor',
    primaryTimestamp: '01:11:58',
    primaryStartSec: 4318,
    primaryTurnId: 249,
    danSubIdeas: [
      {
        id: 'ld-1',
        title: 'Profissionalização e tolerância zero à acomodação',
        detail:
          'Depois de encolher de 70 para 30 e reconstruir a equipe, Dan eliminou protecionismo por amizade e instituiu clareza de entrega e valorização mútua.',
        timestamp: '01:11:58',
        startSec: 4318,
        turnId: 249,
      },
      {
        id: 'ld-2',
        title: 'Liderança pelo exemplo técnico & parceria internacional',
        detail:
          'Como fundador, estuda LLMs, workers e agentes diariamente para puxar o nível do time e projeta expansão com apps e ofertas globais na Cakto.',
        timestamp: '01:13:39',
        startSec: 4419,
        turnId: 251,
      },
    ],
    hostAdditions: [
      {
        id: 'ld-h1',
        speakerId: 'host1',
        speakerName: 'André',
        angleLabel: 'Evolução Pessoal & Linha do Tempo 2024–2026',
        contribution:
          'Conduziu o arco reflexivo comparando o Dan de 2024 com o de 2026, conectando o passado de ansiedade ao amadurecimento empresarial na Wave.',
        quote:
          'A última conversa foi em 2024 — o que mudou do Dan daquela época para o empresário de 2026 à frente da Wave?',
        timestamp: '01:11:50',
        startSec: 4310,
        turnId: 248,
      },
      {
        id: 'ld-h2',
        speakerId: 'host2',
        speakerName: 'Paulo',
        angleLabel: 'Democratização via APIs de Vídeo Acessíveis',
        contribution:
          'Somou ao apelo final do Dan sobre começar no digital lembrando que hoje existem APIs baratas para gerar vídeos realistas e validar ideias com custo baixo.',
        quote:
          'Quem acha caro é porque procura no lugar errado — hoje há APIs baratinhas que você conecta e já solta vídeo realista.',
        timestamp: '01:16:14',
        startSec: 4574,
        turnId: 263,
      },
    ],
  },
];

export const INTERVIEWERS_EXPERTISE: InterviewerExpertiseProfile[] = [
  {
    speakerId: 'host1',
    name: 'André',
    role: 'Apresentador Principal · CaktoCast',
    headline: 'Estratégia de Negócios, Construção de Oferta & Liderança',
    overview:
      'Conduz a espinha dorsal editorial da entrevista com visão de empresário: conecta táticas de tráfego direto à longevidade do negócio, psicologia de compra, estrutura organizacional e expansão global.',
    pillars: [
      {
        id: 'andre-biz-model',
        title: 'Modelos de Operação (Afiliado vs. Produtor) & Pós-compra',
        summary:
          'Compreensão prática das engrenagens que diferenciam quem apenas compra mídia de quem sustenta marca, atendimento, chargeback e LTV no mercado global.',
        keyIndicators: ['Estratégia Global', 'Chargeback & Risco', 'Estrutura Financeira'],
        evidences: [
          {
            timestamp: '04:25',
            startSec: 265,
            turnId: 19,
            quote:
              'Sobre essa transformação hoje no mercado global: o cara começa como afiliado, depois vira produtor. O que muda no dia a dia da operação?',
            context: 'Mapeia o trade-off operacional entre margem de produtor e agilidade de afiliado.',
          },
          {
            timestamp: '42:05',
            startSec: 2525,
            turnId: 162,
            quote:
              'Faturando de 150 a 300 mil por dia, o investimento e a estrutura precisam ser muito robustos. Como você mantém essa estrutura saudável e adaptável?',
            context: 'Direciona a conversa do faturamento bruto para sustentabilidade de operação.',
          },
        ],
      },
      {
        id: 'andre-funnel-psychology',
        title: 'Arquitetura de Funil, Ticket Médio & Senso de Pertencimento',
        summary:
          'Domina a leitura do funil de resposta direta (criativo → quiz/VSL → checkout) e identifica fatores humanos por trás da conversão com avatares de IA.',
        keyIndicators: ['Funil de Conversão', 'Ticket Médio', 'Psicologia do Consumidor'],
        evidences: [
          {
            timestamp: '21:38',
            startSec: 1298,
            turnId: 80,
            quote: 'Senso de pertencimento, né?',
            context: 'Sintetiza por que variar perfis de avatares gera confiança imediata.',
          },
          {
            timestamp: '26:35',
            startSec: 1595,
            turnId: 104,
            quote:
              'O que converte mais: o quiz ou cair direto na VSL? A VSL é usada para agregar valor em um produto mais caro?',
            context: 'Explora relação entre profundidade de consciência, formato e ticket.',
          },
        ],
      },
      {
        id: 'andre-market-reading',
        title: 'Leitura de Sofisticação de Mercado & Produto Real',
        summary:
          'Analisa como a chegada de soluções de alta eficácia (como GLP-1/Mounjaro) muda a régua do consumidor e desafia ofertas antigas.',
        keyIndicators: ['Sofisticação de Mercado', 'Tendências de Consumo'],
        evidences: [
          {
            timestamp: '31:29',
            startSec: 1889,
            turnId: 123,
            quote:
              'Você acha que a vinda do Mounjaro e desses medicamentos pode estar sofisticando o mercado de alguma forma?',
            context: 'Provoca análise sobre eficácia versus promessa de marketing.',
          },
          {
            timestamp: '32:42',
            startSec: 1962,
            turnId: 131,
            quote:
              'A causa principal é ele funcionar e eliminar peso realmente.',
            context: 'Destaca a importância da entrega real do produto na retenção do mercado.',
          },
        ],
      },
      {
        id: 'andre-editorial-arc',
        title: 'Condução Editorial, Gestão & Evolução 2024–2026',
        summary:
          'Conecta a história pessoal de Dan (da ansiedade inicial à gestão de 70+ colaboradores) com perguntas que extraem lições aplicáveis de liderança.',
        keyIndicators: ['Gestão de Pessoas', 'Arco Narrativo', 'Ecossistema Cakto'],
        evidences: [
          {
            timestamp: '01:11:50',
            startSec: 4310,
            turnId: 248,
            quote: 'O que mudou do Dan de 2024 para 2026?',
            context: 'Extrai a virada cultural da Wave rumo à gestão de alta performance.',
          },
        ],
      },
    ],
  },
  {
    speakerId: 'host2',
    name: 'Paulo',
    role: 'Co-apresentador · Etec (Tech & IA)',
    headline: 'Tráfego Algorítmico (Meta Ads), Engenharia de Agentes & Arquitetura Escalável',
    overview:
      'Atua como contraponto técnico de alta profundidade da Etec: traduz mecânicas internas do algoritmo Andromeda, antecipa automação na Meta AI, domina conceitos modernos de Agent Harness e Knowledge Graph e diferencia prototipagem de back-end pronto para escala.',
    pillars: [
      {
        id: 'paulo-meta-andromeda',
        title: 'Engenharia de Leilão no Meta Ads, Andromeda & Meta AI',
        summary:
          'Demonstra experiência prática no gerenciador de anúncios moderno: segmentação guiada pelo criativo, concentração de verba no Andromeda e visão futura da geração automática de anúncios pela Meta AI.',
        keyIndicators: ['Algoritmo Andromeda', 'Creative Targeting', 'Meta AI'],
        evidences: [
          {
            timestamp: '21:51',
            startSec: 1311,
            turnId: 82,
            quote:
              'Teve uma atualização do Facebook que favorece muito isso: hoje ele segmenta a partir do criativo.',
            context: 'Explica a base técnica da estratégia multi-avatar de Dan.',
          },
          {
            timestamp: '48:12',
            startSec: 2892,
            turnId: 176,
            quote:
              'Olhando o gerenciador hoje, você joga no Andromeda 10 ou 20 criativos, ele escolhe um para gastar tudo — e se você tira o criativo que não está gastando, pode matar a campanha inteira.',
            context: 'Identifica nuance crítica do novo algoritmo de entrega da Meta.',
          },
          {
            timestamp: '51:39',
            startSec: 3099,
            turnId: 185,
            quote:
              'A Meta lançou a Meta AI que cria vídeos com base no interesse; penso na possibilidade de você subir um anúncio e eles mesmos criarem variações do seu vídeo.',
            context: 'Antecipa convergência entre IA generativa e entrega dinâmica de anúncios.',
          },
        ],
      },
      {
        id: 'paulo-agent-engineering',
        title: 'Engenharia de Agentes: Harness, Looping & Knowledge Graph',
        summary:
          'Aborda com precisão técnica as causas de degradação de LLMs em projetos longos (perda de contexto e alucinação) e apresenta padrões avançados de orquestração e memória.',
        keyIndicators: ['Agent Harness', 'Engenharia de Looping', 'Knowledge Graph'],
        evidences: [
          {
            timestamp: '58:12',
            startSec: 3492,
            turnId: 200,
            quote:
              'Engenharia de harness é top; falaram em engenharia de looping para o agente trabalhar de forma mais inteligente e agora tem engenharia de graph.',
            context: 'Nomeia e conecta os três pilares de engenharia de agentes modernos.',
          },
          {
            timestamp: '59:06',
            startSec: 3546,
            turnId: 203,
            quote:
              'O maior problema hoje ao usar IA é que ela esquece e delira em projetos grandes — isso acontece por causa da engenharia e da arquitetura.',
            context: 'Diagnostica o limite do prompting simples sem estrutura de memória.',
          },
        ],
      },
      {
        id: 'paulo-codex-claude',
        title: 'Domínio Prático de GPT Codex, Claude Code & APIs de Mídia',
        summary:
          'Compara lado a lado planos pagos de Claude Code e GPT Codex no dia a dia de desenvolvimento, controle de computador e integração de APIs acessíveis para vídeo.',
        keyIndicators: ['Claude Code vs. Codex', 'Computer Use', 'APIs Generativas'],
        evidences: [
          {
            timestamp: '01:01:29',
            startSec: 3689,
            turnId: 218,
            quote:
              'Assinei o plano de R$ 500 do Claude e o de R$ 500 do GPT Codex — para o meu uso está pau a pau.',
            context: 'Avalia ferramentas de codificação agêntica com critério empírico.',
          },
          {
            timestamp: '01:02:05',
            startSec: 3725,
            turnId: 220,
            quote:
              'Você pode usar para controlar seu computador, mandar e-mail, ler arquivo sem gastar da cota principal.',
            context: 'Destaca recursos de automação local no ecossistema Codex.',
          },
          {
            timestamp: '01:16:14',
            startSec: 4574,
            turnId: 263,
            quote:
              'Tem as APIs aí baratinhas que você conecta e já solta o vídeo realista.',
            context: 'Orienta sobre redução de custo na integração de modelos de vídeo.',
          },
        ],
      },
      {
        id: 'paulo-backend-scale',
        title: 'Arquitetura de Back-end, Concorrência & Sistemas de Filas',
        summary:
          'Diferencia interfaces prototipadas ("vibe coding") de sistemas resilientes em produção, explicando enfileiramento para picos de milhares de usuários simultâneos.',
        keyIndicators: ['Back-end Escalável', 'Filas & Concorrência', 'Educação Técnica'],
        evidences: [
          {
            timestamp: '01:04:26',
            startSec: 3866,
            turnId: 228,
            quote:
              'Se você cria um aplicativo de foto e tiver 2.000 usuários usando ao mesmo tempo, precisa de um back-end escalável e tem que ter uma fila.',
            context: 'Mostra domínio pedagógico e técnico sobre gargalos reais de produção.',
          },
        ],
      },
      {
        id: 'paulo-global-branding',
        title: 'Branding Internacional, Social Commerce & Benchmarking',
        summary:
          'Conecta o universo de tráfego direto com referências de marcas D2C americanas (AG1, IM8) versus influenciadores brasileiros (WePink) e tendências do TikTok Shop.',
        keyIndicators: ['AG1 & IM8', 'WePink', 'TikTok Shop'],
        evidences: [
          {
            timestamp: '36:49',
            startSec: 2209,
            turnId: 144,
            quote:
              'Lá fora existem marcas como a AG1 e a IM8 (do David Beckham), enquanto no Brasil quase sempre precisa de um influenciador, como a WePink.',
            context: 'Enriquece a análise sobre construção de marca além da afiliação.',
          },
        ],
      },
    ],
  },
];

export const DAN_EXPERTISE: ExpertisePillar[] = [
  {
    id: 'dan-media-buying',
    title: 'Compra de Mídia em Larga Escala & Operação Multicanal',
    summary:
      'Capacidade comprovada de escalar de US$ 100K a US$ 300K/dia (acima de R$ 1,5 milhão/dia) operando mais de 20 gestores de tráfego em Facebook, YouTube, TikTok e Taboola.',
    keyIndicators: ['US$ 100K–300K/dia', '20+ Gestores', 'Meta · YouTube · TikTok · Taboola'],
    evidences: [
      {
        timestamp: '00:00',
        startSec: 0,
        turnId: 1,
        quote:
          'A gente chegou a bater 300.000 dólares/dia, com mais de R$ 1,5 milhão de reais no dia.',
        context: 'Pico diário de faturamento alcançado na operação internacional.',
      },
      {
        timestamp: '01:24',
        startSec: 84,
        turnId: 7,
        quote:
          'Hoje temos a equipe de tráfego com mais de 20 pessoas, só gestores de tráfego. Rodamos Facebook, YouTube, TikTok, Native e Taboola.',
        context: 'Distribuição multicanal com foco em afiliação de alto volume.',
      },
    ],
  },
  {
    id: 'dan-vsl-copy',
    title: 'Otimização Cirúrgica de VSLs, Leads & Métricas de Funil',
    summary:
      'Domínio do processo de otimização contínua em ofertas validadas: atua na criação de novas leads, microleads e leitura de CTR, CPC, retenção de vídeo e checkout antes de desperdiçar verba.',
    keyIndicators: ['Leads & Microleads', 'Leitura de Retenção', 'Corte Precoce de Furos'],
    evidences: [
      {
        timestamp: '06:53',
        startSec: 413,
        turnId: 27,
        quote:
          'O foco dos nossos copies para VSL é otimizar aquilo que já está validado: criar novas leads, criar microleads e fazer otimizações de bloco de VSL.',
        context: 'Método de melhoria incremental com risco reduzido.',
      },
      {
        timestamp: '14:45',
        startSec: 885,
        turnId: 48,
        quote:
          'A gente não espera chegar lá no fundo do funil para agir quando vê um furo logo na entrada.',
        context: 'Disciplina analítica nas métricas dianteiras (CTR/CPC/retenção inicial).',
      },
    ],
  },
  {
    id: 'dan-ai-creatives',
    title: 'Escala de Criativos 100% IA & Matriz de Variações (80/20)',
    summary:
      'Pioneirismo operacional na substituição de gravações tradicionais por avatares de IA hipersegmentados e sistema disciplinado de 10 tipos de variações sobre vencedores.',
    keyIndicators: ['100% Avatares IA', '80% Variações / 20% Novos', '10 Formatos de Teste'],
    evidences: [
      {
        timestamp: '20:52',
        startSec: 1252,
        turnId: 75,
        quote:
          'Mesmo cenário, mesma copy, mesmo ângulo — só mudando o avatar (negro, magro, gordo, asiático, médico, mulher, homem).',
        context: 'Desbloqueio de diferentes bolsões de audiência via identidade visual.',
      },
      {
        timestamp: '44:03',
        startSec: 2643,
        turnId: 167,
        quote:
          'Hoje 80% da produção da Wave é variação do que já está validado; temos cerca de 10 tipos de variações (avatar, copy de hook, formato do hook).',
        context: 'Eleva a taxa de acerto de ~20% para ~80% nos lotes testados.',
      },
    ],
  },
  {
    id: 'dan-market-culture',
    title: 'Leitura Cultural Internacional & Subnichos de Nutra',
    summary:
      'Entendimento profundo do consumidor americano (dores crônicas, ticket médio ~US$ 250, hábitos locais e adaptação de mecanismos) sem projetar vieses brasileiros sobre a oferta.',
    keyIndicators: ['Mercado EUA', 'Ticket ~US$ 250', 'Cultura & Mecanismos'],
    evidences: [
      {
        timestamp: '16:26',
        startSec: 986,
        turnId: 59,
        quote:
          'Precisa entender a cultura lá fora, porque se você não entender o contexto local daquele produto ou hábito, a oferta não vinga.',
        context: 'Importância da adequação cultural na construção do mecanismo único.',
      },
      {
        timestamp: '29:19',
        startSec: 1759,
        turnId: 118,
        quote:
          'Você não tem que pensar da forma que você vê o mundo, tem que pensar da forma que o cliente vê.',
        context: 'Empatia estratégica voltada ao público final de VSLs longas.',
      },
    ],
  },
  {
    id: 'dan-ai-adoption',
    title: 'Transformação Interna por IA, Agentes & Critério Arquitetural',
    summary:
      'Acelera toda a empresa (gestores, copies, RH) com imersões em Lovable e Claude Code, mas tem maturidade executiva para frear e contratar arquitetos seniores antes que sistemas quebrem na escala.',
    keyIndicators: ['Imersões Lovable/Claude', 'Integrações API Meta/RedTrack', 'Governança Técnica'],
    evidences: [
      {
        timestamp: '54:44',
        startSec: 3284,
        turnId: 193,
        quote:
          'Trouxe o mentor para uma imersão com líderes e heads; logo depois cada mesa no Gather já estava com ferramenta própria conectada na API do Facebook e RedTrack.',
        context: 'Cultura de autonomia técnica em toda a organização.',
      },
      {
        timestamp: '01:06:40',
        startSec: 4000,
        turnId: 233,
        quote:
          'Dei dois passos para trás e contratei um arquiteto sênior; os devs ficaram duas semanas só desenhando a arquitetura antes de programar.',
        context: 'Visão de longo prazo para evitar retrabalho em escala.',
      },
    ],
  },
  {
    id: 'dan-leadership',
    title: 'Liderança de Performance (70+ Pessoas) & Mentalidade Cash Flow',
    summary:
      'Amadurecimento visível entre 2024 e 2026: superou a gestão baseada em amizade/dó, estruturou cultura de meritocracia com Lucas Barboni e mantém postura de aprendiz constante.',
    keyIndicators: ['70+ Colaboradores', 'Sociedade Lucas Barboni', 'Cultura de Performance'],
    evidences: [
      {
        timestamp: '01:11:58',
        startSec: 4318,
        turnId: 249,
        quote:
          'Hoje somos uma empresa de cash flow e performance. Independente de amizade, o lado profissional exige gerar resultado e pronto.',
        context: 'Virada de chave na maturidade de gestão entre 2024 e 2026.',
      },
      {
        timestamp: '01:13:39',
        startSec: 4419,
        turnId: 251,
        quote:
          'Gosto muito de me atualizar e aprender sobre IA, LLMs e workers para continuar evoluindo mesmo liderando 70 pessoas.',
        context: 'Liderança pelo exemplo na atualização tecnológica.',
      },
    ],
  },
];

export const EPISODE_GLOSSARY: GlossaryEntry[] = [
  {
    term: 'Tráfego Direto',
    category: 'Tráfego Pago & Meta Ads',
    definition:
      'Estratégia em que anúncios pagos levam o usuário diretamente para uma página de vendas, VSL ou quiz com foco em conversão imediata, sem depender de audiência orgânica prévia.',
    episodeContext:
      'Modelo central da operação Wave, escalado entre US$ 100K e US$ 300K por dia principalmente no mercado americano.',
    timestamps: [
      { label: '00:54', startSec: 54, turnId: 4 },
      { label: '40:41', startSec: 2441, turnId: 156 },
    ],
  },
  {
    term: 'CPA (Custo por Aquisição)',
    category: 'Tráfego Pago & Meta Ads',
    definition:
      'Modelo de comissionamento ou métrica que define o valor pago por venda confirmada de um produto ou cliente adquirido.',
    episodeContext:
      'Base do acordo de Dan como afiliado nos EUA com produtores de suplementos e nutracêuticos.',
    timestamps: [{ label: '01:56', startSec: 116, turnId: 9 }],
  },
  {
    term: 'Algoritmo Andromeda (Meta Ads)',
    category: 'Tráfego Pago & Meta Ads',
    definition:
      'Motor de entrega e recuperação de anúncios da Meta que avalia grandes lotes de criativos e concentra orçamento rapidamente nos anúncios com maior probabilidade de engajamento e conversão.',
    episodeContext:
      'Paulo detalhou como pausar criativos sem gasto pode desestabilizar a campanha inteira e Dan explicou o papel de sinais de reação/dopamina.',
    timestamps: [
      { label: '48:12', startSec: 2892, turnId: 176 },
      { label: '48:51', startSec: 2931, turnId: 177 },
    ],
  },
  {
    term: 'Segmentação pelo Criativo',
    category: 'Tráfego Pago & Meta Ads',
    definition:
      'Dinâmica moderna das plataformas de anúncio em que elementos visuais, roteiro, gancho e perfil do apresentador/avatar determinam o público que receberá a entrega.',
    episodeContext:
      'Apontada por Paulo como a explicação técnica para o sucesso dos testes de múltiplos avatares de IA da Wave.',
    timestamps: [{ label: '21:51', startSec: 1311, turnId: 82 }],
  },
  {
    term: 'Escala Baiana',
    category: 'Tráfego Pago & Meta Ads',
    definition:
      'Técnica popular de duplicação agressiva de conjuntos/campanhas no Meta Ads usada no mercado brasileiro para forçar distribuição de orçamento.',
    episodeContext:
      'Dan e Paulo comentam que a tática perdeu eficácia após as atualizações recentes de entrega da Meta.',
    timestamps: [{ label: '46:24', startSec: 2784, turnId: 171 }],
  },
  {
    term: 'Native Ads & Taboola',
    category: 'Tráfego Pago & Meta Ads',
    definition:
      'Anúncios integrados ao fluxo editorial de grandes portais de notícias, com aparência semelhante a matérias recomendadas.',
    episodeContext:
      'Uma das fontes de tráfego da Wave ao lado de Meta, YouTube e TikTok; Paulo relacionou seu estilo visual aos criativos sintéticos de alto CTR.',
    timestamps: [
      { label: '01:24', startSec: 84, turnId: 7 },
      { label: '25:18', startSec: 1518, turnId: 92 },
    ],
  },
  {
    term: 'RedTrack',
    category: 'Tráfego Pago & Meta Ads',
    definition:
      'Plataforma de rastreamento e atribuição de tráfego pago que consolida custos de anúncios, cliques, eventos e conversões entre redes e checkouts.',
    episodeContext:
      'Integrado diretamente via API às ferramentas internas criadas pelos gestores da Wave com Lovable.',
    timestamps: [{ label: '54:44', startSec: 3284, turnId: 193 }],
  },
  {
    term: 'CTR & CPC',
    category: 'Tráfego Pago & Meta Ads',
    definition:
      'CTR (Click-Through Rate) mede a taxa de cliques sobre impressões; CPC (Cost Per Click) mede o custo médio de cada clique no anúncio.',
    episodeContext:
      'Principais indicadores dianteiros monitorados pela Wave para detectar falhas no topo do funil sem esperar o prejuízo fechar.',
    timestamps: [{ label: '12:57', startSec: 777, turnId: 44 }],
  },
  {
    term: 'VSL (Video Sales Letter)',
    category: 'VSL, Copy & Funis',
    definition:
      'Carta de vendas em formato de vídeo estruturada para prender atenção, construir mecanismo único, quebrar objeções e conduzir ao checkout.',
    episodeContext:
      'Pilar de conversão dos suplementos nos EUA, com durações que frequentemente chegam a ~1 hora para construir valor em tickets médios (~US$ 250).',
    timestamps: [
      { label: '06:53', startSec: 413, turnId: 27 },
      { label: '26:05', startSec: 1565, turnId: 99 },
    ],
  },
  {
    term: 'Lead & Microlead',
    category: 'VSL, Copy & Funis',
    definition:
      'Lead é o bloco inicial de abertura da VSL (primeiros minutos decisivos de retenção); microlead é a variação granular dos primeiros segundos/gancho inicial.',
    episodeContext:
      'Principal alavanca trabalhada pelo time de copywriters da Wave para aumentar a conversão de ofertas já validadas.',
    timestamps: [{ label: '06:53', startSec: 413, turnId: 27 }],
  },
  {
    term: 'Copy / Copywriter',
    category: 'VSL, Copy & Funis',
    definition:
      'Escrita persuasiva voltada à conversão (copy) e o profissional especializado em estruturar anúncios, ganchos e VSLs (copywriter).',
    episodeContext:
      'Na Wave, copywriters dedicam a maior parte do tempo à otimização de blocos, hooks e variações validadas.',
    timestamps: [
      { label: '00:38', startSec: 38, turnId: 3 },
      { label: '06:53', startSec: 413, turnId: 27 },
    ],
  },
  {
    term: 'Hook (Gancho)',
    category: 'VSL, Copy & Funis',
    definition:
      'Os primeiros 3 segundos visuais e verbais de um anúncio ou vídeo responsáveis por interromper a rolagem do feed e reter atenção.',
    episodeContext:
      'Um dos 10 eixos da matriz de variações da Wave (alterando copy de hook e formato de hook sobre anúncios vencedores).',
    timestamps: [{ label: '44:03', startSec: 2643, turnId: 167 }],
  },
  {
    term: 'Advertorial & Quiz',
    category: 'VSL, Copy & Funis',
    definition:
      'Páginas intermediárias antes da oferta: advertorial usa formato de artigo jornalístico; quiz faz perguntas interativas para aquecer o usuário.',
    episodeContext:
      'Comparados por André e Dan como etapas alternativas ou complementares à VSL direta dependendo do nível de consciência.',
    timestamps: [{ label: '26:35', startSec: 1595, turnId: 105 }],
  },
  {
    term: 'Mecanismo Único',
    category: 'VSL, Copy & Funis',
    definition:
      'Explicação diferenciada da causa raiz do problema e de como o produto/solução atua de maneira singular para resolvê-lo.',
    episodeContext:
      'Dan destacou que mecanismos conectados a costumes e referências culturais reais do público americano convertem muito mais.',
    timestamps: [{ label: '16:26', startSec: 986, turnId: 59 }],
  },
  {
    term: 'Avatares com IA',
    category: 'IA, Agentes & Arquitetura',
    definition:
      'Apresentadores humanos sintéticos gerados por inteligência artificial com sincronização labial, voz e expressões realistas para criativos e vídeos.',
    episodeContext:
      'Responsáveis por praticamente 100% da produção audiovisual de anúncios da Wave, permitindo testar múltiplos perfis demográficos rapidamente.',
    timestamps: [
      { label: '00:18', startSec: 18, turnId: 3 },
      { label: '18:18', startSec: 1098, turnId: 69 },
    ],
  },
  {
    term: 'Lovable',
    category: 'IA, Agentes & Arquitetura',
    definition:
      'Plataforma de criação rápida de aplicações web e painéis funcionais por linguagem natural com inteligência artificial.',
    episodeContext:
      'Utilizada em imersão interna na Wave para capacitar gestores de tráfego, copies e RH a criarem suas próprias ferramentas integradas via API.',
    timestamps: [{ label: '54:44', startSec: 3284, turnId: 193 }],
  },
  {
    term: 'Claude Code & GPT Codex',
    category: 'IA, Agentes & Arquitetura',
    definition:
      'Agentes autônomos de engenharia de software via terminal/ambiente de código (Anthropic e OpenAI) capazes de ler repositórios, editar arquivos e executar tarefas.',
    episodeContext:
      'Paulo comparou os dois planos de assinatura de R$ 500 e destacou o uso de controle de computador; Dan usa Claude Code e estuda imersões de agentes.',
    timestamps: [
      { label: '53:48', startSec: 3228, turnId: 190 },
      { label: '01:01:29', startSec: 3689, turnId: 218 },
    ],
  },
  {
    term: 'Agent Harness & Engenharia de Looping',
    category: 'IA, Agentes & Arquitetura',
    definition:
      'Camada de infraestrutura, ferramentas, validação e ciclos iterativos (loops) ao redor do modelo de linguagem para garantir execução confiável e contínua.',
    episodeContext:
      'Introduzidos por Paulo para explicar como evitar falhas e alucinações quando agentes operam em projetos complexos.',
    timestamps: [
      { label: '58:12', startSec: 3492, turnId: 200 },
      { label: '59:06', startSec: 3546, turnId: 203 },
    ],
  },
  {
    term: 'Knowledge Graph & Obsidian',
    category: 'IA, Agentes & Arquitetura',
    definition:
      'Estrutura de memória baseada em grafos de entidades e relações conectadas — conceito ilustrado visualmente pelo Obsidian — para preservar contexto entre sessões de IA.',
    episodeContext:
      'Debatido por Paulo e Dan como evolução necessária para agentes lembrarem do projeto sem perder coerência.',
    timestamps: [
      { label: '58:12', startSec: 3492, turnId: 200 },
      { label: '58:35', startSec: 3515, turnId: 201 },
    ],
  },
  {
    term: 'Vibe Coding vs. Arquitetura & Filas (Workers)',
    category: 'IA, Agentes & Arquitetura',
    definition:
      'Contraste entre criar protótipos guiados apenas por prompts intuitivos e projetar back-end resiliente com workers, filas de processamento e controle de concorrência.',
    episodeContext:
      'Paulo exemplificou com 2.000 usuários enviando fotos ao mesmo tempo; Dan relatou ter pausado o código por duas semanas para desenhar a arquitetura com um sênior.',
    timestamps: [
      { label: '01:04:26', startSec: 3866, turnId: 228 },
      { label: '01:06:40', startSec: 4000, turnId: 233 },
    ],
  },
  {
    term: 'Meta AI (Rede & Geração de Vídeo)',
    category: 'IA, Agentes & Arquitetura',
    definition:
      'Ecossistema de inteligência artificial da Meta voltado à geração de vídeos, conteúdos personalizados e futuros formatos dinâmicos de anúncios.',
    episodeContext:
      'Citado por Paulo como tendência disruptiva em que plataformas podem gerar variações visuais de um anúncio sob medida.',
    timestamps: [{ label: '51:39', startSec: 3099, turnId: 185 }],
  },
  {
    term: 'Nutra (Nutracêuticos) & Gummies',
    category: 'Nutracêuticos & Negócios',
    definition:
      'Segmento de suplementos alimentares (cápsulas, pós ou gomas mastigáveis/gummies) voltado a dores amplas de saúde, bem-estar e longevidade.',
    episodeContext:
      'Principal vertical da Wave nos Estados Unidos, aproveitando formatos convenientes como gummies que facilitam a adesão diária.',
    timestamps: [
      { label: '01:56', startSec: 116, turnId: 9 },
      { label: '31:36', startSec: 1896, turnId: 124 },
    ],
  },
  {
    term: 'Mounjaro (GLP-1)',
    category: 'Nutracêuticos & Negócios',
    definition:
      'Medicamento à base de tirzepatida que revolucionou o mercado global de emagrecimento e controle metabólico pela alta eficácia clínica.',
    episodeContext:
      'Analisado por André, Dan e Paulo como catalisador que sofisticou o público de emagrecimento e redefiniu desejos do mercado.',
    timestamps: [{ label: '31:29', startSec: 1889, turnId: 123 }],
  },
  {
    term: 'AG1, IM8 & WePink',
    category: 'Nutracêuticos & Negócios',
    definition:
      'Exemplos de marcas de consumo citadas como benchmarking: AG1 e IM8 (suplementos globais nos EUA) e WePink (marca brasileira impulsionada por influenciadora).',
    episodeContext:
      'Trazidos por Paulo para comparar a construção de marca institucional americana com o modelo de influência brasileiro.',
    timestamps: [{ label: '36:49', startSec: 2209, turnId: 144 }],
  },
  {
    term: 'Chargeback',
    category: 'Nutracêuticos & Negócios',
    definition:
      'Contestação e estorno de compra no cartão ou carteira digital (como PayPal) solicitada pelo cliente após a transação.',
    episodeContext:
      'Apontado por Dan como um dos principais riscos que tornam a operação enxuta de afiliado mais leve do que assumir todo o pós-compra nos EUA.',
    timestamps: [{ label: '04:25', startSec: 265, turnId: 20 }],
  },
  {
    term: 'Empresa de Cash Flow & Performance',
    category: 'Nutracêuticos & Negócios',
    definition:
      'Modelo de gestão focado em geração líquida de caixa, metas objetivas e meritocracia, sem manter vínculos improdutivos por informalidade.',
    episodeContext:
      'Conceito que resume a evolução da liderança de Dan à frente da Wave entre 2024 e 2026.',
    timestamps: [{ label: '01:11:58', startSec: 4318, turnId: 249 }],
  },
];
