import type { ConteudoGuia } from '../tipos.ts'

export const conteudo: ConteudoGuia = {
  intro:
    '"Dívida caduca em cinco anos" mistura duas regras diferentes: o prazo do registro no cadastro e o prazo para o credor cobrar na Justiça. Os dois costumam ser de cinco anos, mas nenhum deles faz a dívida desaparecer. Este guia separa um do outro.',
  resposta: [
    'Depois de cinco anos contados do vencimento, **o registro tem que sair** do Serasa, do SPC e da Boa Vista, mesmo sem pagamento (artigo 43 do CDC e Súmula 323 do STJ). Para a maioria das dívidas de contrato, cinco anos também é o prazo de **prescrição**: depois dele o credor não pode mais cobrar na Justiça (artigo 206 do Código Civil).',
    'Mas a dívida não some: ela continua existindo com o credor, pode continuar aparecendo nos sistemas internos dele, e quem paga uma dívida prescrita não pode pedir o dinheiro de volta.',
  ],
  secoes: [
    {
      titulo: 'Duas regras de cinco anos, cada uma com um efeito',
      blocos: [
        {
          tabela: {
            legenda: 'O prazo do registro e o prazo de prescrição, lado a lado',
            colunas: ['', 'Prazo do registro', 'Prescrição da cobrança'],
            linhas: [
              [
                'Onde está na lei',
                'Artigo 43 do CDC e Súmula 323 do STJ',
                'Artigo 206 do Código Civil',
              ],
              ['Conta a partir de', 'O vencimento da dívida', 'O vencimento, em regra'],
              [
                'O que acontece',
                'O registro sai dos cadastros',
                'O credor perde a ação de cobrança',
              ],
              ['A dívida acaba?', 'Não', 'Não: deixa de ser exigível na Justiça'],
            ],
          },
        },
        {
          p: 'O parágrafo 5º do artigo 43 do CDC amarra as duas: consumada a prescrição da cobrança, os cadastros não podem mais fornecer informação que impeça ou dificulte o acesso ao crédito.',
        },
      ],
    },
    {
      titulo: 'Nem toda dívida prescreve em cinco anos',
      blocos: [
        {
          p: 'O prazo de cinco anos do artigo 206, parágrafo 5º, do Código Civil vale para a cobrança de dívidas líquidas que constam de instrumento público ou particular, o que cobre a maior parte de cartão, empréstimo, financiamento e boleto. Outras dívidas têm prazos próprios, e na falta de regra específica o prazo geral do artigo 205 é de dez anos. Dívidas com o poder público, como impostos, seguem regras tributárias à parte.',
        },
        {
          nota: 'Por isso a pergunta "a minha dívida caducou?" não se responde pela data só. Depende do tipo de dívida e do que aconteceu com ela no caminho, como um acordo novo ou uma ação já proposta.',
        },
      ],
    },
    {
      titulo: 'O que continua depois dos cinco anos',
      blocos: [
        {
          lista: [
            '**A dívida.** Ela continua existindo com o credor. Se você pagar, o pagamento vale, e não pode ser pedido de volta (artigo 882 do Código Civil).',
            '**O histórico interno.** O banco ou a loja credora pode manter o registro nos sistemas dele e recusar crédito novo a quem ficou devendo.',
            '**O SCR do Banco Central.** Operações com bancos seguem regras próprias de exibição no [Registrato](/prejuizo-no-registrato), que não são as do Serasa.',
            '**A cobrança fora da Justiça.** Se o credor pode continuar ligando e mandando carta depois da prescrição é tema com decisões divergentes nos tribunais.',
          ],
        },
      ],
    },
    {
      titulo: 'O cuidado com acordo de dívida antiga',
      blocos: [
        {
          p: 'Renegociar uma dívida perto dos cinco anos cria um acordo novo, com vencimentos novos. Se o acordo for cumprido, ótimo: a dívida acaba. Se não for, a parcela atrasada é uma dívida nova, com prazo novo de registro. Antes de fechar um acordo de dívida antiga, vale saber exatamente quando o registro original sairia.',
        },
        {
          p: 'Para quem precisa de crédito antes dos cinco anos, os caminhos estão em [como limpar o nome](/limpar-nome) e na comparação entre [negociar e entrar na Justiça](/negociar-ou-entrar-na-justica).',
        },
      ],
    },
  ],
  perguntas: [
    {
      q: 'Dívida caduca em cinco anos?',
      a: 'O registro nos cadastros de inadimplentes tem que sair depois de cinco anos do vencimento, e para a maioria das dívidas de contrato a cobrança na Justiça também prescreve em cinco anos. Mas a dívida não desaparece: continua existindo com o credor e, se for paga, o pagamento não pode ser pedido de volta.',
    },
    {
      q: 'Depois de cinco anos o nome fica limpo sozinho?',
      a: 'Nos cadastros como Serasa, SPC e Boa Vista, sim: o registro tem que sair depois de cinco anos contados do vencimento, conforme o artigo 43 do CDC e a Súmula 323 do STJ. Se continuar aparecendo, peça a exclusão ao cadastro com base nesse prazo.',
    },
    {
      q: 'Os cinco anos contam da data em que fui negativado?',
      a: 'Não. Contam do vencimento da dívida, e não da data em que o registro foi feito. Uma dívida vencida há quatro anos e registrada no mês passado tem pouco mais de um ano de registro pela frente.',
    },
    {
      q: 'Fazer acordo de uma dívida antiga reinicia o prazo?',
      a: 'O acordo cria vencimentos novos. Se ele não for cumprido, a parcela atrasada pode ser registrada como uma dívida nova, com prazo novo. Antes de renegociar uma dívida perto dos cinco anos, vale conferir quando o registro original sairia.',
    },
    {
      q: 'Dívida prescrita pode ser cobrada?',
      a: 'Na Justiça, não: a prescrição tira do credor o direito de cobrar judicialmente. Se a cobrança por telefone e carta continua permitida é tema com decisões divergentes nos tribunais. E quem paga dívida prescrita não pode pedir o valor de volta.',
    },
  ],
  fontes: [
    {
      nome: 'Código de Defesa do Consumidor (Lei 8.078/1990), artigo 43, parágrafos 1º e 5º',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm',
    },
    {
      nome: 'Código Civil (Lei 10.406/2002), artigos 205, 206 e 882',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm',
    },
    {
      nome: 'Súmula 323 do STJ: prazo máximo do registro',
      url: 'https://scon.stj.jus.br/SCON/sumstj/doc.jsp?b=SUMU&sumula=323',
    },
  ],
  chamada: {
    titulo: 'Quando o seu registro sai',
    texto:
      'A consulta detalhada mostra a data de cada registro. Mande o CPF pelo WhatsApp e a conversa diz se esperar é uma opção real ou se outro caminho resolve antes.',
    mensagem:
      'Olá! Li o guia sobre prescrição de dívida no site da Delamayer e quero saber quando os registros do meu CPF saem.',
    rotulo: 'Ver as datas',
  },
}
