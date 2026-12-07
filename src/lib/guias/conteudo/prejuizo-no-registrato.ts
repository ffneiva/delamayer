import type { ConteudoGuia } from '../tipos.ts'

export const conteudo: ConteudoGuia = {
  intro:
    'Quem abre o Registrato pela primeira vez costuma travar em duas palavras: vencido e prejuízo. Elas explicam boa parte das recusas de quem já está com o nome limpo no Serasa. Este guia mostra o que cada uma significa, por quanto tempo aparece e o que dá para fazer.',
  resposta: [
    '**Prejuízo**, no SCR do Banco Central, é a dívida que o banco lançou como perda depois de muito tempo em atraso. Ela continua visível para os bancos que consultam o SCR e é o registro que mais trava novas aprovações, mesmo com o nome limpo no Serasa.',
    'A informação negativa deixa de ser mostrada às instituições depois de no máximo **cinco anos**. Antes disso, ela sai quando a dívida é paga ou renegociada e o banco informa ao SCR, ou por decisão judicial. Se a informação estiver errada, quem corrige é o banco que a enviou, não o Banco Central.',
  ],
  secoes: [
    {
      titulo: 'Em dia, vencido e prejuízo',
      blocos: [
        {
          tabela: {
            legenda: 'Como uma operação aparece no relatório do SCR',
            colunas: ['Situação', 'O que significa', 'Como o banco lê'],
            linhas: [
              ['A vencer', 'Parcelas futuras, em dia', 'Compromisso de renda, sem atraso'],
              ['Vencido', 'Parcelas em atraso', 'Risco atual, pesa na análise'],
              [
                'Prejuízo',
                'Dívida baixada como perda pelo banco',
                'O sinal mais forte de risco no SCR',
              ],
            ],
          },
        },
        {
          p: 'Dependendo da versão do relatório, o valor em prejuízo aparece em coluna própria ou somado ao que está vencido. O detalhamento de cada operação, no próprio Registrato, mostra a situação de cada uma.',
        },
      ],
    },
    {
      titulo: 'Por quanto tempo o prejuízo aparece',
      blocos: [
        {
          p: 'Pelas regras do SCR, operações com informação negativa há mais de cinco anos deixam de aparecer nas consultas das instituições financeiras. Antes desse prazo, a informação negativa deixa de existir quando a operação é paga ou renegociada e o banco informa isso ao sistema, ou quando uma decisão judicial determina a exclusão.',
        },
        {
          nota: 'O prazo do SCR não é o do Serasa, e resolver um não resolve o outro. Limpar o nome nos birôs não mexe no que o banco informou ao Banco Central.',
        },
      ],
    },
    {
      titulo: 'O que dá para fazer',
      blocos: [
        {
          passos: [
            {
              titulo: 'Puxe o relatório',
              texto:
                'No Registrato, com a conta gov.br nível prata ou ouro, o Relatório de Empréstimos e Financiamentos sai na hora e de graça.',
            },
            {
              titulo: 'Confira operação por operação',
              texto:
                'Instituição, tipo de operação, valores e situação. Anote o que você não reconhece e o que já foi pago.',
            },
            {
              titulo: 'Se estiver errado, cobre o banco',
              texto:
                'A responsabilidade pela informação é de quem a enviou (Resolução CMN 4.571/2017), e cada instituição tem que divulgar como pedir correção e como registrar discordância. Sem solução, a reclamação vai ao Banco Central e ao consumidor.gov.br.',
            },
            {
              titulo: 'Se estiver certo, escolha o caminho',
              texto:
                'Pagar ou renegociar com o banco, que então atualiza o SCR, ou discutir o registro na Justiça, com pedido de liminar. É a exclusão de Bacen, explicada em [limpar o nome no Banco Central](/bacen).',
            },
          ],
        },
      ],
    },
  ],
  perguntas: [
    {
      q: 'O que significa prejuízo no Registrato?',
      a: 'É a dívida que o banco lançou como perda depois de muito tempo em atraso. Ela continua aparecendo para qualquer banco que consulte o SCR e é o registro que mais trava novas aprovações, mesmo com o nome limpo no Serasa.',
    },
    {
      q: 'Quanto tempo o prejuízo fica no SCR?',
      a: 'A informação negativa deixa de ser mostrada às instituições depois de no máximo cinco anos. Antes disso, ela sai quando a dívida é paga ou renegociada e o banco informa ao SCR, ou por decisão judicial.',
    },
    {
      q: 'Paguei a dívida e o prejuízo continua no Registrato. O que fazer?',
      a: 'O relatório costuma refletir as informações com algumas semanas de defasagem, porque os bancos enviam os dados ao SCR mensalmente. Se depois disso continuar, cobre o banco que informou, com o comprovante: a correção é responsabilidade dele. Sem solução, reclame no Banco Central e no consumidor.gov.br.',
    },
    {
      q: 'O Banco Central pode apagar o prejuízo?',
      a: 'Não. O Banco Central mantém o sistema, mas não altera as informações: quem as envia, corrige e exclui é a instituição financeira. A exclusão contra a vontade do banco só acontece por decisão judicial.',
    },
  ],
  fontes: [
    {
      nome: 'Resolução CMN 4.571/2017: regras do SCR',
      url: 'https://normativos.bcb.gov.br/Lists/Normativos/Attachments/50378/Res_4571_v1_O.pdf',
    },
    {
      nome: 'Banco Central: manual de consulta do SCR',
      url: 'https://www.bcb.gov.br/content/estabilidadefinanceira/Leiaute_de_documentos/scrdoc3040/Manual_de_Consulta_Garantidores_Registradoras.pdf',
    },
    {
      nome: 'gov.br: obter relatório do SCR pelo Registrato',
      url: 'https://www.gov.br/pt-br/servicos/obter-relatorio-do-sistema-de-informacoes-de-credito-scr',
    },
  ],
  chamada: {
    titulo: 'Prejuízo no seu Registrato?',
    texto:
      'Mande o relatório ou o CPF pelo WhatsApp. A leitura vai operação por operação, separa o que está errado do que está certo e diz o caminho para cada uma.',
    mensagem:
      'Olá! Li o guia sobre prejuízo no Registrato no site da Delamayer e quero ajuda para ler o meu relatório do SCR.',
    rotulo: 'Ler o meu Registrato',
  },
}
