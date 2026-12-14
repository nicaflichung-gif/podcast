export type SpeakerId = 'dan' | 'host1' | 'host2';

export interface SpeakerProfile {
  id: SpeakerId;
  name: string;
  role: string;
  description: string;
  colorHex: string;
}

export interface AsrCorrection {
  from: string;
  to: string;
  reason: string;
  category: string;
}

export interface TranscriptTurn {
  id: number;
  startSec: number;
  timestamp: string;
  speakerId: SpeakerId;
  section: string;
  startLine: number;
  endLine: number;
  originalText: string;
  correctedText: string;
  corrections: AsrCorrection[];
}

export const VIDEO_METADATA = {
  youtubeId: '9K1pHI-r0Ds',
  youtubeUrl: 'https://www.youtube.com/watch?v=9K1pHI-r0Ds',
  title: '“Eu escalo mais de $100K/dia com Tráfego Direto na Gringa” - Dan | CaktoCast #23',
  channel: 'Cakto Podcast (@caktocast)',
  durationLabel: '01:16:55',
  durationSeconds: 4615,
};

export const DEFAULT_SPEAKERS: Record<SpeakerId, SpeakerProfile> = {
  dan: {
    id: 'dan',
    name: 'Dan (@odanvs)',
    role: 'Entrevistado · Fundador da Wave',
    description: 'Empreendedor de tráfego direto e nutracêuticos nos EUA (operação de 70+ pessoas com o sócio Lucas Barboni).',
    colorHex: '#059669',
  },
  host1: {
    id: 'host1',
    name: 'André',
    role: 'Apresentador · CaktoCast',
    description: 'Conduz a entrevista, estratégia de negócios, funis, gestão de equipe e construção de marca. Citado nominalmente por Dan em 38:16.',
    colorHex: '#2563EB',
  },
  host2: {
    id: 'host2',
    name: 'Paulo',
    role: 'Co-apresentador · Etec (Tech & IA)',
    description: 'Paulo (Etec), co-apresentador com foco em tráfego pago, algoritmo Andromeda, Meta AI, agentes de IA, Codex/Claude Code e back-end escalável.',
    colorHex: '#D97706',
  },
};

