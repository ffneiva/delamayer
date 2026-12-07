import type { ConteudoGuia } from '../tipos.ts'

export const conteudo: ConteudoGuia = {
  intro:
    'Serasa, SPC e Boa Vista são chamados de "o Serasa" como se fossem uma coisa só. Não são: cada um é um cadastro diferente, alimentado por credores diferentes. É por isso que o nome pode estar limpo num e sujo no outro.',
  resposta: [
    '**Serasa Experian, SPC Brasil e Boa Vista** são três birôs de crédito privados, cada um com o seu cadastro de inadimplentes e o seu score. O credor escolhe em qual deles registra a dívida, então um registro pode aparecer num e não nos outros. Por isso a consulta tem que ser feita nos três, e é gratuita em todos.',
    'Nenhum deles mostra o que os bancos informam ao Banco Central: isso fica no SCR, consultado pelo [Registrato](/bacen).',
  ],
  secoes: [
    {
      titulo: 'Quem é quem',
      blocos: [
        {
          tabela: {
            legenda: 'Os três birôs de crédito e o Banco Central, comparados',
            colunas: ['', 'Quem mantém', 'Quem costuma registrar', 'Onde consultar'],
            linhas: [
              [
                'Serasa',
                'Serasa Experian, empresa privada',
                'Bancos, lojas, operadoras, concessionárias',
                'serasa.com.br',
              ],
              [
                'SPC Brasil',
                'Rede das Câmaras de Dirigentes Lojistas',
                'Comércio, sobretudo varejo',
                'spcbrasil.org.br',
              ],
              [
                'Boa Vista',
                'Boa Vista SCPC, empresa privada',
                'Comércio, bancos e serviços',
                'consumidorpositivo.com.br',
              ],
              [
                'SCR',
                'Banco Central',
                'Bancos e instituições financeiras',
                'Registrato, com conta gov.br',
              ],
            ],
          },
        },
      ],
    },
    {
      titulo: 'Por que a dívida aparece num e não no outro',
      blocos: [
        {
          p: 'Cada credor tem contrato com um ou mais birôs e decide onde registra. Uma loja associada à CDL da cidade tende a registrar no SPC; um banco pode registrar no Serasa e, ao mesmo tempo, informar o atraso ao SCR. Resolver a dívida resolve todos os registros dela, mas a baixa é feita em cada cadastro, pelo credor.',
        },
        {
          nota: 'Consultar só um birô e concluir que o nome está limpo é o erro mais comum. O banco, na análise, olha mais de um.',
        },
      ],
    },
    {
      titulo: 'Cada birô tem o seu score',
      blocos: [
        {
          p: 'Serasa, SPC e Boa Vista calculam pontuações próprias, com modelos próprios, e por isso os números não batem entre si. Nenhuma delas é o que o banco usa sozinho para aprovar: ele combina o score que contratou com o SCR e com o seu [rating de crédito bancário](/rating), a nota interna dele. O que faz o score subir em qualquer birô está em [como aumentar o score](/como-aumentar-o-score).',
        },
      ],
    },
    {
      titulo: 'O que eles não mostram',
      blocos: [
        {
          lista: [
            '**O SCR do Banco Central**, com as operações e atrasos informados pelos bancos. Veja [como ler o Registrato](/bacen).',
            '**O rating interno de cada banco**, que não aparece em consulta nenhuma.',
            '**Protestos antigos já cancelados**, que saem da consulta depois do cancelamento.',
          ],
        },
        {
          p: 'Protestos em cartório, por outro lado, costumam aparecer nas consultas dos birôs. A pesquisa direta na CENPROT confirma: veja [protesto em cartório](/protesto-em-cartorio).',
        },
      ],
    },
  ],
  perguntas: [
    {
      q: 'Qual a diferença entre Serasa, SPC e Boa Vista?',
      a: 'São três birôs de crédito privados, cada um com o seu cadastro de inadimplentes e o seu score. O Serasa é da Serasa Experian, o SPC Brasil é ligado à rede das Câmaras de Dirigentes Lojistas e a Boa Vista é da Boa Vista SCPC. O credor escolhe onde registra a dívida, por isso um registro pode aparecer num e não nos outros.',
    },
    {
      q: 'Meu nome está limpo no Serasa. Pode estar sujo no SPC?',
      a: 'Pode. Cada credor registra no birô com que tem contrato, e uma dívida pode estar só no SPC ou só na Boa Vista. Consulte os três, de graça, e também a pesquisa de protesto e o Registrato do Banco Central.',
    },
    {
      q: 'Qual birô o banco consulta?',
      a: 'Depende do banco, e muitas vezes é mais de um. Além do birô, todo banco consulta o SCR do Banco Central e usa o seu rating interno. Nome limpo num birô só não basta para a análise.',
    },
    {
      q: 'Por que o meu score é diferente em cada birô?',
      a: 'Porque cada um calcula o seu com modelo e dados próprios. Os números não precisam bater, e nenhum deles decide sozinho a aprovação de crédito num banco.',
    },
  ],
  fontes: [
    {
      nome: 'Serasa: consulta gratuita de CPF',
      url: 'https://www.serasa.com.br/',
    },
    {
      nome: 'SPC Brasil: consulta gratuita de CPF',
      url: 'https://www.spcbrasil.org.br/',
    },
    {
      nome: 'Boa Vista: consulta gratuita no Consumidor Positivo',
      url: 'https://www.consumidorpositivo.com.br/',
    },
    {
      nome: 'Banco Central: Registrato',
      url: 'https://www.bcb.gov.br/cidadaniafinanceira/registrato',
    },
  ],
  chamada: {
    titulo: 'Os quatro cadastros num relatório só',
    texto:
      'Mande o CPF pelo WhatsApp. A consulta detalhada puxa Serasa, SPC, Boa Vista e cartórios de uma vez, e a conversa explica o que cada registro significa.',
    mensagem:
      'Olá! Li o guia sobre Serasa, SPC e Boa Vista no site da Delamayer e quero a consulta dos quatro cadastros no meu CPF.',
    rotulo: 'Fazer a consulta',
  },
}
