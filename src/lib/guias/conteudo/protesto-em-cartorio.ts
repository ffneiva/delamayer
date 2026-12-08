import type { ConteudoGuia } from '../tipos.ts'

export const conteudo: ConteudoGuia = {
  intro:
    'O protesto é o registro da dívida num tabelionato, e pesa tanto quanto a negativação: aparece na consulta dos birôs e na análise do banco. E tem uma pegadinha que pega muita gente: pagar a dívida não cancela o protesto sozinho.',
  resposta: [
    'Para cancelar um protesto, é preciso **pagar ou negociar a dívida com o credor, conseguir a carta de anuência** (a autorização do credor para o cancelamento) **e pedir o cancelamento no tabelionato**, pagando os emolumentos. É o que prevê o artigo 26 da Lei 9.492/1997.',
    'A consulta de protestos no CPF ou no CNPJ é gratuita, em todo o país, na Central Nacional de Serviços Eletrônicos dos Tabeliães de Protesto (CENPROT), pelo site pesquisaprotesto.com.br.',
  ],
  secoes: [
    {
      titulo: 'O que é o protesto e o que pode ser protestado',
      blocos: [
        {
          p: 'Protesto é o ato do tabelião que prova, publicamente, que uma obrigação não foi paga. Cheque, nota promissória, duplicata e boletos de contrato podem ser protestados, e desde a Lei 12.767/2012 também as certidões de dívida ativa, ou seja, impostos e taxas devidos ao poder público.',
        },
        {
          p: 'Antes do protesto, o tabelionato intima o devedor para pagar. Pagando no prazo da intimação, diretamente no cartório, o título não chega a ser protestado. Depois de protestado, o caminho é o cancelamento.',
        },
      ],
    },
    {
      titulo: 'Como cancelar, passo a passo',
      blocos: [
        {
          passos: [
            {
              titulo: 'Consulte onde está o protesto',
              texto:
                'A pesquisa da CENPROT mostra em qual tabelionato e cidade o título foi protestado. É lá que o cancelamento é feito.',
            },
            {
              titulo: 'Pague ou negocie com o credor',
              texto:
                'O pagamento é feito ao credor, e não ao cartório. Peça o recibo e, junto com ele, a carta de anuência.',
            },
            {
              titulo: 'Consiga a carta de anuência',
              texto:
                'É a declaração do credor autorizando o cancelamento. Pode ser em papel, em geral com firma reconhecida, ou eletrônica, enviada pelo credor pela própria CENPROT. Confirme antes com o tabelionato qual formato ele aceita.',
            },
            {
              titulo: 'Peça o cancelamento e pague os emolumentos',
              texto:
                'Com a anuência, o cancelamento é pedido no tabelionato ou pela CENPROT, e os emolumentos do cancelamento são pagos pelo devedor, conforme a tabela do estado.',
            },
            {
              titulo: 'Confira a baixa',
              texto:
                'Depois do cancelamento, consulte de novo a CENPROT e os birôs. Se continuar aparecendo, volte ao tabelionato com o comprovante.',
            },
          ],
        },
      ],
    },
    {
      titulo: 'Dívida com o Estado de Goiás e com a União',
      blocos: [
        {
          p: 'Débitos inscritos em dívida ativa também são protestados. Em Goiás, depois que o débito estadual é pago pela guia emitida pela Procuradoria-Geral do Estado, a autorização de cancelamento segue para o cartório pelo sistema, mas os emolumentos do cancelamento ainda precisam ser pagos no tabelionato. Com a União, o caminho passa pela Procuradoria-Geral da Fazenda Nacional, no portal Regularize.',
        },
        {
          nota: 'Nos dois casos, pagar o imposto não basta: sem o pedido de cancelamento e os emolumentos, o protesto continua aparecendo.',
        },
      ],
    },
    {
      titulo: 'Protesto e negativação não são a mesma coisa',
      blocos: [
        {
          p: 'A negativação é o registro num cadastro privado, como Serasa, SPC ou Boa Vista. O protesto é um ato de cartório, público, e os birôs também o exibem nas consultas. Uma mesma dívida pode estar negativada e protestada ao mesmo tempo, e cada registro precisa ser resolvido no lugar certo. Onde consultar cada um está em [como saber se o nome está sujo](/nome-sujo).',
        },
        {
          p: 'Para empresas, o protesto é o registro que mais trava capital de giro e cadastro com fornecedor. Veja [CNPJ negativado](/cnpj-negativado).',
        },
      ],
    },
  ],
  perguntas: [
    {
      q: 'Como consultar protesto no CPF de graça?',
      a: 'Pela Central Nacional de Serviços Eletrônicos dos Tabeliães de Protesto, a CENPROT, no site pesquisaprotesto.com.br. A pesquisa é gratuita, vale para CPF e CNPJ e mostra em qual tabelionato e cidade está cada protesto.',
    },
    {
      q: 'Paguei a dívida. O protesto sai sozinho?',
      a: 'Não. Pagar ao credor não cancela o protesto. É preciso pegar a carta de anuência com o credor, pedir o cancelamento no tabelionato onde o título foi protestado e pagar os emolumentos do cancelamento, conforme o artigo 26 da Lei 9.492/1997.',
    },
    {
      q: 'O que é carta de anuência?',
      a: 'É a declaração do credor de que a dívida foi paga ou negociada e de que ele autoriza o cancelamento do protesto. Pode ser em papel, em geral com firma reconhecida, ou eletrônica, enviada pelo credor pela CENPROT.',
    },
    {
      q: 'Quem paga o cancelamento do protesto?',
      a: 'Em regra, o devedor, que paga os emolumentos do cancelamento no tabelionato ou por boleto gerado na CENPROT. O valor segue a tabela de emolumentos do estado.',
    },
    {
      q: 'Imposto atrasado pode ser protestado?',
      a: 'Pode. Desde a Lei 12.767/2012, as certidões de dívida ativa estão entre os títulos que podem ser protestados. Débitos com o Estado de Goiás e com a União inscritos em dívida ativa aparecem na pesquisa de protesto como qualquer outro título.',
    },
  ],
  fontes: [
    {
      nome: 'Lei de Protesto (Lei 9.492/1997), artigo 26',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l9492.htm',
    },
    {
      nome: 'CENPROT: pesquisa gratuita de protesto',
      url: 'https://www.pesquisaprotesto.com.br/',
    },
    {
      nome: 'Lei 12.767/2012: protesto de certidão de dívida ativa',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12767.htm',
    },
    {
      nome: 'PGFN: perguntas frequentes sobre protesto',
      url: 'https://www.gov.br/pgfn/pt-br/servicos/perguntas-frequentes/protesto',
    },
  ],
  chamada: {
    titulo: 'Protesto no CPF ou no CNPJ?',
    texto:
      'A consulta detalhada traz protestos, negativações e o que está no Banco Central num relatório só. Mande o número pelo WhatsApp e a conversa mostra o caminho para cada registro.',
    mensagem:
      'Olá! Li o guia sobre protesto em cartório no site da Delamayer e quero entender o que fazer com o protesto no meu nome.',
    rotulo: 'Ver o meu caso',
  },
}
