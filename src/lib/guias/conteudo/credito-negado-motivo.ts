import type { ConteudoGuia } from '../tipos.ts'

export const conteudo: ConteudoGuia = {
  intro:
    '"Não foi aprovado no momento." É tudo o que o banco costuma dizer. Mas o motivo deixa rastro, e quase sempre está num destes lugares: um cadastro de inadimplentes, o Banco Central, a renda ou a nota interna do banco. Este guia mostra onde procurar, um por um.',
  resposta: [
    'Para descobrir por que o crédito foi negado, confira, nesta ordem: **os birôs** (Serasa, SPC e Boa Vista) e a **pesquisa de protesto**; o **Registrato** do Banco Central, com SCR e CCF; a **renda** comprovada contra a parcela pedida; e, por eliminação, o **rating de crédito bancário**, que é interno do banco.',
    'Se a decisão foi automática, a LGPD dá direito a pedir informações sobre os critérios usados e a revisão da decisão (artigo 20). A Lei do Cadastro Positivo dá direito a conhecer os principais elementos considerados na análise de risco.',
  ],
  secoes: [
    {
      titulo: 'Onde procurar, um lugar por vez',
      blocos: [
        {
          passos: [
            {
              titulo: 'Birôs e cartórios',
              texto:
                'Restrição ativa reprova na entrada. Consulte o CPF no Serasa, no SPC Brasil, na Boa Vista e na pesquisa de protesto. Veja [como saber se o nome está sujo](/nome-sujo).',
            },
            {
              titulo: 'Registrato do Banco Central',
              texto:
                'O SCR mostra atrasos e prejuízos com bancos que não aparecem no Serasa, e o CCF mostra cheques sem fundos. É o motivo mais comum de quem tem nome limpo e crédito negado. Veja [como ler o Registrato](/bacen).',
            },
            {
              titulo: 'Renda e comprometimento',
              texto:
                'A parcela pedida cabe na renda que você comprova, somadas as dívidas que já existem? No financiamento habitacional da Caixa, por exemplo, a parcela pode chegar a 30% da renda familiar bruta. Veja [renda para financiamento](/renda-para-financiamento).',
            },
            {
              titulo: 'Rating de crédito bancário',
              texto:
                'Se tudo acima está em ordem, o motivo provavelmente está na nota interna do banco: pouco relacionamento, limite usado no teto, procura recente por crédito. Veja [como melhorar o rating](/como-melhorar-o-rating-bancario).',
            },
          ],
        },
      ],
    },
    {
      titulo: 'O que a lei deixa você pedir ao banco',
      blocos: [
        {
          lista: [
            '**LGPD, artigo 20.** Quem teve um pedido negado por decisão tomada só com base em tratamento automatizado de dados pode pedir a revisão e informações claras sobre os critérios e procedimentos usados, respeitado o segredo comercial.',
            '**Lei do Cadastro Positivo, artigo 5º.** Dá direito a conhecer os principais elementos e critérios considerados na análise de risco.',
            '**CDC, artigo 43.** Dá acesso às informações que existirem sobre você em cadastros e bancos de dados.',
          ],
        },
        {
          p: 'O pedido vai ao canal de atendimento do banco e, sem resposta, à ouvidoria. O banco não costuma revelar o modelo, mas a resposta muitas vezes aponta o grupo de fatores que pesou.',
        },
      ],
    },
    {
      titulo: 'O que não fazer depois de uma recusa',
      blocos: [
        {
          lista: [
            'Pedir em outros cinco lugares na mesma semana. Cada consulta fica registrada e reforça a leitura de urgência.',
            'Pagar a quem oferece "crédito para negativado" com taxa antecipada. Empresa séria não cobra antes de liberar.',
            'Contratar "aumento de score". Não existe, e o score talvez nem seja o problema.',
          ],
        },
        {
          nota: 'A recusa é um dado. Descobrir o motivo antes do próximo pedido evita que ele vire a próxima recusa.',
        },
      ],
    },
  ],
  perguntas: [
    {
      q: 'Por que o meu crédito foi negado se o meu nome está limpo?',
      a: 'Porque o banco não olha só os birôs. Ele consulta o SCR do Banco Central, onde aparecem atrasos e prejuízos com bancos que não chegam ao Serasa, confere se a parcela cabe na renda comprovada e usa o rating de crédito bancário, a nota interna dele. Nome limpo é o primeiro filtro, não o único.',
    },
    {
      q: 'O banco é obrigado a dizer por que negou o crédito?',
      a: 'Não há regra que obrigue o banco a detalhar o motivo. Mas, se a decisão foi automatizada, a LGPD dá direito a pedir informações sobre os critérios e a revisão (artigo 20), e a Lei do Cadastro Positivo dá direito a conhecer os principais elementos considerados na análise de risco.',
    },
    {
      q: 'Quanto tempo esperar para pedir crédito de novo?',
      a: 'O suficiente para resolver o motivo da recusa. Pedir de novo sem mudar nada tende a dar o mesmo resultado e acrescenta mais uma consulta ao CPF. Se o motivo for o rating, vale esperar o ciclo de revisão do banco.',
    },
    {
      q: 'Score alto e crédito negado: o que significa?',
      a: 'Que o problema está fora do score. Os suspeitos são o SCR do Banco Central, a renda comprovada e o rating de crédito bancário, que é interno de cada banco e não aparece em consulta nenhuma.',
    },
  ],
  fontes: [
    {
      nome: 'Lei Geral de Proteção de Dados (Lei 13.709/2018), artigo 20',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm',
    },
    {
      nome: 'Lei do Cadastro Positivo (Lei 12.414/2011), artigo 5º',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12414.htm',
    },
    {
      nome: 'Caixa: financiamento de imóveis, parcela de até 30% da renda familiar bruta',
      url: 'https://www.caixa.gov.br/voce/habitacao/financiamento-de-imoveis/Paginas/default.aspx',
    },
    {
      nome: 'Banco Central: Registrato',
      url: 'https://www.bcb.gov.br/cidadaniafinanceira/registrato',
    },
  ],
  chamada: {
    titulo: 'Descubra o motivo antes do próximo pedido',
    texto:
      'Conte pelo WhatsApp onde o crédito foi negado e o que foi pedido. A consulta cruza birôs, cartórios e Banco Central, e a conversa aponta onde está a trava.',
    mensagem:
      'Olá! Li o guia sobre crédito negado no site da Delamayer e quero descobrir por que o meu pedido foi recusado.',
    rotulo: 'Descobrir o motivo',
  },
}
