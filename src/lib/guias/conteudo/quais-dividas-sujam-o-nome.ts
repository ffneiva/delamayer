import type { ConteudoGuia } from '../tipos.ts'

export const conteudo: ConteudoGuia = {
  intro:
    'Conta de luz atrasada suja o nome? E o IPVA? E a mensalidade da academia? Quase toda dívida pode virar registro, mas não do mesmo jeito: umas viram negativação, outras viram protesto, outras viram dívida ativa. Este guia separa cada uma.',
  resposta: [
    'Qualquer dívida de consumo com uma empresa pode sujar o nome: **conta de luz, água, telefone, internet, cartão, empréstimo, crediário, boleto e mensalidade**. O credor pode registrar a dívida no Serasa, no SPC ou na Boa Vista, desde que o consumidor seja avisado por escrito antes (artigo 43 do CDC).',
    'Dívidas com o poder público, como **IPVA, IPTU e impostos federais**, seguem outro caminho: viram dívida ativa e podem ser protestadas em cartório, o que aparece na consulta do mesmo jeito. E dívidas com bancos também vão para o SCR do Banco Central.',
  ],
  secoes: [
    {
      titulo: 'Para onde vai cada tipo de dívida',
      blocos: [
        {
          tabela: {
            legenda: 'Onde cada tipo de dívida costuma ser registrada',
            colunas: ['Dívida', 'Onde aparece', 'Observação'],
            linhas: [
              [
                'Luz, água, gás',
                'Serasa, SPC ou Boa Vista',
                'A distribuidora é credora como qualquer outra',
              ],
              [
                'Telefone e internet',
                'Serasa, SPC ou Boa Vista',
                'Inclui multa de fidelidade cobrada',
              ],
              [
                'Cartão, empréstimo, cheque especial',
                'Birôs e SCR do Banco Central',
                'O banco informa ao SCR todo mês',
              ],
              [
                'Crediário e boleto de loja',
                'Serasa, SPC ou Boa Vista',
                'Pode também ser protestado',
              ],
              ['Cheque sem fundo', 'CCF do Banco Central', 'Cadastro próprio, ver o guia do CCF'],
              [
                'IPVA, ICMS, IPTU',
                'Dívida ativa e protesto',
                'Estado ou município cobram pela procuradoria',
              ],
              [
                'Impostos federais e DAS do MEI',
                'Dívida ativa da União e protesto',
                'Cobrança pela PGFN',
              ],
            ],
          },
        },
      ],
    },
    {
      titulo: 'A partir de quando a dívida vira registro',
      blocos: [
        {
          p: 'Não existe na lei um número mínimo de dias de atraso para negativar. O que a lei exige é o aviso: o artigo 43, parágrafo 2º, do CDC manda comunicar por escrito antes do registro, e a Súmula 359 do STJ atribui esse aviso ao cadastro. Na prática, o credor decide quando registrar, e o cadastro manda a comunicação antes de efetivar.',
        },
        {
          p: 'Por isso uma carta ou mensagem do Serasa, do SPC ou da Boa Vista avisando de um registro é o último momento barato para resolver: pagar ou negociar antes de o registro entrar evita todo o resto.',
        },
      ],
    },
    {
      titulo: 'Conta de luz e água: suja o nome e pode cortar o serviço?',
      blocos: [
        {
          p: 'São duas coisas diferentes. A negativação é uma forma de cobrança, e a distribuidora pode usá-la como qualquer credor. O corte do fornecimento segue as regras do setor: exige aviso prévio e se refere a contas recentes. Dívida antiga se cobra por outros meios, entre eles a negativação.',
        },
      ],
    },
    {
      titulo: 'Imposto atrasado: o caminho é o cartório',
      blocos: [
        {
          p: 'IPVA, ICMS e IPTU não pagos são inscritos em dívida ativa pelo estado ou pelo município, e a certidão de dívida ativa pode ser protestada desde a Lei 12.767/2012. Com a União, inclusive o DAS do MEI, a cobrança é da Procuradoria-Geral da Fazenda Nacional. O protesto aparece na consulta dos birôs e na análise de crédito. Como cancelar está em [protesto em cartório](/protesto-em-cartorio), e o caso do microempreendedor em [MEI negativado](/mei-negativado).',
        },
        {
          nota: 'Quitar o imposto não cancela o protesto sozinho. Depois do pagamento ainda é preciso pedir o cancelamento no tabelionato e pagar os emolumentos.',
        },
      ],
    },
  ],
  perguntas: [
    {
      q: 'Conta de luz atrasada suja o nome?',
      a: 'Pode sujar. A distribuidora de energia é credora como qualquer empresa e pode registrar a dívida no Serasa, no SPC ou na Boa Vista, desde que o consumidor seja avisado por escrito antes, como exige o artigo 43 do CDC. O mesmo vale para água, gás, telefone e internet.',
    },
    {
      q: 'IPVA atrasado suja o nome?',
      a: 'Não do jeito comum, mas o efeito é parecido. O IPVA não pago é inscrito em dívida ativa pelo estado e pode ser protestado em cartório, e o protesto aparece na consulta dos birôs e na análise de crédito.',
    },
    {
      q: 'Com quantos dias de atraso o nome fica sujo?',
      a: 'A lei não fixa um número mínimo de dias. O credor decide quando registrar, e o cadastro precisa avisar o consumidor por escrito antes de efetivar o registro. Esse aviso é o último momento para resolver sem registro.',
    },
    {
      q: 'Dívida pequena também suja o nome?',
      a: 'Suja. Não há valor mínimo na lei para a negativação, e uma conta pequena registrada pesa na análise de crédito como uma grande: o banco olha primeiro se existe restrição, e só depois o valor.',
    },
  ],
  fontes: [
    {
      nome: 'Código de Defesa do Consumidor (Lei 8.078/1990), artigo 43',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm',
    },
    {
      nome: 'Súmula 359 do STJ: o aviso prévio cabe ao cadastro',
      url: 'https://scon.stj.jus.br/SCON/sumstj/doc.jsp?b=SUMU&sumula=359',
    },
    {
      nome: 'Lei 12.767/2012: protesto de certidão de dívida ativa',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12767.htm',
    },
    {
      nome: 'Banco Central: Sistema de Informações de Crédito (SCR)',
      url: 'https://www.bcb.gov.br/estabilidadefinanceira/scr',
    },
  ],
  chamada: {
    titulo: 'Quais dívidas estão no seu nome',
    texto:
      'Mande o CPF pelo WhatsApp. A consulta detalhada mostra negativações e protestos num relatório só, com credor, valor e data de cada um.',
    mensagem:
      'Olá! Li o guia sobre quais dívidas sujam o nome no site da Delamayer e quero saber o que está registrado no meu CPF.',
    rotulo: 'Consultar o meu CPF',
  },
}