export const DIARIZED_TRANSCRIPT: TranscriptTurn[] = [
  {
    "id": 1,
    "startSec": 0,
    "timestamp": "00:00",
    "speakerId": "dan",
    "section": "Abertura (Cold Open)",
    "startLine": 1,
    "endLine": 2,
    "originalText": "200.000 a gente chegou a bater 300.000 de com mais de R$ 15 milhão deais no dia. No início eu comecei com infopruto, testei dropshipping, não deu certo. Meu primeiro produto foi de ansiedade, porque eu sou um cara ansioso. Aí eu naquela época liso, quebrado.",
    "correctedText": "200.000 a gente chegou a bater 300.000 dólares/dia, com mais de R$ 1,5 milhão de reais no dia. No início eu comecei com infoproduto, testei dropshipping, não deu certo. Meu primeiro produto foi de ansiedade, porque eu sou um cara ansioso. Aí eu naquela época liso, quebrado.",
    "corrections": [
      {
        "from": "infopruto",
        "to": "infoproduto",
        "reason": "Erro recorrente de ASR para \"infoproduto\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "R$ 15 milhão deais",
        "to": "R$ 1,5 milhão de reais",
        "reason": "Omissão de vírgula (\"1,5 milhão\") e erro de ASR em \"reais\"",
        "category": "Valores & Português"
      },
      {
        "from": "300.000 de com",
        "to": "300.000 dólares/dia, com",
        "reason": "Omissão da unidade monetária no cold open",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 2,
    "startSec": 14,
    "timestamp": "00:14",
    "speakerId": "host1",
    "section": "Abertura (Cold Open)",
    "startLine": 3,
    "endLine": 3,
    "originalText": "Criativo de pessoa real ou criativo de inteligência artificial?",
    "correctedText": "Criativo de pessoa real ou criativo de inteligência artificial?",
    "corrections": []
  },
  {
    "id": 3,
    "startSec": 18,
    "timestamp": "00:18",
    "speakerId": "dan",
    "section": "Abertura (Cold Open)",
    "startLine": 4,
    "endLine": 8,
    "originalText": "Cara, hoje a gente praticamente produz 100% tudo coná, avatares 100%. Eu tenho resultado gerando 100% coná, então eu sou a prova viva disso. Ela quer não sentir fome, ela quer perder peso, é isso que ela quer, isso que a gente vem. Então eu vejo, cara, não é que o agente vai ocupar o lugar do editor, de um cópia ou de um gestor, mas que um cara que manja de agente vai ocupar o lugar desses caras, se eles não se atualizar. Tá na melhor era para fazer dinheiro. Por isso tem muita molecada aí, gente nova, gente velha.",
    "correctedText": "Cara, hoje a gente praticamente produz 100% tudo com IA, avatares 100%. Eu tenho resultado gerando 100% com IA, então eu sou a prova viva disso. Ela quer não sentir fome, ela quer perder peso, é isso que ela quer, isso que a gente vende. Então eu vejo, cara, não é que o agente vai ocupar o lugar do editor, de um copy ou de um gestor, mas que um cara que manja de agente vai ocupar o lugar desses caras, se eles não se atualizar. Tá na melhor era para fazer dinheiro. Por isso tem muita molecada aí, gente nova, gente velha.",
    "corrections": [
      {
        "from": "coná",
        "to": "com IA",
        "reason": "Erro de ASR ao transcrever \"com IA\" falado rapidamente",
        "category": "IA & Tecnologia"
      },
      {
        "from": "coná",
        "to": "com IA",
        "reason": "Erro de ASR ao transcrever \"com IA\" falado rapidamente",
        "category": "IA & Tecnologia"
      },
      {
        "from": "um cópia",
        "to": "um copy",
        "reason": "Termo \"copy\" (copywriter) transcrito como \"cópia\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "isso que a gente vem.",
        "to": "isso que a gente vende.",
        "reason": "Verbo \"vende\" truncado como \"vem\"",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 4,
    "startSec": 54,
    "timestamp": "00:54",
    "speakerId": "host1",
    "section": "Apresentação & Operação Wave",
    "startLine": 9,
    "endLine": 10,
    "originalText": "Fala meu amigo, tudo bom? Prazer da obede, cara. É um prazer ter você aqui. A gente ficou sabendo que você faz mais de 100.000 por dia com tráfego direto. Eu queria entender como que você chegou aqui, quem que é o Dan e o que que te trouxe até tá fazendo $.000 por dia.",
    "correctedText": "Fala meu amigo, tudo bom? Prazer em tê-lo aqui, cara. É um prazer ter você aqui. A gente ficou sabendo que você faz mais de 100.000 por dia com tráfego direto. Eu queria entender como que você chegou aqui, quem que é o Dan e o que que te trouxe até tá fazendo US$ 100.000 por dia.",
    "corrections": [
      {
        "from": "$.000",
        "to": "US$ 100.000",
        "reason": "Omissão do número \"100\" pelo ASR antes de \".000\"",
        "category": "Valores & Português"
      },
      {
        "from": "Prazer da obede",
        "to": "Prazer em tê-lo aqui",
        "reason": "Expressão de boas-vindas na abertura",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 5,
    "startSec": 74,
    "timestamp": "01:14",
    "speakerId": "dan",
    "section": "Apresentação & Operação Wave",
    "startLine": 11,
    "endLine": 11,
    "originalText": "Perfeito. Me vou me apresentar rapidinho. Me chamo Dan. Eh, hoje eu tenho uma operação que chama Wave.",
    "correctedText": "Perfeito. Vou me apresentar rapidinho. Me chamo Dan. Eh, hoje eu tenho uma operação que chama Wave.",
    "corrections": [
      {
        "from": "Me vou me apresentar",
        "to": "Vou me apresentar",
        "reason": "Repetição pronominal de hesitação limpa",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 6,
    "startSec": 74,
    "timestamp": "01:14",
    "speakerId": "host1",
    "section": "Apresentação & Operação Wave",
    "startLine": 11,
    "endLine": 12,
    "originalText": "Vi vestido uniformizado, trajado, trajado.",
    "correctedText": "Veio vestido uniformizado, trajado, trajado.",
    "corrections": [
      {
        "from": "Vi vestido",
        "to": "Veio vestido",
        "reason": "Verbo \"veio\" transcrito como \"vi\"",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 7,
    "startSec": 84,
    "timestamp": "01:24",
    "speakerId": "dan",
    "section": "Apresentação & Operação Wave",
    "startLine": 13,
    "endLine": 16,
    "originalText": "Somos uma empresa com mais de 70 colaboradores direto. Temos algumas pessoas indiretas também, então vai dar umas 75 pessoas. Hoje temos a equipe de tráfego com mais de 20 pessoas, só gestores de tráfego. Rodamos Facebook, YouTube, TikTok, eh Native, outras fontes de tráfego também, como Tabula. E hoje é nosso faturamento diário aí vai na casa dos 100 a 200.000 por dia. E hoje a gente foca em comprar tráfego como afiliado.",
    "correctedText": "Somos uma empresa com mais de 70 colaboradores direto. Temos algumas pessoas indiretas também, então vai dar umas 75 pessoas. Hoje temos a equipe de tráfego com mais de 20 pessoas, só gestores de tráfego. Rodamos Facebook, YouTube, TikTok, eh Native, outras fontes de tráfego também, como Taboola. E hoje é nosso faturamento diário aí vai na casa dos 100 a 200.000 por dia. E hoje a gente foca em comprar tráfego como afiliado.",
    "corrections": [
      {
        "from": "Tabula",
        "to": "Taboola",
        "reason": "Rede de native ads Taboola",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 8,
    "startSec": 116,
    "timestamp": "01:56",
    "speakerId": "host1",
    "section": "Apresentação & Operação Wave",
    "startLine": 17,
    "endLine": 17,
    "originalText": "O qual que é o produto que você vende? O que que você vende de fato,",
    "correctedText": "O qual que é o produto que você vende? O que que você vende de fato,",
    "corrections": []
  },
  {
    "id": 9,
    "startSec": 116,
    "timestamp": "01:56",
    "speakerId": "dan",
    "section": "Apresentação & Operação Wave",
    "startLine": 17,
    "endLine": 20,
    "originalText": "cara? Hoje a gente vende suplementos de todos os nichos de subníos de saúde, né? Então, disfunção erétil, emagrecimento, memória, diabetes, todos esses produtos que vem com, né, como afiliado, a gente recebe um CPA, então a gente roda esses tipos de, a gente é bem focado no nicho de saúde em geral.",
    "correctedText": "Cara? Hoje a gente vende suplementos de todos os nichos de subnichos de saúde, né? Então, disfunção erétil, emagrecimento, memória, diabetes, todos esses produtos que vem com, né, como afiliado, a gente recebe um CPA, então a gente roda esses tipos de, a gente é bem focado no nicho de saúde em geral.",
    "corrections": [
      {
        "from": "subníos",
        "to": "subnichos",
        "reason": "Erro de ASR para \"subnichos\"",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 10,
    "startSec": 142,
    "timestamp": "02:22",
    "speakerId": "host1",
    "section": "Trajetória: Infoproduto, Dropshipping & Nutra",
    "startLine": 21,
    "endLine": 21,
    "originalText": "Quando você começou a entrar nesse nicho, o que que você fazia antes?",
    "correctedText": "Quando você começou a entrar nesse nicho, o que que você fazia antes?",
    "corrections": []
  },
  {
    "id": 11,
    "startSec": 149,
    "timestamp": "02:29",
    "speakerId": "dan",
    "section": "Trajetória: Infoproduto, Dropshipping & Nutra",
    "startLine": 22,
    "endLine": 22,
    "originalText": "Antes de entrar no nicho de saúde, cara, eu era infoprodutor.",
    "correctedText": "Antes de entrar no nicho de saúde, cara, eu era infoprodutor.",
    "corrections": []
  },
  {
    "id": 12,
    "startSec": 149,
    "timestamp": "02:29",
    "speakerId": "host1",
    "section": "Trajetória: Infoproduto, Dropshipping & Nutra",
    "startLine": 22,
    "endLine": 22,
    "originalText": "Uhum.",
    "correctedText": "Uhum.",
    "corrections": []
  },
  {
    "id": 13,
    "startSec": 154,
    "timestamp": "02:34",
    "speakerId": "dan",
    "section": "Trajetória: Infoproduto, Dropshipping & Nutra",
    "startLine": 23,
    "endLine": 28,
    "originalText": "Vendia a renda, cara. Na verdade assim, eu sempre trabalhei nessa área de saúde e renda extra, assim. Então antes a gente, a gente não, eu quando tinha minha minha operação sozinho, que era eu, empresa, né? Então eu fazia tudo, eu trabalhava com infoproduto, renda extra e saúde também. Aí depois eu abri a empresa com meu sócio atual, que é o Lucas Barboni, e um abraço. E aí, cara, a gente abriu a wave focado em Nutra lá fora, né? Porque antes a gente rodava no Brasil, globalmente também, só que era focado realmente em em voproduto, não era nutracêutico.",
    "correctedText": "Vendia a renda, cara. Na verdade assim, eu sempre trabalhei nessa área de saúde e renda extra, assim. Então antes a gente, a gente não, eu quando tinha minha minha operação sozinho, que era eu, empresa, né? Então eu fazia tudo, eu trabalhava com infoproduto, renda extra e saúde também. Aí depois eu abri a empresa com meu sócio atual, que é o Lucas Barboni, e um abraço. E aí, cara, a gente abriu a wave focado em Nutra lá fora, né? Porque antes a gente rodava no Brasil, globalmente também, só que era focado realmente em em infoproduto, não era nutracêutico.",
    "corrections": [
      {
        "from": "em voproduto",
        "to": "em infoproduto",
        "reason": "Erro de ASR para \"em infoproduto\"",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 14,
    "startSec": 191,
    "timestamp": "03:11",
    "speakerId": "host1",
    "section": "Trajetória: Infoproduto, Dropshipping & Nutra",
    "startLine": 29,
    "endLine": 30,
    "originalText": "Ah, bacana demais. E quando você começou a foi em que ano mais ou menos que você começou a fazer grana de verdade ali e você viu que esse nicho realmente tava funcionando porque você saiu de um mercado, já veio para outro.",
    "correctedText": "Ah, bacana demais. E quando você começou a foi em que ano mais ou menos que você começou a fazer grana de verdade ali e você viu que esse nicho realmente tava funcionando porque você saiu de um mercado, já veio para outro.",
    "corrections": []
  },
  {
    "id": 15,
    "startSec": 204,
    "timestamp": "03:24",
    "speakerId": "host2",
    "section": "Trajetória: Infoproduto, Dropshipping & Nutra",
    "startLine": 31,
    "endLine": 31,
    "originalText": "É, esse também você já passou por algum outro mercado sem ser produto também agora Nutra. Como é que foi seu início até chegar o faturamento de hoje?",
    "correctedText": "É, esse também você já passou por algum outro mercado sem ser produto também agora Nutra. Como é que foi seu início até chegar o faturamento de hoje?",
    "corrections": []
  },
  {
    "id": 16,
    "startSec": 204,
    "timestamp": "03:24",
    "speakerId": "dan",
    "section": "Trajetória: Infoproduto, Dropshipping & Nutra",
    "startLine": 31,
    "endLine": 36,
    "originalText": "Cara, eu já fiz já fiz algumas coisinhas no no digital, não tantos, mas eu já no início eu comecei com infopruto, testei dropshipping, não deu certo, foi algo meio que um e-commerce ali, nem cheguei a vender. Aí eu passei pra é infopruto. Aí eu vendi de relacionamento, rendei extra, comecei a fazer grana. Depois eu comecei a vender infoproduto de emagrecimento. Acho que foi o que eu mais calei assim. E depois que eu vi esse movimento rolando o Brasil de sair do infopruto como",
    "correctedText": "Cara, eu já fiz já fiz algumas coisinhas no no digital, não tantos, mas eu já no início eu comecei com infoproduto, testei dropshipping, não deu certo, foi algo meio que um e-commerce ali, nem cheguei a vender. Aí eu passei pra é infoproduto. Aí eu vendi de relacionamento, renda extra, comecei a fazer grana. Depois eu comecei a vender infoproduto de emagrecimento. Acho que foi o que eu mais escalei assim. E depois que eu vi esse movimento rolando o Brasil de sair do infoproduto como",
    "corrections": [
      {
        "from": "infopruto",
        "to": "infoproduto",
        "reason": "Erro recorrente de ASR para \"infoproduto\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "infopruto",
        "to": "infoproduto",
        "reason": "Erro recorrente de ASR para \"infoproduto\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "infopruto",
        "to": "infoproduto",
        "reason": "Erro recorrente de ASR para \"infoproduto\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "o que eu mais calei",
        "to": "o que eu mais escalei",
        "reason": "Verbo \"escalei\" transcrito como \"calei\"",
        "category": "Valores & Português"
      },
      {
        "from": "rendei extra",
        "to": "renda extra",
        "reason": "Erro de ASR para \"renda extra\"",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 17,
    "startSec": 250,
    "timestamp": "04:10",
    "speakerId": "dan",
    "section": "Trajetória: Infoproduto, Dropshipping & Nutra",
    "startLine": 37,
    "endLine": 38,
    "originalText": "produtor e ir para o mercado de dos Estados Unidos de de Nutra, só que na época realmente era afiliado, depois o foco era fazer grana com afiliado e depois virar e se transformar um produtor para você todo aquele aquele",
    "correctedText": "Produtor e ir para o mercado de dos Estados Unidos de de Nutra, só que na época realmente era afiliado, depois o foco era fazer grana com afiliado e depois virar e se transformar um produtor para você todo aquele aquele",
    "corrections": []
  },
  {
    "id": 18,
    "startSec": 265,
    "timestamp": "04:25",
    "speakerId": "dan",
    "section": "Afiliado vs. Produtor, Chargeback & Pós-compra",
    "startLine": 39,
    "endLine": 39,
    "originalText": "valor para você, né? Só que o buraco é mais embaixo, né?",
    "correctedText": "Valor para você, né? Só que o buraco é mais embaixo, né?",
    "corrections": []
  },
  {
    "id": 19,
    "startSec": 265,
    "timestamp": "04:25",
    "speakerId": "host1",
    "section": "Afiliado vs. Produtor, Chargeback & Pós-compra",
    "startLine": 39,
    "endLine": 40,
    "originalText": "Isso, vamos falar sobre isso até, importante, eh, sobre essa transformação hoje que acontece no mercado, eh, principalmente o global, né? Tem o, o cara começa como afiliado, ele vira produtor, qual é o que que muda assim no dia a dia da operação ali?",
    "correctedText": "Isso, vamos falar sobre isso até, importante, eh, sobre essa transformação hoje que acontece no mercado, eh, principalmente o global, né? Tem o, o cara começa como afiliado, ele vira produtor, qual é o que que muda assim no dia a dia da operação ali?",
    "corrections": []
  },
  {
    "id": 20,
    "startSec": 284,
    "timestamp": "04:44",
    "speakerId": "dan",
    "section": "Afiliado vs. Produtor, Chargeback & Pós-compra",
    "startLine": 41,
    "endLine": 43,
    "originalText": "Então, hoje em dia não tem mais, você não vê muito esse movimento rolando, o cara começar como afiliado e depois falar: \"Cara, quero virar produtor\". Porque todo mundo viu que ser produtor lá fora ou até aqui no Brasil não é principalmente lá fora, porque lá fora ainda é mais fácil do do americano pedir chargeback. PayPal é um botãozinho, já recebe o valor de volta. Aqui no Brasil já é mais difícil.",
    "correctedText": "Então, hoje em dia não tem mais, você não vê muito esse movimento rolando, o cara começar como afiliado e depois falar: \"Cara, quero virar produtor\". Porque todo mundo viu que ser produtor lá fora ou até aqui no Brasil não é principalmente lá fora, porque lá fora ainda é mais fácil do do americano pedir chargeback. PayPal é um botãozinho, já recebe o valor de volta. Aqui no Brasil já é mais difícil.",
    "corrections": []
  },
  {
    "id": 21,
    "startSec": 299,
    "timestamp": "04:59",
    "speakerId": "host1",
    "section": "Afiliado vs. Produtor, Chargeback & Pós-compra",
    "startLine": 43,
    "endLine": 43,
    "originalText": "Uhum.",
    "correctedText": "Uhum.",
    "corrections": []
  },
  {
    "id": 22,
    "startSec": 307,
    "timestamp": "05:07",
    "speakerId": "dan",
    "section": "Afiliado vs. Produtor, Chargeback & Pós-compra",
    "startLine": 44,
    "endLine": 49,
    "originalText": "Então, por ser ofertas mais agressivas e os gringos pedirem e o charge backack de uma forma mais fácil, cara, na hora que você vê seu charback tá 20%. Então assim, isso é algo que caba, às vezes até seu lucro vai embora, então você não pode escalar apertado, você realmente tem que criar um funil ou, né, desde o quando eu falo funil é criativo, VSL, todo o checkout convertendo bem e algo que esteja realmente trazendo um RAS ou um Roy mais alto para você conseguir tancar esse charge back e o reembolse, né, mas também ter qual que as diferença, né, de estrutura é você não se apoiar apenas no lucro no funil de fronte. mas também ter a estrutura de pós-compra, que é ligação, SMS, e-mail e",
    "correctedText": "Então, por ser ofertas mais agressivas e os gringos pedirem e o chargeback de uma forma mais fácil, cara, na hora que você vê seu chargeback tá 20%. Então assim, isso é algo que caba, às vezes até seu lucro vai embora, então você não pode escalar apertado, você realmente tem que criar um funil ou, né, desde o quando eu falo funil é criativo, VSL, todo o checkout convertendo bem e algo que esteja realmente trazendo um ROAS ou um ROI mais alto para você conseguir tankar esse chargeback e o reembolso, né, mas também ter qual que as diferença, né, de estrutura é você não se apoiar apenas no lucro no funil de front. mas também ter a estrutura de pós-compra, que é ligação, SMS, e-mail e",
    "corrections": [
      {
        "from": "charge backack",
        "to": "chargeback",
        "reason": "Erro de ASR para \"chargeback\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "charge back",
        "to": "chargeback",
        "reason": "Padronização de \"chargeback\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "charback",
        "to": "chargeback",
        "reason": "Erro de ASR para \"chargeback\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "reembolse",
        "to": "reembolso",
        "reason": "Erro de flexão/ASR para \"reembolso\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "tancar",
        "to": "tankar",
        "reason": "Gíria do meio (\"tankar\" = suportar)",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "RAS ou um Roy",
        "to": "ROAS ou um ROI",
        "reason": "Métricas ROAS e ROI transcritas foneticamente",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "fronte",
        "to": "front",
        "reason": "Termo \"front\" (oferta de entrada) aportuguesado pelo ASR",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 23,
    "startSec": 356,
    "timestamp": "05:56",
    "speakerId": "dan",
    "section": "Afiliado vs. Produtor, Chargeback & Pós-compra",
    "startLine": 50,
    "endLine": 50,
    "originalText": "ali você conseguir extrair cada vez mais do lead, né? Então, do comprador, assim, você consegue ser um produtor que realmente consegue fazer dinheiro.",
    "correctedText": "Ali você conseguir extrair cada vez mais do lead, né? Então, do comprador, assim, você consegue ser um produtor que realmente consegue fazer dinheiro.",
    "corrections": []
  },
  {
    "id": 24,
    "startSec": 365,
    "timestamp": "06:05",
    "speakerId": "host1",
    "section": "Otimização de VSL, Leads & Microleads",
    "startLine": 51,
    "endLine": 53,
    "originalText": "Voltando um pouco atrás, né, na nessa questão, o que que diferencia um, sei lá, talvez uma oferta que vende ou um produto que você sabe que não vai dar certo? Como que você desenvolve essa mentalidade para saber o que vai vender, a oferta que vai escalar?",
    "correctedText": "Voltando um pouco atrás, né, na nessa questão, o que que diferencia um, sei lá, talvez uma oferta que vende ou um produto que você sabe que não vai dar certo? Como que você desenvolve essa mentalidade para saber o que vai vender, a oferta que vai escalar?",
    "corrections": []
  },
  {
    "id": 25,
    "startSec": 380,
    "timestamp": "06:20",
    "speakerId": "dan",
    "section": "Otimização de VSL, Leads & Microleads",
    "startLine": 53,
    "endLine": 57,
    "originalText": "Então hoje, cara, com esse movimento que tá rolando no Brasil, né? Hoje a gente tem o quê? Uns 20 produtores que procuram afiliados e entregam as VSL já validad. Então, antigamente a gente tinha que investir muito em spa, em produção, em, pô, contratar o melhor COP, criar as ofertas. Não que hoje não seja necessário, só que hoje é muito mais em otimizar aquilo que já tá vendendo do que criar algo que tá vendendo.",
    "correctedText": "Então hoje, cara, com esse movimento que tá rolando no Brasil, né? Hoje a gente tem o quê? Uns 20 produtores que procuram afiliados e entregam as VSL já validadas. Então, antigamente a gente tinha que investir muito em spy, em produção, em, pô, contratar o melhor copy, criar as ofertas. Não que hoje não seja necessário, só que hoje é muito mais em otimizar aquilo que já tá vendendo do que criar algo que tá vendendo.",
    "corrections": [
      {
        "from": "COP",
        "to": "copy",
        "reason": "Termo \"copy\" / \"copywriter\" transcrito como \"COP\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "em spa",
        "to": "em spy",
        "reason": "Termo \"spy\" (espionagem de anúncios) transcrito como \"spa\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "já validad.",
        "to": "já validadas.",
        "reason": "Palavra truncada pelo ASR",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 26,
    "startSec": 408,
    "timestamp": "06:48",
    "speakerId": "host1",
    "section": "Otimização de VSL, Leads & Microleads",
    "startLine": 57,
    "endLine": 57,
    "originalText": "Hum, entendi.",
    "correctedText": "Hum, entendi.",
    "corrections": []
  },
  {
    "id": 27,
    "startSec": 413,
    "timestamp": "06:53",
    "speakerId": "dan",
    "section": "Otimização de VSL, Leads & Microleads",
    "startLine": 58,
    "endLine": 63,
    "originalText": "Entendeu? Então hoje é muito mais é mais fácil de certa forma porque tem muita coisa boa no mercado e os produtores focam em cara eu vou fazer uma VSL aqui para ele ele fazer grana porque ele fazendo, conseguindo escalar, eu também escalo. Então hoje os produtores focam nisso. Quem investe hoje em copywritters que desenvolve VSLs e funis que vendem realmente para o afiliado conseguir escalar, são os próprios produtores, porque é o ganha pão deles, né? é o fluxo. Então a gente recebe praticamente as coisas tudo validado. A gente só tem que aprender o quê? Criar novas leads, criar microlades, fazer otimizações de bloco de VSL. A gente pode falar sobre disso, tudo disso aqui. Então hoje minha operação é os copies que eu tenho lá para VSL, o foco deles são esse, otimizar aquilo que já tá otimizado, aquilo que já tava",
    "correctedText": "Entendeu? Então hoje é muito mais é mais fácil de certa forma porque tem muita coisa boa no mercado e os produtores focam em cara eu vou fazer uma VSL aqui para ele ele fazer grana porque ele fazendo, conseguindo escalar, eu também escalo. Então hoje os produtores focam nisso. Quem investe hoje em copywriters que desenvolve VSLs e funis que vendem realmente para o afiliado conseguir escalar, são os próprios produtores, porque é o ganha pão deles, né? é o fluxo. Então a gente recebe praticamente as coisas tudo validado. A gente só tem que aprender o quê? Criar novas leads, criar microleads, fazer otimizações de bloco de VSL. A gente pode falar sobre disso, tudo disso aqui. Então hoje minha operação é os copies que eu tenho lá para VSL, o foco deles são esse, otimizar aquilo que já tá otimizado, aquilo que já tava",
    "corrections": [
      {
        "from": "copywritters",
        "to": "copywriters",
        "reason": "Grafia correta em inglês: copywriters",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "microlades",
        "to": "microleads",
        "reason": "Termo \"microleads\" (variações de abertura de VSL)",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 28,
    "startSec": 460,
    "timestamp": "07:40",
    "speakerId": "dan",
    "section": "Otimização de VSL, Leads & Microleads",
    "startLine": 64,
    "endLine": 69,
    "originalText": "lidado no caso, né? Então, pô, engajamento ali do do início da VSL tá caindo. Vamos otimizar, vamos fazer mais, vamos ver se a gente consegue atrair um público diferente com outro microlad que mudar o primeiro minuto da VSL, entendeu? Isso muda realmente, tipo, muda completamente o resultado de uma VSL. Então, por exemplo, o infoprodutor, vamos supor, a gente tem um infoprodutor e ele quer pegar os leads que você consegue extrair através ali do Facebook. Ser afiliado é praticamente isso, é você entregar compradores, leades qualificados para o dono de uma oferta, o dono de um produto, né? Para quê? Ele vai falar: \"Cara, o produto, se você vai fazer a venda de um produto de 250, eu vou te pagar 200\". Você fez a venda, você recebeu 200, ele recebeu um lead.",
    "correctedText": "Lidado no caso, né? Então, pô, engajamento ali do do início da VSL tá caindo. Vamos otimizar, vamos fazer mais, vamos ver se a gente consegue atrair um público diferente com outro microlead que mudar o primeiro minuto da VSL, entendeu? Isso muda realmente, tipo, muda completamente o resultado de uma VSL. Então, por exemplo, o infoprodutor, vamos supor, a gente tem um infoprodutor e ele quer pegar os leads que você consegue extrair através ali do Facebook. Ser afiliado é praticamente isso, é você entregar compradores, leads qualificados para o dono de uma oferta, o dono de um produto, né? Para quê? Ele vai falar: \"Cara, o produto, se você vai fazer a venda de um produto de 250, eu vou te pagar 200\". Você fez a venda, você recebeu 200, ele recebeu um lead.",
    "corrections": [
      {
        "from": "microlad",
        "to": "microlead",
        "reason": "Termo \"microlead\" transcrito incorretamente",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "leades",
        "to": "leads",
        "reason": "Grafia correta: leads",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 29,
    "startSec": 513,
    "timestamp": "08:33",
    "speakerId": "dan",
    "section": "Otimização de VSL, Leads & Microleads",
    "startLine": 70,
    "endLine": 76,
    "originalText": "Às vezes ele pode até empatar ali no front, que é o que acontece maioria das vezes, porque o cara tem custo de pote, o cara tem custo de envio, maioria das vezes tem algum brinde também para conseguir manter o cliente e tem o charge back e reembolso que acontece também. Então o cara acaba que é tudo produtor. Então isso aí acaba que faz o cara ficar no prejuízo. No fronte, só que aí tem um LTV, né? long time value, onde que a gente vai, os produtores, no caso, né, vai pegar aquele lead e vai fazer ligação, fazer outras ofertas. Pô, sabe que ele ele comprou um o de um pote ou três e seis, porque normalmente o funil é esse, né? Você traz o lead, aí ele tem a opção de escolher um pote, três ou seis. Pô, então o produtor mapeia, o cara comprou três potes. Quando tiver acabando o segundo pote, eu já vou ligar pro cliente para ver se ele quer comprar mais ou fazer o que a gente chama de",
    "correctedText": "Às vezes ele pode até empatar ali no front, que é o que acontece maioria das vezes, porque o cara tem custo de pote, o cara tem custo de envio, maioria das vezes tem algum brinde também para conseguir manter o cliente e tem o chargeback e reembolso que acontece também. Então o cara acaba que é tudo produtor. Então isso aí acaba que faz o cara ficar no prejuízo. No front, só que aí tem um LTV, né? lifetime value, onde que a gente vai, os produtores, no caso, né, vai pegar aquele lead e vai fazer ligação, fazer outras ofertas. Pô, sabe que ele ele comprou um o de um pote ou três e seis, porque normalmente o funil é esse, né? Você traz o lead, aí ele tem a opção de escolher um pote, três ou seis. Pô, então o produtor mapeia, o cara comprou três potes. Quando tiver acabando o segundo pote, eu já vou ligar pro cliente para ver se ele quer comprar mais ou fazer o que a gente chama de",
    "corrections": [
      {
        "from": "charge back",
        "to": "chargeback",
        "reason": "Padronização de \"chargeback\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "fronte",
        "to": "front",
        "reason": "Termo \"front\" (oferta de entrada) aportuguesado pelo ASR",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "long time value",
        "to": "lifetime value",
        "reason": "Conceito LTV (Lifetime Value) transcrito como \"long time value\"",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 30,
    "startSec": 566,
    "timestamp": "09:26",
    "speakerId": "dan",
    "section": "Otimização de VSL, Leads & Microleads",
    "startLine": 77,
    "endLine": 79,
    "originalText": "cross sell, cara. comprou um produto de emagrecimento, vou oferecer um produto de eh intestino. O cara compra um produto de emagrecimento, produto, outro produto que seja complementar, porque normalmente, por exemplo, quem tem problema de obesidade, normalmente tem diabetes, quem tem diabetes, normalmente também às vezes tem um problema de de",
    "correctedText": "Cross sell, cara. comprou um produto de emagrecimento, vou oferecer um produto de eh intestino. O cara compra um produto de emagrecimento, produto, outro produto que seja complementar, porque normalmente, por exemplo, quem tem problema de obesidade, normalmente tem diabetes, quem tem diabetes, normalmente também às vezes tem um problema de de",
    "corrections": []
  },
  {
    "id": 31,
    "startSec": 581,
    "timestamp": "09:41",
    "speakerId": "host1",
    "section": "Otimização de VSL, Leads & Microleads",
    "startLine": 79,
    "endLine": 80,
    "originalText": "Mas aí, nesse caso, você pega um produto de outra empresa e contrato,",
    "correctedText": "Mas aí, nesse caso, você pega um produto de outra empresa e contrato,",
    "corrections": []
  },
  {
    "id": 32,
    "startSec": 589,
    "timestamp": "09:49",
    "speakerId": "dan",
    "section": "Otimização de VSL, Leads & Microleads",
    "startLine": 80,
    "endLine": 80,
    "originalText": "isso é trabalho do produtor.",
    "correctedText": "Isso é trabalho do produtor.",
    "corrections": []
  },
  {
    "id": 33,
    "startSec": 589,
    "timestamp": "09:49",
    "speakerId": "host1",
    "section": "Otimização de VSL, Leads & Microleads",
    "startLine": 80,
    "endLine": 80,
    "originalText": "Ah, tá.",
    "correctedText": "Ah, tá.",
    "corrections": []
  },
  {
    "id": 34,
    "startSec": 589,
    "timestamp": "09:49",
    "speakerId": "dan",
    "section": "Otimização de VSL, Leads & Microleads",
    "startLine": 80,
    "endLine": 81,
    "originalText": "Isso é trabalho do produtor. Isso eu eu preferi ir para o outro lado. Já fui produtor.",
    "correctedText": "Isso é trabalho do produtor. Isso eu eu preferi ir para o outro lado. Já fui produtor.",
    "corrections": []
  },
  {
    "id": 35,
    "startSec": 598,
    "timestamp": "09:58",
    "speakerId": "host1",
    "section": "Otimização de VSL, Leads & Microleads",
    "startLine": 81,
    "endLine": 81,
    "originalText": "Aham.",
    "correctedText": "Aham.",
    "corrections": []
  },
  {
    "id": 36,
    "startSec": 600,
    "timestamp": "10:00",
    "speakerId": "dan",
    "section": "Otimização de VSL, Leads & Microleads",
    "startLine": 82,
    "endLine": 82,
    "originalText": "Porque você consegue você consegue ver a diferença. Eu preocupo hoje com a minha operação, mesmo tendo 70 pessoas, eh, eu preocupo em gerar tráfego.",
    "correctedText": "Porque você consegue você consegue ver a diferença. Eu preocupo hoje com a minha operação, mesmo tendo 70 pessoas, eh, eu preocupo em gerar tráfego.",
    "corrections": []
  },
  {
    "id": 37,
    "startSec": 611,
    "timestamp": "10:11",
    "speakerId": "host1",
    "section": "Otimização de VSL, Leads & Microleads",
    "startLine": 83,
    "endLine": 83,
    "originalText": "Uhum.",
    "correctedText": "Uhum.",
    "corrections": []
  },
  {
    "id": 38,
    "startSec": 611,
    "timestamp": "10:11",
    "speakerId": "dan",
    "section": "Otimização de VSL, Leads & Microleads",
    "startLine": 83,
    "endLine": 88,
    "originalText": "SL tráfego cop criativo. Pronto. É isso. O produtor é normalmente ele também tem operação de tráfego interno, só que ele tem envio, suporte, reclamações, pote quebrado, eh plataformas, retendo saldo, reclamando por causa do charge back. Então tem tudo, tem todo um ecossistema ali rolando muito maior para conseguir sustentar uma operação dessa. Então a operação de afiliado é muito mais simples, mas tem que ela tipo não é tão escalável quanto uma operação de produtor, porque o produtor consegue pegar uma meia operação e mais 10 e juntar todo aquele tráfego pro produto dele. Então é mais escalável, só que já no meu caso é menos dor de cabeça e tem uma escala venda direta, né?",
    "correctedText": "VSL, tráfego, copy, criativo. Pronto. É isso. O produtor é normalmente ele também tem operação de tráfego interno, só que ele tem envio, suporte, reclamações, pote quebrado, eh plataformas, retendo saldo, reclamando por causa do chargeback. Então tem tudo, tem todo um ecossistema ali rolando muito maior para conseguir sustentar uma operação dessa. Então a operação de afiliado é muito mais simples, mas tem que ela tipo não é tão escalável quanto uma operação de produtor, porque o produtor consegue pegar uma meia operação e mais 10 e juntar todo aquele tráfego pro produto dele. Então é mais escalável, só que já no meu caso é menos dor de cabeça e tem uma escala venda direta, né?",
    "corrections": [
      {
        "from": "SL tráfego cop criativo",
        "to": "VSL, tráfego, copy, criativo",
        "reason": "Siglas VSL e copy corrompidas no ASR",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "charge back",
        "to": "chargeback",
        "reason": "Padronização de \"chargeback\"",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 39,
    "startSec": 651,
    "timestamp": "10:51",
    "speakerId": "host1",
    "section": "Otimização de VSL, Leads & Microleads",
    "startLine": 88,
    "endLine": 88,
    "originalText": "Você tem alguma história de",
    "correctedText": "Você tem alguma história de",
    "corrections": []
  },
  {
    "id": 40,
    "startSec": 659,
    "timestamp": "10:59",
    "speakerId": "host1",
    "section": "Métricas do Funil (CTR, CPC, Retenção & Checkout)",
    "startLine": 89,
    "endLine": 89,
    "originalText": "alguma oferta que você conseguiu escalar que, sei lá, vendeu pra caramba?",
    "correctedText": "Alguma oferta que você conseguiu escalar que, sei lá, vendeu pra caramba?",
    "corrections": []
  },
  {
    "id": 41,
    "startSec": 659,
    "timestamp": "10:59",
    "speakerId": "dan",
    "section": "Métricas do Funil (CTR, CPC, Retenção & Checkout)",
    "startLine": 89,
    "endLine": 94,
    "originalText": "Hum, cara, várias, várias. Eh, eu até falei isso, acho que hoje no stories ontem, sei lá, sobre uma VCL de emagrecimento, né? A gente tava falando disso mais cedo. Todo mundo começa a culpar o quê, cara? Meu faturamento caiu por causa da VSL. VSL oferta, VSL oferta, não consigo validar mais nada. E cara, eu tenho certeza absoluta que 90% das vezes não é a VSL, é o funil, é o criativo, é estrutura de tráfego que realmente não tá performando mais, né? Aquela estrutura com aquele criativo, aquele criativo com aquela estrutura. Só que como a pessoa não tem às vezes experiência ou às vezes o no de conseguir identificar aquilo, aí ele",
    "correctedText": "Hum, cara, várias, várias. Eh, eu até falei isso, acho que hoje no stories ontem, sei lá, sobre uma VSL de emagrecimento, né? A gente tava falando disso mais cedo. Todo mundo começa a culpar o quê, cara? Meu faturamento caiu por causa da VSL. VSL oferta, VSL oferta, não consigo validar mais nada. E cara, eu tenho certeza absoluta que 90% das vezes não é a VSL, é o funil, é o criativo, é estrutura de tráfego que realmente não tá performando mais, né? Aquela estrutura com aquele criativo, aquele criativo com aquela estrutura. Só que como a pessoa não tem às vezes experiência ou às vezes o know-how de conseguir identificar aquilo, aí ele",
    "corrections": [
      {
        "from": "VCL",
        "to": "VSL",
        "reason": "Sigla VSL (Video Sales Letter) transcrita como \"VCL\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "o no de conseguir",
        "to": "o know-how de conseguir",
        "reason": "Expressão inglesa \"know-how\" transcrita como \"no\"",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 42,
    "startSec": 709,
    "timestamp": "11:49",
    "speakerId": "dan",
    "section": "Métricas do Funil (CTR, CPC, Retenção & Checkout)",
    "startLine": 95,
    "endLine": 102,
    "originalText": "coloca a culpa na VSL, começa a procurar culpado, né? O, é o checkout. Cara, eu tenho uma regra na empresa que não existe achismo. Se um gestor, colaborador chega mim e fala assim: \"Cara, eu acho, eu falo: \"Você não acha nada\". Então nem continua. Realmente comigo é papo direto. Tipo, cara, nem continua. Isso aí é um cara, é um negócio que hoje eu não aceita na minha empresa. O cara não tem que achar nada. O cara tem que identificar algo, não achar, porque senão o cara pode achar é fácil, pô. Ah, eu acho que isso aqui é branco, entendeu? Eu acho não, cara, você não acha. Você tem que ter números, dados, porque eh o o digital, né, te oferece isso, você conseguir ter dados de completamente tudo, tudo. Você consegue metrificar tudo, só que aí tem essa capacidade de ter isso, né? saber as ferramentas, saber",
    "correctedText": "Coloca a culpa na VSL, começa a procurar culpado, né? O, é o checkout. Cara, eu tenho uma regra na empresa que não existe achismo. Se um gestor, colaborador chega mim e fala assim: \"Cara, eu acho, eu falo: \"Você não acha nada\". Então nem continua. Realmente comigo é papo direto. Tipo, cara, nem continua. Isso aí é um cara, é um negócio que hoje eu não aceita na minha empresa. O cara não tem que achar nada. O cara tem que identificar algo, não achar, porque senão o cara pode achar é fácil, pô. Ah, eu acho que isso aqui é branco, entendeu? Eu acho não, cara, você não acha. Você tem que ter números, dados, porque eh o o digital, né, te oferece isso, você conseguir ter dados de completamente tudo, tudo. Você consegue metrificar tudo, só que aí tem essa capacidade de ter isso, né? saber as ferramentas, saber",
    "corrections": []
  },
  {
    "id": 43,
    "startSec": 762,
    "timestamp": "12:42",
    "speakerId": "host2",
    "section": "Métricas do Funil (CTR, CPC, Retenção & Checkout)",
    "startLine": 103,
    "endLine": 104,
    "originalText": "como é hoje aí na tua operação, tu falou até esse ponto ali que é importante, né, de metrificar a questão do onde tá o furo, né, e tu tem algum processo hoje que você desenvolveu para poder metrificar aonde tá fazendo o funil?",
    "correctedText": "Como é hoje aí na tua operação, tu falou até esse ponto ali que é importante, né, de metrificar a questão do onde tá o furo, né, e tu tem algum processo hoje que você desenvolveu para poder metrificar aonde tá fazendo o funil?",
    "corrections": []
  },
  {
    "id": 44,
    "startSec": 777,
    "timestamp": "12:57",
    "speakerId": "dan",
    "section": "Métricas do Funil (CTR, CPC, Retenção & Checkout)",
    "startLine": 105,
    "endLine": 110,
    "originalText": "Eh, cara, tenho eh criativos, a gente olha muito CTR, CPC, eh, a gente olha também, algumas das vezes a gente olha o hook hate também para ver se a gente se o o aquele Hook ainda tá trazendo uma retenção bacana. Isso a nível de, vou começar por criativo, porque a gente tem praticamente três etapas, né? Eh, quando você não tá outra rodando outra fonte que tem um advertorial, mas a gente tem uma etapa que é o criativo, depois a gente tem a etapa da VSL, depois a gente tem a etapa do checkout. Então são três etapas, pô, não tá convertendo, então você começa aqui, você não começa pelo checkout, você vai começar pelo criativo, tá OK? as métricas. CPC tá na média, tá no que você normalmente lucra. Você vai pegar um dia de lucro e você vai pegar isso como indicador. Pô, o dia que eu escalei, eu tava com 50 centavos de clique, eu tava com CTR de tanto. Eh, beleza. Então agora vamos passar VSL.",
    "correctedText": "Eh, cara, tenho eh criativos, a gente olha muito CTR, CPC, eh, a gente olha também, algumas das vezes a gente olha o hook rate também para ver se a gente se o o aquele Hook ainda tá trazendo uma retenção bacana. Isso a nível de, vou começar por criativo, porque a gente tem praticamente três etapas, né? Eh, quando você não tá outra rodando outra fonte que tem um advertorial, mas a gente tem uma etapa que é o criativo, depois a gente tem a etapa da VSL, depois a gente tem a etapa do checkout. Então são três etapas, pô, não tá convertendo, então você começa aqui, você não começa pelo checkout, você vai começar pelo criativo, tá OK? as métricas. CPC tá na média, tá no que você normalmente lucra. Você vai pegar um dia de lucro e você vai pegar isso como indicador. Pô, o dia que eu escalei, eu tava com 50 centavos de clique, eu tava com CTR de tanto. Eh, beleza. Então agora vamos passar VSL.",
    "corrections": [
      {
        "from": "hook hate",
        "to": "hook rate",
        "reason": "Métrica \"hook rate\" transcrita como \"hook hate\"",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 45,
    "startSec": 831,
    "timestamp": "13:51",
    "speakerId": "dan",
    "section": "Métricas do Funil (CTR, CPC, Retenção & Checkout)",
    "startLine": 111,
    "endLine": 111,
    "originalText": "Minha VSL teve essa retenção até o pit, teve a conversão de 1% na VSL e o meu checkout tava 30% de conversão. Pronto, você já tem indicadores.",
    "correctedText": "Minha VSL teve essa retenção até o pitch, teve a conversão de 1% na VSL e o meu checkout tava 30% de conversão. Pronto, você já tem indicadores.",
    "corrections": [
      {
        "from": "até o pit",
        "to": "até o pitch",
        "reason": "Termo \"pitch\" (oferta da VSL) transcrito como \"pit\"",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 46,
    "startSec": 840,
    "timestamp": "14:00",
    "speakerId": "host2",
    "section": "Métricas do Funil (CTR, CPC, Retenção & Checkout)",
    "startLine": 112,
    "endLine": 112,
    "originalText": "Uhum.",
    "correctedText": "Uhum.",
    "corrections": []
  },
  {
    "id": 47,
    "startSec": 841,
    "timestamp": "14:01",
    "speakerId": "dan",
    "section": "Métricas do Funil (CTR, CPC, Retenção & Checkout)",
    "startLine": 113,
    "endLine": 119,
    "originalText": "Então você sabe o dia que você escalou, você vai pegar isso como métrica. Deu um dia ruim. Beleza, vamos ver se aqueles criativos dava com aquele CPC, aquele CTR, aquela retenção do Hul. Vamos ver se minha minha VSL manteve os 4% de retenção. Vamos ver se o checkout bateu os 30% de conversão. Pô, o checkout não bateu. Opa, será que não tá na hora de ir para outro checkout? Fazer um split, pegar o mesmo produto, só que rodar em checkout A, checkout B. Pô, VCL retenção, checkout, tá OK, batendo ali 30% de conversão, mas a VCL baixou para 4%. de quatro foi para três. Pô, será que não tá na hora de fazer uma otimização de bloco, fazer um split? Não, pô. Criativo foi de CPC de 50 centav para dó. Então, será que não tá na hora de fazer variações aquele",
    "correctedText": "Então você sabe o dia que você escalou, você vai pegar isso como métrica. Deu um dia ruim. Beleza, vamos ver se aqueles criativos dava com aquele CPC, aquele CTR, aquela retenção do hook. Vamos ver se minha minha VSL manteve os 4% de retenção. Vamos ver se o checkout bateu os 30% de conversão. Pô, o checkout não bateu. Opa, será que não tá na hora de ir para outro checkout? Fazer um split, pegar o mesmo produto, só que rodar em checkout A, checkout B. Pô, VSL retenção, checkout, tá OK, batendo ali 30% de conversão, mas a VSL baixou para 4%. de quatro foi para três. Pô, será que não tá na hora de fazer uma otimização de bloco, fazer um split? Não, pô. Criativo foi de CPC de 50 centavos para 1 dólar. Então, será que não tá na hora de fazer variações aquele",
    "corrections": [
      {
        "from": "VCL",
        "to": "VSL",
        "reason": "Sigla VSL (Video Sales Letter) transcrita como \"VCL\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "VCL",
        "to": "VSL",
        "reason": "Sigla VSL (Video Sales Letter) transcrita como \"VCL\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "retenção do Hul",
        "to": "retenção do hook",
        "reason": "Termo \"hook\" transcrito como \"Hul\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "50 centav para dó",
        "to": "50 centavos para 1 dólar",
        "reason": "Palavras cortadas no ASR (\"centav\", \"dó\")",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 48,
    "startSec": 885,
    "timestamp": "14:45",
    "speakerId": "dan",
    "section": "Métricas do Funil (CTR, CPC, Retenção & Checkout)",
    "startLine": 120,
    "endLine": 123,
    "originalText": "criativo? Então, a gente, só para complementar, completar rapidinho, a gente não espera chegar esses momentos porque a gente sabe que a gente a gente tem vários checkouts constantemente rodando no funil. A gente tem vários tipos de Veles daquele nicho rodando constantemente no funil e a gente tem vários fluxos de criativos vindo todo dia. Então nunca morre essa engrenagem tá sempre girando nas três pontas, entendeu?",
    "correctedText": "Criativo? Então, a gente, só para complementar, completar rapidinho, a gente não espera chegar esses momentos porque a gente sabe que a gente a gente tem vários checkouts constantemente rodando no funil. A gente tem vários tipos de VSLs daquele nicho rodando constantemente no funil e a gente tem vários fluxos de criativos vindo todo dia. Então nunca morre essa engrenagem tá sempre girando nas três pontas, entendeu?",
    "corrections": [
      {
        "from": "Veles",
        "to": "VSLs",
        "reason": "Plural de VSL transcrito como \"Veles\"",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 49,
    "startSec": 912,
    "timestamp": "15:12",
    "speakerId": "host2",
    "section": "Métricas do Funil (CTR, CPC, Retenção & Checkout)",
    "startLine": 124,
    "endLine": 124,
    "originalText": "O produto é o mesmo, mas vocês variam tanto a oferta.",
    "correctedText": "O produto é o mesmo, mas vocês variam tanto a oferta.",
    "corrections": []
  },
  {
    "id": 50,
    "startSec": 912,
    "timestamp": "15:12",
    "speakerId": "dan",
    "section": "Métricas do Funil (CTR, CPC, Retenção & Checkout)",
    "startLine": 124,
    "endLine": 124,
    "originalText": "É isso aí.",
    "correctedText": "É isso aí.",
    "corrections": []
  },
  {
    "id": 51,
    "startSec": 916,
    "timestamp": "15:16",
    "speakerId": "host2",
    "section": "Métricas do Funil (CTR, CPC, Retenção & Checkout)",
    "startLine": 125,
    "endLine": 125,
    "originalText": "Entendi. Perfeito.",
    "correctedText": "Entendi. Perfeito.",
    "corrections": []
  },
  {
    "id": 52,
    "startSec": 916,
    "timestamp": "15:16",
    "speakerId": "dan",
    "section": "Métricas do Funil (CTR, CPC, Retenção & Checkout)",
    "startLine": 125,
    "endLine": 125,
    "originalText": "É isso aí, ó. Galera, test, testem muitas ofertas. É isso aí.",
    "correctedText": "É isso aí, ó. Galera, test, testem muitas ofertas. É isso aí.",
    "corrections": []
  },
  {
    "id": 53,
    "startSec": 921,
    "timestamp": "15:21",
    "speakerId": "host1",
    "section": "Mecanismos, Cultura Local & Ofertas Globais",
    "startLine": 126,
    "endLine": 127,
    "originalText": "E com relação à parte da VSL, né? A gente falou de criativo, né? que você as métricas que você analisa e quais são as métricas da VSL ali, com uma boa estrutura de VSL para você escalar,",
    "correctedText": "E com relação à parte da VSL, né? A gente falou de criativo, né? que você as métricas que você analisa e quais são as métricas da VSL ali, com uma boa estrutura de VSL para você escalar,",
    "corrections": []
  },
  {
    "id": 54,
    "startSec": 928,
    "timestamp": "15:28",
    "speakerId": "dan",
    "section": "Mecanismos, Cultura Local & Ofertas Globais",
    "startLine": 127,
    "endLine": 128,
    "originalText": "cara. Eh, estrutura de VCL, quando você fala assim a nível de COP, você diz ou",
    "correctedText": "Cara. Eh, estrutura de VSL, quando você fala assim a nível de copy, você diz ou",
    "corrections": [
      {
        "from": "VCL",
        "to": "VSL",
        "reason": "Sigla VSL (Video Sales Letter) transcrita como \"VCL\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "COP",
        "to": "copy",
        "reason": "Termo \"copy\" / \"copywriter\" transcrito como \"COP\"",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 55,
    "startSec": 936,
    "timestamp": "15:36",
    "speakerId": "host1",
    "section": "Mecanismos, Cultura Local & Ofertas Globais",
    "startLine": 128,
    "endLine": 128,
    "originalText": "COP, métricas,",
    "correctedText": "Copy, métricas,",
    "corrections": [
      {
        "from": "COP",
        "to": "copy",
        "reason": "Termo \"copy\" / \"copywriter\" transcrito como \"COP\"",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 56,
    "startSec": 936,
    "timestamp": "15:36",
    "speakerId": "dan",
    "section": "Mecanismos, Cultura Local & Ofertas Globais",
    "startLine": 128,
    "endLine": 133,
    "originalText": "é igual, igual eu falei, a gente normalmente recebe validado, né? Então eu nunca me especializei tanto em cópia, mas já transcrevi várias e tal, mas assim eh não é algo que a gente foca tanto, né? Tipo, ah, como é que essa VSL foi construída? a gente foca em quê? Qual que é o mecanismo da da do VSL, né? É vinagre de maçã, é baking soda, porque são crenças ali, por exemplo, se eu chegar, ah, o cara escreveu uma VSL, às vezes fala, acontece também, o produtor fala que é validado e aí não tem nada validado. É, o cara tá jogando para você só porque ele quer grana e trazer algo novo para você. E aí chega com o mecanismo nada a ver, acerola, por exemplo, um mecanismo de solução, cara, qualquer outra coisa, piqui, tá ligado? Pô, os gringo não sabe",
    "correctedText": "É igual, igual eu falei, a gente normalmente recebe validado, né? Então eu nunca me especializei tanto em cópia, mas já transcrevi várias e tal, mas assim eh não é algo que a gente foca tanto, né? Tipo, ah, como é que essa VSL foi construída? a gente foca em quê? Qual que é o mecanismo da da do VSL, né? É vinagre de maçã, é baking soda, porque são crenças ali, por exemplo, se eu chegar, ah, o cara escreveu uma VSL, às vezes fala, acontece também, o produtor fala que é validado e aí não tem nada validado. É, o cara tá jogando para você só porque ele quer grana e trazer algo novo para você. E aí chega com o mecanismo nada a ver, acerola, por exemplo, um mecanismo de solução, cara, qualquer outra coisa, pequi, tá ligado? Pô, os gringo não sabe",
    "corrections": [
      {
        "from": "piqui",
        "to": "pequi",
        "reason": "Grafia correta do fruto pequi",
        "category": "Nomes & Marcas"
      }
    ]
  },
  {
    "id": 57,
    "startSec": 986,
    "timestamp": "16:26",
    "speakerId": "dan",
    "section": "Mecanismos, Cultura Local & Ofertas Globais",
    "startLine": 134,
    "endLine": 134,
    "originalText": "que que que é isso, entendeu? Então não vai vingar lá fora, sacou? Então assim, a gente",
    "correctedText": "Que que que é isso, entendeu? Então não vai vingar lá fora, sacou? Então assim, a gente",
    "corrections": []
  },
  {
    "id": 58,
    "startSec": 986,
    "timestamp": "16:26",
    "speakerId": "host1",
    "section": "Mecanismos, Cultura Local & Ofertas Globais",
    "startLine": 134,
    "endLine": 135,
    "originalText": "Ah, ah, então precisa ter um pouquinho de conhecimento sobre tal produto. Eu já ouvi fala: \"Ah, cultura da cultura\".",
    "correctedText": "Ah, ah, então precisa ter um pouquinho de conhecimento sobre tal produto. Eu já ouvi fala: \"Ah, cultura da cultura\".",
    "corrections": []
  },
  {
    "id": 59,
    "startSec": 994,
    "timestamp": "16:34",
    "speakerId": "dan",
    "section": "Mecanismos, Cultura Local & Ofertas Globais",
    "startLine": 135,
    "endLine": 137,
    "originalText": "precisa da cultura lá fora, porque se não, se você não entender, vamos supor, ah, cara, eu quero começar a criar minhas VSLs. Se você for escrever qualquer oferta pra Índia, para qualquer que país, você precisa escrever algo que seja da cultura, crença daquela daquela população, entendeu?",
    "correctedText": "Precisa da cultura lá fora, porque se não, se você não entender, vamos supor, ah, cara, eu quero começar a criar minhas VSLs. Se você for escrever qualquer oferta pra Índia, para qualquer que país, você precisa escrever algo que seja da cultura, crença daquela daquela população, entendeu?",
    "corrections": []
  },
  {
    "id": 60,
    "startSec": 1015,
    "timestamp": "16:55",
    "speakerId": "host1",
    "section": "Mecanismos, Cultura Local & Ofertas Globais",
    "startLine": 138,
    "endLine": 138,
    "originalText": "E se for algo que é universal, as pessoas conhecem e você consegue aplicar, você acha que fica muito aberto?",
    "correctedText": "E se for algo que é universal, as pessoas conhecem e você consegue aplicar, você acha que fica muito aberto?",
    "corrections": []
  },
  {
    "id": 61,
    "startSec": 1025,
    "timestamp": "17:05",
    "speakerId": "dan",
    "section": "Mecanismos, Cultura Local & Ofertas Globais",
    "startLine": 139,
    "endLine": 139,
    "originalText": "Não, tudo é oferta, né? Mas a, mas a questão da cultura, ela é bem mais certeira, né?",
    "correctedText": "Não, tudo é oferta, né? Mas a, mas a questão da cultura, ela é bem mais certeira, né?",
    "corrections": []
  },
  {
    "id": 62,
    "startSec": 1025,
    "timestamp": "17:05",
    "speakerId": "host1",
    "section": "Mecanismos, Cultura Local & Ofertas Globais",
    "startLine": 139,
    "endLine": 139,
    "originalText": "Entendi.",
    "correctedText": "Entendi.",
    "corrections": []
  },
  {
    "id": 63,
    "startSec": 1030,
    "timestamp": "17:10",
    "speakerId": "dan",
    "section": "Mecanismos, Cultura Local & Ofertas Globais",
    "startLine": 140,
    "endLine": 143,
    "originalText": "Sim. Por exemplo, a questão de limão, se eu não me engano, limão é bem culto assim universal, para emagrecer, entendeu? Então assim, quase todo mundo tem, o mundo inteiro tem essa crença. Então é algo mais fácil de você validar mundialmente, né? Tipo rodando worldwide, que a gente fala, né? Então, eh, tem essas coisinhas, mas a gente prefere às vezes focar mais o que, principalmente Estados Estados Unidos, que tá maior escala nossa, né? A gente foca mais nesses mecanismos que cria por lá mesmo.",
    "correctedText": "Sim. Por exemplo, a questão de limão, se eu não me engano, limão é bem culto assim universal, para emagrecer, entendeu? Então assim, quase todo mundo tem, o mundo inteiro tem essa crença. Então é algo mais fácil de você validar mundialmente, né? Tipo rodando worldwide, que a gente fala, né? Então, eh, tem essas coisinhas, mas a gente prefere às vezes focar mais o que, principalmente Estados Estados Unidos, que tá maior escala nossa, né? A gente foca mais nesses mecanismos que cria por lá mesmo.",
    "corrections": []
  },
  {
    "id": 64,
    "startSec": 1055,
    "timestamp": "17:35",
    "speakerId": "host1",
    "section": "Mecanismos, Cultura Local & Ofertas Globais",
    "startLine": 143,
    "endLine": 143,
    "originalText": "Eu vi que você falou bastante",
    "correctedText": "Eu vi que você falou bastante",
    "corrections": []
  },
  {
    "id": 65,
    "startSec": 1062,
    "timestamp": "17:42",
    "speakerId": "host1",
    "section": "Criativos com IA, Avatares & Segmentação Meta",
    "startLine": 144,
    "endLine": 146,
    "originalText": "que você testa muito. Eu quero fazer uma pergunta aqui que eu acho que muita gente deve ter dúvida aí em casa, né? Que é o quê? Criativo de pessoa real ou criativo de inteligência artificial? Que que você acha que é melhor?",
    "correctedText": "Que você testa muito. Eu quero fazer uma pergunta aqui que eu acho que muita gente deve ter dúvida aí em casa, né? Que é o quê? Criativo de pessoa real ou criativo de inteligência artificial? Que que você acha que é melhor?",
    "corrections": []
  },
  {
    "id": 66,
    "startSec": 1074,
    "timestamp": "17:54",
    "speakerId": "host2",
    "section": "Criativos com IA, Avatares & Segmentação Meta",
    "startLine": 146,
    "endLine": 147,
    "originalText": "Vamos entrar no papo de [risadas] porque hoje, bora ser ser sincero, antigamente até dava para saber qual vídeo era feito por inteligência artificial.",
    "correctedText": "Vamos entrar no papo de [risadas] porque hoje, bora ser ser sincero, antigamente até dava para saber qual vídeo era feito por inteligência artificial.",
    "corrections": []
  },
  {
    "id": 67,
    "startSec": 1082,
    "timestamp": "18:02",
    "speakerId": "dan",
    "section": "Criativos com IA, Avatares & Segmentação Meta",
    "startLine": 147,
    "endLine": 147,
    "originalText": "Uhum.",
    "correctedText": "Uhum.",
    "corrections": []
  },
  {
    "id": 68,
    "startSec": 1087,
    "timestamp": "18:07",
    "speakerId": "host2",
    "section": "Criativos com IA, Avatares & Segmentação Meta",
    "startLine": 148,
    "endLine": 148,
    "originalText": "Hoje é só se você tá muito ali, seu cérebro acaba identificando alguns padrões, né? Tá bem difícil. Mas em questão de utilizar para vender, como que você vê essa situação?",
    "correctedText": "Hoje é só se você tá muito ali, seu cérebro acaba identificando alguns padrões, né? Tá bem difícil. Mas em questão de utilizar para vender, como que você vê essa situação?",
    "corrections": []
  },
  {
    "id": 69,
    "startSec": 1098,
    "timestamp": "18:18",
    "speakerId": "dan",
    "section": "Criativos com IA, Avatares & Segmentação Meta",
    "startLine": 149,
    "endLine": 155,
    "originalText": "Cara, hoje a gente praticamente produz 100% tudo com avatares, né? 100% 100%. Hoje a gente não usa deep fake, a gente não usa eh não contrata é influenciador, atrizes, nada, né? Porque o nosso fluxo é muito grande, né? Tipo, antigamente tinha esse investimento, as operações assim, mas eh que começou assim bem no no no Nutra info aqui no Brasil e também expandiu para fora. Tinha muita parada de contratar atrizes, atores. Hoje em dia não tem essas necessidades mais. Tipo, até a gente mesmo, igual você falou, acaba caindo em cara isso aqui é real. Na hora que você dá uma olhada, fala: \"Cara, isso aqui é real\".",
    "correctedText": "Cara, hoje a gente praticamente produz 100% tudo com avatares, né? 100% 100%. Hoje a gente não usa deep fake, a gente não usa eh não contrata é influenciador, atrizes, nada, né? Porque o nosso fluxo é muito grande, né? Tipo, antigamente tinha esse investimento, as operações assim, mas eh que começou assim bem no no no Nutra info aqui no Brasil e também expandiu para fora. Tinha muita parada de contratar atrizes, atores. Hoje em dia não tem essas necessidades mais. Tipo, até a gente mesmo, igual você falou, acaba caindo em cara isso aqui é real. Na hora que você dá uma olhada, fala: \"Cara, isso aqui é real\".",
    "corrections": []
  },
  {
    "id": 70,
    "startSec": 1141,
    "timestamp": "19:01",
    "speakerId": "host1",
    "section": "Criativos com IA, Avatares & Segmentação Meta",
    "startLine": 156,
    "endLine": 160,
    "originalText": "Nós estávamos vendo umas ofertas agora ali no almoço, né? Que bem era difícil. Então eu ouço falar das duas moedas, né, dos dois lados da moeda, né? Criativo com IA não converte, precisa ter a pessoa real ali fazendo. E eu ouço falar o que você acabou de me falar, que você hoje roda 100% com inteligência artificial e funciona muito bem. Eh, você acha que depende do tipo de oferta? Eh, o que que ela precisa est atrelada? Eh, qual o tipo de funil?",
    "correctedText": "Nós estávamos vendo umas ofertas agora ali no almoço, né? Que bem era difícil. Então eu ouço falar das duas moedas, né, dos dois lados da moeda, né? Criativo com IA não converte, precisa ter a pessoa real ali fazendo. E eu ouço falar o que você acabou de me falar, que você hoje roda 100% com inteligência artificial e funciona muito bem. Eh, você acha que depende do tipo de oferta? Eh, o que que ela precisa estar atrelada? Eh, qual o tipo de funil?",
    "corrections": [
      {
        "from": "est atrelada",
        "to": "estar atrelada",
        "reason": "Verbo \"estar\" truncado como \"est\"",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 71,
    "startSec": 1172,
    "timestamp": "19:32",
    "speakerId": "dan",
    "section": "Criativos com IA, Avatares & Segmentação Meta",
    "startLine": 161,
    "endLine": 165,
    "originalText": "Eh, cara, eu não, né? Não tem nem como falar que eu acredito porque eu tenho resultado gerando 100% coná, então eu sou a prova viva disso. E até pelo fato que tá evoluindo cada vez mais, né? Então não tem como. Iar realmente tá tá ficando algo 100% natural praticamente. Tipo, mas daqui um ano eu acredito que realmente vai ser mais difícil de você falar, cara, o que é, o que não é. Então hoje como a gente tem um luxo muito alto de teste, só o avatar em si não vai fazer milagre. E olha que engraçado, né? Você pode, a gente tem muito teste, tem um fluxo muito alto de teste de avatares.",
    "correctedText": "Eh, cara, eu não, né? Não tem nem como falar que eu acredito porque eu tenho resultado gerando 100% com IA, então eu sou a prova viva disso. E até pelo fato que tá evoluindo cada vez mais, né? Então não tem como. IA realmente tá tá ficando algo 100% natural praticamente. Tipo, mas daqui um ano eu acredito que realmente vai ser mais difícil de você falar, cara, o que é, o que não é. Então hoje como a gente tem um fluxo muito alto de teste, só o avatar em si não vai fazer milagre. E olha que engraçado, né? Você pode, a gente tem muito teste, tem um fluxo muito alto de teste de avatares.",
    "corrections": [
      {
        "from": "coná",
        "to": "com IA",
        "reason": "Erro de ASR ao transcrever \"com IA\" falado rapidamente",
        "category": "IA & Tecnologia"
      },
      {
        "from": "Iar",
        "to": "IA",
        "reason": "Erro de ASR para a sigla \"IA\" (Inteligência Artificial)",
        "category": "IA & Tecnologia"
      },
      {
        "from": "um luxo muito alto",
        "to": "um fluxo muito alto",
        "reason": "Palavra \"fluxo\" transcrita como \"luxo\"",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 72,
    "startSec": 1207,
    "timestamp": "20:07",
    "speakerId": "host1",
    "section": "Criativos com IA, Avatares & Segmentação Meta",
    "startLine": 165,
    "endLine": 165,
    "originalText": "Uhum.",
    "correctedText": "Uhum.",
    "corrections": []
  },
  {
    "id": 73,
    "startSec": 1211,
    "timestamp": "20:11",
    "speakerId": "dan",
    "section": "Criativos com IA, Avatares & Segmentação Meta",
    "startLine": 166,
    "endLine": 171,
    "originalText": "Então a gente escreve uma COP, faz algumas vendas, só que a gente passa ele para uma outra fase que é o teste de avatar. Então, se a gente criou um, fez um criativo ali com um avatar, sei lá, branco, tal, mais jovem, sei lá, derramando vinagre de maçã e fazendo uma receita, a gente gera o mesmo movimento, o mesmo cenário, só que com outros avatares, negro, magro, gordo, asiático, mulher, homem, mé, cara, a mesma cópia, mesma cópia e mesmo ângulo, tipo assim, tudo igual, só mudando a só mudando o avatar. E isso aí traz um resultado, às vezes até traz, sei lá, um cara tatuado e um cara tatuado careca e um cara tatuado com cabelo, tipo, mano, teste de avatar, teste de avatar, cara.",
    "correctedText": "Então a gente escreve uma copy, faz algumas vendas, só que a gente passa ele para uma outra fase que é o teste de avatar. Então, se a gente criou um, fez um criativo ali com um avatar, sei lá, branco, tal, mais jovem, sei lá, derramando vinagre de maçã e fazendo uma receita, a gente gera o mesmo movimento, o mesmo cenário, só que com outros avatares, negro, magro, gordo, asiático, mulher, homem, mé, cara, a mesma copy, mesma copy e mesmo ângulo, tipo assim, tudo igual, só mudando a só mudando o avatar. E isso aí traz um resultado, às vezes até traz, sei lá, um cara tatuado e um cara tatuado careca e um cara tatuado com cabelo, tipo, mano, teste de avatar, teste de avatar, cara.",
    "corrections": [
      {
        "from": "COP",
        "to": "copy",
        "reason": "Termo \"copy\" / \"copywriter\" transcrito como \"COP\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "mesma cópia",
        "to": "mesma copy",
        "reason": "Termo \"copy\" transcrito como \"cópia\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "mesma cópia",
        "to": "mesma copy",
        "reason": "Termo \"copy\" transcrito como \"cópia\"",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 74,
    "startSec": 1252,
    "timestamp": "20:52",
    "speakerId": "host2",
    "section": "Criativos com IA, Avatares & Segmentação Meta",
    "startLine": 171,
    "endLine": 173,
    "originalText": "Se Olha, olha, olha que bizarro. Eu se qualquer pessoa aí que usa o TikTok vai ver que vai aparecer alguns anúncios feitos com inteligência artificial. E eu vi o anúncio, o mesmo anúncio três vezes, só com um avatar diferente. Um era o branco, o outro era asiático, o era um pouquinho mais forte.",
    "correctedText": "Se Olha, olha, olha que bizarro. Eu se qualquer pessoa aí que usa o TikTok vai ver que vai aparecer alguns anúncios feitos com inteligência artificial. E eu vi o anúncio, o mesmo anúncio três vezes, só com um avatar diferente. Um era o branco, o outro era asiático, o era um pouquinho mais forte.",
    "corrections": []
  },
  {
    "id": 75,
    "startSec": 1274,
    "timestamp": "21:14",
    "speakerId": "dan",
    "section": "Criativos com IA, Avatares & Segmentação Meta",
    "startLine": 174,
    "endLine": 174,
    "originalText": "Faz isso, a gente faz isso aí.",
    "correctedText": "Faz isso, a gente faz isso aí.",
    "corrections": []
  },
  {
    "id": 76,
    "startSec": 1274,
    "timestamp": "21:14",
    "speakerId": "host2",
    "section": "Criativos com IA, Avatares & Segmentação Meta",
    "startLine": 174,
    "endLine": 174,
    "originalText": "E era a mesma situação. É uma loucura.",
    "correctedText": "E era a mesma situação. É uma loucura.",
    "corrections": []
  },
  {
    "id": 77,
    "startSec": 1274,
    "timestamp": "21:14",
    "speakerId": "dan",
    "section": "Criativos com IA, Avatares & Segmentação Meta",
    "startLine": 174,
    "endLine": 174,
    "originalText": "Um avatar médico, negro, pessoica. É. É.",
    "correctedText": "Um avatar médico, negro, pessoa [idosa/asiática]. É. É.",
    "corrections": [
      {
        "from": "pessoica",
        "to": "pessoa [idosa/asiática]",
        "reason": "Palavra indistinta no áudio original (\"pessoica\")",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 78,
    "startSec": 1280,
    "timestamp": "21:20",
    "speakerId": "host1",
    "section": "Criativos com IA, Avatares & Segmentação Meta",
    "startLine": 175,
    "endLine": 175,
    "originalText": "Aí a galera aí de casa tá se perguntando, ah, por que que isso acontece?",
    "correctedText": "Aí a galera aí de casa tá se perguntando, ah, por que que isso acontece?",
    "corrections": []
  },
  {
    "id": 79,
    "startSec": 1280,
    "timestamp": "21:20",
    "speakerId": "dan",
    "section": "Criativos com IA, Avatares & Segmentação Meta",
    "startLine": 175,
    "endLine": 179,
    "originalText": "Se identifica, pô. Exatamente, cara. Cada um se identifica com a com a sua raça, vamos dizer assim. Entendeu? Não tem Não é que se desconecta, mas tem mais conexão, você sente mais, entendeu? Tipo, uma pessoa um pouquinho mais parecida contigo. Isso, entendeu? Pô, o asiático vai sentir mais dentro de um ou mais tipo até mais confiante às vezes de clicar",
    "correctedText": "Se identifica, pô. Exatamente, cara. Cada um se identifica com a com a sua raça, vamos dizer assim. Entendeu? Não tem Não é que se desconecta, mas tem mais conexão, você sente mais, entendeu? Tipo, uma pessoa um pouquinho mais parecida contigo. Isso, entendeu? Pô, o asiático vai sentir mais dentro de um ou mais tipo até mais confiante às vezes de clicar",
    "corrections": []
  },
  {
    "id": 80,
    "startSec": 1298,
    "timestamp": "21:38",
    "speakerId": "host1",
    "section": "Criativos com IA, Avatares & Segmentação Meta",
    "startLine": 179,
    "endLine": 179,
    "originalText": "senso de pertencimento, né?",
    "correctedText": "Senso de pertencimento, né?",
    "corrections": []
  },
  {
    "id": 81,
    "startSec": 1308,
    "timestamp": "21:48",
    "speakerId": "dan",
    "section": "Criativos com IA, Avatares & Segmentação Meta",
    "startLine": 180,
    "endLine": 180,
    "originalText": "É, entendeu? De comunidade fala muito.",
    "correctedText": "É, entendeu? De comunidade fala muito.",
    "corrections": []
  },
  {
    "id": 82,
    "startSec": 1311,
    "timestamp": "21:51",
    "speakerId": "host2",
    "section": "Criativos com IA, Avatares & Segmentação Meta",
    "startLine": 181,
    "endLine": 182,
    "originalText": "E teve uma atualização do Facebook que eu acho que favorece muito isso, que hoje ele segmenta a partir do criativo. Eu acho que isso explica muita coisa também.",
    "correctedText": "E teve uma atualização do Facebook que eu acho que favorece muito isso, que hoje ele segmenta a partir do criativo. Eu acho que isso explica muita coisa também.",
    "corrections": []
  },
  {
    "id": 83,
    "startSec": 1323,
    "timestamp": "22:03",
    "speakerId": "dan",
    "section": "Criativos com IA, Avatares & Segmentação Meta",
    "startLine": 183,
    "endLine": 188,
    "originalText": "Isso aí, eu vou cara, é, a gente a gente tem esse fluxo até por causa disso, né? Então eu acredito muito no, cara, não tem porqu uma plataforma tão inteligente, mas é porque muita gente é contra as atualizações. Eu acredito que é uma estratégia de, pô, você tem que analisar os dados, mas você também tem que entender que a plataforma tá se atualizando e que ela tá trazendo estratégia para você otimizar, né? Que por exemplo, essa atualização aí tava lendo sobre algo essa semana sobre que era a fadiga de criativos, que é algo que a meta apostou já tem muito tempo na real. E aí ela fala sobre isso de tipo tem às vezes você produz tanto criativo, mas é tudo o mesmo ângulo que da fatiga, tipo não vai mudar a fatia, entendeu? E acaba que você não tem antigamente o pessoal testava, né? Ah, eu vou gravar esse criativo agora com uma blusa azul, com uma blusa rosa. A",
    "correctedText": "Isso aí, eu vou cara, é, a gente a gente tem esse fluxo até por causa disso, né? Então eu acredito muito no, cara, não tem porqu uma plataforma tão inteligente, mas é porque muita gente é contra as atualizações. Eu acredito que é uma estratégia de, pô, você tem que analisar os dados, mas você também tem que entender que a plataforma tá se atualizando e que ela tá trazendo estratégia para você otimizar, né? Que por exemplo, essa atualização aí tava lendo sobre algo essa semana sobre que era a fadiga de criativos, que é algo que a meta apostou já tem muito tempo na real. E aí ela fala sobre isso de tipo tem às vezes você produz tanto criativo, mas é tudo o mesmo ângulo que dá fadiga, tipo não vai mudar a fatia, entendeu? E acaba que você não tem antigamente o pessoal testava, né? Ah, eu vou gravar esse criativo agora com uma blusa azul, com uma blusa rosa. A",
    "corrections": [
      {
        "from": "da fatiga",
        "to": "dá fadiga",
        "reason": "Ortografia correta: dá fadiga",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 84,
    "startSec": 1370,
    "timestamp": "22:50",
    "speakerId": "dan",
    "section": "Criativos com IA, Avatares & Segmentação Meta",
    "startLine": 189,
    "endLine": 189,
    "originalText": "mesma pessoa só trocando, sem casaco, casaco, só trocando ali a E muda, muda. Exitado muda.",
    "correctedText": "Mesma pessoa só trocando, sem casaco, casaco, só trocando ali a E muda, muda. Resultado muda.",
    "corrections": [
      {
        "from": "Exitado muda",
        "to": "Resultado muda",
        "reason": "Erro de ASR para \"Resultado muda\"",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 85,
    "startSec": 1380,
    "timestamp": "23:00",
    "speakerId": "host1",
    "section": "Spy, Swipe File & Adaptação de Formatos",
    "startLine": 190,
    "endLine": 190,
    "originalText": "Se você então hoje, se o cara ele fosse criar, sei lá, um criativo com inteligência artificial, você deu o exemplo do vinagre de maçã.",
    "correctedText": "Se você então hoje, se o cara ele fosse criar, sei lá, um criativo com inteligência artificial, você deu o exemplo do vinagre de maçã.",
    "corrections": []
  },
  {
    "id": 86,
    "startSec": 1386,
    "timestamp": "23:06",
    "speakerId": "dan",
    "section": "Spy, Swipe File & Adaptação de Formatos",
    "startLine": 191,
    "endLine": 191,
    "originalText": "Uhum.",
    "correctedText": "Uhum.",
    "corrections": []
  },
  {
    "id": 87,
    "startSec": 1386,
    "timestamp": "23:06",
    "speakerId": "host1",
    "section": "Spy, Swipe File & Adaptação de Formatos",
    "startLine": 191,
    "endLine": 192,
    "originalText": "o que seria de uma forma prática, eh, além do avatar, né, que nós já falamos, o que seria realmente o diferencial pra gente conseguir de fato eh diferenciar esses anúncios, criar um nesse estilo, outro nesse estilo, além do avatar?",
    "correctedText": "O que seria de uma forma prática, eh, além do avatar, né, que nós já falamos, o que seria realmente o diferencial pra gente conseguir de fato eh diferenciar esses anúncios, criar um nesse estilo, outro nesse estilo, além do avatar?",
    "corrections": []
  },
  {
    "id": 88,
    "startSec": 1402,
    "timestamp": "23:22",
    "speakerId": "dan",
    "section": "Spy, Swipe File & Adaptação de Formatos",
    "startLine": 193,
    "endLine": 200,
    "originalText": "Cara, eh na minha empresa a gente não é muito de reinventar a roda, então [limpando a garganta] hoje a gente tem um spy muito bom. O que que é spy? Eh, são pessoas que realmente ficam o dia inteiro procurando anúncios do mesmo nicho ou de outros nichos e traz pra empresa num numa em uma área que a gente chama de swipe file. Então, swipe file, para quem não sabe, é um, vamos dizer assim, um uma área ou um painel que vai ter todas as ofertas mineradas, onde que a pessoa salva com todas as informações, qual nicho, se é VCL, às vezes até salva VCL, transcreve e tudo mais. Então, deixa aquele aquela biblioteca de criativos e ofertas rica de informações. Por quê? Se é para você identificar e não tipo assim querer reinventar a roda, mas falar assim: \"Cara, eu preciso seguir esse",
    "correctedText": "Cara, eh na minha empresa a gente não é muito de reinventar a roda, então [limpando a garganta] hoje a gente tem um spy muito bom. O que que é spy? Eh, são pessoas que realmente ficam o dia inteiro procurando anúncios do mesmo nicho ou de outros nichos e traz pra empresa num numa em uma área que a gente chama de swipe file. Então, swipe file, para quem não sabe, é um, vamos dizer assim, um uma área ou um painel que vai ter todas as ofertas mineradas, onde que a pessoa salva com todas as informações, qual nicho, se é VSL, às vezes até salva VSL, transcreve e tudo mais. Então, deixa aquele aquela biblioteca de criativos e ofertas rica de informações. Por quê? Se é para você identificar e não tipo assim querer reinventar a roda, mas falar assim: \"Cara, eu preciso seguir esse",
    "corrections": [
      {
        "from": "VCL",
        "to": "VSL",
        "reason": "Sigla VSL (Video Sales Letter) transcrita como \"VCL\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "VCL",
        "to": "VSL",
        "reason": "Sigla VSL (Video Sales Letter) transcrita como \"VCL\"",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 89,
    "startSec": 1453,
    "timestamp": "24:13",
    "speakerId": "dan",
    "section": "Spy, Swipe File & Adaptação de Formatos",
    "startLine": 201,
    "endLine": 207,
    "originalText": "caminho aqui porque isso aqui tá validado.\" Então, hoje a gente trabalha muito com o que já tem, que o o time já alimenta, mas o que já tem validado no mercado e começa a adaptar para aquilo que tá vendendo dentro da empresa. Então, pô, a gente pega esse criativo que tá vendendo com vinagre de maçã e o cara tá na cozinha, a gente vê um criativo cara, por exemplo, eh, pegando um pedaço de carne no mercado e abrindo e tal, que lá tá com, vou até falar questão de res orgânico, TikTok orgânico, muita visualização. E o cara tá viralizado por causa dessa desse formato cenário no mercado. a gente pega o cara abrindo um vinagre de maçã no mercado e aí você começa a mudar o formato, entendeu? Então, com isso você começa replicar o mesmo criativo",
    "correctedText": "Caminho aqui porque isso aqui tá validado.\" Então, hoje a gente trabalha muito com o que já tem, que o o time já alimenta, mas o que já tem validado no mercado e começa a adaptar para aquilo que tá vendendo dentro da empresa. Então, pô, a gente pega esse criativo que tá vendendo com vinagre de maçã e o cara tá na cozinha, a gente vê um criativo cara, por exemplo, eh, pegando um pedaço de carne no mercado e abrindo e tal, que lá tá com, vou até falar questão de Reels orgânico, TikTok orgânico, muita visualização. E o cara tá viralizado por causa dessa desse formato cenário no mercado. a gente pega o cara abrindo um vinagre de maçã no mercado e aí você começa a mudar o formato, entendeu? Então, com isso você começa replicar o mesmo criativo",
    "corrections": [
      {
        "from": "res orgânico",
        "to": "Reels orgânico",
        "reason": "Termo \"Reels\" transcrito como \"res\"",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 90,
    "startSec": 1499,
    "timestamp": "24:59",
    "speakerId": "dan",
    "section": "Spy, Swipe File & Adaptação de Formatos",
    "startLine": 208,
    "endLine": 210,
    "originalText": "validado, só que em formato diferente, às vezes derramando o vinagre de maçã na perna de alguém, no braço, na barriga ou tem vários formatos. Hoje comá, não sei se vocês já viram, mas aqueles perfis de chineses derramando alguma coisa assim e derrete a gordura. Não sei se já chegaram a ver algumas coisinhas assim.",
    "correctedText": "Validado, só que em formato diferente, às vezes derramando o vinagre de maçã na perna de alguém, no braço, na barriga ou tem vários formatos. Hoje com IA, não sei se vocês já viram, mas aqueles perfis de chineses derramando alguma coisa assim e derrete a gordura. Não sei se já chegaram a ver algumas coisinhas assim.",
    "corrections": [
      {
        "from": "comá",
        "to": "com IA",
        "reason": "Erro de ASR ao transcrever \"com IA\" falado rapidamente",
        "category": "IA & Tecnologia"
      }
    ]
  },
  {
    "id": 91,
    "startSec": 1518,
    "timestamp": "25:18",
    "speakerId": "host1",
    "section": "Spy, Swipe File & Adaptação de Formatos",
    "startLine": 211,
    "endLine": 211,
    "originalText": "Ainda não",
    "correctedText": "Ainda não",
    "corrections": []
  },
  {
    "id": 92,
    "startSec": 1518,
    "timestamp": "25:18",
    "speakerId": "host2",
    "section": "Spy, Swipe File & Adaptação de Formatos",
    "startLine": 211,
    "endLine": 211,
    "originalText": "é é muito parecido com tipo de criativo para Native, né?",
    "correctedText": "É é muito parecido com tipo de criativo para Native, né?",
    "corrections": []
  },
  {
    "id": 93,
    "startSec": 1521,
    "timestamp": "25:21",
    "speakerId": "dan",
    "section": "Spy, Swipe File & Adaptação de Formatos",
    "startLine": 212,
    "endLine": 213,
    "originalText": "É. Entendeu? Então, eh, quando você começa a acertar um formato desse, você vê, pô, isso aqui é mais, isso aqui é o GC, isso aqui é formato podcast, que que tá dando melhor, mas você consegue mesclar e adaptar para para aquele estilo, aquele formato, né?",
    "correctedText": "É. Entendeu? Então, eh, quando você começa a acertar um formato desse, você vê, pô, isso aqui é mais, isso aqui é UGC, isso aqui é formato podcast, que que tá dando melhor, mas você consegue mesclar e adaptar para para aquele estilo, aquele formato, né?",
    "corrections": [
      {
        "from": "o GC",
        "to": "UGC",
        "reason": "Sigla UGC (User-Generated Content) transcrita como \"o GC\"",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 94,
    "startSec": 1536,
    "timestamp": "25:36",
    "speakerId": "host1",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 214,
    "endLine": 215,
    "originalText": "Então, beleza, a gente entendeu aqui como funciona a lógica do do criativo, né? Como que a gente pode alternar depois do criativo? Qual é a etapa principal crucial que precisa ter depois que a pessoa se interessou pelo aplicativo? Qual que etapa que vem depois dessa?",
    "correctedText": "Então, beleza, a gente entendeu aqui como funciona a lógica do do criativo, né? Como que a gente pode alternar depois do criativo? Qual é a etapa principal crucial que precisa ter depois que a pessoa se interessou pelo aplicativo? Qual que etapa que vem depois dessa?",
    "corrections": []
  },
  {
    "id": 95,
    "startSec": 1552,
    "timestamp": "25:52",
    "speakerId": "dan",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 216,
    "endLine": 216,
    "originalText": "Como assim?",
    "correctedText": "Como assim?",
    "corrections": []
  },
  {
    "id": 96,
    "startSec": 1553,
    "timestamp": "25:53",
    "speakerId": "host1",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 217,
    "endLine": 218,
    "originalText": "Por exemplo, a pessoa se interessou pelo criativo, ela tá assistindo, se interessou. Aí talvez ela pode clicar em saiba mais. Depois que ela clica em saiba mais, ela cai",
    "correctedText": "Por exemplo, a pessoa se interessou pelo criativo, ela tá assistindo, se interessou. Aí talvez ela pode clicar em saiba mais. Depois que ela clica em saiba mais, ela cai",
    "corrections": []
  },
  {
    "id": 97,
    "startSec": 1559,
    "timestamp": "25:59",
    "speakerId": "dan",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 218,
    "endLine": 218,
    "originalText": "numa VSL, numa VSL, direto na VSL.",
    "correctedText": "Numa VSL, numa VSL, direto na VSL.",
    "corrections": []
  },
  {
    "id": 98,
    "startSec": 1559,
    "timestamp": "25:59",
    "speakerId": "host1",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 218,
    "endLine": 218,
    "originalText": "Uhum.",
    "correctedText": "Uhum.",
    "corrections": []
  },
  {
    "id": 99,
    "startSec": 1565,
    "timestamp": "26:05",
    "speakerId": "dan",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 219,
    "endLine": 219,
    "originalText": "Aí é uma hora de VSL e depois o checkout.",
    "correctedText": "Aí é uma hora de VSL e depois o checkout.",
    "corrections": []
  },
  {
    "id": 100,
    "startSec": 1565,
    "timestamp": "26:05",
    "speakerId": "host1",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 219,
    "endLine": 219,
    "originalText": "Hora de VSL. ela realmente assiste essa VSL de uma hora?",
    "correctedText": "Hora de VSL. ela realmente assiste essa VSL de uma hora?",
    "corrections": []
  },
  {
    "id": 101,
    "startSec": 1572,
    "timestamp": "26:12",
    "speakerId": "dan",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 220,
    "endLine": 222,
    "originalText": "Assiste, assiste. A gente vê uma queda, né? Cada vez mais, tipo, pessoas, eu acredito também pelo fato das redes sociais serem muito dopaminérgico e ficar muito tempo ali, a pessoa já não tem mais paciência, então tá caindo bastante a retenção. Mas sim, tem gente que assiste e faz a compra no final.",
    "correctedText": "Assiste, assiste. A gente vê uma queda, né? Cada vez mais, tipo, pessoas, eu acredito também pelo fato das redes sociais serem muito dopaminérgico e ficar muito tempo ali, a pessoa já não tem mais paciência, então tá caindo bastante a retenção. Mas sim, tem gente que assiste e faz a compra no final.",
    "corrections": []
  },
  {
    "id": 102,
    "startSec": 1588,
    "timestamp": "26:28",
    "speakerId": "host1",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 222,
    "endLine": 222,
    "originalText": "E isso é a pessoa assistiu uma hora de VSL, ela vai comprar,",
    "correctedText": "E isso é a pessoa assistiu uma hora de VSL, ela vai comprar,",
    "corrections": []
  },
  {
    "id": 103,
    "startSec": 1595,
    "timestamp": "26:35",
    "speakerId": "dan",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 223,
    "endLine": 223,
    "originalText": "vai comprar.",
    "correctedText": "Vai comprar.",
    "corrections": []
  },
  {
    "id": 104,
    "startSec": 1595,
    "timestamp": "26:35",
    "speakerId": "host1",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 223,
    "endLine": 223,
    "originalText": "O que converte mais o quiz, que a a pessoa clica ali no anúncio e cai num quiz ou a VSL ou",
    "correctedText": "O que converte mais o quiz, que a a pessoa clica ali no anúncio e cai num quiz ou a VSL ou",
    "corrections": []
  },
  {
    "id": 105,
    "startSec": 1595,
    "timestamp": "26:35",
    "speakerId": "dan",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 223,
    "endLine": 228,
    "originalText": "eu acredito que não é sobre o que vende mais ou porque tudo vende, tem advertoriais com produto direto que vende muito, só que tudo é oferta, entendeu? E a crença que tá hoje, né, rolando no mundo, notícias, por exemplo, que tá muito em alta hoje e a É, entendeu? Então, se você criar oferta sobre isso, cara, vai ter vários tipos, depende do preço. Como vou dar um exemplo, pô, um quiz com ticket de 10 vende muito mais do que uma VSL de uma hora. Não tem nem necessidade, entendeu?",
    "correctedText": "Eu acredito que não é sobre o que vende mais ou porque tudo vende, tem advertoriais com produto direto que vende muito, só que tudo é oferta, entendeu? E a crença que tá hoje, né, rolando no mundo, notícias, por exemplo, que tá muito em alta hoje e a É, entendeu? Então, se você criar oferta sobre isso, cara, vai ter vários tipos, depende do preço. Como vou dar um exemplo, pô, um quiz com ticket de 10 vende muito mais do que uma VSL de uma hora. Não tem nem necessidade, entendeu?",
    "corrections": []
  },
  {
    "id": 106,
    "startSec": 1638,
    "timestamp": "27:18",
    "speakerId": "host1",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 229,
    "endLine": 229,
    "originalText": "A VSL geralmente ela usa, você usa para agregar valor na no produto que é um pouco mais caro ou faz sentido fazer VL?",
    "correctedText": "A VSL geralmente ela usa, você usa para agregar valor na no produto que é um pouco mais caro ou faz sentido fazer VSL?",
    "corrections": [
      {
        "from": "fazer VL",
        "to": "fazer VSL",
        "reason": "Sigla VSL incompleta (\"VL\")",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 107,
    "startSec": 1645,
    "timestamp": "27:25",
    "speakerId": "dan",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 230,
    "endLine": 230,
    "originalText": "É, é um ticket médio, né? É um ticket, não é high ticket nem low, é um ticket mediano ali de, por exemplo, no no Nutra vai por uns 250 o ticket ali médio.",
    "correctedText": "É, é um ticket médio, né? É um ticket, não é high ticket nem low, é um ticket mediano ali de, por exemplo, no no Nutra vai por uns 250 o ticket ali médio.",
    "corrections": []
  },
  {
    "id": 108,
    "startSec": 1658,
    "timestamp": "27:38",
    "speakerId": "host1",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 231,
    "endLine": 231,
    "originalText": "É, pr infopruto, seria quanto médio?",
    "correctedText": "É, pr infoproduto, seria quanto médio?",
    "corrections": [
      {
        "from": "infopruto",
        "to": "infoproduto",
        "reason": "Erro recorrente de ASR para \"infoproduto\"",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 109,
    "startSec": 1663,
    "timestamp": "27:43",
    "speakerId": "dan",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 232,
    "endLine": 232,
    "originalText": "Cara, até onde os me lembro, é uns 37 é um ticket médio alto, então a galera roda",
    "correctedText": "Cara, até onde os me lembro, é uns 37 é um ticket médio alto, então a galera roda",
    "corrections": []
  },
  {
    "id": 110,
    "startSec": 1671,
    "timestamp": "27:51",
    "speakerId": "host1",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 233,
    "endLine": 233,
    "originalText": "pro americano é caro isso?",
    "correctedText": "Pro americano é caro isso?",
    "corrections": []
  },
  {
    "id": 111,
    "startSec": 1671,
    "timestamp": "27:51",
    "speakerId": "dan",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 233,
    "endLine": 237,
    "originalText": "Não é muito barato. É muito barato. É muito barato, mas é uma média aí de 27 a 37 até onde eu eu vendi infopruto. Global globalmente era era esse ticket aí. Só que aí depende também, né, cara? Tipo isso eu tô falando ticket de manifestação, emagrecimento, né? Info produto de emagrecimento. Agora renda extra. Renda extra a galera vai pagar mais caro. Uhum. Tem um produto de renda extra mesmo que quer 65 de infopruto, VSL e a galera compra. Entendeu? Então vai depender do nicho. Render isso, você consegue pedir mais. Pô, saúde às vezes nem tanto.",
    "correctedText": "Não é muito barato. É muito barato. É muito barato, mas é uma média aí de 27 a 37 até onde eu eu vendi infoproduto. Global globalmente era era esse ticket aí. Só que aí depende também, né, cara? Tipo isso eu tô falando ticket de manifestação, emagrecimento, né? Info produto de emagrecimento. Agora renda extra. Renda extra a galera vai pagar mais caro. Uhum. Tem um produto de renda extra mesmo que quer 65 de infoproduto, VSL e a galera compra. Entendeu? Então vai depender do nicho. Renda extra, você consegue pedir mais. Pô, saúde às vezes nem tanto.",
    "corrections": [
      {
        "from": "infopruto",
        "to": "infoproduto",
        "reason": "Erro recorrente de ASR para \"infoproduto\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "infopruto",
        "to": "infoproduto",
        "reason": "Erro recorrente de ASR para \"infoproduto\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "Render isso",
        "to": "Renda extra",
        "reason": "Erro de ASR para \"Renda extra\"",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 112,
    "startSec": 1704,
    "timestamp": "28:24",
    "speakerId": "host1",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 237,
    "endLine": 238,
    "originalText": "O que dizer pra pessoa que fala que até hoje VSL não vende, né? Mostra pra galera como tem esse mito, né? Ah, VSL não vende e tudo mais.",
    "correctedText": "O que dizer pra pessoa que fala que até hoje VSL não vende, né? Mostra pra galera como tem esse mito, né? Ah, VSL não vende e tudo mais.",
    "corrections": []
  },
  {
    "id": 113,
    "startSec": 1718,
    "timestamp": "28:38",
    "speakerId": "host2",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 239,
    "endLine": 239,
    "originalText": "Ah, aí é, eu já vi um real de um cara falando assim: \"Pô, quem que vai aguentar ficar uma hora na VSL?\" Isso me gerou uma dúvida, realmente.",
    "correctedText": "Ah, aí é, eu já vi um Reel de um cara falando assim: \"Pô, quem que vai aguentar ficar uma hora na VSL?\" Isso me gerou uma dúvida, realmente.",
    "corrections": [
      {
        "from": "um real de um cara",
        "to": "um Reel de um cara",
        "reason": "Termo \"Reel\" (Instagram) transcrito como \"real\"",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 114,
    "startSec": 1727,
    "timestamp": "28:47",
    "speakerId": "dan",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 240,
    "endLine": 242,
    "originalText": "Então é porque a gente não pode, principalmente a gente que é consciente, né? A gente tá vendendo para pessoas que são inconsciente do da estrutura do que é uma VSL. Se você falar sobre VSL, ela nem sabe o que que é, entendeu? E você pode até, né, falar: \"Não, ó, é um vídeo de venda, tal\". A pessoa,",
    "correctedText": "Então é porque a gente não pode, principalmente a gente que é consciente, né? A gente tá vendendo para pessoas que são inconsciente do da estrutura do que é uma VSL. Se você falar sobre VSL, ela nem sabe o que que é, entendeu? E você pode até, né, falar: \"Não, ó, é um vídeo de venda, tal\". A pessoa,",
    "corrections": []
  },
  {
    "id": 115,
    "startSec": 1745,
    "timestamp": "29:05",
    "speakerId": "host1",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 242,
    "endLine": 242,
    "originalText": "você falou uma coisa muito interessante, cara, inconsciente da estrutura.",
    "correctedText": "Você falou uma coisa muito interessante, cara, inconsciente da estrutura.",
    "corrections": []
  },
  {
    "id": 116,
    "startSec": 1745,
    "timestamp": "29:05",
    "speakerId": "dan",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 242,
    "endLine": 243,
    "originalText": "Isso. A pessoa é inconsciente. Se ela soubesse que aquilo lá é para venda, ela nem ia assistir, entendeu?",
    "correctedText": "Isso. A pessoa é inconsciente. Se ela soubesse que aquilo lá é para venda, ela nem ia assistir, entendeu?",
    "corrections": []
  },
  {
    "id": 117,
    "startSec": 1754,
    "timestamp": "29:14",
    "speakerId": "host1",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 243,
    "endLine": 243,
    "originalText": "Hum.",
    "correctedText": "Hum.",
    "corrections": []
  },
  {
    "id": 118,
    "startSec": 1759,
    "timestamp": "29:19",
    "speakerId": "dan",
    "section": "VSL de 1 Hora, Quiz, Ticket Médio & Consciência",
    "startLine": 244,
    "endLine": 248,
    "originalText": "Então você não tem que pensar da forma que você vê o mundo, você tem que pensar da forma que o lead vem vê o mundo, entendeu? Então não é sobre o que você sabe, é sobre o que as outras pessoas não sabem, entendeu? Então é muito mais isso é o erro às vezes de tipo da pessoa começar a vender, tentar vender algo na internet e de não tentar, porque a pessoa vai e fala: \"Isso aqui vende\". Mas fal por quê? Não, porque eu acho, eu sinto, por exemplo, vou falar um erro meu no início. Meu primeiro produto foi de ansiedade, porque eu sou um cara ansioso. Eu falei: \"Cara, mano, isso aqui vai vender para [ __ ] Quantas pessoas que eu não escuto, que fala, que é ansioso\". Mas eu mesmo nunca me tratei",
    "correctedText": "Então você não tem que pensar da forma que você vê o mundo, você tem que pensar da forma que o lead vem vê o mundo, entendeu? Então não é sobre o que você sabe, é sobre o que as outras pessoas não sabem, entendeu? Então é muito mais isso é o erro às vezes de tipo da pessoa começar a vender, tentar vender algo na internet e de não tentar, porque a pessoa vai e fala: \"Isso aqui vende\". Mas fal por quê? Não, porque eu acho, eu sinto, por exemplo, vou falar um erro meu no início. Meu primeiro produto foi de ansiedade, porque eu sou um cara ansioso. Eu falei: \"Cara, mano, isso aqui vai vender para [palavrão] Quantas pessoas que eu não escuto, que fala, que é ansioso\". Mas eu mesmo nunca me tratei",
    "corrections": [
      {
        "from": "[ __ ]",
        "to": "[palavrão]",
        "reason": "Censura automática de palavrão do YouTube mantida de forma legível",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 119,
    "startSec": 1798,
    "timestamp": "29:58",
    "speakerId": "dan",
    "section": "Big Nichos, Mounjaro, GLP-1 & Gummies",
    "startLine": 249,
    "endLine": 251,
    "originalText": "até hoje. Mesmo com dinheiro, eu nunca fui atrás de, ah, vou cuidar, não, que se [ __ ] Aí eu naquela época liso, quebrado, entendeu? com a ideia de, pô, vai vender. Não é sobre o que eu sinto, o que eu acho, o que eu vejo, é dados, pô. O que eu o que me faz ter constância porque eu tenho um time que fica o dia inteiro procurando o que vende, trazendo as coisas virais.",
    "correctedText": "Até hoje. Mesmo com dinheiro, eu nunca fui atrás de, ah, vou cuidar, não, que se [palavrão] Aí eu naquela época liso, quebrado, entendeu? com a ideia de, pô, vai vender. Não é sobre o que eu sinto, o que eu acho, o que eu vejo, é dados, pô. O que eu o que me faz ter constância porque eu tenho um time que fica o dia inteiro procurando o que vende, trazendo as coisas virais.",
    "corrections": [
      {
        "from": "[ __ ]",
        "to": "[palavrão]",
        "reason": "Censura automática de palavrão do YouTube mantida de forma legível",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 120,
    "startSec": 1822,
    "timestamp": "30:22",
    "speakerId": "host1",
    "section": "Big Nichos, Mounjaro, GLP-1 & Gummies",
    "startLine": 252,
    "endLine": 252,
    "originalText": "Uhum.",
    "correctedText": "Uhum.",
    "corrections": []
  },
  {
    "id": 121,
    "startSec": 1822,
    "timestamp": "30:22",
    "speakerId": "dan",
    "section": "Big Nichos, Mounjaro, GLP-1 & Gummies",
    "startLine": 253,
    "endLine": 258,
    "originalText": "Aí eu falo: \"Beleza, vamos para esse lado aqui, entendeu? Eu não vou vendo emagrecimento porque eu acho que é que escala, eu vendo porque escala, eu vendo porque eu sei que tem gente que faz números com isso e altos. Eu, por que que eu não vendo um produto de fungos? Não, apesar que eu já escalei fungo, já vou falar de outro. Um produto, sei lá, de ah, sei lá, de pet, por exemplo, porque eu não que tem, tem muita gente que vende, né, encapsulado de pet, vitamina para pet, porque eu não vejo tanta escala naquilo. Eu, minha operação é de achar nichos que realmente dá a escala de $.000 dia, 200.000, a gente já chegou a bater 300.000 dólar dia. Então mais de R 15 milhão deais no dia. Então esses mercados são mercados a gente chama de",
    "correctedText": "Aí eu falo: \"Beleza, vamos para esse lado aqui, entendeu? Eu não vou vendo emagrecimento porque eu acho que é que escala, eu vendo porque escala, eu vendo porque eu sei que tem gente que faz números com isso e altos. Eu, por que que eu não vendo um produto de fungos? Não, apesar que eu já escalei fungo, já vou falar de outro. Um produto, sei lá, de ah, sei lá, de pet, por exemplo, porque eu não que tem, tem muita gente que vende, né, encapsulado de pet, vitamina para pet, porque eu não vejo tanta escala naquilo. Eu, minha operação é de achar nichos que realmente dá a escala de US$ 100.000 dia, 200.000, a gente já chegou a bater 300.000 dólar dia. Então mais de R$ 1,5 milhão de reais no dia. Então esses mercados são mercados a gente chama de",
    "corrections": [
      {
        "from": "R 15 milhão deais",
        "to": "R$ 1,5 milhão de reais",
        "reason": "Omissão de vírgula (\"1,5 milhão\") e erro de ASR em \"reais\"",
        "category": "Valores & Português"
      },
      {
        "from": "$.000",
        "to": "US$ 100.000",
        "reason": "Omissão do número \"100\" pelo ASR antes de \".000\"",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 122,
    "startSec": 1871,
    "timestamp": "31:11",
    "speakerId": "dan",
    "section": "Big Nichos, Mounjaro, GLP-1 & Gummies",
    "startLine": 259,
    "endLine": 261,
    "originalText": "big, né? Big nichos, que é emagrecimento, pô. Se você renda extra, todo mundo quer emagrecer. Acho que tá maior ainda agora. Olha o Monjaro, o pô nem não tem nem, né? O GLP1 entrou arregaçando, saca? Todo mundo quer, até quem não é gordo tá querendo tomar um negócio.",
    "correctedText": "Big, né? Big nichos, que é emagrecimento, pô. Se você renda extra, todo mundo quer emagrecer. Acho que tá maior ainda agora. Olha o Mounjaro, o pô nem não tem nem, né? O GLP1 entrou arregaçando, saca? Todo mundo quer, até quem não é gordo tá querendo tomar um negócio.",
    "corrections": [
      {
        "from": "Monjaro",
        "to": "Mounjaro",
        "reason": "Grafia oficial do medicamento Mounjaro (tirzepatida)",
        "category": "Nomes & Marcas"
      }
    ]
  },
  {
    "id": 123,
    "startSec": 1889,
    "timestamp": "31:29",
    "speakerId": "host1",
    "section": "Big Nichos, Mounjaro, GLP-1 & Gummies",
    "startLine": 262,
    "endLine": 262,
    "originalText": "Você acha que a vinda do Monjaro, a vinda dessas desses medicamentos pode estar sofisticando o mercado de alguma forma?",
    "correctedText": "Você acha que a vinda do Mounjaro, a vinda dessas desses medicamentos pode estar sofisticando o mercado de alguma forma?",
    "corrections": [
      {
        "from": "Monjaro",
        "to": "Mounjaro",
        "reason": "Grafia oficial do medicamento Mounjaro (tirzepatida)",
        "category": "Nomes & Marcas"
      }
    ]
  },
  {
    "id": 124,
    "startSec": 1896,
    "timestamp": "31:36",
    "speakerId": "dan",
    "section": "Big Nichos, Mounjaro, GLP-1 & Gummies",
    "startLine": 263,
    "endLine": 266,
    "originalText": "Com certeza. Eu acho que não só sofisticando, mas melhorando o formato do consumo, porque isso muda muito, né? Eh, vou dar um exemplo da creatina. Creatina em pó antes, nossa, mas parou de falar, as pessoas consumi porque é saudável. Aí entrou o game. É, por que que entrou um um hype assim? Por causa da facilidade do consumo. Posso pegar, põe na boca, é gostoso.",
    "correctedText": "Com certeza. Eu acho que não só sofisticando, mas melhorando o formato do consumo, porque isso muda muito, né? Eh, vou dar um exemplo da creatina. Creatina em pó antes, nossa, mas parou de falar, as pessoas consumi porque é saudável. Aí entrou o gummy. É, por que que entrou um um hype assim? Por causa da facilidade do consumo. Posso pegar, põe na boca, é gostoso.",
    "corrections": [
      {
        "from": "o game",
        "to": "o gummy",
        "reason": "Suplemento em goma (gummy) transcrito como \"game\"",
        "category": "Nomes & Marcas"
      }
    ]
  },
  {
    "id": 125,
    "startSec": 1922,
    "timestamp": "32:02",
    "speakerId": "host1",
    "section": "Big Nichos, Mounjaro, GLP-1 & Gummies",
    "startLine": 267,
    "endLine": 268,
    "originalText": "Sai, posso pôr dentro do carro, na mochila, não preciso de água, né? Aquele, né? Gostinho ruim, gente que não gosta, né?",
    "correctedText": "Sai, posso pôr dentro do carro, na mochila, não preciso de água, né? Aquele, né? Gostinho ruim, gente que não gosta, né?",
    "corrections": []
  },
  {
    "id": 126,
    "startSec": 1929,
    "timestamp": "32:09",
    "speakerId": "dan",
    "section": "Big Nichos, Mounjaro, GLP-1 & Gummies",
    "startLine": 269,
    "endLine": 271,
    "originalText": "É. Então, não tem gosto praticamente. E aí, pô, o gamezinho saboroso para tá chupando balinha. até uns 10, tá lá dois por dias, come 10, porque o negócio é gostoso. Então, eh, o GLP1, além de realmente fazer um efeito, né, cabuloso, é, o formato também diz muito, é novidade, né, mesmo você, pô, mas é injetável, mas é novo, e ser gosta, né?",
    "correctedText": "É. Então, não tem gosto praticamente. E aí, pô, o gummyzinho saboroso para tá chupando balinha. até uns 10, tá lá dois por dias, come 10, porque o negócio é gostoso. Então, eh, o GLP1, além de realmente fazer um efeito, né, cabuloso, é, o formato também diz muito, é novidade, né, mesmo você, pô, mas é injetável, mas é novo, e ser gosta, né?",
    "corrections": [
      {
        "from": "o gamezinho",
        "to": "o gummyzinho",
        "reason": "Diminutivo de gummy transcrito como \"gamezinho\"",
        "category": "Nomes & Marcas"
      }
    ]
  },
  {
    "id": 127,
    "startSec": 1953,
    "timestamp": "32:33",
    "speakerId": "host1",
    "section": "Big Nichos, Mounjaro, GLP-1 & Gummies",
    "startLine": 272,
    "endLine": 273,
    "originalText": "É o, é o que a gente tava conversando antes, né? Não é o não é o produto, né? Mas é você vender a a necessidade, né? É a oferta que",
    "correctedText": "É o, é o que a gente tava conversando antes, né? Não é o não é o produto, né? Mas é você vender a a necessidade, né? É a oferta que",
    "corrections": []
  },
  {
    "id": 128,
    "startSec": 1957,
    "timestamp": "32:37",
    "speakerId": "dan",
    "section": "Big Nichos, Mounjaro, GLP-1 & Gummies",
    "startLine": 273,
    "endLine": 273,
    "originalText": "com certeza é a oferta que vai vender.",
    "correctedText": "Com certeza é a oferta que vai vender.",
    "corrections": []
  },
  {
    "id": 129,
    "startSec": 1962,
    "timestamp": "32:42",
    "speakerId": "host1",
    "section": "Big Nichos, Mounjaro, GLP-1 & Gummies",
    "startLine": 274,
    "endLine": 274,
    "originalText": "Ah, mas o Mas a a questão do MJAR ele funciona mesmo, né?",
    "correctedText": "Ah, mas o Mas a a questão do Mounjaro ele funciona mesmo, né?",
    "corrections": [
      {
        "from": "MJAR",
        "to": "Mounjaro",
        "reason": "Erro de ASR para Mounjaro",
        "category": "Nomes & Marcas"
      }
    ]
  },
  {
    "id": 130,
    "startSec": 1962,
    "timestamp": "32:42",
    "speakerId": "dan",
    "section": "Big Nichos, Mounjaro, GLP-1 & Gummies",
    "startLine": 274,
    "endLine": 274,
    "originalText": "Funciona mesmo. Funciona mesmo.",
    "correctedText": "Funciona mesmo. Funciona mesmo.",
    "corrections": []
  },
  {
    "id": 131,
    "startSec": 1962,
    "timestamp": "32:42",
    "speakerId": "host1",
    "section": "Big Nichos, Mounjaro, GLP-1 & Gummies",
    "startLine": 274,
    "endLine": 275,
    "originalText": "Isso também isso também é uma coisa. É, eu acho que a causa principal é dele funcionar, eliminar realmente.",
    "correctedText": "Isso também isso também é uma coisa. É, eu acho que a causa principal é dele funcionar, eliminar realmente.",
    "corrections": []
  },
  {
    "id": 132,
    "startSec": 1974,
    "timestamp": "32:54",
    "speakerId": "dan",
    "section": "Big Nichos, Mounjaro, GLP-1 & Gummies",
    "startLine": 276,
    "endLine": 276,
    "originalText": "É, mas a CR que a pessoa não compra o Monjaro, né? Ela compra o que que o Monjaro faz, né? Então,",
    "correctedText": "É, mas a questão é que a pessoa não compra o Mounjaro, né? Ela compra o que que o Mounjaro faz, né? Então,",
    "corrections": [
      {
        "from": "Monjaro",
        "to": "Mounjaro",
        "reason": "Grafia oficial do medicamento Mounjaro (tirzepatida)",
        "category": "Nomes & Marcas"
      },
      {
        "from": "Monjaro",
        "to": "Mounjaro",
        "reason": "Grafia oficial do medicamento Mounjaro (tirzepatida)",
        "category": "Nomes & Marcas"
      },
      {
        "from": "a CR que a pessoa",
        "to": "a questão é que a pessoa",
        "reason": "Trecho truncado pelo ASR (\"a CR\")",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 133,
    "startSec": 1974,
    "timestamp": "32:54",
    "speakerId": "host1",
    "section": "Big Nichos, Mounjaro, GLP-1 & Gummies",
    "startLine": 276,
    "endLine": 276,
    "originalText": "exatamente, é isso aí.",
    "correctedText": "Exatamente, é isso aí.",
    "corrections": []
  },
  {
    "id": 134,
    "startSec": 1981,
    "timestamp": "33:01",
    "speakerId": "dan",
    "section": "Big Nichos, Mounjaro, GLP-1 & Gummies",
    "startLine": 277,
    "endLine": 277,
    "originalText": "Então, ela não tá nem aí se ela vai abraço. Cara, você pode até perguntar para alguns falar, cara, né? Eh, a pessoa toma jarum, mas às vezes nem sabe o que que é GLP1.",
    "correctedText": "Então, ela não tá nem aí se ela vai abraço. Cara, você pode até perguntar para alguns falar, cara, né? Eh, a pessoa toma Mounjaro, mas às vezes nem sabe o que que é GLP1.",
    "corrections": [
      {
        "from": "toma jarum",
        "to": "toma Mounjaro",
        "reason": "Erro de ASR para \"toma Mounjaro\"",
        "category": "Nomes & Marcas"
      }
    ]
  },
  {
    "id": 135,
    "startSec": 1991,
    "timestamp": "33:11",
    "speakerId": "host1",
    "section": "Big Nichos, Mounjaro, GLP-1 & Gummies",
    "startLine": 278,
    "endLine": 278,
    "originalText": "Uhum. Entendeu?",
    "correctedText": "Uhum. Entendeu?",
    "corrections": []
  },
  {
    "id": 136,
    "startSec": 1992,
    "timestamp": "33:12",
    "speakerId": "dan",
    "section": "Big Nichos, Mounjaro, GLP-1 & Gummies",
    "startLine": 279,
    "endLine": 279,
    "originalText": "É, ela quer não sentir fome, ela quer perder peso, é isso que ela quer, e isso que a gente vende.",
    "correctedText": "É, ela quer não sentir fome, ela quer perder peso, é isso que ela quer, e isso que a gente vende.",
    "corrections": []
  },
  {
    "id": 137,
    "startSec": 1999,
    "timestamp": "33:19",
    "speakerId": "host2",
    "section": "Big Nichos, Mounjaro, GLP-1 & Gummies",
    "startLine": 280,
    "endLine": 282,
    "originalText": "E considerando esse ângulo que a gente até falou do Monjaro, você acredita que para uma oferta hoje ela vencer, né, e ser longíqua, ela necessariamente você tá atrelada a um produto ou ela realmente é a geração do desejo hoje, como é que você seleciona ofertas para que você possa se afiliar? Você procura qual o mecanismo de análise?",
    "correctedText": "E considerando esse ângulo que a gente até falou do Mounjaro, você acredita que para uma oferta hoje ela vencer, né, e ser longeva, ela necessariamente você tá atrelada a um produto ou ela realmente é a geração do desejo hoje, como é que você seleciona ofertas para que você possa se afiliar? Você procura qual o mecanismo de análise?",
    "corrections": [
      {
        "from": "Monjaro",
        "to": "Mounjaro",
        "reason": "Grafia oficial do medicamento Mounjaro (tirzepatida)",
        "category": "Nomes & Marcas"
      },
      {
        "from": "ser longíqua",
        "to": "ser longeva",
        "reason": "Adjetivo provável \"longeva\" transcrito como \"longíqua\"",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 138,
    "startSec": 2019,
    "timestamp": "33:39",
    "speakerId": "dan",
    "section": "Big Nichos, Mounjaro, GLP-1 & Gummies",
    "startLine": 283,
    "endLine": 288,
    "originalText": "Eh, hoje a gente olha, é porque não tem como, né? Uma ofcê tem que ter um produto para fazer uma oferta. Tem como você fazer uma oferta sem um produto, né? Produto pode ser uma um uma casa, um apartamento, pode ser um copo, pode ser água. Você tem que ter um produto para fazer uma oferta, tem que te oferecer algo, né? E essa oferta que tem que ser bem construída, né? Eh, hoje a gente não escolhe muito de tipo, ah, eu quero vender isso. É mais sobre, pô, eu entro em contato com os produtores, fala: \"Cara, que que tá vendendo aí? Que que você tem que tá escalando? É isso que eu quero. Quero fazer grana.\" Uhum. Né? Então eu não procuro tipo o que eu quero vender, mas é mais sobre o que está vendendo no mercado e eu pego aquilo ali e eu vou vender.",
    "correctedText": "Eh, hoje a gente olha, é porque não tem como, né? Uma ofcê tem que ter um produto para fazer uma oferta. Tem como você fazer uma oferta sem um produto, né? Produto pode ser uma um uma casa, um apartamento, pode ser um copo, pode ser água. Você tem que ter um produto para fazer uma oferta, tem que te oferecer algo, né? E essa oferta que tem que ser bem construída, né? Eh, hoje a gente não escolhe muito de tipo, ah, eu quero vender isso. É mais sobre, pô, eu entro em contato com os produtores, fala: \"Cara, que que tá vendendo aí? Que que você tem que tá escalando? É isso que eu quero. Quero fazer grana.\" Uhum. Né? Então eu não procuro tipo o que eu quero vender, mas é mais sobre o que está vendendo no mercado e eu pego aquilo ali e eu vou vender.",
    "corrections": []
  },
  {
    "id": 139,
    "startSec": 2064,
    "timestamp": "34:24",
    "speakerId": "dan",
    "section": "Pesquisa, Benchmarking, Marcas & TikTok Shop",
    "startLine": 289,
    "endLine": 289,
    "originalText": "Aí às vezes eu trago alguma sugestão de, pô, esse rótulo tá feio. Acho que se a gente pode criar alguns pra gente para para testar e melhorar e tal.",
    "correctedText": "Aí às vezes eu trago alguma sugestão de, pô, esse rótulo tá feio. Acho que se a gente pode criar alguns pra gente para para testar e melhorar e tal.",
    "corrections": []
  },
  {
    "id": 140,
    "startSec": 2064,
    "timestamp": "34:24",
    "speakerId": "host1",
    "section": "Pesquisa, Benchmarking, Marcas & TikTok Shop",
    "startLine": 289,
    "endLine": 292,
    "originalText": "Como começa essa essa busca por dados para você realmente acertar uma seja uma oferta, um produto, porque, por exemplo, hoje o Gami, eu não sei se ele tá tão no hype assim como ele tava antigamente. Que tipo de pesquisa vocês fazem para identificar essa essa nova tendência?",
    "correctedText": "Como começa essa essa busca por dados para você realmente acertar uma seja uma oferta, um produto, porque, por exemplo, hoje o gummy, eu não sei se ele tá tão no hype assim como ele tava antigamente. Que tipo de pesquisa vocês fazem para identificar essa essa nova tendência?",
    "corrections": [
      {
        "from": "o Gami",
        "to": "o gummy",
        "reason": "Suplemento em goma (gummy) transcrito como \"Gami\"",
        "category": "Nomes & Marcas"
      }
    ]
  },
  {
    "id": 141,
    "startSec": 2091,
    "timestamp": "34:51",
    "speakerId": "dan",
    "section": "Pesquisa, Benchmarking, Marcas & TikTok Shop",
    "startLine": 293,
    "endLine": 298,
    "originalText": "Produto, sei lá, cara, hoje para mim é mais fácil porque eu tenho bastante contato no mercado, né? Então, todos os top afiliados e maiores produtores, eu tenho contato direto. É, então para mim é muito fácil. Mas, pô, fala, vou falar por alguém que, vamos supor que eu não tenho networking, não tenho contato, não tenho resultado, quero começar. O melhor caminho é realmente entender sobre fazer benchmarketing, fazer pesquisa, entender de entrar na biblioteca e fazer uma pesquisa do que quem que está vendendo tá escalando, conseguir identificar isso. Aí, pô, tem várias metodologias, tem como você, por exemplo, a gente falou de vinagre de maçã, pesquisa o vinagre de maçã na biblioteca, coloca lá Estados Unidos e começa a procurar as palavras chave que aparecem no criativo.",
    "correctedText": "Produto, sei lá, cara, hoje para mim é mais fácil porque eu tenho bastante contato no mercado, né? Então, todos os top afiliados e maiores produtores, eu tenho contato direto. É, então para mim é muito fácil. Mas, pô, fala, vou falar por alguém que, vamos supor que eu não tenho networking, não tenho contato, não tenho resultado, quero começar. O melhor caminho é realmente entender sobre fazer benchmarking, fazer pesquisa, entender de entrar na biblioteca e fazer uma pesquisa do que quem que está vendendo tá escalando, conseguir identificar isso. Aí, pô, tem várias metodologias, tem como você, por exemplo, a gente falou de vinagre de maçã, pesquisa o vinagre de maçã na biblioteca, coloca lá Estados Unidos e começa a procurar as palavras chave que aparecem no criativo.",
    "corrections": [
      {
        "from": "benchmarketing",
        "to": "benchmarking",
        "reason": "Termo correto: benchmarking",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 142,
    "startSec": 2136,
    "timestamp": "35:36",
    "speakerId": "dan",
    "section": "Pesquisa, Benchmarking, Marcas & TikTok Shop",
    "startLine": 299,
    "endLine": 304,
    "originalText": "Então, play no criativo. Ah, I lost, tal, tal, tal. Então, pega lost, tá ouvindo a maçã, tal, tal. E assim você começa a achar vários tipos de anúncios, acha mais palavras chaves e começa a identificar quais produtos estão escalando. Então hoje é muito mais sobre iniciar com a boa pesquisa do que iniciar com o que você acha que pode vender. Esse para mim é o é o que me desde do infopruto, nutra, afiliado, produtor, é o que qualquer negócio digital é é essa parte de pesquisa, cara. Só digital, mas físico também. Eh, você vê a XP, por exemplo, foi a cópia de um outro produto nos Estados Unidos, né? Então, tem vários produtos que não são criados do zero, elas são copiadas",
    "correctedText": "Então, play no criativo. Ah, I lost, tal, tal, tal. Então, pega lost, o vinagre de maçã, tal, tal. E assim você começa a achar vários tipos de anúncios, acha mais palavras chaves e começa a identificar quais produtos estão escalando. Então hoje é muito mais sobre iniciar com a boa pesquisa do que iniciar com o que você acha que pode vender. Esse para mim é o é o que me desde do infoproduto, nutra, afiliado, produtor, é o que qualquer negócio digital é é essa parte de pesquisa, cara. Só digital, mas físico também. Eh, você vê a XP, por exemplo, foi a cópia de um outro produto nos Estados Unidos, né? Então, tem vários produtos que não são criados do zero, elas são copiadas",
    "corrections": [
      {
        "from": "infopruto",
        "to": "infoproduto",
        "reason": "Erro recorrente de ASR para \"infoproduto\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "tá ouvindo a maçã",
        "to": "o vinagre de maçã",
        "reason": "Erro fonético de ASR para \"o vinagre de maçã\"",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 143,
    "startSec": 2185,
    "timestamp": "36:25",
    "speakerId": "dan",
    "section": "Pesquisa, Benchmarking, Marcas & TikTok Shop",
    "startLine": 305,
    "endLine": 308,
    "originalText": "ou modeladas de outros lugares que deu certo, né? Então a gente vê, por exemplo, The Noite do Danilo Gentille, é uma cópia de um de um programa dos Estados Unidos que deu certo. Big Brother também, cara. Hoje tem todos os lugares do mundo, mas começou pior que foi na Holanda. E aí, cara, é, são cópias, pô. Você tá modelando aquilo que já dá certo, entendeu? Só que tem algumas coisas que eu acho que é mais difícil de trazer pro Brasil.",
    "correctedText": "Ou modeladas de outros lugares que deu certo, né? Então a gente vê, por exemplo, The Noite do Danilo Gentili, é uma cópia de um de um programa dos Estados Unidos que deu certo. Big Brother também, cara. Hoje tem todos os lugares do mundo, mas começou pior que foi na Holanda. E aí, cara, é, são cópias, pô. Você tá modelando aquilo que já dá certo, entendeu? Só que tem algumas coisas que eu acho que é mais difícil de trazer pro Brasil.",
    "corrections": [
      {
        "from": "Danilo Gentille",
        "to": "Danilo Gentili",
        "reason": "Grafia correta do apresentador Danilo Gentili",
        "category": "Nomes & Marcas"
      }
    ]
  },
  {
    "id": 144,
    "startSec": 2209,
    "timestamp": "36:49",
    "speakerId": "host2",
    "section": "Pesquisa, Benchmarking, Marcas & TikTok Shop",
    "startLine": 309,
    "endLine": 310,
    "originalText": "Por exemplo, tem esse boom de marca lá fora, né? A galera tá falando de criação de marcas. Existem algumas marcas, tipo a G1, a IM8, que é a daquela do David Beckham.",
    "correctedText": "Por exemplo, tem esse boom de marca lá fora, né? A galera tá falando de criação de marcas. Existem algumas marcas, tipo a AG1, a IM8, que é a daquela do David Beckham.",
    "corrections": [
      {
        "from": "a G1, a IM8",
        "to": "a AG1, a IM8",
        "reason": "Marca de suplementos AG1 (Athletic Greens) transcrita como \"a G1\"",
        "category": "Nomes & Marcas"
      }
    ]
  },
  {
    "id": 145,
    "startSec": 2215,
    "timestamp": "36:55",
    "speakerId": "dan",
    "section": "Pesquisa, Benchmarking, Marcas & TikTok Shop",
    "startLine": 310,
    "endLine": 310,
    "originalText": "Uhum.",
    "correctedText": "Uhum.",
    "corrections": []
  },
  {
    "id": 146,
    "startSec": 2220,
    "timestamp": "37:00",
    "speakerId": "host2",
    "section": "Pesquisa, Benchmarking, Marcas & TikTok Shop",
    "startLine": 311,
    "endLine": 312,
    "originalText": "E sempre tem um influenciador, geralmente não tem um influenciador por trás, né, dessas marcas nos Estados Unidos. Já aqui no Brasil eu percebo que é preciso ter alguém ali, tipo da Virgínia tem a o Ipink, o Ipink, né?",
    "correctedText": "E sempre tem um influenciador, geralmente não tem um influenciador por trás, né, dessas marcas nos Estados Unidos. Já aqui no Brasil eu percebo que é preciso ter alguém ali, tipo da Virgínia tem a a WePink, a WePink, né?",
    "corrections": [
      {
        "from": "o Ipink, o Ipink",
        "to": "a WePink, a WePink",
        "reason": "Marca WePink (Virginia Fonseca) transcrita foneticamente",
        "category": "Nomes & Marcas"
      }
    ]
  },
  {
    "id": 147,
    "startSec": 2227,
    "timestamp": "37:07",
    "speakerId": "dan",
    "section": "Pesquisa, Benchmarking, Marcas & TikTok Shop",
    "startLine": 312,
    "endLine": 312,
    "originalText": "É.",
    "correctedText": "É.",
    "corrections": []
  },
  {
    "id": 148,
    "startSec": 2236,
    "timestamp": "37:16",
    "speakerId": "host2",
    "section": "Pesquisa, Benchmarking, Marcas & TikTok Shop",
    "startLine": 313,
    "endLine": 313,
    "originalText": "Aí você pega outra marca e tem o outro influenciador.",
    "correctedText": "Aí você pega outra marca e tem o outro influenciador.",
    "corrections": []
  },
  {
    "id": 149,
    "startSec": 2239,
    "timestamp": "37:19",
    "speakerId": "dan",
    "section": "Pesquisa, Benchmarking, Marcas & TikTok Shop",
    "startLine": 314,
    "endLine": 316,
    "originalText": "Cara, eu acho que é porque o influenciador traz autoridade, né? Uhum. Então, sabe quando você tá na cidade, fala assim: \"Pô, você chegou aqui agora, por exemplo, você precisa ir no dentista. Eu não acredito. Você vai chegar na ca falar: \"Galera, vocês não conhecem algum dentista bom por aqui?\" Mesmo não sendo influenciador, mas é uma referência.",
    "correctedText": "Cara, eu acho que é porque o influenciador traz autoridade, né? Uhum. Então, sabe quando você tá na cidade, fala assim: \"Pô, você chegou aqui agora, por exemplo, você precisa ir no dentista. Eu não acredito. Você vai chegar na ca falar: \"Galera, vocês não conhecem algum dentista bom por aqui?\" Mesmo não sendo influenciador, mas é uma referência.",
    "corrections": []
  },
  {
    "id": 150,
    "startSec": 2261,
    "timestamp": "37:41",
    "speakerId": "host1",
    "section": "Pesquisa, Benchmarking, Marcas & TikTok Shop",
    "startLine": 317,
    "endLine": 317,
    "originalText": "Exato. Entendeu? Uhum.",
    "correctedText": "Exato. Entendeu? Uhum.",
    "corrections": []
  },
  {
    "id": 151,
    "startSec": 2261,
    "timestamp": "37:41",
    "speakerId": "dan",
    "section": "Pesquisa, Benchmarking, Marcas & TikTok Shop",
    "startLine": 317,
    "endLine": 323,
    "originalText": "Eu coloquei lentes por uma referência. Só vai fazer uma cirurgia às vezes também por uma referência. Então essa referência é uma autoridade. Você vai confiar naquilo. Melhor do que ficar por conta próprio, procurando o Google, falar: \"Caraca, mano, essas fazem isso lá no nos Estados Unidos, cara. É isso que é mas lá também tem influencers também. A galera trabalha com tem, por exemplo, a Kim Kardashian que tem, acho que é ela ou a irmã dela que criou aquela a família Kardashian ensina J. Então, mas assim, tem vários tipos de estratégia. Eu acredito que aqui no Brasil também tem vários produtos que cresceram, principalmente agora com TikTok Shop. Shop, cara, tá uma loucura isso, André. E, cara, os não são influencers, na verdade, são creators ali live ou fazendo conteúdo do produto, entendeu?",
    "correctedText": "Eu coloquei lentes por uma referência. Só vai fazer uma cirurgia às vezes também por uma referência. Então essa referência é uma autoridade. Você vai confiar naquilo. Melhor do que ficar por conta próprio, procurando o Google, falar: \"Caraca, mano, essas fazem isso lá no nos Estados Unidos, cara. É isso que é mas lá também tem influencers também. A galera trabalha com tem, por exemplo, a Kim Kardashian que tem, acho que é ela ou a irmã dela que criou aquela a família Kardashian/Jenner. Então, mas assim, tem vários tipos de estratégia. Eu acredito que aqui no Brasil também tem vários produtos que cresceram, principalmente agora com TikTok Shop. Shop, cara, tá uma loucura isso, André. E, cara, os não são influencers, na verdade, são creators ali live ou fazendo conteúdo do produto, entendeu?",
    "corrections": [
      {
        "from": "Kardashian ensina J",
        "to": "Kardashian/Jenner",
        "reason": "Referência provável à família Kardashian/Jenner (trecho ambíguo no áudio)",
        "category": "Nomes & Marcas"
      }
    ]
  },
  {
    "id": 152,
    "startSec": 2308,
    "timestamp": "38:28",
    "speakerId": "host1",
    "section": "Pesquisa, Benchmarking, Marcas & TikTok Shop",
    "startLine": 324,
    "endLine": 324,
    "originalText": "Uhum.",
    "correctedText": "Uhum.",
    "corrections": []
  },
  {
    "id": 153,
    "startSec": 2308,
    "timestamp": "38:28",
    "speakerId": "dan",
    "section": "Pesquisa, Benchmarking, Marcas & TikTok Shop",
    "startLine": 324,
    "endLine": 329,
    "originalText": "Então é muito mais sobre a cópia ali da pessoa. Aí tem vários funis, tem VSL, tem Creators Life, tem eh Quiz, tem cara, tem várias captações para grupo no WhatsApp fazer o lançamento de um, ficar lançando lá ofertas de encapsulados ou de qualquer outro produto para aquela captação de de leads. Então tem vários funis e eu vejo que não só a influência dá certo, mas eu, vamos supor, eu se eu hoje futuramente eu quero começar uma marca no Brasil ou lá fora, eu vejo que você tem que entender sobre todos os canais de captação, influencers, tráfego direto, tráfego direto, VSL, quiz, captação de de informações do do cliente, do lead, né?",
    "correctedText": "Então é muito mais sobre a copy ali da pessoa. Aí tem vários funis, tem VSL, tem Creators Live, tem eh Quiz, tem cara, tem várias captações para grupo no WhatsApp fazer o lançamento de um, ficar lançando lá ofertas de encapsulados ou de qualquer outro produto para aquela captação de de leads. Então tem vários funis e eu vejo que não só a influência dá certo, mas eu, vamos supor, eu se eu hoje futuramente eu quero começar uma marca no Brasil ou lá fora, eu vejo que você tem que entender sobre todos os canais de captação, influencers, tráfego direto, tráfego direto, VSL, quiz, captação de de informações do do cliente, do lead, né?",
    "corrections": [
      {
        "from": "a cópia ali",
        "to": "a copy ali",
        "reason": "Termo \"copy\" transcrito como \"cópia\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "Creators Life",
        "to": "Creators Live",
        "reason": "Formato \"Creators Live\" no TikTok Shop",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 154,
    "startSec": 2357,
    "timestamp": "39:17",
    "speakerId": "dan",
    "section": "Pesquisa, Benchmarking, Marcas & TikTok Shop",
    "startLine": 330,
    "endLine": 335,
    "originalText": "Então, e-mail, tal, tal. Então tem vários tipos de você a isca também, né, entregar um e-book e tal. Então tem vários formatos de você captar leades e eu acho que você tem que dominar todos para você conseguir ou não só dominar, mas contratar pessoas que dominam para você crescer aquele produto. Por que crescer só em tráfego direto se você também pode acrescentar? E olha que isso que é uma estratégia legal que a galera faz. Eu tenho um produto, né? Tem aqui esse essa chicinha aqui. Aí eu entrego para você, fala: \"Cara, vou mandar na sua casa, eu vou te pagar 20 a cada venda e eu quero que você divulga e vou mandar para você também\". Vocês divulgaram, fizeram, fizeram stories ali, paguei pelo stories, só que o seu viralizou, deu mais resultado.",
    "correctedText": "Então, e-mail, tal, tal. Então tem vários tipos de você a isca também, né, entregar um e-book e tal. Então tem vários formatos de você captar leads e eu acho que você tem que dominar todos para você conseguir ou não só dominar, mas contratar pessoas que dominam para você crescer aquele produto. Por que crescer só em tráfego direto se você também pode acrescentar? E olha que isso que é uma estratégia legal que a galera faz. Eu tenho um produto, né? Tem aqui esse essa xicrinha aqui. Aí eu entrego para você, fala: \"Cara, vou mandar na sua casa, eu vou te pagar 20 a cada venda e eu quero que você divulga e vou mandar para você também\". Vocês divulgaram, fizeram, fizeram stories ali, paguei pelo stories, só que o seu viralizou, deu mais resultado.",
    "corrections": [
      {
        "from": "leades",
        "to": "leads",
        "reason": "Grafia correta: leads",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "essa chicinha",
        "to": "essa xicrinha",
        "reason": "Diminutivo de xícara (\"xicrinha\") transcrito como \"chicinha\"",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 155,
    "startSec": 2403,
    "timestamp": "40:03",
    "speakerId": "dan",
    "section": "Pesquisa, Benchmarking, Marcas & TikTok Shop",
    "startLine": 336,
    "endLine": 340,
    "originalText": "Eu pego aquele conteúdo que você gerou, eu jogo pro tráfego pago, porque se você já validou no orgânico, hum, normalmente tem mais chance de acertar também no tráfego pago, eu potencializo aquilo, entendeu? Aí eu tenho dois canais de aquisição. Eu tenho o seu do seu público e que você gerou. Eu só tenho o trabalho de baixar, às vezes fazer uma edição mínima e jogar pro tráfego. Pago e tô usando essa imagem por algo que eu já paguei, só que reaproveitando, escalando aquilo porque já validou, você já validou por mim, escalando o tráfego pago. Tem muita gente que faz isso.",
    "correctedText": "Eu pego aquele conteúdo que você gerou, eu jogo pro tráfego pago, porque se você já validou no orgânico, hum, normalmente tem mais chance de acertar também no tráfego pago, eu potencializo aquilo, entendeu? Aí eu tenho dois canais de aquisição. Eu tenho o seu do seu público e que você gerou. Eu só tenho o trabalho de baixar, às vezes fazer uma edição mínima e jogar pro tráfego. Pago e tô usando essa imagem por algo que eu já paguei, só que reaproveitando, escalando aquilo porque já validou, você já validou por mim, escalando o tráfego pago. Tem muita gente que faz isso.",
    "corrections": []
  },
  {
    "id": 156,
    "startSec": 2441,
    "timestamp": "40:41",
    "speakerId": "host2",
    "section": "Distribuição de Tráfego, Tecnologia & Testes",
    "startLine": 341,
    "endLine": 344,
    "originalText": "Falando em tráfego direto, até mesmo solitou o TikTok, né? né? TikTok Shopping, ele ajudou ou piorou a questão do tráfego direto, que hoje em dia muitas pessoas confiam nas lives e compram diretamente do próprio aplicativo, meio que diminuindo, acredito eu, enfim, posso vai me dizer eh a questão das das compras no tráfego direto ou vocês também na parte de tráfego direto ali hoje na sua empresa, você também foca em esse canais de distribuição orgânico para poder vender produto?",
    "correctedText": "Falando em tráfego direto, até mesmo surgiu o TikTok, né? né? TikTok Shop, ele ajudou ou piorou a questão do tráfego direto, que hoje em dia muitas pessoas confiam nas lives e compram diretamente do próprio aplicativo, meio que diminuindo, acredito eu, enfim, posso vai me dizer eh a questão das das compras no tráfego direto ou vocês também na parte de tráfego direto ali hoje na sua empresa, você também foca em esse canais de distribuição orgânico para poder vender produto?",
    "corrections": [
      {
        "from": "TikTok Shopping",
        "to": "TikTok Shop",
        "reason": "Nome oficial do recurso TikTok Shop",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "solitou o TikTok",
        "to": "surgiu o TikTok",
        "reason": "Erro de ASR para \"surgiu o TikTok\"",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 157,
    "startSec": 2469,
    "timestamp": "41:09",
    "speakerId": "dan",
    "section": "Distribuição de Tráfego, Tecnologia & Testes",
    "startLine": 345,
    "endLine": 345,
    "originalText": "Não, hoje não, por esse fator da gente ser só afiliado.",
    "correctedText": "Não, hoje não, por esse fator da gente ser só afiliado.",
    "corrections": []
  },
  {
    "id": 158,
    "startSec": 2473,
    "timestamp": "41:13",
    "speakerId": "host2",
    "section": "Distribuição de Tráfego, Tecnologia & Testes",
    "startLine": 346,
    "endLine": 346,
    "originalText": "Uhum.",
    "correctedText": "Uhum.",
    "corrections": []
  },
  {
    "id": 159,
    "startSec": 2473,
    "timestamp": "41:13",
    "speakerId": "dan",
    "section": "Distribuição de Tráfego, Tecnologia & Testes",
    "startLine": 346,
    "endLine": 352,
    "originalText": "futuramente, né, como a gente se tornou empresa de tráfego, eh, eu quero ter nossos produtos internos futuramente. E aí sim vamos entrar nesses canais de aquisição, de TikTok Live, qualquer outra coisa que tiver abrindo de novo, a gente vai estar mergulhando de cabeça, porque, cara, é vender, é vendas online. É isso que a gente masterizou, estamos masterizando, né? Então, eh, hoje o foco, como não é ser produtor, não tem, não faz muito sentido tá no TikTok, não dá tanto escala quanto um VSL, um tráfego pago. Então, nosso foco é mais isso hoje em dia. Mas sim, futuramente a gente quer tá nessas",
    "correctedText": "Futuramente, né, como a gente se tornou empresa de tráfego, eh, eu quero ter nossos produtos internos futuramente. E aí sim vamos entrar nesses canais de aquisição, de TikTok Live, qualquer outra coisa que tiver abrindo de novo, a gente vai estar mergulhando de cabeça, porque, cara, é vender, é vendas online. É isso que a gente masterizou, estamos masterizando, né? Então, eh, hoje o foco, como não é ser produtor, não tem, não faz muito sentido tá no TikTok, não dá tanto escala quanto um VSL, um tráfego pago. Então, nosso foco é mais isso hoje em dia. Mas sim, futuramente a gente quer tá nessas",
    "corrections": []
  },
  {
    "id": 160,
    "startSec": 2514,
    "timestamp": "41:54",
    "speakerId": "host1",
    "section": "Distribuição de Tráfego, Tecnologia & Testes",
    "startLine": 352,
    "endLine": 352,
    "originalText": "Hoje a tua empresa, ela faz mais Meta, mais Google Ads, hoje como tá distribuída a",
    "correctedText": "Hoje a tua empresa, ela faz mais Meta, mais Google Ads, hoje como tá distribuída a",
    "corrections": []
  },
  {
    "id": 161,
    "startSec": 2521,
    "timestamp": "42:01",
    "speakerId": "dan",
    "section": "Distribuição de Tráfego, Tecnologia & Testes",
    "startLine": 353,
    "endLine": 353,
    "originalText": "cara, hoje tá, pode colocar uns 80% em meta.",
    "correctedText": "Cara, hoje tá, pode colocar uns 80% em meta.",
    "corrections": []
  },
  {
    "id": 162,
    "startSec": 2525,
    "timestamp": "42:05",
    "speakerId": "host1",
    "section": "Distribuição de Tráfego, Tecnologia & Testes",
    "startLine": 354,
    "endLine": 356,
    "originalText": "Em meta. Legal. E sabendo todas essas atualizações, até citou algumas ali, como é que você faz para poder manter uma estrutura saudável? Mais que você falou que fatura ali uma média de 150 a 300.000 por dia, então acredito que o investimento e a estrutura tem que ser muito robusta, né? Então como é que você faz hoje para montar essa estrutura ou se ela é adaptável também para vários mercados?",
    "correctedText": "Em meta. Legal. E sabendo todas essas atualizações, até citou algumas ali, como é que você faz para poder manter uma estrutura saudável? Mais que você falou que fatura ali uma média de 150 a 300.000 por dia, então acredito que o investimento e a estrutura tem que ser muito robusta, né? Então como é que você faz hoje para montar essa estrutura ou se ela é adaptável também para vários mercados?",
    "corrections": []
  },
  {
    "id": 163,
    "startSec": 2547,
    "timestamp": "42:27",
    "speakerId": "dan",
    "section": "Distribuição de Tráfego, Tecnologia & Testes",
    "startLine": 357,
    "endLine": 363,
    "originalText": "É sim, hoje a nossa estrutura é bem adaptável para outros mercados, né? a gente falou sobre isso. Eh, hoje a gente quer abraçar outras frentes também, como geração de leads. Eh, cara, tem vários outros mercados que a gente quer mergulhar, que é rodar tráfego e captar leades para outros produtores e receber um valor X sem ter, porque, né, a gente trabalha com fronte, a gente não quer ter essa dor de cabeça ainda com o backend, que é o pós-compra, tal, suporte, tudo que a gente falou aqui já. Então, a gente quer focar em no que a gente é bom, quer pegar aquilo que tá validado, potencializar, fazer variações, escalar, injetar grana. Hoje a gente tem muitas automações e há ferramentas internas que a gente consegue, pô, dobrar essa escala, essa produção. Então, pô, hoje a gente roda",
    "correctedText": "É sim, hoje a nossa estrutura é bem adaptável para outros mercados, né? a gente falou sobre isso. Eh, hoje a gente quer abraçar outras frentes também, como geração de leads. Eh, cara, tem vários outros mercados que a gente quer mergulhar, que é rodar tráfego e captar leads para outros produtores e receber um valor X sem ter, porque, né, a gente trabalha com front, a gente não quer ter essa dor de cabeça ainda com o backend, que é o pós-compra, tal, suporte, tudo que a gente falou aqui já. Então, a gente quer focar em no que a gente é bom, quer pegar aquilo que tá validado, potencializar, fazer variações, escalar, injetar grana. Hoje a gente tem muitas automações e há ferramentas internas que a gente consegue, pô, dobrar essa escala, essa produção. Então, pô, hoje a gente roda",
    "corrections": [
      {
        "from": "fronte",
        "to": "front",
        "reason": "Termo \"front\" (oferta de entrada) aportuguesado pelo ASR",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "leades",
        "to": "leads",
        "reason": "Grafia correta: leads",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 164,
    "startSec": 2597,
    "timestamp": "43:17",
    "speakerId": "dan",
    "section": "Distribuição de Tráfego, Tecnologia & Testes",
    "startLine": 364,
    "endLine": 367,
    "originalText": "números, trabalha em, né, até produz em velocidade de, cara, uma empresa bem maior, tipo, a gente é 70 porque só de dev é nove, então a gente investe muita muito em infraestrutura, em tecnologia dando a operação para que os colaboradores consiga aumentar a produtividade, analisar mais ou melhor, eh, ter dados mais específicos e consegue gerar o dobro de resultado como se fosse Se, pô, tem uma pessoa trabalhando, mas ela gera o resultado de três, entendeu? Então, a gente foca nisso.",
    "correctedText": "Números, trabalha em, né, até produz em velocidade de, cara, uma empresa bem maior, tipo, a gente é 70 porque só de dev é nove, então a gente investe muita muito em infraestrutura, em tecnologia dando a operação para que os colaboradores consiga aumentar a produtividade, analisar mais ou melhor, eh, ter dados mais específicos e consegue gerar o dobro de resultado como se fosse Se, pô, tem uma pessoa trabalhando, mas ela gera o resultado de três, entendeu? Então, a gente foca nisso.",
    "corrections": []
  },
  {
    "id": 165,
    "startSec": 2630,
    "timestamp": "43:50",
    "speakerId": "host2",
    "section": "Distribuição de Tráfego, Tecnologia & Testes",
    "startLine": 368,
    "endLine": 368,
    "originalText": "E hoje tu testa, tu tem um padrão hoje de teste de um produto, onde você vai se afiliar a um produto, você sabe mais ou menos uma estrutura padrão, como você",
    "correctedText": "E hoje tu testa, tu tem um padrão hoje de teste de um produto, onde você vai se afiliar a um produto, você sabe mais ou menos uma estrutura padrão, como você",
    "corrections": []
  },
  {
    "id": 166,
    "startSec": 2637,
    "timestamp": "43:57",
    "speakerId": "host2",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 369,
    "endLine": 369,
    "originalText": "vai testar esse esses criativos, quantos criativos você testa hoje por média, por dia. Cara, isso é ouro, hein?",
    "correctedText": "Vai testar esse esses criativos, quantos criativos você testa hoje por média, por dia. Cara, isso é ouro, hein?",
    "corrections": []
  },
  {
    "id": 167,
    "startSec": 2643,
    "timestamp": "44:03",
    "speakerId": "dan",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 370,
    "endLine": 376,
    "originalText": "Posso soltar aqui? Será que meus gestores não vão me matar? Cara, hoje a gente trabalha muito, presta atenção, tá? muito em variações daquilo que eu já tava liado. Antes a gente, tipo, martelava muito em criar novos, novos criativos, novos criativos, mas hoje a gente tem praticamente 80% do da produção da wave é em criativos validados. Então a gente pega criativos validados do mercado, faz variações para [ __ ] tipo formato avatar, cop de hook, eh, formato do hook, cara, a gente faz, tem, se eu não me engano, são 10 tipos de variações que a gente tem na empresa e a gente tem esse fluxo muito alto de trabalhar naquilo que tá validado. Isso faz aumentar a assertividade, né? Porque se você pegar cinco criativos novos e cinco variações de um criativo liidado, você tem chance de você acertar quatro aqui e aqui um e olha lá, porque é algo novo.",
    "correctedText": "Posso soltar aqui? Será que meus gestores não vão me matar? Cara, hoje a gente trabalha muito, presta atenção, tá? muito em variações daquilo que eu já tá validado. Antes a gente, tipo, martelava muito em criar novos, novos criativos, novos criativos, mas hoje a gente tem praticamente 80% do da produção da wave é em criativos validados. Então a gente pega criativos validados do mercado, faz variações para [palavrão] tipo formato avatar, copy de hook, eh, formato do hook, cara, a gente faz, tem, se eu não me engano, são 10 tipos de variações que a gente tem na empresa e a gente tem esse fluxo muito alto de trabalhar naquilo que tá validado. Isso faz aumentar a assertividade, né? Porque se você pegar cinco criativos novos e cinco variações de um criativo validado, você tem chance de você acertar quatro aqui e aqui um e olha lá, porque é algo novo.",
    "corrections": [
      {
        "from": "cop de hook",
        "to": "copy de hook",
        "reason": "Termo \"copy de hook\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "tava liado",
        "to": "tá validado",
        "reason": "Segmentação errada de palavras pelo ASR",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "criativo liidado",
        "to": "criativo validado",
        "reason": "Erro de ASR para \"criativo validado\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "[ __ ]",
        "to": "[palavrão]",
        "reason": "Censura automática de palavrão do YouTube mantida de forma legível",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 168,
    "startSec": 2698,
    "timestamp": "44:58",
    "speakerId": "dan",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 377,
    "endLine": 382,
    "originalText": "Então a gente investe muito mais dentro da empresa em variações e conseguir, né, ser mais criativo nas variações do que procurar criativos novos. E isso faz a gente ter mais assertividade também. Caba que ajuda muito na constância também, porque a gente não tenta toda ficar reinventando a roda toda vez, mas pô, dentro desse fluxo também vem uma remessa de criativos novos. Então, vamos supor, tem 10 criativos para testar, dois são novos, oito são variações. Então, juntando variação ali, cria novédia de 12 criativos por dia, cara, pode colocar aí, depende muito da solicitação, mas e da escala do gestor, né? Então, como hoje em dia tem uma média de 20 gestores na operação, cada gestor tá num estágio, alguns estão testando, outros estão validando, eh,",
    "correctedText": "Então a gente investe muito mais dentro da empresa em variações e conseguir, né, ser mais criativo nas variações do que procurar criativos novos. E isso faz a gente ter mais assertividade também. Caba que ajuda muito na constância também, porque a gente não tenta toda ficar reinventando a roda toda vez, mas pô, dentro desse fluxo também vem uma remessa de criativos novos. Então, vamos supor, tem 10 criativos para testar, dois são novos, oito são variações. Então, juntando variação ali, cria uma média de 12 criativos por dia, cara, pode colocar aí, depende muito da solicitação, mas e da escala do gestor, né? Então, como hoje em dia tem uma média de 20 gestores na operação, cada gestor tá num estágio, alguns estão testando, outros estão validando, eh,",
    "corrections": [
      {
        "from": "cria novédia",
        "to": "cria uma média",
        "reason": "Erro de ASR para \"cria uma média\"",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 169,
    "startSec": 2745,
    "timestamp": "45:45",
    "speakerId": "dan",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 383,
    "endLine": 387,
    "originalText": "testando criativos, outros estão validando ofertas e outros estão escalando. Os que estão escalando tem um fluxo maior que solicitam 10, 20 variações de um criativo só. Então, pega um criativo, pede 10 variações de avatar e 10 de hooks ou 10 de avatar e 10 de formatos. E aí junta isso tudo em uma campanha e tudo tudo isso da daquela solicitação. Então, pô, foi 10 avatares, junto aqueles 10 e joga em um em uma campanha só e deixo a meta ajudar a definir o que que realmente tá performando, vai performar melhor, aberto e vai embora.",
    "correctedText": "Testando criativos, outros estão validando ofertas e outros estão escalando. Os que estão escalando tem um fluxo maior que solicitam 10, 20 variações de um criativo só. Então, pega um criativo, pede 10 variações de avatar e 10 de hooks ou 10 de avatar e 10 de formatos. E aí junta isso tudo em uma campanha e tudo tudo isso da daquela solicitação. Então, pô, foi 10 avatares, junto aqueles 10 e joga em um em uma campanha só e deixo a meta ajudar a definir o que que realmente tá performando, vai performar melhor, aberto e vai embora.",
    "corrections": []
  },
  {
    "id": 170,
    "startSec": 2777,
    "timestamp": "46:17",
    "speakerId": "host2",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 387,
    "endLine": 387,
    "originalText": "É, a gente falou CBO, Bid, Escala Baiana,",
    "correctedText": "É, a gente falou CBO, Bid, Escala Baiana,",
    "corrections": []
  },
  {
    "id": 171,
    "startSec": 2784,
    "timestamp": "46:24",
    "speakerId": "dan",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 388,
    "endLine": 388,
    "originalText": "Escala Baiana morreu, [risadas] infelizmente.",
    "correctedText": "Escala Baiana morreu, [risadas] infelizmente.",
    "corrections": []
  },
  {
    "id": 172,
    "startSec": 2784,
    "timestamp": "46:24",
    "speakerId": "host2",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 388,
    "endLine": 388,
    "originalText": "Infelizmente.",
    "correctedText": "Infelizmente.",
    "corrections": []
  },
  {
    "id": 173,
    "startSec": 2784,
    "timestamp": "46:24",
    "speakerId": "dan",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 388,
    "endLine": 393,
    "originalText": "É, realmente, Escala Baiana desde o dia primeiro, acho sei lá, do mês passado, algo assim, morreu para todo mundo. Todo mundo que eu conheço, talvez vai ter um cara aí dando uma risada aí, fala: \"Cara, para mim ainda tá dando\". Mas a maioria das pessoa assim: \"Olha, ah, mas eu escalo escala baiana\". É, [risadas] eu pelo menos na wave morreu completamente. Isso fez a gente eh ter que procurar vários outros caminhos. Até hoje estamos testando várias estruturas. Tem alguns dias que a gente dá uma acertada boa, escala, outros dias não, normal, mas não era algo igual a baiana, né? A baiana era subir, você sabia que aquela estrutura ia vender. Então você realmente só tinha que preocupar em conseguir subir mais campanhas e testar",
    "correctedText": "É, realmente, Escala Baiana desde o dia primeiro, acho sei lá, do mês passado, algo assim, morreu para todo mundo. Todo mundo que eu conheço, talvez vai ter um cara aí dando uma risada aí, fala: \"Cara, para mim ainda tá dando\". Mas a maioria das pessoa assim: \"Olha, ah, mas eu escalo escala baiana\". É, [risadas] eu pelo menos na wave morreu completamente. Isso fez a gente eh ter que procurar vários outros caminhos. Até hoje estamos testando várias estruturas. Tem alguns dias que a gente dá uma acertada boa, escala, outros dias não, normal, mas não era algo igual a baiana, né? A baiana era subir, você sabia que aquela estrutura ia vender. Então você realmente só tinha que preocupar em conseguir subir mais campanhas e testar",
    "corrections": []
  },
  {
    "id": 174,
    "startSec": 2833,
    "timestamp": "47:13",
    "speakerId": "dan",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 394,
    "endLine": 400,
    "originalText": "mais criativos. Era isso. Hoje em dia você tem que pensar em validar a estrutura da campanha e testar criativos. Então você tem essa outra variável que antes com a baiana dava, né? Então, eh, hoje ainda a gente tá procurando, não tem nenhuma escala carioca ou escala europeia que ou escala russa até ainda até nessa nesse dia de hoje, mas logo logo deve surgir, né, aparecer alguma coisa aí e conseguir focar, matar essa variável de estrutura, né, porque isso é algo que que pega pega um pouquinho, né, porque você não consegue, por exemplo, igual eu que tenho uma operação grande, eu preciso validar algo para conseguir replicar isso em massa. E isso em massa os gestores conseguir dar seu melhor para replicar aquilo, né, de forma isolada. Só que aí como não tem",
    "correctedText": "Mais criativos. Era isso. Hoje em dia você tem que pensar em validar a estrutura da campanha e testar criativos. Então você tem essa outra variável que antes com a baiana dava, né? Então, eh, hoje ainda a gente tá procurando, não tem nenhuma escala carioca ou escala europeia que ou escala russa até ainda até nessa nesse dia de hoje, mas logo logo deve surgir, né, aparecer alguma coisa aí e conseguir focar, matar essa variável de estrutura, né, porque isso é algo que que pega pega um pouquinho, né, porque você não consegue, por exemplo, igual eu que tenho uma operação grande, eu preciso validar algo para conseguir replicar isso em massa. E isso em massa os gestores conseguir dar seu melhor para replicar aquilo, né, de forma isolada. Só que aí como não tem",
    "corrections": []
  },
  {
    "id": 175,
    "startSec": 2883,
    "timestamp": "48:03",
    "speakerId": "dan",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 401,
    "endLine": 401,
    "originalText": "nada validado, cada um tá testando o seu e caba que um valida outro valida outro, um escala mais que o outro, tem essa, de certa forma inconstância entre os",
    "correctedText": "Nada validado, cada um tá testando o seu e acaba que um valida outro valida outro, um escala mais que o outro, tem essa, de certa forma inconstância entre os",
    "corrections": [
      {
        "from": "e caba que",
        "to": "e acaba que",
        "reason": "Aférese oral em \"acaba\"",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 176,
    "startSec": 2892,
    "timestamp": "48:12",
    "speakerId": "host2",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 402,
    "endLine": 406,
    "originalText": "gestores. Então, tu falou um ponto eh que é importante é das métricas dos criativos, né? Tu falou também agora ali que você escala, hoje a maioria dos seus gestores jogam lá para Andrômeda, decidir qual o criativo que tá bom, né? Não sei eh como funciona isso para você. Eu percebi o quê? O olhando o gerenciador de anúncio atualmente, você joga lá no Andrômed 10, 20 criativos, ele escolhe um para gastar o teu dinheiro todo e os outros você não gasta nada ou gasta com prejuízo. Como é que aí mas tu tira esse criativo que não tá gastando ali, ele vai lá e mata tua campanha inteira? Como saber que o criativo que não tá gastando ali dentro da desse conjunto de de anúncio",
    "correctedText": "Gestores. Então, tu falou um ponto eh que é importante é das métricas dos criativos, né? Tu falou também agora ali que você escala, hoje a maioria dos seus gestores jogam lá para Andromeda, decidir qual o criativo que tá bom, né? Não sei eh como funciona isso para você. Eu percebi o quê? O olhando o gerenciador de anúncio atualmente, você joga lá no Andromeda 10, 20 criativos, ele escolhe um para gastar o teu dinheiro todo e os outros você não gasta nada ou gasta com prejuízo. Como é que aí mas tu tira esse criativo que não tá gastando ali, ele vai lá e mata tua campanha inteira? Como saber que o criativo que não tá gastando ali dentro da desse conjunto de de anúncio",
    "corrections": [
      {
        "from": "Andrômeda",
        "to": "Andromeda",
        "reason": "Nome do sistema de entrega Andromeda da Meta Ads",
        "category": "IA & Tecnologia"
      },
      {
        "from": "Andrômed",
        "to": "Andromeda",
        "reason": "Nome do sistema de entrega Andromeda da Meta Ads",
        "category": "IA & Tecnologia"
      }
    ]
  },
  {
    "id": 177,
    "startSec": 2931,
    "timestamp": "48:51",
    "speakerId": "dan",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 407,
    "endLine": 411,
    "originalText": "realmente não vai performar, né? não vai performar, cara. É algo que a gente eh não tem um dado concreto e uma conclusão concreta, porque realmente se não você não gastou, como é que você não testou, né? Não não dado concreto. Mas eh o que a gente tem de pensamento é o seguinte, Facebook é uma a meta em ser uma empresa muito antiga, tem muitos dados, né? Eu não sei se vocês viam o último lançamento deles de uma ferramenta que eles liberaram era de conseguir identificar a dopamina de como o cérebro reagia sobre aquele criativo, sobre aquele conteúdo.",
    "correctedText": "Realmente não vai performar, né? não vai performar, cara. É algo que a gente eh não tem um dado concreto e uma conclusão concreta, porque realmente se não você não gastou, como é que você não testou, né? Não não dado concreto. Mas eh o que a gente tem de pensamento é o seguinte, Facebook é uma a meta em ser uma empresa muito antiga, tem muitos dados, né? Eu não sei se vocês viam o último lançamento deles de uma ferramenta que eles liberaram era de conseguir identificar a dopamina de como o cérebro reagia sobre aquele criativo, sobre aquele conteúdo.",
    "corrections": []
  },
  {
    "id": 178,
    "startSec": 2969,
    "timestamp": "49:29",
    "speakerId": "host2",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 412,
    "endLine": 412,
    "originalText": "Ah, cara, eu vi isso aí no R field, eles lançaram uma par,",
    "correctedText": "Ah, cara, eu vi isso aí no feed/Reels, eles lançaram uma par,",
    "corrections": [
      {
        "from": "no R field",
        "to": "no feed/Reels",
        "reason": "Erro de ASR para \"no feed\" ou \"no Reels\"",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 179,
    "startSec": 2969,
    "timestamp": "49:29",
    "speakerId": "dan",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 412,
    "endLine": 417,
    "originalText": "é porque eles puxaram da meta. A meta abriu isso para você conseguir. Você pode implementar, é código aberto até no GitHub. Então tem lá o link do GitHub, você consegue baixar e aí ele consegue, você dá o play, ele vai mostrando onde que ativa, em qual parte do cérebro eh ser mais emocional, mais criativo e tal. É muito [ __ ] E isso aí é estudos e anos de dados da meta. E por que que a meta é tão [ __ ] comparado com outras fontes de tráfego? Você vai pro banheiro, você abre o Instagram, você chega, você acorda, abre o Instagram, abre o Facebook, abre o Instagram todo dia, toda hora, né? Você tem que até se segurar, às vezes tá em desinstalar para você não entrar nesse",
    "correctedText": "É porque eles puxaram da meta. A meta abriu isso para você conseguir. Você pode implementar, é código aberto até no GitHub. Então tem lá o link do GitHub, você consegue baixar e aí ele consegue, você dá o play, ele vai mostrando onde que ativa, em qual parte do cérebro eh ser mais emocional, mais criativo e tal. É muito [palavrão] E isso aí é estudos e anos de dados da meta. E por que que a meta é tão [palavrão] comparado com outras fontes de tráfego? Você vai pro banheiro, você abre o Instagram, você chega, você acorda, abre o Instagram, abre o Facebook, abre o Instagram todo dia, toda hora, né? Você tem que até se segurar, às vezes tá em desinstalar para você não entrar nesse",
    "corrections": [
      {
        "from": "[ __ ]",
        "to": "[palavrão]",
        "reason": "Censura automática de palavrão do YouTube mantida de forma legível",
        "category": "Valores & Português"
      },
      {
        "from": "[ __ ]",
        "to": "[palavrão]",
        "reason": "Censura automática de palavrão do YouTube mantida de forma legível",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 180,
    "startSec": 3017,
    "timestamp": "50:17",
    "speakerId": "dan",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 418,
    "endLine": 419,
    "originalText": "loop sem fim. E cara, imagina pra gente que é consciente e que sabe desse vício, imagina pras pessoas que tem coragem até de entregar isso para um filho, para uma criança, entendeu? Para ela parar de chorar.",
    "correctedText": "Loop sem fim. E cara, imagina pra gente que é consciente e que sabe desse vício, imagina pras pessoas que tem coragem até de entregar isso para um filho, para uma criança, entendeu? Para ela parar de chorar.",
    "corrections": []
  },
  {
    "id": 181,
    "startSec": 3025,
    "timestamp": "50:25",
    "speakerId": "host2",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 419,
    "endLine": 419,
    "originalText": "Uhum.",
    "correctedText": "Uhum.",
    "corrections": []
  },
  {
    "id": 182,
    "startSec": 3028,
    "timestamp": "50:28",
    "speakerId": "dan",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 420,
    "endLine": 425,
    "originalText": "Entendeu? Então são anos e anos de dados que, cara, eles sabem tipo o que vai chamar a atenção da pessoa. Eh, então a gente acredita muito nessa tecnologia inteligência da meta do que falar, cara, vamos contra maré, entendeu? não faz muito sentido. Então, a gente prefere falar, cara, vamos produzir mais, entregar mais para ele falar assim, pô, você é melhor a gente entregar 10, 20 para ele falar, cara, isso aqui vai dar bom do que a gente querer testar isoladamente e gastar mais orçamento, porque é muito mais caro, né? Vamos supor, sabe um ABO, gente, di, por exemplo, normalmente a gente põe 200, uma média de 200 numa campanha e joga 10 criativos.",
    "correctedText": "Entendeu? Então são anos e anos de dados que, cara, eles sabem tipo o que vai chamar a atenção da pessoa. Eh, então a gente acredita muito nessa tecnologia inteligência da meta do que falar, cara, vamos contra maré, entendeu? não faz muito sentido. Então, a gente prefere falar, cara, vamos produzir mais, entregar mais para ele falar assim, pô, você é melhor a gente entregar 10, 20 para ele falar, cara, isso aqui vai dar bom do que a gente querer testar isoladamente e gastar mais orçamento, porque é muito mais caro, né? Vamos supor, sabe um ABO, gente, di, por exemplo, normalmente a gente põe 200, uma média de 200 numa campanha e joga 10 criativos.",
    "corrections": []
  },
  {
    "id": 183,
    "startSec": 3069,
    "timestamp": "51:09",
    "speakerId": "host2",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 425,
    "endLine": 425,
    "originalText": "É, 200 em 10 criativos.",
    "correctedText": "É, 200 em 10 criativos.",
    "corrections": []
  },
  {
    "id": 184,
    "startSec": 3069,
    "timestamp": "51:09",
    "speakerId": "dan",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 425,
    "endLine": 428,
    "originalText": "Agora imagina is de forma isolada jogar 200 por criativo. Aí já não seria 200 por 10 criativos, mas seria 2.000 dólares para 10 criativos. Então você precisa entender, você precisa eh jogar esse esse jogo de cintura, montar essa estratégia e otimizar essa estratégia, tá? Para você conseguir testar mais com budget menor, né? senão você, cara, você vai torrar uma grana e às vezes seu lucro vai embora nisso.",
    "correctedText": "Agora imagina isso de forma isolada jogar 200 por criativo. Aí já não seria 200 por 10 criativos, mas seria 2.000 dólares para 10 criativos. Então você precisa entender, você precisa eh jogar esse esse jogo de cintura, montar essa estratégia e otimizar essa estratégia, tá? Para você conseguir testar mais com budget menor, né? senão você, cara, você vai torrar uma grana e às vezes seu lucro vai embora nisso.",
    "corrections": [
      {
        "from": "imagina is de",
        "to": "imagina isso de",
        "reason": "Palavra truncada na fala rápida",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 185,
    "startSec": 3099,
    "timestamp": "51:39",
    "speakerId": "host2",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 429,
    "endLine": 432,
    "originalText": "Eu percebi que a M até lançou uma uma rede social nova, né, que era Meta AI, se eu não me engano, que ela cria vídeos também e ela cria notícias com base no seu interesse. E aí é literalmente uma notícia que ela gerou com inteligência artificial. Aí eu fico pensando na possibilidade de num dia, sei lá, você subir o seu anúncio e eles mesmos criarem essas variações do seu anúncio de vídeo.",
    "correctedText": "Eu percebi que a M até lançou uma uma rede social nova, né, que era Meta AI, se eu não me engano, que ela cria vídeos também e ela cria notícias com base no seu interesse. E aí é literalmente uma notícia que ela gerou com inteligência artificial. Aí eu fico pensando na possibilidade de num dia, sei lá, você subir o seu anúncio e eles mesmos criarem essas variações do seu anúncio de vídeo.",
    "corrections": []
  },
  {
    "id": 186,
    "startSec": 3125,
    "timestamp": "52:05",
    "speakerId": "dan",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 433,
    "endLine": 436,
    "originalText": "É, hoje tem aquela IA lá para você criar variações. Eu particularmente não gosto muito, mas dentro logo do próprio gestor, eu não duvido muito que isso possa possa acontecer. É hoje, porque hoje eles estão abrindo, eles querem ser tipo open source, eles já publicaram lá que o open, o Mark Zuckerberg falou que o open source é o futuro. Eles lançaram agora o MS. Putz, eu esqueci.",
    "correctedText": "É, hoje tem aquela IA lá para você criar variações. Eu particularmente não gosto muito, mas dentro logo do próprio gestor, eu não duvido muito que isso possa possa acontecer. É hoje, porque hoje eles estão abrindo, eles querem ser tipo open source, eles já publicaram lá que o open, o Mark Zuckerberg falou que o open source é o futuro. Eles lançaram agora o Muse/SAM. Putz, eu esqueci.",
    "corrections": [
      {
        "from": "o MS",
        "to": "o Muse/SAM",
        "reason": "Referência fonética a modelo open-source da Meta",
        "category": "IA & Tecnologia"
      }
    ]
  },
  {
    "id": 187,
    "startSec": 3146,
    "timestamp": "52:26",
    "speakerId": "host2",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 437,
    "endLine": 437,
    "originalText": "Hum.",
    "correctedText": "Hum.",
    "corrections": []
  },
  {
    "id": 188,
    "startSec": 3146,
    "timestamp": "52:26",
    "speakerId": "dan",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 437,
    "endLine": 443,
    "originalText": "Mas é um, cara, eu esqueci o que que é esse mus. Eles lançaram um negócio aberto lá e eles têm alguns modelos abertos também, que é o lama, né, para codificação. É, cara, eu eu sou, né, a gente trocou bastante papo sobre isso aí já no no no BOF, mas eu sou apaixonado por essa essas possibilidades que a IAT te dá. Então, hoje eu sou muito mais eh conectado por API uma ferramenta interna nossa e conseguir ter essa liberdade total de cara, como que eu posso criar um flux aqui pro gestor, não dependendo de um editor para fazer uma variação simples. Pô, às vezes o o gestor só quer colocar um baking soda na mesa de um criativo porque não tem.",
    "correctedText": "Mas é um, cara, eu esqueci o que que é esse Muse/SAM. Eles lançaram um negócio aberto lá e eles têm alguns modelos abertos também, que é o Llama, né, para codificação. É, cara, eu eu sou, né, a gente trocou bastante papo sobre isso aí já no em off, mas eu sou apaixonado por essa essas possibilidades que a IA te dá. Então, hoje eu sou muito mais eh conectado por API uma ferramenta interna nossa e conseguir ter essa liberdade total de cara, como que eu posso criar um flux aqui pro gestor, não dependendo de um editor para fazer uma variação simples. Pô, às vezes o o gestor só quer colocar um baking soda na mesa de um criativo porque não tem.",
    "corrections": [
      {
        "from": "IAT te dá",
        "to": "IA te dá",
        "reason": "Erro de ASR para \"IA te dá\"",
        "category": "IA & Tecnologia"
      },
      {
        "from": "o lama",
        "to": "o Llama",
        "reason": "Modelo Llama (Meta) transcrito como \"lama\"",
        "category": "IA & Tecnologia"
      },
      {
        "from": "esse mus",
        "to": "esse Muse/SAM",
        "reason": "Referência fonética a modelo open-source da Meta",
        "category": "IA & Tecnologia"
      },
      {
        "from": "no no BOF",
        "to": "em off",
        "reason": "Expressão \"em off\" transcrita como \"no BOF\"",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 189,
    "startSec": 3193,
    "timestamp": "53:13",
    "speakerId": "dan",
    "section": "Escala Baiana, Algoritmo Andromeda & Meta AI",
    "startLine": 444,
    "endLine": 447,
    "originalText": "Aí eu prefiro ter essa API conectada e deixar o gestor ter essa possibilidade de gerar isso sem ter que esperar o editor. E querendo ou não, gestor fica 24 horas atrás do PC, às vezes bate aí 10 meia-noite e aí entendeu? E ele quer subir para amanhã porque amanhã é sábado, melhor dia de vendas. Então eu prefiro gerar esse fluxo para ter mais velocidade e pro gestor falar: \"Cara, ferramenta é sua, gera e a rocha, porque é essa velocidade que faz a gente eh também ganhar e ficar na ficar na frente de outros players, né?",
    "correctedText": "Aí eu prefiro ter essa API conectada e deixar o gestor ter essa possibilidade de gerar isso sem ter que esperar o editor. E querendo ou não, gestor fica 24 horas atrás do PC, às vezes bate aí 10 meia-noite e aí entendeu? E ele quer subir para amanhã porque amanhã é sábado, melhor dia de vendas. Então eu prefiro gerar esse fluxo para ter mais velocidade e pro gestor falar: \"Cara, ferramenta é sua, gera e arrocha, porque é essa velocidade que faz a gente eh também ganhar e ficar na ficar na frente de outros players, né?",
    "corrections": [
      {
        "from": "e a rocha",
        "to": "e arrocha",
        "reason": "Verbo \"arrochar\" segmentado como \"a rocha\"",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 190,
    "startSec": 3228,
    "timestamp": "53:48",
    "speakerId": "host2",
    "section": "Lovable, Claude Code, Agentes & Engenharia de Harness",
    "startLine": 448,
    "endLine": 448,
    "originalText": "Hoje em dia você utiliza o Cloud Code, o Codex da Opennii nas suas operações.",
    "correctedText": "Hoje em dia você utiliza o Claude Code, o Codex da OpenAI nas suas operações.",
    "corrections": [
      {
        "from": "Cloud Code",
        "to": "Claude Code",
        "reason": "Ferramenta Claude Code da Anthropic transcrita como \"Cloud\"",
        "category": "IA & Tecnologia"
      },
      {
        "from": "Opennii",
        "to": "OpenAI",
        "reason": "Grafia incorreta do nome OpenAI",
        "category": "IA & Tecnologia"
      }
    ]
  },
  {
    "id": 191,
    "startSec": 3232,
    "timestamp": "53:52",
    "speakerId": "dan",
    "section": "Lovable, Claude Code, Agentes & Engenharia de Harness",
    "startLine": 449,
    "endLine": 454,
    "originalText": "Como que cara? Engraçado, né? Quando eh eu tava focado na operação, eu disse para eu disse para operação no ano passado e por eguir esses gringos e tudo mais, começou eh começou essa essa onda do Lovbow, né, que ele foi avaliado, empresa de menos de um ano, avaliado tantos milhões e tal, bilhões, seis b, né? E eu falei: \"Caraca, man, que que [ __ ] é essa de LFB, mano? Que negócio é esse que não tô sabendo?\" Aí eu fui ver um consultor de site, comecei a mexer pá, criando e criando. Eu eu sou muito criativo, muito. Tipo assim, eu tenho que eu tenho que me segurar, senão sai criando, se brincar eu crio o mundo, tá ligado? E aí eu falei: \"Velho, a empresa precisa disso.\" Aí que que eu fiz? Eu tem um cara que chama Rafa Voz, contratei, conhece?",
    "correctedText": "Como que cara? Engraçado, né? Quando eh eu tava focado na operação, eu disse para eu disse para operação no ano passado e por eguir esses gringos e tudo mais, começou eh começou essa essa onda do Lovable, né, que ele foi avaliado, empresa de menos de um ano, avaliado tantos milhões e tal, bilhões, seis b, né? E eu falei: \"Caraca, man, que que [palavrão] é essa de Lovable, mano? Que negócio é esse que não tô sabendo?\" Aí eu fui ver um consultor de site, comecei a mexer pá, criando e criando. Eu eu sou muito criativo, muito. Tipo assim, eu tenho que eu tenho que me segurar, senão sai criando, se brincar eu crio o mundo, tá ligado? E aí eu falei: \"Velho, a empresa precisa disso.\" Aí que que eu fiz? Eu tem um cara que chama Rafa Voss, contratei, conhece?",
    "corrections": [
      {
        "from": "Lovbow",
        "to": "Lovable",
        "reason": "Nome da plataforma Lovable transcrito foneticamente",
        "category": "IA & Tecnologia"
      },
      {
        "from": "LFB",
        "to": "Lovable",
        "reason": "Sigla incorreta gerada pelo ASR para \"Lovable\"",
        "category": "IA & Tecnologia"
      },
      {
        "from": "Rafa Voz",
        "to": "Rafa Voss",
        "reason": "Sobrenome do mentor citado (Rafa Voss / Voz)",
        "category": "Nomes & Marcas"
      },
      {
        "from": "[ __ ]",
        "to": "[palavrão]",
        "reason": "Censura automática de palavrão do YouTube mantida de forma legível",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 192,
    "startSec": 3280,
    "timestamp": "54:40",
    "speakerId": "host1",
    "section": "Lovable, Claude Code, Agentes & Engenharia de Harness",
    "startLine": 455,
    "endLine": 455,
    "originalText": "Nosso parceiro, parceiro nosso também. Um abraço, Rafa. Tamo junto.",
    "correctedText": "Nosso parceiro, parceiro nosso também. Um abraço, Rafa. Tamo junto.",
    "corrections": []
  },
  {
    "id": 193,
    "startSec": 3284,
    "timestamp": "54:44",
    "speakerId": "dan",
    "section": "Lovable, Claude Code, Agentes & Engenharia de Harness",
    "startLine": 456,
    "endLine": 461,
    "originalText": "Nosso mentor da Wave. contratei ele e fiz uma imersão com os líderes, eh, heads, só pessoas mais experiente dentro da empresa, sior também, e trouxe ele e o e um, esqueci o nome do parceiro dele, mas que também é embaixador da Lovbow aqui no Brasil, trouxe os dois para fazer uma imersão de Lovbow dentro da empresa. Aí, cara, foi assim, ó. Que eu chegava na mesa do gestor assim no gather, né, que a gente tem um gather, o cara já com ferramenta própria, conectado com API do Facebook e conectado com a API do Redtrack, fazendo isso, aquilo, aquilo. Chegava na mesa do COP também conectado com a ferramenta própria, todo mundo, RH com ferramenta própria, eh, líder de squad, todo mundo, tipo assim, vários gestores com só",
    "correctedText": "Nosso mentor da Wave. contratei ele e fiz uma imersão com os líderes, eh, heads, só pessoas mais experiente dentro da empresa, sênior também, e trouxe ele e o e um, esqueci o nome do parceiro dele, mas que também é embaixador da Lovable aqui no Brasil, trouxe os dois para fazer uma imersão de Lovable dentro da empresa. Aí, cara, foi assim, ó. Que eu chegava na mesa do gestor assim no Gather, né, que a gente tem um Gather, o cara já com ferramenta própria, conectado com API do Facebook e conectado com a API do RedTrack, fazendo isso, aquilo, aquilo. Chegava na mesa do copy também conectado com a ferramenta própria, todo mundo, RH com ferramenta própria, eh, líder de squad, todo mundo, tipo assim, vários gestores com só",
    "corrections": [
      {
        "from": "Lovbow",
        "to": "Lovable",
        "reason": "Nome da plataforma Lovable transcrito foneticamente",
        "category": "IA & Tecnologia"
      },
      {
        "from": "Lovbow",
        "to": "Lovable",
        "reason": "Nome da plataforma Lovable transcrito foneticamente",
        "category": "IA & Tecnologia"
      },
      {
        "from": "gather",
        "to": "Gather",
        "reason": "Plataforma de escritório virtual Gather",
        "category": "IA & Tecnologia"
      },
      {
        "from": "gather",
        "to": "Gather",
        "reason": "Plataforma de escritório virtual Gather",
        "category": "IA & Tecnologia"
      },
      {
        "from": "COP",
        "to": "copy",
        "reason": "Termo \"copy\" / \"copywriter\" transcrito como \"COP\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "Redtrack",
        "to": "RedTrack",
        "reason": "Ferramenta de tracking RedTrack",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "sior",
        "to": "sênior",
        "reason": "Palavra \"sênior\" truncada pelo ASR",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 194,
    "startSec": 3331,
    "timestamp": "55:31",
    "speakerId": "dan",
    "section": "Lovable, Claude Code, Agentes & Engenharia de Harness",
    "startLine": 462,
    "endLine": 468,
    "originalText": "ferramenta. Falei: \"Caraca, olha como isso mudou\". E assim, que que que aconteceu? começou a agregar um pro outro e velocidade. Aí depois de um tempo a gente assinou o cloud para todo mundo. Então, tipo, geral, todo mundo tem praticamente acesso ao cloud, né, com seus alguns têm o básico, consegue gastar menos token, outros mais, mas vai por necessidade e também pelo resultado que ele gera. E cara, isso aí mudou muito. As pessoas ficaram mais analíticas, tiveram mais ideias, tiveram outras visões sobre o tráfego, entendendo que não é só subcriativo, mas analisar, criar ferramentas para isso, analisar melhor, fazer comparativos, porque aí a te dá essa possibilidade de ter essa velocidade de comparações, tipo, ah, quero comparar essa comparar essa campanha com essa, quero comparar esse dia com esse, quero comparar essa DSL",
    "correctedText": "Ferramenta. Falei: \"Caraca, olha como isso mudou\". E assim, que que que aconteceu? começou a agregar um pro outro e velocidade. Aí depois de um tempo a gente assinou o Claude para todo mundo. Então, tipo, geral, todo mundo tem praticamente acesso ao Claude, né, com seus alguns têm o básico, consegue gastar menos token, outros mais, mas vai por necessidade e também pelo resultado que ele gera. E cara, isso aí mudou muito. As pessoas ficaram mais analíticas, tiveram mais ideias, tiveram outras visões sobre o tráfego, entendendo que não é só subcriativo, mas analisar, criar ferramentas para isso, analisar melhor, fazer comparativos, porque aí a te dá essa possibilidade de ter essa velocidade de comparações, tipo, ah, quero comparar essa comparar essa campanha com essa, quero comparar esse dia com esse, quero comparar essa VSL",
    "corrections": [
      {
        "from": "o cloud",
        "to": "o Claude",
        "reason": "Modelo Claude (Anthropic) transcrito como \"cloud\"",
        "category": "IA & Tecnologia"
      },
      {
        "from": "ao cloud",
        "to": "ao Claude",
        "reason": "Modelo Claude (Anthropic) transcrito como \"cloud\"",
        "category": "IA & Tecnologia"
      },
      {
        "from": "essa DSL",
        "to": "essa VSL",
        "reason": "Sigla VSL transcrita como \"DSL\"",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 195,
    "startSec": 3382,
    "timestamp": "56:22",
    "speakerId": "dan",
    "section": "Lovable, Claude Code, Agentes & Engenharia de Harness",
    "startLine": 469,
    "endLine": 475,
    "originalText": "com essa. Então, eh, a empresa ficou muito mais de forma mais inteligente, as pessoas viram mais possibilidade de como fazer e também vendo outras pessoas fazendo, né? Então, às vezes eu ia na mes falar: \"Caraca, você desenvolveu e desenvolvi, tá? Na semana que vem nós vai ter uma e você vai apresentar isso para todo mundo.\" Aí todo mundo já começava a usar. Então, foi muito bom. Eu não sei, passei essas dicas já para outros parceiros também. E agora minha, meu próximo passo, tô até conversando com ele aqui, que é o Mateus, eh, também criador de conteúdos de IA, só que é mais focado em agentes. E aí eu tô querendo chamar ele para trazer e dar aula sobre fazer uma imersão na real, sobre agentes, sobre cloud code, sobre hermes. E aí, porque eu é o futuro, né?",
    "correctedText": "Com essa. Então, eh, a empresa ficou muito mais de forma mais inteligente, as pessoas viram mais possibilidade de como fazer e também vendo outras pessoas fazendo, né? Então, às vezes eu ia na mes falar: \"Caraca, você desenvolveu e desenvolvi, tá? Na semana que vem nós vai ter uma e você vai apresentar isso para todo mundo.\" Aí todo mundo já começava a usar. Então, foi muito bom. Eu não sei, passei essas dicas já para outros parceiros também. E agora minha, meu próximo passo, tô até conversando com ele aqui, que é o Mateus, eh, também criador de conteúdos de IA, só que é mais focado em agentes. E aí eu tô querendo chamar ele para trazer e dar aula sobre fazer uma imersão na real, sobre agentes, sobre Claude Code, sobre Hermes. E aí, porque eu é o futuro, né?",
    "corrections": [
      {
        "from": "cloud code",
        "to": "Claude Code",
        "reason": "Ferramenta Claude Code da Anthropic transcrita como \"cloud\"",
        "category": "IA & Tecnologia"
      },
      {
        "from": "hermes",
        "to": "Hermes",
        "reason": "Nome próprio do framework/agente Hermes",
        "category": "IA & Tecnologia"
      }
    ]
  },
  {
    "id": 196,
    "startSec": 3433,
    "timestamp": "57:13",
    "speakerId": "host2",
    "section": "Lovable, Claude Code, Agentes & Engenharia de Harness",
    "startLine": 476,
    "endLine": 476,
    "originalText": "Uhum.",
    "correctedText": "Uhum.",
    "corrections": []
  },
  {
    "id": 197,
    "startSec": 3433,
    "timestamp": "57:13",
    "speakerId": "dan",
    "section": "Lovable, Claude Code, Agentes & Engenharia de Harness",
    "startLine": 476,
    "endLine": 482,
    "originalText": "Então eu vejo, cara, não é que o agente vai ocupar o lugar de um editor ou de um cópia ou de um gestor, mas que um cara que manja de agente vai ocupar o lugar desses caras se eles não se atualizar. É, minha visão é essa. Por quê? Porque o cara vai conseguir criar agentes que vai gerar o resultado de 5, 10, 20 e 24 horas, entendeu? Enquanto o editor fica ali na mão editando, o cara chega e fala: \"Cara, eu edito no lugar desses cinco editores e bem melhor que eles e com menos erro e menos gasto, porque meus promps, meus meu workflow já é otimizado para isso.\" Talvez ele não entenda ali a mão de obra, como pegar a enchada, talvez, mas ele sabe controlar a situação onde os robôs fazem isso, né?",
    "correctedText": "Então eu vejo, cara, não é que o agente vai ocupar o lugar de um editor ou de um copy ou de um gestor, mas que um cara que manja de agente vai ocupar o lugar desses caras se eles não se atualizar. É, minha visão é essa. Por quê? Porque o cara vai conseguir criar agentes que vai gerar o resultado de 5, 10, 20 e 24 horas, entendeu? Enquanto o editor fica ali na mão editando, o cara chega e fala: \"Cara, eu edito no lugar desses cinco editores e bem melhor que eles e com menos erro e menos gasto, porque meus prompts, meus meu workflow já é otimizado para isso.\" Talvez ele não entenda ali a mão de obra, como pegar a enxada, talvez, mas ele sabe controlar a situação onde os robôs fazem isso, né?",
    "corrections": [
      {
        "from": "meus promps",
        "to": "meus prompts",
        "reason": "Termo \"prompts\" sem o \"t\"",
        "category": "IA & Tecnologia"
      },
      {
        "from": "um cópia",
        "to": "um copy",
        "reason": "Termo \"copy\" (copywriter) transcrito como \"cópia\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "a enchada",
        "to": "a enxada",
        "reason": "Ortografia correta: enxada",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 198,
    "startSec": 3476,
    "timestamp": "57:56",
    "speakerId": "host2",
    "section": "Lovable, Claude Code, Agentes & Engenharia de Harness",
    "startLine": 483,
    "endLine": 483,
    "originalText": "Orquestrar.",
    "correctedText": "Orquestrar.",
    "corrections": []
  },
  {
    "id": 199,
    "startSec": 3476,
    "timestamp": "57:56",
    "speakerId": "dan",
    "section": "Lovable, Claude Code, Agentes & Engenharia de Harness",
    "startLine": 483,
    "endLine": 485,
    "originalText": "E hoje sobre agente, não é criar simplesmente um agente, mas é conseguir criar todo o hardness, né, toda a arquitetura para para esse workflow dos agentes conseguir trabalhar de uma forma mais produtiva e e mais planejada.",
    "correctedText": "E hoje sobre agente, não é criar simplesmente um agente, mas é conseguir criar todo o harness, né, toda a arquitetura para para esse workflow dos agentes conseguir trabalhar de uma forma mais produtiva e e mais planejada.",
    "corrections": [
      {
        "from": "hardness",
        "to": "harness",
        "reason": "Termo técnico \"Agent Harness\" transcrito como \"hardness/hard\"",
        "category": "IA & Tecnologia"
      }
    ]
  },
  {
    "id": 200,
    "startSec": 3492,
    "timestamp": "58:12",
    "speakerId": "host2",
    "section": "Lovable, Claude Code, Agentes & Engenharia de Harness",
    "startLine": 485,
    "endLine": 487,
    "originalText": "E engenharia de Har, ness é engenharia de hard top. Agora lançou, ah, tavam falando engenharia de looping, né, que você fazer uma engenharia pro o agente conseguir trabalhar de uma maneira mais inteligente. Agora, agora ela tem mais uma, né, que engenharia é engenharia de graph desse tipo.",
    "correctedText": "E engenharia de harness é engenharia de harness top. Agora lançou, ah, tavam falando engenharia de looping, né, que você fazer uma engenharia pro o agente conseguir trabalhar de uma maneira mais inteligente. Agora, agora ela tem mais uma, né, que engenharia é engenharia de graph desse tipo.",
    "corrections": [
      {
        "from": "hard",
        "to": "harness",
        "reason": "Termo técnico \"Agent Harness\" transcrito como \"hardness/hard\"",
        "category": "IA & Tecnologia"
      },
      {
        "from": "Har, ness",
        "to": "harness",
        "reason": "Termo técnico \"harness\" quebrado pelo ASR",
        "category": "IA & Tecnologia"
      }
    ]
  },
  {
    "id": 201,
    "startSec": 3515,
    "timestamp": "58:35",
    "speakerId": "dan",
    "section": "Lovable, Claude Code, Agentes & Engenharia de Harness",
    "startLine": 488,
    "endLine": 492,
    "originalText": "É, mas se você olhar são só são o graph é um formato de memória, né? Então é como se o obsidian, né? O obsidian é um graf, então é é um documento vinculado em outro, né? Então vira meio que vamos v vamos virando oráculos ali, né? Então, pô, se eu falei sobre a cacto, aí tem o podcast aí, então já vinculou o documento que eu fiz, aí já tem a Canec, então já tem a CE, então tudo vai virando vínculo, né? Isso é o graph. Então acho que só mais formato de memórias do que",
    "correctedText": "É, mas se você olhar são só são o graph é um formato de memória, né? Então é como se o Obsidian, né? O Obsidian é um graph, então é é um documento vinculado em outro, né? Então vira meio que vamos v vamos virando oráculos ali, né? Então, pô, se eu falei sobre a Cakto, aí tem o podcast aí, então já vinculou o documento que eu fiz, aí já tem a Canec, então já tem a CE, então tudo vai virando vínculo, né? Isso é o graph. Então acho que só mais formato de memórias do que",
    "corrections": [
      {
        "from": "um graf",
        "to": "um graph",
        "reason": "Grafia inglesa correta de \"graph\" (Knowledge Graph)",
        "category": "IA & Tecnologia"
      },
      {
        "from": "obsidian",
        "to": "Obsidian",
        "reason": "Nome próprio do software Obsidian",
        "category": "IA & Tecnologia"
      },
      {
        "from": "obsidian",
        "to": "Obsidian",
        "reason": "Nome próprio do software Obsidian",
        "category": "IA & Tecnologia"
      },
      {
        "from": "cacto",
        "to": "Cakto",
        "reason": "Nome oficial da plataforma Cakto",
        "category": "Nomes & Marcas"
      }
    ]
  },
  {
    "id": 202,
    "startSec": 3541,
    "timestamp": "59:01",
    "speakerId": "host2",
    "section": "Lovable, Claude Code, Agentes & Engenharia de Harness",
    "startLine": 492,
    "endLine": 492,
    "originalText": "Exato.",
    "correctedText": "Exato.",
    "corrections": []
  },
  {
    "id": 203,
    "startSec": 3546,
    "timestamp": "59:06",
    "speakerId": "host2",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 493,
    "endLine": 494,
    "originalText": "É porque o maior problema hoje quando a gente vai utilizar uma inteligência artificial é que ela esquece e ela delira. Se você tá construindo um projeto grande, provavelmente você sofre com isso aí. Mas é isso, é por causa da engenharia, é por causa da arquitetura.",
    "correctedText": "É porque o maior problema hoje quando a gente vai utilizar uma inteligência artificial é que ela esquece e ela delira. Se você tá construindo um projeto grande, provavelmente você sofre com isso aí. Mas é isso, é por causa da engenharia, é por causa da arquitetura.",
    "corrections": []
  },
  {
    "id": 204,
    "startSec": 3553,
    "timestamp": "59:13",
    "speakerId": "dan",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 494,
    "endLine": 499,
    "originalText": "Exatamente. É isso que a galera não entende, entendeu? Eh, a galera, tipo, né, igual a gente tava falando aqui da das empresas aí, que eu não vou falar nome, mas que são bem iniciante para quem tá começando, né, esse mundo de a Mas aí também tem, pô, o o chatbot ali do GPT e do Cloud, cara, é você é iniciante ainda. Tem um mundo atrás disso aí que acho que é next level.",
    "correctedText": "Exatamente. É isso que a galera não entende, entendeu? Eh, a galera, tipo, né, igual a gente tava falando aqui da das empresas aí, que eu não vou falar nome, mas que são bem iniciante para quem tá começando, né, esse mundo de a Mas aí também tem, pô, o o chatbot ali do GPT e do Claude, cara, é você é iniciante ainda. Tem um mundo atrás disso aí que acho que é next level.",
    "corrections": [
      {
        "from": "do Cloud",
        "to": "do Claude",
        "reason": "Modelo Claude (Anthropic) transcrito como \"Cloud\"",
        "category": "IA & Tecnologia"
      }
    ]
  },
  {
    "id": 205,
    "startSec": 3581,
    "timestamp": "59:41",
    "speakerId": "host1",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 499,
    "endLine": 499,
    "originalText": "É, é o usuário que chega e pergunta só: \"Ah, essa cor fica bonita em mim?\" É o que usa como diário, né?",
    "correctedText": "É, é o usuário que chega e pergunta só: \"Ah, essa cor fica bonita em mim?\" É o que usa como diário, né?",
    "corrections": []
  },
  {
    "id": 206,
    "startSec": 3591,
    "timestamp": "59:51",
    "speakerId": "dan",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 500,
    "endLine": 503,
    "originalText": "Cara, é, eu uso o o chat do cloud do GPT também. Cara, às vezes eu pergunto, por exemplo, live para falar, para mim é GPT, era mais agora que lançaram o chat GPT live. Vocês vocês viram isso aí? É que você clica ali e você deixa ele ligado, cara. É, você conversa, tipo, ele ele entende a hora que tá falando com ele.",
    "correctedText": "Cara, é, eu uso o o chat do cloud do GPT também. Cara, às vezes eu pergunto, por exemplo, live para falar, para mim é GPT, era mais agora que lançaram o ChatGPT Live. Vocês vocês viram isso aí? É que você clica ali e você deixa ele ligado, cara. É, você conversa, tipo, ele ele entende a hora que tá falando com ele.",
    "corrections": [
      {
        "from": "chat GPT live",
        "to": "ChatGPT Live",
        "reason": "Padronização do nome ChatGPT Live",
        "category": "IA & Tecnologia"
      }
    ]
  },
  {
    "id": 207,
    "startSec": 3610,
    "timestamp": "01:00:10",
    "speakerId": "host1",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 504,
    "endLine": 504,
    "originalText": "Caramba, ontem acho que foi ontem.",
    "correctedText": "Caramba, ontem acho que foi ontem.",
    "corrections": []
  },
  {
    "id": 208,
    "startSec": 3612,
    "timestamp": "01:00:12",
    "speakerId": "host2",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 505,
    "endLine": 505,
    "originalText": "Ah, ele consegue entender que você falou. você não tiver falando com ele, não não vai responder.",
    "correctedText": "Ah, ele consegue entender que você falou. você não tiver falando com ele, não não vai responder.",
    "corrections": []
  },
  {
    "id": 209,
    "startSec": 3615,
    "timestamp": "01:00:15",
    "speakerId": "dan",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 506,
    "endLine": 508,
    "originalText": "É. É. Então, eu eu fiz um teste, cara, ó, ó que sinistro aqui, galera. Eu liguei, ele fica bem no cantinho ali do Codex. Quem quem tem o Codex ali instalado, você clica e você fala: \"Ah, organiza a minha pasta aí\". Ah, sei lá, é deleta aquele arquivo. Ele deleta, cara. Ele começa a trabalhar para você.",
    "correctedText": "É. É. Então, eu eu fiz um teste, cara, ó, ó que sinistro aqui, galera. Eu liguei, ele fica bem no cantinho ali do Codex. Quem quem tem o Codex ali instalado, você clica e você fala: \"Ah, organiza a minha pasta aí\". Ah, sei lá, é deleta aquele arquivo. Ele deleta, cara. Ele começa a trabalhar para você.",
    "corrections": []
  },
  {
    "id": 210,
    "startSec": 3628,
    "timestamp": "01:00:28",
    "speakerId": "host2",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 508,
    "endLine": 508,
    "originalText": "O Tony Starkele, o Jarvis, né?",
    "correctedText": "O Tony Stark, ali, o Jarvis, né?",
    "corrections": [
      {
        "from": "Tony Starkele",
        "to": "Tony Stark, ali",
        "reason": "Referência a Tony Stark e Jarvis",
        "category": "Nomes & Marcas"
      }
    ]
  },
  {
    "id": 211,
    "startSec": 3628,
    "timestamp": "01:00:28",
    "speakerId": "dan",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 508,
    "endLine": 511,
    "originalText": "Mas eu acredito que o futuro é esse. É, eh, já vi, eu não curto muito de ficar mandando áudio, né, transcrevendo o áudio ali. Gosto mais de escrever, mas às vezes para, ah, quero perguntar alguma coisa pro chat, aí eu pego aqui o aplicativo, chat, tá, tal tal tal, tal. Aí ontem eu tava falando falando, falou assim: \"Sim, sim\". Tipo, ele concordou comigo na minha fala, aí eu parei assim no meio do contexto e não me respondeu até eu continuar.",
    "correctedText": "Mas eu acredito que o futuro é esse. É, eh, já vi, eu não curto muito de ficar mandando áudio, né, transcrevendo o áudio ali. Gosto mais de escrever, mas às vezes para, ah, quero perguntar alguma coisa pro chat, aí eu pego aqui o aplicativo, chat, tá, tal tal tal, tal. Aí ontem eu tava falando falando, falou assim: \"Sim, sim\". Tipo, ele concordou comigo na minha fala, aí eu parei assim no meio do contexto e não me respondeu até eu continuar.",
    "corrections": []
  },
  {
    "id": 212,
    "startSec": 3657,
    "timestamp": "01:00:57",
    "speakerId": "host1",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 512,
    "endLine": 512,
    "originalText": "Ah, ah, caramba. Ele entendeu que não finalizou a frase. Interessante isso.",
    "correctedText": "Ah, ah, caramba. Ele entendeu que não finalizou a frase. Interessante isso.",
    "corrections": []
  },
  {
    "id": 213,
    "startSec": 3661,
    "timestamp": "01:01:01",
    "speakerId": "dan",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 513,
    "endLine": 514,
    "originalText": "Isso é o é já é atualização, pô. Não tem nenhum. Primeiro eles tinha colocado chat de PT live, agora eles colocaram junto. Então, tipo, se você colocar o chat aqui, ele se a gente continuar falando aqui, ele entende que ele não vai falar.",
    "correctedText": "Isso é o é já é atualização, pô. Não tem nenhum. Primeiro eles tinha colocado ChatGPT Live, agora eles colocaram junto. Então, tipo, se você colocar o chat aqui, ele se a gente continuar falando aqui, ele entende que ele não vai falar.",
    "corrections": [
      {
        "from": "chat de PT live",
        "to": "ChatGPT Live",
        "reason": "Produto ChatGPT Live transcrito fragmentado",
        "category": "IA & Tecnologia"
      }
    ]
  },
  {
    "id": 214,
    "startSec": 3668,
    "timestamp": "01:01:08",
    "speakerId": "host2",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 514,
    "endLine": 514,
    "originalText": "Cara, é muito louco. Tipo, é muito doido ele entender que isso eu não percebi.",
    "correctedText": "Cara, é muito louco. Tipo, é muito doido ele entender que isso eu não percebi.",
    "corrections": []
  },
  {
    "id": 215,
    "startSec": 3676,
    "timestamp": "01:01:16",
    "speakerId": "dan",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 515,
    "endLine": 515,
    "originalText": "Porque antes você tinha que falar, falar, se você parasse ele ia responder.",
    "correctedText": "Porque antes você tinha que falar, falar, se você parasse ele ia responder.",
    "corrections": []
  },
  {
    "id": 216,
    "startSec": 3676,
    "timestamp": "01:01:16",
    "speakerId": "host1",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 515,
    "endLine": 515,
    "originalText": "É, você tinha falar igual locutor, né?",
    "correctedText": "É, você tinha falar igual locutor, né?",
    "corrections": []
  },
  {
    "id": 217,
    "startSec": 3681,
    "timestamp": "01:01:21",
    "speakerId": "dan",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 516,
    "endLine": 516,
    "originalText": "Tipo, fazia ele um é você respirou, você olhou pro lado e ele já responde fal. Não, não, pera aí, pera aí. Aí você tem que voltar.",
    "correctedText": "Tipo, fazia ele um é você respirou, você olhou pro lado e ele já responde fal. Não, não, pera aí, pera aí. Aí você tem que voltar.",
    "corrections": []
  },
  {
    "id": 218,
    "startSec": 3689,
    "timestamp": "01:01:29",
    "speakerId": "host2",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 517,
    "endLine": 522,
    "originalText": "Não terminei ainda. Calma, precoce. Cara, eu tô sentindo, [risadas] eu tô sentindo que o GPT, depois que eles começaram a focar em Code, ele, o GPT, Codex, né, no geral ali, eles evoluíram muito. Quem tá utilizando aí sabe que tá muito diferente. Depois que eles lançaram o modelo Terra, Lua, né, e o Sol, eu mesmo assinei os dois planos. Assinei o o de R$ 500 do Cloud e assinei o de R$ 500 também do GPT. Cara, pro meu uso, vou falar pro meu uso, porque é bem relativo, né? Tá pau a pau.",
    "correctedText": "Não terminei ainda. Calma, precoce. Cara, eu tô sentindo, [risadas] eu tô sentindo que o GPT, depois que eles começaram a focar em Code, ele, o GPT, Codex, né, no geral ali, eles evoluíram muito. Quem tá utilizando aí sabe que tá muito diferente. Depois que eles lançaram o modelo Terra, Lua, né, e o Sol, eu mesmo assinei os dois planos. Assinei o o de R$ 500 do Claude e assinei o de R$ 500 também do GPT. Cara, pro meu uso, vou falar pro meu uso, porque é bem relativo, né? Tá pau a pau.",
    "corrections": [
      {
        "from": "do Cloud",
        "to": "do Claude",
        "reason": "Modelo Claude (Anthropic) transcrito como \"Cloud\"",
        "category": "IA & Tecnologia"
      }
    ]
  },
  {
    "id": 219,
    "startSec": 3725,
    "timestamp": "01:02:05",
    "speakerId": "host1",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 523,
    "endLine": 523,
    "originalText": "Eu acho que a gente tá chegando num nível aqui, já não tá até muita diferença assim, né?",
    "correctedText": "Eu acho que a gente tá chegando num nível aqui, já não tá até muita diferença assim, né?",
    "corrections": []
  },
  {
    "id": 220,
    "startSec": 3725,
    "timestamp": "01:02:05",
    "speakerId": "host2",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 523,
    "endLine": 527,
    "originalText": "Eu não vejo muit é exato. E eu não, e eu não vejo muita gente falando do GPT Codex, sendo que ele é mais barato. O uso dele tem o uso do terra lá, né, que você é infinito. Eles disseram lá que é infinito, pelo que deu para entender. Você pode ficar utilizando ele para controlar seu computador, mandar e-mail, ler arquivo e ele é ele é grátis, pelo que eu entendo, não gasta do seu plano. Então, e eu não vejo muita gente falando do GPT, cara.",
    "correctedText": "Eu não vejo muit é exato. E eu não, e eu não vejo muita gente falando do GPT Codex, sendo que ele é mais barato. O uso dele tem o uso do terra lá, né, que você é infinito. Eles disseram lá que é infinito, pelo que deu para entender. Você pode ficar utilizando ele para controlar seu computador, mandar e-mail, ler arquivo e ele é ele é grátis, pelo que eu entendo, não gasta do seu plano. Então, e eu não vejo muita gente falando do GPT, cara.",
    "corrections": []
  },
  {
    "id": 221,
    "startSec": 3752,
    "timestamp": "01:02:32",
    "speakerId": "dan",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 528,
    "endLine": 528,
    "originalText": "Cara, hoje eu para codar mesmo, criar projetos, porque eu gosto, né, como",
    "correctedText": "Cara, hoje eu para codar mesmo, criar projetos, porque eu gosto, né, como",
    "corrections": []
  },
  {
    "id": 222,
    "startSec": 3752,
    "timestamp": "01:02:32",
    "speakerId": "host2",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 528,
    "endLine": 528,
    "originalText": "Aham.",
    "correctedText": "Aham.",
    "corrections": []
  },
  {
    "id": 223,
    "startSec": 3752,
    "timestamp": "01:02:32",
    "speakerId": "dan",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 528,
    "endLine": 530,
    "originalText": "Tinha te falado antes, eu uso o cursor. Cursor para mim não deve, ficou no meu pé, falou: \"Cara, faz, faz, faz, mexe com cursor, tal, abandona o LB, porque eu eu fazia, eu era muito assim, ó, eu sou product manager da empresa, crio o projeto no Lovbow, aí eu falo pros dev, tá aqui o prototipo, eu tava, eu uso o Lovbow como um Figma\".",
    "correctedText": "Tinha te falado antes, eu uso o Cursor. Cursor para mim um dev ficou no meu pé, falou: \"Cara, faz, faz, faz, mexe com Cursor, tal, abandona o Lovable, porque eu eu fazia, eu era muito assim, ó, eu sou product manager da empresa, crio o projeto no Lovable, aí eu falo pros dev, tá aqui o prototipo, eu tava, eu uso o Lovable como um Figma\".",
    "corrections": [
      {
        "from": "Lovbow",
        "to": "Lovable",
        "reason": "Nome da plataforma Lovable transcrito foneticamente",
        "category": "IA & Tecnologia"
      },
      {
        "from": "Lovbow",
        "to": "Lovable",
        "reason": "Nome da plataforma Lovable transcrito foneticamente",
        "category": "IA & Tecnologia"
      },
      {
        "from": "LB",
        "to": "Lovable",
        "reason": "Abreviação incorreta gerada pelo ASR para \"Lovable\"",
        "category": "IA & Tecnologia"
      },
      {
        "from": "cursor",
        "to": "Cursor",
        "reason": "Editor de código Cursor AI",
        "category": "IA & Tecnologia"
      },
      {
        "from": "cursor",
        "to": "Cursor",
        "reason": "Editor de código Cursor AI",
        "category": "IA & Tecnologia"
      },
      {
        "from": "não deve, ficou",
        "to": "um dev ficou",
        "reason": "Erro de ASR para \"um dev ficou no meu pé\"",
        "category": "IA & Tecnologia"
      }
    ]
  },
  {
    "id": 224,
    "startSec": 3778,
    "timestamp": "01:02:58",
    "speakerId": "host2",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 531,
    "endLine": 531,
    "originalText": "Uhum.",
    "correctedText": "Uhum.",
    "corrections": []
  },
  {
    "id": 225,
    "startSec": 3778,
    "timestamp": "01:02:58",
    "speakerId": "dan",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 531,
    "endLine": 536,
    "originalText": "Só que interativo para também entregar a lógica, porque não adianta nada você fazer uma tela ali e na hora que você o cara falou: \"Tá, eu clico aqui, vai para onde?\" Então eu gostava de eu gosto, eu faço isso ainda. Por exemplo, a gente tem a ferramenta da wave interna que a gente tem o prototipo completo no loveball. Então o dev, ele olha lá, ele clica nos botões, ele: \"Ah, daqui vai para cá, o Dan fez daqui para cá e tal. Aqui beleza? E ele desenvolve, cara. já viu o design, já viu o front, ele desenvolve. Então hoje a gente tem a nossa, né, os devs construindo o a ferramenta interna da wave toda completa, realmente em código mais limpo, sem poluição de loveball, essas paradas. E a gente tem o prototipo no Lovb, onde que a gente, pô, tô com ideia, então vou vou jogar ali no",
    "correctedText": "Só que interativo para também entregar a lógica, porque não adianta nada você fazer uma tela ali e na hora que você o cara falou: \"Tá, eu clico aqui, vai para onde?\" Então eu gostava de eu gosto, eu faço isso ainda. Por exemplo, a gente tem a ferramenta da wave interna que a gente tem o prototipo completo no Lovable. Então o dev, ele olha lá, ele clica nos botões, ele: \"Ah, daqui vai para cá, o Dan fez daqui para cá e tal. Aqui beleza? E ele desenvolve, cara. já viu o design, já viu o front, ele desenvolve. Então hoje a gente tem a nossa, né, os devs construindo o a ferramenta interna da wave toda completa, realmente em código mais limpo, sem poluição de Lovable, essas paradas. E a gente tem o prototipo no Lovable, onde que a gente, pô, tô com ideia, então vou vou jogar ali no",
    "corrections": [
      {
        "from": "loveball",
        "to": "Lovable",
        "reason": "Nome da plataforma Lovable transcrito foneticamente",
        "category": "IA & Tecnologia"
      },
      {
        "from": "loveball",
        "to": "Lovable",
        "reason": "Nome da plataforma Lovable transcrito foneticamente",
        "category": "IA & Tecnologia"
      },
      {
        "from": "Lovb",
        "to": "Lovable",
        "reason": "Nome da plataforma Lovable abreviado/transcrito errado",
        "category": "IA & Tecnologia"
      }
    ]
  },
  {
    "id": 226,
    "startSec": 3827,
    "timestamp": "01:03:47",
    "speakerId": "dan",
    "section": "ChatGPT Live, Codex, Cursor & Prototipagem",
    "startLine": 537,
    "endLine": 538,
    "originalText": "Lovb, vou tentar fazer alguma coisa. Ah, tô com ideia pro financeiro, pro RH, tal. Ó, e joga a ideia ali, vê se faz sentido e fala pros dev, ó, quero que você ponha isso aqui nos no fluxo de tesque e começa a desenvolver. Então, eh, né, a gente tinha falado sobre isso",
    "correctedText": "Lovable, vou tentar fazer alguma coisa. Ah, tô com ideia pro financeiro, pro RH, tal. Ó, e joga a ideia ali, vê se faz sentido e fala pros dev, ó, quero que você ponha isso aqui nos no fluxo de tasks e começa a desenvolver. Então, eh, né, a gente tinha falado sobre isso",
    "corrections": [
      {
        "from": "Lovb",
        "to": "Lovable",
        "reason": "Nome da plataforma Lovable abreviado/transcrito errado",
        "category": "IA & Tecnologia"
      },
      {
        "from": "fluxo de tesque",
        "to": "fluxo de tasks",
        "reason": "Palavra inglesa \"tasks\" transcrita como \"tesque\"",
        "category": "IA & Tecnologia"
      }
    ]
  },
  {
    "id": 227,
    "startSec": 3842,
    "timestamp": "01:04:02",
    "speakerId": "dan",
    "section": "Vibe Coding vs. Arquitetura, Filas & Escalabilidade",
    "startLine": 539,
    "endLine": 542,
    "originalText": "também, sobre você ficar só nessa vibe de, ah, vibe code, vibe code. Você não sabe que tá fazendo, principalmente a gente que trabalha com muitos dados precisa salvar porque futuramente você quer usar, ler, colocar agentes para ler e fazer verações. Você precisa entender sobre arquitetura e de escalabilidade, senão lá na frente vai querer jogar tudo fora, vai se estressar, vai começar a dar PT, não ler nada, você vai falar: \"Desgrama, vou jogar essa [ __ ] fora.\"",
    "correctedText": "Também, sobre você ficar só nessa vibe de, ah, vibe code, vibe code. Você não sabe que tá fazendo, principalmente a gente que trabalha com muitos dados precisa salvar porque futuramente você quer usar, ler, colocar agentes para ler e fazer variações. Você precisa entender sobre arquitetura e de escalabilidade, senão lá na frente vai querer jogar tudo fora, vai se estressar, vai começar a dar PT, não ler nada, você vai falar: \"Desgrama, vou jogar essa [palavrão] fora.\"",
    "corrections": [
      {
        "from": "verações",
        "to": "variações",
        "reason": "Erro de ASR para \"variações\"",
        "category": "Valores & Português"
      },
      {
        "from": "[ __ ]",
        "to": "[palavrão]",
        "reason": "Censura automática de palavrão do YouTube mantida de forma legível",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 228,
    "startSec": 3866,
    "timestamp": "01:04:26",
    "speakerId": "host2",
    "section": "Vibe Coding vs. Arquitetura, Filas & Escalabilidade",
    "startLine": 542,
    "endLine": 547,
    "originalText": "funciona. É tipo assim, eu faço um conteúdo sobre isso. Eu até comento muito com a galera, né? Se você for criar um aplicativo, sei lá, você vai tirar uma foto ali da comida e vai falar quantas calorias tem. Cara, ele até pode funcionar, né? Mas se você quer escalar esse aplicativo para mais pessoas, você precisa de um back end. Você vai fazer se tiver 2000 usuários usando ao mesmo tempo, entendeu? Você vai precisar de um profon entrar, tem que entrar. Tá, vamos supor que 2.000 pessoas tira foto na mesma hora ali, puf. E aí tem que ter uma fila.",
    "correctedText": "Funciona. É tipo assim, eu faço um conteúdo sobre isso. Eu até comento muito com a galera, né? Se você for criar um aplicativo, sei lá, você vai tirar uma foto ali da comida e vai falar quantas calorias tem. Cara, ele até pode funcionar, né? Mas se você quer escalar esse aplicativo para mais pessoas, você precisa de um back-end. Você vai fazer se tiver 2000 usuários usando ao mesmo tempo, entendeu? Você vai precisar de um back-end escalar, tem que entrar. Tá, vamos supor que 2.000 pessoas tira foto na mesma hora ali, puf. E aí tem que ter uma fila.",
    "corrections": [
      {
        "from": "back end",
        "to": "back-end",
        "reason": "Padronização de termo técnico",
        "category": "IA & Tecnologia"
      },
      {
        "from": "um profon entrar",
        "to": "um back-end escalar",
        "reason": "Trecho corrompido pelo ASR (\"um front/back-end entrar\")",
        "category": "IA & Tecnologia"
      }
    ]
  },
  {
    "id": 229,
    "startSec": 3897,
    "timestamp": "01:04:57",
    "speakerId": "dan",
    "section": "Vibe Coding vs. Arquitetura, Filas & Escalabilidade",
    "startLine": 547,
    "endLine": 553,
    "originalText": "Exatamente. Eu sei dessas coisas que eu acabei aprendendo muito com meus deves, né, na na minha empresa, né, como eu falei, ele o seu aplicativo ele pode funcionar, você pode criar. E é exatamente esse problema. Na verdade, não é um problema, uma oportunidade. Porque se você só abrir o cloud code ali mesmo e falar: \"Cara, eu quero um aplicativo que eu tiro foto da da comida e cria\". E aí depois do outro lado tem você deve que você vai pedir a mesma coisa, só que você tem uma estrutura. Aparentemente os dois aplicativos vão sair iguais. Só o bequinha de muda. Exatamente. Então na cabeça do cara que é iniciante, pô, eu consigo fazer também, cara. Se esse dev aí fez, olha aqui, o meu tá igual dele. Só que aí você falou de uma coisa mais importante, a escalabilidade.",
    "correctedText": "Exatamente. Eu sei dessas coisas que eu acabei aprendendo muito com meus devs, né, na na minha empresa, né, como eu falei, ele o seu aplicativo ele pode funcionar, você pode criar. E é exatamente esse problema. Na verdade, não é um problema, uma oportunidade. Porque se você só abrir o Claude Code ali mesmo e falar: \"Cara, eu quero um aplicativo que eu tiro foto da da comida e cria\". E aí depois do outro lado tem você deve que você vai pedir a mesma coisa, só que você tem uma estrutura. Aparentemente os dois aplicativos vão sair iguais. Só o back-end que muda. Exatamente. Então na cabeça do cara que é iniciante, pô, eu consigo fazer também, cara. Se esse dev aí fez, olha aqui, o meu tá igual dele. Só que aí você falou de uma coisa mais importante, a escalabilidade.",
    "corrections": [
      {
        "from": "cloud code",
        "to": "Claude Code",
        "reason": "Ferramenta Claude Code da Anthropic transcrita como \"cloud\"",
        "category": "IA & Tecnologia"
      },
      {
        "from": "Só o bequinha de muda",
        "to": "Só o back-end que muda",
        "reason": "Erro severo de ASR para \"só o back-end que muda\"",
        "category": "IA & Tecnologia"
      },
      {
        "from": "meus deves",
        "to": "meus devs",
        "reason": "Grafia correta de \"devs\" (desenvolvedores)",
        "category": "IA & Tecnologia"
      }
    ]
  },
  {
    "id": 230,
    "startSec": 3941,
    "timestamp": "01:05:41",
    "speakerId": "dan",
    "section": "Vibe Coding vs. Arquitetura, Filas & Escalabilidade",
    "startLine": 553,
    "endLine": 553,
    "originalText": "Cara, vou falar algo um pouco polêmico.",
    "correctedText": "Cara, vou falar algo um pouco polêmico.",
    "corrections": []
  },
  {
    "id": 231,
    "startSec": 3948,
    "timestamp": "01:05:48",
    "speakerId": "host1",
    "section": "Vibe Coding vs. Arquitetura, Filas & Escalabilidade",
    "startLine": 554,
    "endLine": 554,
    "originalText": "Pode manda bala, cara. você empresário.",
    "correctedText": "Pode manda bala, cara. você empresário.",
    "corrections": []
  },
  {
    "id": 232,
    "startSec": 3948,
    "timestamp": "01:05:48",
    "speakerId": "dan",
    "section": "Vibe Coding vs. Arquitetura, Filas & Escalabilidade",
    "startLine": 554,
    "endLine": 560,
    "originalText": "Vou falar, cara, porque eu sei de vários, assim, todas as operações grandes no Brasil, os donos eu conheço. E eu sei que o time te deves tudo, cara. Maioria é Vibe Coder que não sabe o que tá fazendo. Não tenho nada contra Vibe Coder, até porque eu tenho dois na minha operação que que são muito bons, até melhores que alguns devs lá dentro. Eles analisam de ponto a ponto o que estão fazendo. E você empresário ou você que tá começando agora, que tem um vibe coro sua empresa e tá confiando no que que ele tá te entregando, porque tá bonitinho, tá funcionando ali na hora, lá na frente você vai se [ __ ] porque não tem como, cara. O cara não sabe fazer a parada escalar, o cara não sabe arquitetar algo, porque tem que ser desenhado.",
    "correctedText": "Vou falar, cara, porque eu sei de vários, assim, todas as operações grandes no Brasil, os donos eu conheço. E eu sei que o time de devs tudo, cara. Maioria é Vibe Coder que não sabe o que tá fazendo. Não tenho nada contra Vibe Coder, até porque eu tenho dois na minha operação que que são muito bons, até melhores que alguns devs lá dentro. Eles analisam de ponto a ponto o que estão fazendo. E você empresário ou você que tá começando agora, que tem um vibe coder sua empresa e tá confiando no que que ele tá te entregando, porque tá bonitinho, tá funcionando ali na hora, lá na frente você vai se [palavrão] porque não tem como, cara. O cara não sabe fazer a parada escalar, o cara não sabe arquitetar algo, porque tem que ser desenhado.",
    "corrections": [
      {
        "from": "vibe coro",
        "to": "vibe coder",
        "reason": "Termo \"vibe coder\" transcrito como \"vibe coro\"",
        "category": "IA & Tecnologia"
      },
      {
        "from": "time te deves",
        "to": "time de devs",
        "reason": "Erro de ASR para \"time de devs\"",
        "category": "IA & Tecnologia"
      },
      {
        "from": "[ __ ]",
        "to": "[palavrão]",
        "reason": "Censura automática de palavrão do YouTube mantida de forma legível",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 233,
    "startSec": 4000,
    "timestamp": "01:06:40",
    "speakerId": "dan",
    "section": "Vibe Coding vs. Arquitetura, Filas & Escalabilidade",
    "startLine": 561,
    "endLine": 566,
    "originalText": "Tem que ser desenhado. Antes, cara, a gente tava seguindo um caminho e eu já tenho esse conhecimento. Peguei, chamei um parceiro meu que já foi sócio meu, é, no olho de Deus. Eu falei: \"Cara, e já, pô, já teve encargo alto no no e tal e tudo mais.\" Eu falei: \"Cara, eu tô seguindo esse caminho aqui, mas eu quero para ir para cá. Vai ser muito grande o projeto, só que eu tô sentindo que lá na frente vai quebrar. E não, você tá certo, você tá, se você continuar lá na frente, você vai querer jogar tudo fora e começar do zero. Aí o que que eu fiz? Dei dois passos para trás, contratei ele. Os dev, cara, ficaram assim há umas duas semanas só desenhando e eu aguniado. Falei: \"Mas eu não tô vendo nada, não tem nada acontecendo.\" Essa parte é muito boa, porque é como se fosse construir uma casa. Você vai dinheiro indo embora, dinheiro indo embora, dinheiro indo embora e você não",
    "correctedText": "Tem que ser desenhado. Antes, cara, a gente tava seguindo um caminho e eu já tenho esse conhecimento. Peguei, chamei um parceiro meu que já foi sócio meu, é, no olho de Deus. Eu falei: \"Cara, e já, pô, já teve um cargo alto no no e tal e tudo mais.\" Eu falei: \"Cara, eu tô seguindo esse caminho aqui, mas eu quero para ir para cá. Vai ser muito grande o projeto, só que eu tô sentindo que lá na frente vai quebrar. E não, você tá certo, você tá, se você continuar lá na frente, você vai querer jogar tudo fora e começar do zero. Aí o que que eu fiz? Dei dois passos para trás, contratei ele. Os dev, cara, ficaram assim há umas duas semanas só desenhando e eu agoniado. Falei: \"Mas eu não tô vendo nada, não tem nada acontecendo.\" Essa parte é muito boa, porque é como se fosse construir uma casa. Você vai dinheiro indo embora, dinheiro indo embora, dinheiro indo embora e você não",
    "corrections": [
      {
        "from": "aguniado",
        "to": "agoniado",
        "reason": "Ortografia correta: agoniado",
        "category": "Valores & Português"
      },
      {
        "from": "teve encargo alto",
        "to": "teve um cargo alto",
        "reason": "Segmentação fonética de \"um cargo alto\"",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 234,
    "startSec": 4047,
    "timestamp": "01:07:27",
    "speakerId": "dan",
    "section": "Vibe Coding vs. Arquitetura, Filas & Escalabilidade",
    "startLine": 567,
    "endLine": 573,
    "originalText": "vê nada. É só faço, porque eu queria escalar. Eu tava dependendo da ferramenta para subir mais campanha, o gestor conseguiu subir 20 campanhas em um 2 minutos e e eu bora esse cara, mas tá no passo é isso. E pior que eu sabia e eu, cara, eu tenho que ter paciência. Só que assim, a gente foi, pô, tem três meses que a gente finalizou, não finalizou não, mas começou, tem um mês mais ou menos que a gente finalizou. É o, a gente até a é o 3.0, então para vocês ter uma noção, já sai sai do 1.0 para 1.1. Não, pera aí. 2.0 não, 2.0 vamos jogar fora também. Agora 3.0 nós vai construir com arquitetura. Graphic L, Rabbit MQ, banco de dados, cara, máquina boa para conseguir rodar,",
    "correctedText": "Vê nada. É só faço, porque eu queria escalar. Eu tava dependendo da ferramenta para subir mais campanha, o gestor conseguiu subir 20 campanhas em um 2 minutos e e eu bora esse cara, mas tá no passo é isso. E pior que eu sabia e eu, cara, eu tenho que ter paciência. Só que assim, a gente foi, pô, tem três meses que a gente finalizou, não finalizou não, mas começou, tem um mês mais ou menos que a gente finalizou. É o, a gente até a é o 3.0, então para vocês ter uma noção, já sai sai do 1.0 para 1.1. Não, pera aí. 2.0 não, 2.0 vamos jogar fora também. Agora 3.0 nós vai construir com arquitetura. GraphQL, RabbitMQ, banco de dados, cara, máquina boa para conseguir rodar,",
    "corrections": [
      {
        "from": "Graphic L",
        "to": "GraphQL",
        "reason": "Tecnologia GraphQL transcrita como \"Graphic L\"",
        "category": "IA & Tecnologia"
      },
      {
        "from": "Rabbit MQ",
        "to": "RabbitMQ",
        "reason": "Grafia oficial do broker de mensageria RabbitMQ",
        "category": "IA & Tecnologia"
      }
    ]
  },
  {
    "id": 235,
    "startSec": 4093,
    "timestamp": "01:08:13",
    "speakerId": "dan",
    "section": "Vibe Coding vs. Arquitetura, Filas & Escalabilidade",
    "startLine": 574,
    "endLine": 577,
    "originalText": "onde salvar, o que, como puxar, eh, filamento, tem workers, tem a [ __ ] toda. E tô falando assim, só parecer que eu conheço também, [risadas] sabe que Mas então eu, como eu falei, eu sou muito apaixonado por esse mundo de tech, sou o cara mais interagido com techer e eu estou o dia inteiro na mesa deles e às vezes até estressando eles, querendo um negócio pronto, mas eu sei que tem toda uma estrutura, um processo. Se você tiver pudesse curado da ansiedade lá",
    "correctedText": "Onde salvar, o que, como puxar, eh, enfileiramento, tem workers, tem a [palavrão] toda. E tô falando assim, só parecer que eu conheço também, [risadas] sabe que Mas então eu, como eu falei, eu sou muito apaixonado por esse mundo de tech, sou o cara mais interagido com tech e eu estou o dia inteiro na mesa deles e às vezes até estressando eles, querendo um negócio pronto, mas eu sei que tem toda uma estrutura, um processo. Se você tiver pudesse curado da ansiedade lá",
    "corrections": [
      {
        "from": "filamento",
        "to": "enfileiramento",
        "reason": "Termo técnico de arquitetura de filas (\"enfileiramento\")",
        "category": "IA & Tecnologia"
      },
      {
        "from": "com techer",
        "to": "com tech",
        "reason": "Erro de ASR para \"com tech\"",
        "category": "IA & Tecnologia"
      },
      {
        "from": "[ __ ]",
        "to": "[palavrão]",
        "reason": "Censura automática de palavrão do YouTube mantida de forma legível",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 236,
    "startSec": 4123,
    "timestamp": "01:08:43",
    "speakerId": "host1",
    "section": "Vibe Coding vs. Arquitetura, Filas & Escalabilidade",
    "startLine": 578,
    "endLine": 578,
    "originalText": "atrás, no seu produto de ansiedade, talvez teria agonhado menos, [risadas] né?",
    "correctedText": "Atrás, no seu produto de ansiedade, talvez teria agoniado menos, [risadas] né?",
    "corrections": [
      {
        "from": "agonhado",
        "to": "agoniado",
        "reason": "Ortografia correta: agoniado",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 237,
    "startSec": 4123,
    "timestamp": "01:08:43",
    "speakerId": "dan",
    "section": "Vibe Coding vs. Arquitetura, Filas & Escalabilidade",
    "startLine": 578,
    "endLine": 583,
    "originalText": "Eu deixo eles malucos, coitado. Eh, e o Dev normalmente já tem um um perfil de doido, né? Se o cara não for doido, não nem nem serve para entrar na wave. E, cara, é é muito bom porque hoje você vê o tempo que você se segurou, mas que agora não tem mais essa chance de quebrar. Pode acontecer um e travar travar o sistema, mas você arruma, mas você não vai perder dados, não vai ter que reconstruir nada. Seus dados que você tá recebendo tá seguro.",
    "correctedText": "Eu deixo eles malucos, coitado. Eh, e o Dev normalmente já tem um um perfil de doido, né? Se o cara não for doido, não nem nem serve para entrar na wave. E, cara, é é muito bom porque hoje você vê o tempo que você se segurou, mas que agora não tem mais essa chance de quebrar. Pode acontecer um e travar travar o sistema, mas você arruma, mas você não vai perder dados, não vai ter que reconstruir nada. Seus dados que você tá recebendo tá seguro.",
    "corrections": []
  },
  {
    "id": 238,
    "startSec": 4157,
    "timestamp": "01:09:17",
    "speakerId": "host1",
    "section": "Vibe Coding vs. Arquitetura, Filas & Escalabilidade",
    "startLine": 583,
    "endLine": 583,
    "originalText": "Uhum.",
    "correctedText": "Uhum.",
    "corrections": []
  },
  {
    "id": 239,
    "startSec": 4160,
    "timestamp": "01:09:20",
    "speakerId": "dan",
    "section": "Vibe Coding vs. Arquitetura, Filas & Escalabilidade",
    "startLine": 584,
    "endLine": 588,
    "originalText": "E você sabe que, pô, hoje, por exemplo, a plataforma tem 70 usuários, 70 só nosso. Então, pessoas ali subindo campanha o dia inteiro e os API não quebram, não cobram, nada, nada, nada, nada. Então a gente só tá crescendo mais a nível de automações, IA, agentes, tudo para poder realmente criar uma ferramenta muito funcional e até mais automatizada, né? Pro gestor às vezes nem se preocupar em subcampanha, mas só apertar um botão e a ferramenta escalar por ele e ele às vezes nem olhar as métricas, mas aí a ajudar ele a analisar métricas por ele, né?",
    "correctedText": "E você sabe que, pô, hoje, por exemplo, a plataforma tem 70 usuários, 70 só nosso. Então, pessoas ali subindo campanha o dia inteiro e os API não quebram, não cobram, nada, nada, nada, nada. Então a gente só tá crescendo mais a nível de automações, IA, agentes, tudo para poder realmente criar uma ferramenta muito funcional e até mais automatizada, né? Pro gestor às vezes nem se preocupar em subcampanha, mas só apertar um botão e a ferramenta escalar por ele e ele às vezes nem olhar as métricas, mas aí a ajudar ele a analisar métricas por ele, né?",
    "corrections": []
  },
  {
    "id": 240,
    "startSec": 4195,
    "timestamp": "01:09:55",
    "speakerId": "host2",
    "section": "Vibe Coding vs. Arquitetura, Filas & Escalabilidade",
    "startLine": 589,
    "endLine": 589,
    "originalText": "Automatizar a parte de tráfego também, né?",
    "correctedText": "Automatizar a parte de tráfego também, né?",
    "corrections": []
  },
  {
    "id": 241,
    "startSec": 4198,
    "timestamp": "01:09:58",
    "speakerId": "host1",
    "section": "Vibe Coding vs. Arquitetura, Filas & Escalabilidade",
    "startLine": 590,
    "endLine": 590,
    "originalText": "Falou um pouco ali da A gente tá chegando no final, estourou um pouquinho o nosso tempo, né? A gente fala bem, né?",
    "correctedText": "Falou um pouco ali da A gente tá chegando no final, estourou um pouquinho o nosso tempo, né? A gente fala bem, né?",
    "corrections": []
  },
  {
    "id": 242,
    "startSec": 4203,
    "timestamp": "01:10:03",
    "speakerId": "dan",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 591,
    "endLine": 591,
    "originalText": "É. É.",
    "correctedText": "É. É.",
    "corrections": []
  },
  {
    "id": 243,
    "startSec": 4203,
    "timestamp": "01:10:03",
    "speakerId": "host1",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 591,
    "endLine": 592,
    "originalText": "É. E falou um pouco da wave ali, como é que eh ela é um braço da das tuas operações, quando é que ela surgiu, para onde ela vai e que você tem planejado, cara?",
    "correctedText": "É. E falou um pouco da wave ali, como é que eh ela é um braço da das tuas operações, quando é que ela surgiu, para onde ela vai e que você tem planejado, cara?",
    "corrections": []
  },
  {
    "id": 244,
    "startSec": 4210,
    "timestamp": "01:10:10",
    "speakerId": "dan",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 592,
    "endLine": 597,
    "originalText": "Acabou o tempo. Eu quero agradecer pro meu sócio que é muito [ __ ] Lucas Barbone. Cara, é um cara sensacional. A gente dá muito certo. Temos a mesma visão de mundo, mesma visão e direção que a gente quer levar a wave. É. E o nosso foco realmente é abrir para todos os lados. A carta agora abrindo pra infopruto lá fora e para aplicativos. A gente com certeza vai est escalando também nessa próxima empresa e nesse lançamento de vocês. E cara, como a empresa é focada 100% no internacional, no global, é o que a gente mais quer, né? Então a gente quer eh mais parcerias pra gente hospedar nossos futuros produtos, né? Como eu falei, a gente quer vai entrar em outras",
    "correctedText": "Acabou o tempo. Eu quero agradecer pro meu sócio que é muito [palavrão] Lucas Barboni. Cara, é um cara sensacional. A gente dá muito certo. Temos a mesma visão de mundo, mesma visão e direção que a gente quer levar a wave. É. E o nosso foco realmente é abrir para todos os lados. A Cakto agora abrindo pra infoproduto lá fora e para aplicativos. A gente com certeza vai estar escalando também nessa próxima empresa e nesse lançamento de vocês. E cara, como a empresa é focada 100% no internacional, no global, é o que a gente mais quer, né? Então a gente quer eh mais parcerias pra gente hospedar nossos futuros produtos, né? Como eu falei, a gente quer vai entrar em outras",
    "corrections": [
      {
        "from": "infopruto",
        "to": "infoproduto",
        "reason": "Erro recorrente de ASR para \"infoproduto\"",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "A carta agora",
        "to": "A Cakto agora",
        "reason": "Erro de ASR para \"A Cakto agora\"",
        "category": "Nomes & Marcas"
      },
      {
        "from": "Lucas Barbone",
        "to": "Lucas Barboni",
        "reason": "Grafia correta do sócio de Dan: Lucas Barboni",
        "category": "Nomes & Marcas"
      },
      {
        "from": "[ __ ]",
        "to": "[palavrão]",
        "reason": "Censura automática de palavrão do YouTube mantida de forma legível",
        "category": "Valores & Português"
      },
      {
        "from": "vai est escalando",
        "to": "vai estar escalando",
        "reason": "Verbo auxiliar truncado",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 245,
    "startSec": 4260,
    "timestamp": "01:11:00",
    "speakerId": "dan",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 598,
    "endLine": 603,
    "originalText": "vertentes, como Lejin, como DTC, como aplicativo de recorrência também. Eh, eu já lancei SAS, quero lançar mais SAS também, cara. Aplicativo abre o olho que é que é a tendência agora, he muita coisa para dar dinheiro assim no digital, né? Dropshipping também dá dinheiro até hoje. Tudo vai depender do formato da oferta e do momento que você que você vai lançar aquilo lá, né? Então, tudo depende da estratégia. a gente tem essa visão e o mais difícil a gente já tem, já conseguiu, que é pessoas boas, processos e gestão bem definido e fazer essa engrenagem girar. Então agora qualquer produto que eu falar assim, galera, eu quero que vocês criam uma oferta aí, começa a rodar isso aí, eu tenho time para isso. Eu sei que vai ser bem executado e a gente vai conseguir escalar.",
    "correctedText": "Vertentes, como Lead Gen, como DTC, como aplicativo de recorrência também. Eh, eu já lancei SaaS, quero lançar mais SaaS também, cara. Aplicativo abre o olho que é que é a tendência agora, he muita coisa para dar dinheiro assim no digital, né? Dropshipping também dá dinheiro até hoje. Tudo vai depender do formato da oferta e do momento que você que você vai lançar aquilo lá, né? Então, tudo depende da estratégia. a gente tem essa visão e o mais difícil a gente já tem, já conseguiu, que é pessoas boas, processos e gestão bem definido e fazer essa engrenagem girar. Então agora qualquer produto que eu falar assim, galera, eu quero que vocês criam uma oferta aí, começa a rodar isso aí, eu tenho time para isso. Eu sei que vai ser bem executado e a gente vai conseguir escalar.",
    "corrections": [
      {
        "from": "SAS",
        "to": "SaaS",
        "reason": "Sigla SaaS (Software as a Service) transcrita como \"SAS\"",
        "category": "IA & Tecnologia"
      },
      {
        "from": "SAS",
        "to": "SaaS",
        "reason": "Sigla SaaS (Software as a Service) transcrita como \"SAS\"",
        "category": "IA & Tecnologia"
      },
      {
        "from": "Lejin",
        "to": "Lead Gen",
        "reason": "Abreviação de Lead Generation transcrita foneticamente",
        "category": "Marketing & Tráfego"
      }
    ]
  },
  {
    "id": 246,
    "startSec": 4304,
    "timestamp": "01:11:44",
    "speakerId": "host1",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 604,
    "endLine": 604,
    "originalText": "Maravilha. A última pergunta a gente recebeu aqui em 2024. Eh, já tem um tempinho já, né?",
    "correctedText": "Maravilha. A última pergunta a gente recebeu aqui em 2024. Eh, já tem um tempinho já, né?",
    "corrections": []
  },
  {
    "id": 247,
    "startSec": 4310,
    "timestamp": "01:11:50",
    "speakerId": "dan",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 605,
    "endLine": 605,
    "originalText": "Tem um tempinho, né? A gente tá em 2026, tem um tempinho.",
    "correctedText": "Tem um tempinho, né? A gente tá em 2026, tem um tempinho.",
    "corrections": []
  },
  {
    "id": 248,
    "startSec": 4310,
    "timestamp": "01:11:50",
    "speakerId": "host1",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 605,
    "endLine": 605,
    "originalText": "Que que mudou do DAN de 2024 para 2026?",
    "correctedText": "Que que mudou do DAN de 2024 para 2026?",
    "corrections": []
  },
  {
    "id": 249,
    "startSec": 4318,
    "timestamp": "01:11:58",
    "speakerId": "dan",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 606,
    "endLine": 612,
    "originalText": "Boa pergunta, cara. Cara, o Dan de 2024 acho que tava mais per, acho, não, estava realmente mais perdido na gestão. Eh, cheguei a ter 70 pessoas naquela época, 60 e depois desceu para 30. E era um cara mais perdido nessa e mais dos também. A gente carregava muitas pessoas por amizade, dó e, cara, não é assim que as empresas funcionam, né? A gente tem que ser profissional, independente se é amigo, família, o que for, ali, é um lado profissional e você tem que gerar resultado e pronto. Então, hoje a gente é uma empresa de cash flow, todo mundo tá ali para ganhar dinheiro, a gente também tá lá para ganhar dinheiro, uma empresa de performance. E essa mentalidade, cara, é o que eu implementei na empresa e que eu implementei para mim também.",
    "correctedText": "Boa pergunta, cara. Cara, o Dan de 2024 acho que tava mais per, acho, não, estava realmente mais perdido na gestão. Eh, cheguei a ter 70 pessoas naquela época, 60 e depois desceu para 30. E era um cara mais perdido nessa e mais dos também. A gente carregava muitas pessoas por amizade, dó e, cara, não é assim que as empresas funcionam, né? A gente tem que ser profissional, independente se é amigo, família, o que for, ali, é um lado profissional e você tem que gerar resultado e pronto. Então, hoje a gente é uma empresa de cash flow, todo mundo tá ali para ganhar dinheiro, a gente também tá lá para ganhar dinheiro, uma empresa de performance. E essa mentalidade, cara, é o que eu implementei na empresa e que eu implementei para mim também.",
    "corrections": []
  },
  {
    "id": 250,
    "startSec": 4368,
    "timestamp": "01:12:48",
    "speakerId": "dan",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 613,
    "endLine": 618,
    "originalText": "Porque antes eu passava muita mão na cabeça da galera e hoje eu sou um cara mais eh certo. Se você não tá atrapalhando o processo, você vai tomar de certa forma um sermão ou você corrige ou você tá fora da empresa. É, então hoje eu tenho levo mais a sério o meu tempo e o o que eu entrego pr as pessoas também conseguir fazer dinheiro, porque se eu sinto que não estão valorizando a wave, que tá dando uma oportunidade para fazer dinheiro, também não vou dar oportunidade pra pessoa tá ali, porque tem mais pessoas querendo entrar. Então, hoje eu sou um pouco mais chato, sou um pouco mais rígido, valorizo mais meu tempo, como eu falei, e levo mais a sério essa questão de somos a equipe, você valoriza a empresa, eu te valorizo e a gente vai fazer dinheiro junto. E,",
    "correctedText": "Porque antes eu passava muita mão na cabeça da galera e hoje eu sou um cara mais eh certo. Se você tá atrapalhando o processo, você vai tomar de certa forma um sermão ou você corrige ou você tá fora da empresa. É, então hoje eu tenho levo mais a sério o meu tempo e o o que eu entrego pras pessoas também conseguir fazer dinheiro, porque se eu sinto que não estão valorizando a wave, que tá dando uma oportunidade para fazer dinheiro, também não vou dar oportunidade pra pessoa tá ali, porque tem mais pessoas querendo entrar. Então, hoje eu sou um pouco mais chato, sou um pouco mais rígido, valorizo mais meu tempo, como eu falei, e levo mais a sério essa questão de somos a equipe, você valoriza a empresa, eu te valorizo e a gente vai fazer dinheiro junto. E,",
    "corrections": [
      {
        "from": "Se você não tá atrapalhando",
        "to": "Se você tá atrapalhando",
        "reason": "Contaminação de negativa no ASR invertendo o sentido da frase",
        "category": "Valores & Português"
      },
      {
        "from": "pr as pessoas",
        "to": "pras pessoas",
        "reason": "Espaço indevido no ASR em \"pras pessoas\"",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 251,
    "startSec": 4419,
    "timestamp": "01:13:39",
    "speakerId": "dan",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 619,
    "endLine": 623,
    "originalText": "cara, de resto, no meu lado pessoal, profissional, pessoal, é evolução constante, né? Procurar evoluir também. Acho que dentro da empresa, me comparando com outros colaboradores, sou um caras que me atualizam mais desse mundo de e LLM. Acho que não deveria ser, acho que deveria ser ao contrário. Como que a dono da empresa tá mais atualizado que um cara que às vezes tá precisando mais de grana do que eu, entendeu? Então acho que todo mundo deveria estar correndo atrás e esse é um perfil que eu tenho. Gosto muito de me atualizar, aprender, né? essa questão de workers e palavras mais técnicas de de dev, foi porque realmente eu falei, cara, quando o dev começou a falar, foi [ __ ] que pariu, mais um negócio para mim aprender e eu preciso tocar uma empresa",
    "correctedText": "Cara, de resto, no meu lado pessoal, profissional, pessoal, é evolução constante, né? Procurar evoluir também. Acho que dentro da empresa, me comparando com outros colaboradores, sou um caras que me atualizam mais desse mundo de IA e LLM. Acho que não deveria ser, acho que deveria ser ao contrário. Como que a dono da empresa tá mais atualizado que um cara que às vezes tá precisando mais de grana do que eu, entendeu? Então acho que todo mundo deveria estar correndo atrás e esse é um perfil que eu tenho. Gosto muito de me atualizar, aprender, né? essa questão de workers e palavras mais técnicas de de dev, foi porque realmente eu falei, cara, quando o dev começou a falar, foi [palavrão] que pariu, mais um negócio para mim aprender e eu preciso tocar uma empresa",
    "corrections": [
      {
        "from": "de e LLM",
        "to": "de IA e LLM",
        "reason": "Omissão de \"IA\" antes de \"e LLM\"",
        "category": "IA & Tecnologia"
      },
      {
        "from": "[ __ ]",
        "to": "[palavrão]",
        "reason": "Censura automática de palavrão do YouTube mantida de forma legível",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 252,
    "startSec": 4461,
    "timestamp": "01:14:21",
    "speakerId": "dan",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 624,
    "endLine": 624,
    "originalText": "com 70 pessoas. Só que eu gosto, gosto de sentir que eu tô evoluindo e é essa evolução rolou de 2024 para cá.",
    "correctedText": "Com 70 pessoas. Só que eu gosto, gosto de sentir que eu tô evoluindo e é essa evolução rolou de 2024 para cá.",
    "corrections": []
  },
  {
    "id": 253,
    "startSec": 4470,
    "timestamp": "01:14:30",
    "speakerId": "host1",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 625,
    "endLine": 625,
    "originalText": "Maravilha, pessoal, muito obrigado, Dan. Obrigado mais uma vez, cara.",
    "correctedText": "Maravilha, pessoal, muito obrigado, Dan. Obrigado mais uma vez, cara.",
    "corrections": []
  },
  {
    "id": 254,
    "startSec": 4475,
    "timestamp": "01:14:35",
    "speakerId": "dan",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 626,
    "endLine": 626,
    "originalText": "Eu falo para [ __ ] mas",
    "correctedText": "Eu falo pra [palavrão], mas",
    "corrections": [
      {
        "from": "[ __ ]",
        "to": "[palavrão]",
        "reason": "Censura automática de palavrão do YouTube mantida de forma legível",
        "category": "Valores & Português"
      },
      {
        "from": "para [palavrão] mas",
        "to": "pra [palavrão], mas",
        "reason": "Contração oral e vírgula antes de conjunção adversativa",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 255,
    "startSec": 4475,
    "timestamp": "01:14:35",
    "speakerId": "host2",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 626,
    "endLine": 626,
    "originalText": "Ah, não, o cara tinha assunto ainda para falar aí. [risadas]",
    "correctedText": "Ah, não, o cara tinha assunto ainda para falar aí. [risadas]",
    "corrections": []
  },
  {
    "id": 256,
    "startSec": 4475,
    "timestamp": "01:14:35",
    "speakerId": "host1",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 626,
    "endLine": 627,
    "originalText": "É, a gente pode fazer uma parte três ainda, né, pessoal? Falar sobre aplicativos,",
    "correctedText": "É, a gente pode fazer uma parte três ainda, né, pessoal? Falar sobre aplicativos,",
    "corrections": []
  },
  {
    "id": 257,
    "startSec": 4483,
    "timestamp": "01:14:43",
    "speakerId": "host2",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 627,
    "endLine": 627,
    "originalText": "Wau! Que a gente trocou uma ideia, cara.",
    "correctedText": "Uau! Que a gente trocou uma ideia, cara.",
    "corrections": [
      {
        "from": "Wau!",
        "to": "Uau!",
        "reason": "Interjeição em português: Uau!",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 258,
    "startSec": 4487,
    "timestamp": "01:14:47",
    "speakerId": "host1",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 628,
    "endLine": 628,
    "originalText": "Quem quiser a parte três, comenta aqui, por favor. Quem quiser a parte três, bota aqui no comentário a parte três.",
    "correctedText": "Quem quiser a parte três, comenta aqui, por favor. Quem quiser a parte três, bota aqui no comentário a parte três.",
    "corrections": []
  },
  {
    "id": 259,
    "startSec": 4492,
    "timestamp": "01:14:52",
    "speakerId": "dan",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 629,
    "endLine": 634,
    "originalText": "Cara, tem muita coisa e e assim, a internet é muito próspera. Se você tá começando, cara, tem a cact, eu sei que o Caio também tem muito conteúdo sobre como começar, então eh, esquece, velho. Eu fico maluco, rapidinho, só isso aí. Eu vou deixar vocês encerrar, mas eu fico maluco com quem quer abrir uma loja na sua na própria cidade, uma loja de de proteína de roupa, cara. Para, moço, que que tá o dia inteiro na sua mão aqui, ó? Is que tá tá o dia inteiro na sua mão, [ __ ] Você acorda, caga, mija toda hora com o celular na mão e você quer abrir uma loja, pô, um restaurante, você não tem dinheiro e quer, vai pegar dinheiro emprestado com banco para investir em algo que talvez vai dar certo. É muito melhor você pegar R$ 500 e comprar um curso, pega mais 500 e joga no tráfico e vê se vai vender ou não. O prejuízo é bem menor, entendeu?",
    "correctedText": "Cara, tem muita coisa e e assim, a internet é muito próspera. Se você tá começando, cara, tem a Cakto, eu sei que o Caio também tem muito conteúdo sobre como começar, então eh, esquece, velho. Eu fico maluco, rapidinho, só isso aí. Eu vou deixar vocês encerrar, mas eu fico maluco com quem quer abrir uma loja na sua na própria cidade, uma loja de de proteína de roupa, cara. Para, moço, que que tá o dia inteiro na sua mão aqui, ó? Isso que tá o dia inteiro na sua mão, [palavrão] Você acorda, caga, mija toda hora com o celular na mão e você quer abrir uma loja, pô, um restaurante, você não tem dinheiro e quer, vai pegar dinheiro emprestado com banco para investir em algo que talvez vai dar certo. É muito melhor você pegar R$ 500 e comprar um curso, pega mais 500 e joga no tráfego e vê se vai vender ou não. O prejuízo é bem menor, entendeu?",
    "corrections": [
      {
        "from": "no tráfico",
        "to": "no tráfego",
        "reason": "Erro clássico de ASR (\"tráfico\" vs \"tráfego\" pago)",
        "category": "Marketing & Tráfego"
      },
      {
        "from": "a cact",
        "to": "a Cakto",
        "reason": "Nome oficial da plataforma Cakto",
        "category": "Nomes & Marcas"
      },
      {
        "from": "[ __ ]",
        "to": "[palavrão]",
        "reason": "Censura automática de palavrão do YouTube mantida de forma legível",
        "category": "Valores & Português"
      },
      {
        "from": "Is que tá tá",
        "to": "Isso que tá",
        "reason": "Palavra truncada e repetição",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 260,
    "startSec": 4543,
    "timestamp": "01:15:43",
    "speakerId": "dan",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 635,
    "endLine": 636,
    "originalText": "R$ 10.000, R.000, R$ 30.000 R$ 1000 num para abrir um restaurante ou R$ 1.000 para comprar um curso e acertar uma oferta. Pega 500 desconto, joga no cloud Code e tenta criar alguma coisa ali.",
    "correctedText": "R$ 10.000, R$ 20.000, R$ 30.000, R$ 100.000 para abrir um restaurante ou R$ 1.000 para comprar um curso e acertar uma oferta. Pega 500 conto, joga no Claude Code e tenta criar alguma coisa ali.",
    "corrections": [
      {
        "from": "cloud Code",
        "to": "Claude Code",
        "reason": "Ferramenta Claude Code da Anthropic transcrita como \"cloud\"",
        "category": "IA & Tecnologia"
      },
      {
        "from": "R.000,",
        "to": "R$ 20.000,",
        "reason": "Valor corrompido na sequência R$ 10 mil, 20 mil, 30 mil",
        "category": "Valores & Português"
      },
      {
        "from": "500 desconto",
        "to": "500 conto",
        "reason": "Gíria \"500 conto\" (reais) transcrita como \"500 desconto\"",
        "category": "Valores & Português"
      },
      {
        "from": "R$ 30.000 R$ 1000 num para abrir",
        "to": "R$ 30.000, R$ 100.000 para abrir",
        "reason": "Padronização numérica na comparação de investimento",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 261,
    "startSec": 4550,
    "timestamp": "01:15:50",
    "speakerId": "host2",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 636,
    "endLine": 636,
    "originalText": "É, [risadas] hoje tá muito fácil cara.",
    "correctedText": "É, [risadas] hoje tá muito fácil cara.",
    "corrections": []
  },
  {
    "id": 262,
    "startSec": 4556,
    "timestamp": "01:15:56",
    "speakerId": "dan",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 637,
    "endLine": 639,
    "originalText": "Hoje criar criar aplicativo tá fácil para [ __ ] mano. Não, vou te falar, estamos bunda mole, essa é a realidade. Tá na melhor era para fazer dinheiro. Por isso que tem muita molecada aí, gente nova, gente velha fazendo grana. E se você não tá fazendo ainda porque você é bunda mole e tem que pôr mais pressão. Realidade.",
    "correctedText": "Hoje criar criar aplicativo tá fácil para [palavrão] mano. Não, vou te falar, estamos bunda mole, essa é a realidade. Tá na melhor era para fazer dinheiro. Por isso que tem muita molecada aí, gente nova, gente velha fazendo grana. E se você não tá fazendo ainda porque você é bunda mole e tem que pôr mais pressão. Realidade.",
    "corrections": [
      {
        "from": "[ __ ]",
        "to": "[palavrão]",
        "reason": "Censura automática de palavrão do YouTube mantida de forma legível",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 263,
    "startSec": 4574,
    "timestamp": "01:16:14",
    "speakerId": "host2",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 640,
    "endLine": 640,
    "originalText": "Se tiver preocupado com o preço é que tá procurando lugar errado, porque tá as API aí a baratinha que você conecta ali, solta o vídeo realista.",
    "correctedText": "Se tiver preocupado com o preço é que tá procurando lugar errado, porque tem as APIs aí baratinhas que você conecta ali, solta o vídeo realista.",
    "corrections": [
      {
        "from": "tá as API aí a baratinha",
        "to": "tem as APIs aí baratinhas",
        "reason": "Transcrição oral de \"tem as APIs aí baratinhas\"",
        "category": "IA & Tecnologia"
      }
    ]
  },
  {
    "id": 264,
    "startSec": 4581,
    "timestamp": "01:16:21",
    "speakerId": "dan",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 641,
    "endLine": 642,
    "originalText": "Não, e tirando esses maior, tipo, n banana, até Google, essas plataformas que dá tipo, ah, 50 créditos por dia, cara, faz um pouquinho hoje, faz, vai criando conta, dá um jeito, pô. Dá um jeito. É bite danse também da crédito gratuito.",
    "correctedText": "Não, e tirando esses maior, tipo, Nano Banana, até Google, essas plataformas que dá tipo, ah, 50 créditos por dia, cara, faz um pouquinho hoje, faz, vai criando conta, dá um jeito, pô. Dá um jeito. É ByteDance também dá crédito gratuito.",
    "corrections": [
      {
        "from": "n banana",
        "to": "Nano Banana",
        "reason": "Modelo de imagem Nano Banana transcrito como \"n banana\"",
        "category": "IA & Tecnologia"
      },
      {
        "from": "bite danse",
        "to": "ByteDance",
        "reason": "Empresa ByteDance transcrita foneticamente",
        "category": "IA & Tecnologia"
      },
      {
        "from": "também da crédito",
        "to": "também dá crédito",
        "reason": "Acentuação verbal: dá crédito",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 265,
    "startSec": 4594,
    "timestamp": "01:16:34",
    "speakerId": "host2",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 643,
    "endLine": 643,
    "originalText": "Enfim, pô, pô, mas tem coisa para falar desse mundo aí de coach. [risadas]",
    "correctedText": "Enfim, pô, pô, mas tem coisa para falar desse mundo aí de code. [risadas]",
    "corrections": [
      {
        "from": "mundo aí de coach",
        "to": "mundo aí de code",
        "reason": "Palavra \"code\" transcrita como \"coach\"",
        "category": "IA & Tecnologia"
      }
    ]
  },
  {
    "id": 266,
    "startSec": 4594,
    "timestamp": "01:16:34",
    "speakerId": "host1",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 643,
    "endLine": 644,
    "originalText": "Tem coisa, tá agoniado queer falar mais, pô.",
    "correctedText": "Tem coisa, tá agoniado quer falar mais, pô.",
    "corrections": [
      {
        "from": "queer falar",
        "to": "quer falar",
        "reason": "Erro de digitação/ASR em \"quer falar\"",
        "category": "Valores & Português"
      }
    ]
  },
  {
    "id": 267,
    "startSec": 4602,
    "timestamp": "01:16:42",
    "speakerId": "dan",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 644,
    "endLine": 644,
    "originalText": "É, daria umas 6 horas, papo de 6 horas, hein, que é coisa.",
    "correctedText": "É, daria umas 6 horas, papo de 6 horas, hein, que é coisa.",
    "corrections": []
  },
  {
    "id": 268,
    "startSec": 4602,
    "timestamp": "01:16:42",
    "speakerId": "host1",
    "section": "Gestão 2024 vs. 2026, Visão de Futuro & Encerramento",
    "startLine": 644,
    "endLine": 646,
    "originalText": "Mas vamos deixar aí pra parte três aí, então vamos, pessoal. Muito obrigado. Eh, quem você quiser vir aqui no nosso podcast, já coloca aqui também no na no comentário. Assista o primeiro vídeo também que a gente fez, primeiro podcast que nós fizemos aqui com o Dan, também tem muito ouro lá. E vamos pra parte três ali em breve, tá bom?",
    "correctedText": "Mas vamos deixar aí pra parte três aí, então vamos, pessoal. Muito obrigado. Eh, quem você quiser vir aqui no nosso podcast, já coloca aqui também no na no comentário. Assista o primeiro vídeo também que a gente fez, primeiro podcast que nós fizemos aqui com o Dan, também tem muito ouro lá. E vamos pra parte três ali em breve, tá bom?",
    "corrections": []
  }
];
