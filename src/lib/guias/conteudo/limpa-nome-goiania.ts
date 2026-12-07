import { BUSINESS, SCHEDULE_SUMMARY } from '../../business.ts'
import type { ConteudoGuia } from '../tipos.ts'

const { address: endereco } = BUSINESS
const [semana] = SCHEDULE_SUMMARY

export const conteudo: ConteudoGuia = {
  intro: `A ${BUSINESS.shortName} é uma assessoria de crédito de ${endereco.city}, com escritório no ${endereco.district}. Este guia explica como funciona o atendimento para quem mora na capital, na região metropolitana e no interior de Goiás, e reúne os canais públicos do estado que ajudam o consumidor sem custo nenhum.`,
  resposta: [
    `Em ${endereco.city}, a ${BUSINESS.shortName} atende **pelo WhatsApp**, do diagnóstico ao acompanhamento, e recebe no escritório do ${endereco.venue}, no ${endereco.district}, **somente com hora marcada**. O contrato pode ser assinado pelo gov.br, então quem mora em Aparecida de Goiânia, Senador Canedo, Trindade ou no interior não precisa se deslocar.`,
    'Para o que é gratuito, Goiás tem canais públicos: o Procon Goiás, que mantém um núcleo de atendimento a superendividados, o Procon municipal, os Juizados Especiais Cíveis do Tribunal de Justiça de Goiás e a Defensoria Pública do Estado.',
  ],
  secoes: [
    {
      titulo: 'Como é o atendimento da Delamayer',
      blocos: [
        {
          passos: [
            {
              titulo: 'Conversa e consulta',
              texto:
                'Pelo WhatsApp, algumas perguntas sobre o caso e só o número do CPF ou do CNPJ, sem foto de documento. A consulta detalhada puxa Serasa, SPC, Boa Vista e cartórios num relatório só.',
            },
            {
              titulo: 'Análise',
              texto:
                'Negativação, rating de crédito bancário e registro no Banco Central são problemas diferentes, com caminhos diferentes. A análise diz qual é o do seu caso.',
            },
            {
              titulo: 'Proposta e contrato',
              texto:
                'O valor vem por escrito, depois da análise. O contrato é assinado pelo gov.br, de graça, ou no escritório, com hora marcada.',
            },
            {
              titulo: 'Execução e acompanhamento',
              texto:
                'Ação judicial com pedido de liminar no limpa nome e na exclusão de Bacen, trabalho operacional no rating, e a conferência da consulta no fim.',
            },
          ],
        },
      ],
    },
    {
      titulo: 'Onde fica o escritório',
      blocos: [
        {
          p: `${endereco.venue}, ${endereco.street}, ${endereco.district}, ${endereco.city}/${endereco.state}, CEP ${endereco.zip}. ${endereco.referencia}. ${BUSINESS.agendamento}: combine antes pelo WhatsApp ${BUSINESS.phoneDisplay}, de ${semana.days.toLowerCase()}, das ${semana.hours}.`,
        },
        {
          nota: 'O escritório não atende sem hora marcada. Quem atravessa a cidade sem combinar pode não encontrar ninguém, e é por isso que o aviso está em todo lugar onde o endereço aparece.',
        },
      ],
    },
    {
      titulo: 'Canais públicos de Goiás, sem custo',
      blocos: [
        {
          lista: [
            '**Procon Goiás**: reclamações contra empresas, inclusive por negativação indevida, pela internet ou com agendamento. O órgão mantém o Núcleo de Apoio e Atendimento aos Superendividados.',
            '**Procon Goiânia**: o Procon municipal, para quem mora na capital.',
            '**consumidor.gov.br**: reclamação direta à empresa, que responde pela plataforma.',
            '**Juizados Especiais Cíveis do TJGO**: causas de até 20 salários mínimos podem ser propostas sem advogado.',
            '**Defensoria Pública do Estado de Goiás**: assistência jurídica gratuita para quem não pode pagar advogado.',
          ],
        },
        {
          p: 'Superendividado é quem não consegue pagar o conjunto das dívidas de consumo sem comprometer o mínimo para viver. A Lei 14.181/2021, a Lei do Superendividamento, criou um processo de repactuação com todos os credores de uma vez, que pode ser buscado no Procon e na Justiça.',
        },
      ],
    },
    {
      titulo: 'Os guias mais procurados por quem é de Goiânia',
      blocos: [
        {
          lista: [
            '[Protesto em cartório](/protesto-em-cartorio), inclusive a dívida ativa do Estado de Goiás.',
            '[Minha Casa Minha Vida com nome sujo](/minha-casa-minha-vida-nome-sujo).',
            '[Score alto e crédito negado](/rating), o tema da matéria da TV Serra Dourada com a Delamayer.',
            '[Negativação indevida](/negativacao-indevida), com o caminho do Procon e do Juizado.',
          ],
        },
      ],
    },
  ],
  perguntas: [
    {
      q: 'Onde limpar o nome em Goiânia?',
      a: `Os caminhos gratuitos são os sites dos birôs, para consultar e negociar, o Procon Goiás, o Procon Goiânia, o consumidor.gov.br e os Juizados Especiais Cíveis. Para a via judicial com pedido de liminar, a ${BUSINESS.shortName} atende em Goiânia pelo WhatsApp e no ${endereco.district}, com hora marcada.`,
    },
    {
      q: 'Preciso ir ao escritório para contratar?',
      a: `Não. O atendimento é todo pelo WhatsApp e o contrato pode ser assinado pelo gov.br. O escritório no ${endereco.venue}, no ${endereco.district}, recebe quem prefere conversar pessoalmente, somente com hora marcada.`,
    },
    {
      q: 'Vocês atendem fora de Goiânia?',
      a: 'Sim. Como o atendimento é pelo WhatsApp e a assinatura é pelo gov.br, quem mora na região metropolitana ou no interior de Goiás é atendido do mesmo jeito.',
    },
    {
      q: 'O Procon de Goiás ajuda quem está superendividado?',
      a: 'Ajuda. O Procon Goiás mantém o Núcleo de Apoio e Atendimento aos Superendividados, e a Lei 14.181/2021 criou um processo de repactuação das dívidas de consumo com todos os credores de uma vez.',
    },
  ],
  fontes: [
    {
      nome: 'Procon Goiás: como registrar reclamação',
      url: 'https://goias.gov.br/procon/como-proceder-realizar-uma-reclamacao-junto-ao-procon/',
    },
    {
      nome: 'Procon Goiás: Núcleo de Apoio e Atendimento aos Superendividados',
      url: 'https://goias.gov.br/procon/naas/',
    },
    {
      nome: 'Lei do Superendividamento (Lei 14.181/2021)',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14181.htm',
    },
    {
      nome: 'Tribunal de Justiça de Goiás',
      url: 'https://www.tjgo.jus.br/',
    },
    {
      nome: 'Defensoria Pública do Estado de Goiás',
      url: 'https://www.defensoriapublica.go.gov.br/',
    },
  ],
  chamada: {
    titulo: 'Atendimento em Goiânia, pelo WhatsApp',
    texto:
      'Mande o CPF ou o CNPJ. A consulta detalhada volta pelo próprio WhatsApp, e se você preferir conversar pessoalmente, a gente marca um horário no escritório.',
    mensagem: 'Olá! Sou de Goiânia, li o guia no site da Delamayer e quero ver o meu caso.',
    rotulo: 'Falar no WhatsApp',
  },
}
