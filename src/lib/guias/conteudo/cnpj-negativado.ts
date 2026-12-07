import type { ConteudoGuia } from '../tipos.ts'

export const conteudo: ConteudoGuia = {
  intro:
    'Empresa com restrição não consegue capital de giro, perde prazo com fornecedor e fica fora de concorrência. E a análise de crédito da empresa quase nunca para no CNPJ: ela olha também o CPF dos sócios. Este guia mostra por onde começar.',
  resposta: [
    'Para limpar o nome da empresa, **consulte o CNPJ** no Serasa, no SPC, na Boa Vista, na pesquisa de protesto e no Registrato do Banco Central; **consulte também o CPF dos sócios**; e resolva cada registro pelo caminho dele: pagar ou negociar com o credor, cancelar o protesto com a carta de anuência, regularizar a dívida ativa ou discutir o registro na Justiça.',
    'Dívida com o fisco tem caminho próprio: com a União, pela Procuradoria-Geral da Fazenda Nacional, no portal Regularize; com o estado e o município, pelas procuradorias de cada um.',
  ],
  secoes: [
    {
      titulo: 'O que trava o crédito da empresa',
      blocos: [
        {
          lista: [
            '**Negativação do CNPJ** nos birôs, registrada por fornecedores, bancos e prestadores.',
            '**Protesto** de duplicata, boleto ou certidão de dívida ativa. Para empresa, costuma ser o registro mais frequente. Veja [protesto em cartório](/protesto-em-cartorio).',
            '**SCR do Banco Central**, com as operações de crédito da empresa e o que está em atraso.',
            '**CPF dos sócios**: restrição ou SCR ruim na pessoa física pesa na análise da empresa, sobretudo nas pequenas.',
            '**Débitos fiscais**, que impedem a emissão de certidão negativa exigida em muitos contratos e linhas de crédito.',
          ],
        },
      ],
    },
    {
      titulo: 'Por onde começar',
      blocos: [
        {
          passos: [
            {
              titulo: 'Faça o mapa completo',
              texto:
                'CNPJ e CPF de cada sócio, nos birôs, na pesquisa de protesto e no Registrato. Sem o mapa, resolve-se um registro e o outro continua travando.',
            },
            {
              titulo: 'Separe dívida privada de dívida fiscal',
              texto:
                'Fornecedor e banco se resolvem com o credor ou na Justiça; imposto se resolve com a procuradoria, que costuma ter parcelamento e transação.',
            },
            {
              titulo: 'Priorize o que trava o pedido que vem',
              texto:
                'Se o objetivo é capital de giro num banco, o SCR e o relacionamento com aquele banco pesam tanto quanto a negativação.',
            },
            {
              titulo: 'Confira as baixas',
              texto:
                'Depois de cada acordo, cancelamento ou decisão, consulte de novo. Baixa presumida não é baixa.',
            },
          ],
        },
      ],
    },
    {
      titulo: 'O que a Delamayer faz para empresas',
      blocos: [
        {
          p: 'A mesma leitura feita para pessoas, aplicada à empresa: diagnóstico do CNPJ e do CPF dos sócios, ação para retirada de protesto e negativação pela via judicial, com pedido de liminar, e preparação para o pedido de capital de giro. Como na pessoa física, quem decide a liminar é o juiz e a dívida continua existindo. Veja como funciona em [limpa nome judicial](/limpa-nome-judicial).',
        },
        {
          nota: 'Se a empresa é um MEI, o CNPJ e o CPF são, na prática, a mesma pessoa. O caso tem particularidades e está em [MEI negativado](/mei-negativado).',
        },
      ],
    },
  ],
  perguntas: [
    {
      q: 'Como saber se o CNPJ está negativado?',
      a: 'Consultando o CNPJ no Serasa, no SPC Brasil e na Boa Vista, na pesquisa nacional de protesto da CENPROT e no Registrato do Banco Central, que também traz as operações de crédito da empresa. Vale consultar junto o CPF dos sócios.',
    },
    {
      q: 'O CPF do sócio fica sujo se a empresa estiver negativada?',
      a: 'Não automaticamente: CNPJ e CPF são registros separados, salvo no caso do MEI e quando o sócio assinou como avalista ou fiador. Mas a análise de crédito da empresa costuma olhar o CPF dos sócios, então uma restrição na pessoa física pesa no crédito da empresa.',
    },
    {
      q: 'Empresa negativada consegue capital de giro?',
      a: 'Com restrição ativa, a maioria dos bancos recusa. O caminho é resolver os registros do CNPJ e dos sócios, organizar o relacionamento com o banco do pedido e só então pedir.',
    },
    {
      q: 'Dá para limpar o nome da empresa na Justiça?',
      a: 'Dá para pedir. A ação com pedido de liminar também se aplica à empresa negativada ou protestada. Quem decide é o juiz, a dívida continua existindo e não há data certa para a decisão.',
    },
  ],
  fontes: [
    {
      nome: 'CENPROT: pesquisa gratuita de protesto por CNPJ',
      url: 'https://www.pesquisaprotesto.com.br/',
    },
    {
      nome: 'PGFN: portal Regularize',
      url: 'https://www.regularize.pgfn.gov.br/',
    },
    {
      nome: 'Banco Central: Registrato',
      url: 'https://www.bcb.gov.br/cidadaniafinanceira/registrato',
    },
  ],
  chamada: {
    titulo: 'O mapa da empresa e dos sócios',
    texto:
      'Mande o CNPJ e o CPF dos sócios pelo WhatsApp. A consulta mostra tudo o que trava o crédito da empresa, e a conversa diz por onde começar.',
    mensagem:
      'Olá! Li o guia sobre CNPJ negativado no site da Delamayer e quero regularizar o crédito da minha empresa.',
    rotulo: 'Ver a minha empresa',
  },
}
