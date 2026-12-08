import type { ConteudoGuia } from '../tipos.ts'

export const conteudo: ConteudoGuia = {
  intro:
    'O Minha Casa Minha Vida é a porta de entrada do imóvel próprio para muita gente, e o nome sujo é a primeira dúvida. A resposta curta é que o programa não pede nome limpo por escrito, mas a análise de crédito do financiamento pesa a restrição. Este guia explica o que é analisado e como se preparar.',
  resposta: [
    'Nas modalidades em que há **financiamento**, a Caixa faz análise de crédito antes de aprovar, e uma restrição ativa no CPF costuma reprovar ou reduzir o valor aprovado. O nome não é o único critério: a análise olha também a **renda comprovada**, a parcela, que pode chegar a 30% da renda familiar bruta, e o que está no **SCR do Banco Central**.',
    'As faixas de renda, os valores e as condições do programa são definidos pelo governo federal e mudam com o tempo. Confira as regras em vigor no site da Caixa antes de montar o plano.',
  ],
  secoes: [
    {
      titulo: 'O que a análise de crédito olha',
      blocos: [
        {
          lista: [
            '**Restrição no CPF**: negativação no Serasa, no SPC ou na Boa Vista, e protesto em cartório.',
            '**SCR do Banco Central**: atrasos e prejuízos com bancos, que não aparecem no Serasa. Veja [como ler o Registrato](/bacen).',
            '**Renda e comprometimento**: a parcela tem que caber na renda familiar comprovada, descontadas as dívidas que já existem.',
            '**Relacionamento com a Caixa**: o histórico com o banco também entra na avaliação, como em qualquer financiamento.',
          ],
        },
        {
          p: 'Quando há duas pessoas compondo a renda, a análise vale para as duas. Uma restrição no CPF de qualquer uma pode travar a proposta inteira.',
        },
      ],
    },
    {
      titulo: 'Como se preparar antes de ir à Caixa',
      blocos: [
        {
          passos: [
            {
              titulo: 'Consulte os quatro cadastros e o Registrato',
              texto:
                'De todos os que vão compor a renda. É de graça. Veja [como saber se o nome está sujo](/nome-sujo).',
            },
            {
              titulo: 'Resolva as restrições primeiro',
              texto:
                'Pagar, negociar ou discutir o registro na Justiça, conforme o caso. Os caminhos estão em [como limpar o nome](/limpar-nome).',
            },
            {
              titulo: 'Organize a comprovação de renda',
              texto:
                'Holerite, extratos, declaração de imposto de renda ou, para autônomos e MEI, o que o banco aceitar. Veja [renda para financiamento](/renda-para-financiamento).',
            },
            {
              titulo: 'Simule e só então leve a proposta',
              texto:
                'O simulador habitacional da Caixa mostra a parcela estimada. Proposta reprovada deixa registro; é melhor entrar com tudo resolvido.',
            },
          ],
        },
      ],
    },
    {
      titulo: 'E o FGTS?',
      blocos: [
        {
          p: 'O FGTS pode entrar como parte do pagamento, na entrada ou nas parcelas, conforme as regras de uso do fundo. Ter saldo de FGTS não substitui a análise de crédito, mas ajuda a reduzir o valor financiado e, com ele, a parcela.',
        },
        {
          nota: 'Na Faixa de menor renda, parte das unidades é destinada por seleção dos municípios, com regras próprias. Em Goiânia, informe-se no cadastro habitacional da prefeitura além de olhar o financiamento.',
        },
      ],
    },
  ],
  perguntas: [
    {
      q: 'Dá para financiar pelo Minha Casa Minha Vida com nome sujo?',
      a: 'O programa não traz a exigência de nome limpo por escrito, mas nas modalidades com financiamento a Caixa faz análise de crédito, e uma restrição ativa no CPF costuma reprovar a proposta ou reduzir o valor aprovado. Resolver a restrição antes aumenta as chances, sem que isso seja aprovação certa.',
    },
    {
      q: 'Quanto da renda a parcela do Minha Casa Minha Vida pode comprometer?',
      a: 'Nos financiamentos habitacionais da Caixa, a parcela pode chegar a 30% da renda familiar bruta, segundo o próprio banco. As outras dívidas que você já tem entram na conta da capacidade de pagamento.',
    },
    {
      q: 'Se só o meu cônjuge tiver nome limpo, dá para financiar no nome dele?',
      a: 'Dá para fazer a proposta só com a renda de quem está com o nome limpo, se ela for suficiente para a parcela. Se a renda dos dois precisar ser somada, a análise vale para os dois, e a restrição de um pesa na proposta.',
    },
    {
      q: 'Posso usar o FGTS mesmo com nome sujo?',
      a: 'O uso do FGTS segue as regras do fundo e não depende do score. Mas, se houver financiamento, a análise de crédito continua existindo, e a restrição no CPF pesa nela.',
    },
  ],
  fontes: [
    {
      nome: 'Caixa: financiamento de imóveis',
      url: 'https://www.caixa.gov.br/voce/habitacao/financiamento-de-imoveis/Paginas/default.aspx',
    },
    {
      nome: 'Caixa: Minha Casa Minha Vida',
      url: 'https://www.caixa.gov.br/voce/habitacao/minha-casa-minha-vida/',
    },
  ],
  chamada: {
    titulo: 'Chegue à Caixa com tudo resolvido',
    texto:
      'Conte pelo WhatsApp quem vai compor a renda e o que vocês querem financiar. A consulta mostra o que trava a análise, e a preparação resolve na ordem certa.',
    mensagem:
      'Olá! Li o guia sobre Minha Casa Minha Vida com nome sujo no site da Delamayer e quero me preparar para o financiamento.',
    rotulo: 'Preparar o financiamento',
  },
}
