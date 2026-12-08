import type { ConteudoGuia } from '../tipos.ts'

export const conteudo: ConteudoGuia = {
  intro:
    'É a pergunta que mais chega e a que menos tem resposta honesta antes de olhar o CPF. Este guia explica por quê, o que faz o valor subir ou descer, o que sai de graça e como o pagamento costuma ser combinado.',
  resposta: [
    'Limpar o nome pode custar nada, o valor de um acordo ou o valor de um serviço, conforme o caminho. **De graça**: esperar o prazo máximo de cinco anos do registro, ou contestar uma negativação que não é sua ou de dívida já paga. **O valor do acordo**: negociar direto com o credor. **O valor do serviço**: a ação judicial com pedido de liminar, combinada por escrito antes de começar.',
    'Ninguém sério dá o preço do serviço antes de ver o que está registrado: o trabalho muda conforme a quantidade de registros, os cadastros envolvidos, se é CPF ou CNPJ e se há registro no Banco Central.',
  ],
  secoes: [
    {
      titulo: 'O que faz o valor do serviço mudar',
      blocos: [
        {
          lista: [
            '**Quantos registros e de quantos credores.** Uma negativação é um caso; dez, de credores diferentes, são outro.',
            '**Quais cadastros.** Serasa, SPC, Boa Vista e protesto em cartório têm caminhos próprios, e um registro no SCR do Banco Central é um trabalho à parte.',
            '**CPF ou CNPJ.** No caso da empresa, a leitura inclui o CPF dos sócios, que pesa na análise de crédito dela.',
            '**O que você precisa depois.** Quem quer financiar um imóvel pode precisar também do [rating de crédito bancário](/como-melhorar-o-rating-bancario) e da preparação da renda, e não só do nome limpo.',
          ],
        },
        {
          p: 'É por isso que o preço fechado anunciado antes de qualquer consulta merece desconfiança: ou ele é um modelo aplicado igual a todo mundo, ou vai mudar depois.',
        },
      ],
    },
    {
      titulo: 'O que é gratuito, e ninguém deveria cobrar',
      blocos: [
        {
          lista: [
            'Consultar o próprio CPF no Serasa, no SPC Brasil, na Boa Vista e na pesquisa de protesto. Veja onde em [como saber se o nome está sujo](/nome-sujo).',
            'Consultar o Registrato do Banco Central, com a conta gov.br.',
            'Contestar no próprio cadastro uma negativação de dívida que não é sua ou que já foi paga. O caminho está em [negativação indevida](/negativacao-indevida).',
            'Reclamar no Procon e no consumidor.gov.br.',
            'Esperar o fim do prazo máximo do registro, que é de cinco anos contados do vencimento.',
          ],
        },
        {
          nota: 'O que se paga a uma assessoria é o trabalho: ler o que está registrado, escolher o caminho e executá-lo. A informação em si é sua e é gratuita.',
        },
      ],
    },
    {
      titulo: 'Como o pagamento costuma ser combinado',
      blocos: [
        {
          p: 'Na Delamayer, o valor é o último assunto da conversa, depois da análise da consulta, e vem por escrito: o tamanho do problema, a solução e o investimento. Em geral é metade na assinatura do contrato e metade na entrega, ou à vista com desconto. O contrato registra o valor, as parcelas, o prazo estimado e o que não está coberto.',
        },
        {
          p: 'Seja qual for a empresa, três perguntas valem antes de pagar: o valor está no contrato? O pagamento vai para o CNPJ da empresa, e não para uma pessoa física? O contrato diz o que acontece se o prazo estimado passar?',
        },
      ],
    },
    {
      titulo: 'Quando o caminho mais barato é outro',
      blocos: [
        {
          p: 'Se a dívida é uma só e o credor oferece um bom desconto, pagar costuma sair mais em conta do que qualquer serviço. Se o registro está perto dos cinco anos, esperar pode ser o melhor negócio. A comparação está em [negociar ou entrar na Justiça](/negociar-ou-entrar-na-justica). Uma assessoria honesta diz isso na conversa, mesmo que signifique não fechar contrato.',
        },
      ],
    },
  ],
  perguntas: [
    {
      q: 'Quanto custa limpar o nome?',
      a: 'Depende do caminho. Esperar o prazo do registro e contestar uma negativação indevida não custam nada. Negociar custa o valor do acordo com o credor. A ação judicial com pedido de liminar tem o custo do serviço, que depende da quantidade de registros, dos cadastros envolvidos e de ser CPF ou CNPJ, e é combinado por escrito depois da análise.',
    },
    {
      q: 'Por que a assessoria não passa o preço antes de ver o CPF?',
      a: 'Porque o trabalho muda conforme o que está registrado. Um registro de um credor é um caso; vários registros em cadastros diferentes, com protesto ou registro no Banco Central, são outro. Preço fechado antes da consulta ou é modelo aplicado a todos, ou muda depois.',
    },
    {
      q: 'Tem como limpar o nome de graça?',
      a: 'Tem, em dois casos: esperando o prazo máximo de cinco anos do registro, contado do vencimento, ou contestando no próprio cadastro uma negativação de dívida que não é sua ou que já foi paga. Nos dois, a consulta ao CPF também é gratuita.',
    },
    {
      q: 'Pagar a consulta do CPF é necessário?',
      a: 'Não. Serasa, SPC Brasil, Boa Vista, a pesquisa de protesto e o Registrato do Banco Central deixam você consultar o próprio CPF sem pagar. Desconfie de quem cobra só para dizer se o nome está sujo.',
    },
  ],
  fontes: [
    {
      nome: 'Código de Defesa do Consumidor (Lei 8.078/1990), artigo 43',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm',
    },
    {
      nome: 'Banco Central: Registrato',
      url: 'https://www.bcb.gov.br/cidadaniafinanceira/registrato',
    },
    {
      nome: 'consumidor.gov.br: reclamação direta à empresa',
      url: 'https://www.consumidor.gov.br/',
    },
  ],
  chamada: {
    titulo: 'O valor certo vem depois da consulta',
    texto:
      'Mande o CPF ou o CNPJ pelo WhatsApp. A consulta mostra o que está registrado, e a proposta vem por escrito, com valor, prazo estimado e o que não está coberto.',
    mensagem:
      'Olá! Li o guia sobre quanto custa limpar o nome no site da Delamayer e quero saber o valor para o meu caso.',
    rotulo: 'Pedir a análise',
  },
}
