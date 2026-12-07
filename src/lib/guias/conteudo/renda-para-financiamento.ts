import type { ConteudoGuia } from '../tipos.ts'

export const conteudo: ConteudoGuia = {
  intro:
    'Nome limpo abre a porta, mas quem decide o tamanho do financiamento é a renda. E não basta ganhar: é preciso comprovar no formato que o banco aceita, o que é o maior obstáculo de autônomos e MEIs. Este guia explica o que o banco considera e como se organizar.',
  resposta: [
    'O banco calcula quanto da sua renda a parcela pode ocupar. No financiamento habitacional da Caixa, a parcela pode chegar a **30% da renda familiar bruta**, e as dívidas que você já tem entram na conta. Quem tem carteira assinada comprova com holerite; **autônomos e MEIs** comprovam com extratos bancários, declaração de imposto de renda, declaração de faturamento e, em alguns bancos, declaração de rendimentos feita por contador.',
    'Quando uma renda só não basta, dá para **compor renda** com outra pessoa, que também passa pela análise. E o **FGTS** pode entrar na entrada ou nas parcelas, conforme as regras do fundo.',
  ],
  secoes: [
    {
      titulo: 'Como o banco faz a conta',
      blocos: [
        {
          p: 'A conta é simples: a parcela do financiamento, somada às outras parcelas que você já paga, não pode passar do percentual da renda que o banco aceita. Um exemplo com números redondos: com renda familiar bruta de R$ 5.000,00 por mês e nenhuma outra dívida, uma parcela de até R$ 1.500,00 cabe nos 30% da Caixa. Se você já paga R$ 500,00 de um empréstimo, sobra menos espaço para a parcela nova.',
        },
        {
          nota: 'Por isso quitar ou reduzir uma dívida pequena antes do pedido pode aumentar o valor financiado mais do que qualquer outra coisa.',
        },
      ],
    },
    {
      titulo: 'Como cada perfil comprova renda',
      blocos: [
        {
          tabela: {
            legenda: 'Documentos de renda mais aceitos, por perfil',
            colunas: ['Perfil', 'O que costuma servir', 'Onde costuma travar'],
            linhas: [
              [
                'Carteira assinada',
                'Holerites recentes e carteira de trabalho',
                'Renda variável não comprovada no holerite',
              ],
              [
                'Autônomo',
                'Extratos, declaração de imposto de renda, declaração de rendimentos de contador',
                'Dinheiro que entra em conta de terceiro ou em espécie',
              ],
              [
                'MEI',
                'Declaração anual de faturamento, extratos da conta da empresa e da pessoal',
                'Faturamento que não vira retirada comprovada',
              ],
              [
                'Sócio de empresa',
                'Pró-labore, distribuição de lucros declarada, imposto de renda',
                'Lucro que fica na empresa e não aparece na pessoa física',
              ],
              ['Aposentado', 'Extrato de benefício', 'Benefício já comprometido com consignado'],
            ],
          },
        },
        {
          p: 'A regra que vale para todos: a renda que entra na sua conta, com regularidade, conta mais do que a renda declarada. Movimentar a renda no banco onde se vai pedir o financiamento também ajuda o [rating de crédito bancário](/como-melhorar-o-rating-bancario).',
        },
      ],
    },
    {
      titulo: 'Compor renda: quando e com quem',
      blocos: [
        {
          p: 'Compor renda é somar a sua renda à de outra pessoa, como cônjuge, companheiro ou familiar, conforme as regras do banco. A parcela passa a ser calculada sobre a soma, e as duas pessoas passam pela análise de crédito. Uma restrição no CPF de qualquer uma pesa na proposta, então as duas precisam estar com o nome resolvido.',
        },
      ],
    },
    {
      titulo: 'O FGTS na conta',
      blocos: [
        {
          p: 'O FGTS pode ser usado para comprar a casa própria, na entrada ou para amortizar parcelas, desde que se cumpram as regras do fundo, entre elas um tempo mínimo de trabalho sob o regime do FGTS e não ter outro imóvel residencial nem financiamento ativo do Sistema Financeiro da Habitação nas condições que a lei define. O saldo reduz o valor financiado e, com ele, a parcela.',
        },
        {
          p: 'Para quem vai pelo programa habitacional do governo, veja também [Minha Casa Minha Vida com nome sujo](/minha-casa-minha-vida-nome-sujo), e o que o banco olha além da renda em [financiamento imobiliário](/imovel).',
        },
      ],
    },
  ],
  perguntas: [
    {
      q: 'Quanto da renda a parcela do financiamento pode comprometer?',
      a: 'Depende do banco. Na Caixa, a parcela do financiamento habitacional pode chegar a 30% da renda familiar bruta, segundo o próprio banco, e as outras dívidas que você já paga entram na conta da capacidade de pagamento.',
    },
    {
      q: 'Autônomo consegue financiar imóvel?',
      a: 'Consegue, comprovando renda por extratos bancários, declaração de imposto de renda e, em alguns bancos, declaração de rendimentos emitida por contador. O que mais trava é renda que entra em espécie ou em conta de outra pessoa e não aparece nos documentos.',
    },
    {
      q: 'Como o MEI comprova renda para financiamento?',
      a: 'Com a declaração anual de faturamento do MEI, os extratos da conta da empresa e da conta pessoal e a declaração de imposto de renda da pessoa física. O banco tende a considerar a parte do faturamento que vira retirada comprovada, e não o faturamento inteiro.',
    },
    {
      q: 'Posso compor renda com alguém que tem nome sujo?',
      a: 'Pode tentar, mas a pessoa que compõe a renda também passa pela análise, e a restrição no CPF dela pesa na proposta. O caminho mais seguro é resolver a restrição antes de entrar com o pedido.',
    },
  ],
  fontes: [
    {
      nome: 'Caixa: financiamento de imóveis, parcela de até 30% da renda familiar bruta',
      url: 'https://www.caixa.gov.br/voce/habitacao/financiamento-de-imoveis/Paginas/default.aspx',
    },
    {
      nome: 'Lei do FGTS (Lei 8.036/1990), artigo 20',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm',
    },
    {
      nome: 'Serasa: comprometimento de renda no financiamento imobiliário',
      url: 'https://www.serasa.com.br/credito/blog/comprometimento-de-renda-financiamento-imobiliario/',
    },
  ],
  chamada: {
    titulo: 'Quanto você consegue financiar de verdade',
    texto:
      'Conte pelo WhatsApp a sua renda, como ela entra e o que você quer financiar. A simulação considera a capacidade real de pagamento, o FGTS e a composição de renda.',
    mensagem:
      'Olá! Li o guia sobre renda para financiamento no site da Delamayer e quero saber quanto consigo financiar.',
    rotulo: 'Simular o meu caso',
  },
}
