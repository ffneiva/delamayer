import type { ConteudoGuia } from '../tipos.ts'

export const conteudo: ConteudoGuia = {
  intro:
    'O MEI tem CNPJ, mas não tem uma empresa separada da pessoa: quem responde pelas dívidas é o próprio microempreendedor. Por isso um DAS esquecido pode, com o tempo, chegar ao CPF. Este guia mostra o caminho dessa dívida e como sair dele.',
  resposta: [
    'O DAS do MEI em atraso, se não for pago nem parcelado, é enviado pela Receita Federal à **Procuradoria-Geral da Fazenda Nacional** e inscrito em **dívida ativa da União**. A partir daí pode ser **protestado** em cartório e cobrado na Justiça, e como o MEI responde com o patrimônio pessoal, o efeito chega ao CPF.',
    'Antes da inscrição, o parcelamento é feito com a Receita, pelo Portal do Simples Nacional. Depois, com a PGFN, no portal **Regularize**, onde também se consulta a dívida.',
  ],
  secoes: [
    {
      titulo: 'O caminho de um DAS atrasado',
      blocos: [
        {
          passos: [
            {
              titulo: 'Atraso com a Receita',
              texto:
                'O DAS vencido acumula multa e juros. Nessa fase, dá para pagar ou parcelar pelo Portal do Simples Nacional.',
            },
            {
              titulo: 'Inscrição em dívida ativa',
              texto:
                'Sem regularização, a Receita envia o débito à PGFN, que o inscreve em dívida ativa da União. A parte de ICMS e ISS pode seguir para o estado e o município.',
            },
            {
              titulo: 'Protesto e cobrança',
              texto:
                'A certidão de dívida ativa pode ser protestada em cartório, e o protesto aparece nas consultas. A PGFN também pode cobrar na Justiça.',
            },
          ],
        },
        {
          nota: 'Além do DAS, as dívidas comuns do MEI, com banco, fornecedor ou cartão, podem ser negativadas no CNPJ e, conforme o contrato, também no CPF de quem assinou.',
        },
      ],
    },
    {
      titulo: 'Como consultar e regularizar',
      blocos: [
        {
          lista: [
            '**DAS em aberto, ainda na Receita**: consulte e parcele no Portal do Simples Nacional, na área do MEI.',
            '**Dívida já inscrita**: consulte no portal Regularize, da PGFN, onde ficam o parcelamento e as transações com desconto, quando abertas por edital.',
            '**Protesto**: consulte na pesquisa nacional de protesto e, depois de regularizar, peça o cancelamento no tabelionato. Veja [protesto em cartório](/protesto-em-cartorio).',
            '**Negativações e SCR**: consulte o CNPJ e o CPF nos birôs e no Registrato.',
          ],
        },
      ],
    },
    {
      titulo: 'Por que isso pesa no financiamento',
      blocos: [
        {
          p: 'Quando o MEI vai financiar um imóvel ou um carro, a análise olha a pessoa física: restrição, protesto e SCR do CPF, além da renda. Dívida ativa protestada trava a proposta como qualquer outra restrição. E a renda do MEI precisa estar comprovada no formato que o banco aceita, o que está em [renda para financiamento](/renda-para-financiamento).',
        },
        {
          p: 'Para o MEI que está crescendo e vai virar microempresa, o caso passa a ser o de [CNPJ negativado](/cnpj-negativado).',
        },
      ],
    },
  ],
  perguntas: [
    {
      q: 'DAS atrasado suja o nome do MEI?',
      a: 'Pode sujar. O DAS não pago nem parcelado é inscrito em dívida ativa da União e pode ser protestado em cartório, o que aparece nas consultas. Como o MEI responde com o patrimônio pessoal, o efeito chega ao CPF.',
    },
    {
      q: 'Como consultar as dívidas do MEI?',
      a: 'DAS ainda na Receita, pelo Portal do Simples Nacional, na área do MEI. Dívida já inscrita em dívida ativa, pelo portal Regularize, da PGFN. Protestos, pela pesquisa nacional de protesto. E negativações, nos birôs, pelo CNPJ e pelo CPF.',
    },
    {
      q: 'Dá para parcelar a dívida do MEI?',
      a: 'Dá. Antes da inscrição em dívida ativa, o parcelamento é feito com a Receita, no Portal do Simples Nacional. Depois, com a PGFN, no portal Regularize, que de tempos em tempos abre transações com desconto por edital.',
    },
    {
      q: 'Fechar o MEI apaga as dívidas?',
      a: 'Não. Dar baixa no MEI encerra o CNPJ, mas as dívidas continuam, e passam a ser cobradas da pessoa física do titular.',
    },
  ],
  fontes: [
    {
      nome: 'PGFN: portal Regularize',
      url: 'https://www.regularize.pgfn.gov.br/',
    },
    {
      nome: 'PGFN: perguntas frequentes sobre protesto',
      url: 'https://www.gov.br/pgfn/pt-br/servicos/perguntas-frequentes/protesto',
    },
    {
      nome: 'Portal do Simples Nacional',
      url: 'https://www8.receita.fazenda.gov.br/SimplesNacional/',
    },
    {
      nome: 'Lei 12.767/2012: protesto de certidão de dívida ativa',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12767.htm',
    },
  ],
  chamada: {
    titulo: 'MEI e CPF, os dois lados',
    texto:
      'Mande o CNPJ e o CPF pelo WhatsApp. A consulta mostra protestos, negativações e o que está no Banco Central, e a conversa separa o que se resolve com a Receita do resto.',
    mensagem:
      'Olá! Li o guia sobre MEI negativado no site da Delamayer e quero regularizar o meu MEI e o meu CPF.',
    rotulo: 'Ver o meu caso',
  },
}
