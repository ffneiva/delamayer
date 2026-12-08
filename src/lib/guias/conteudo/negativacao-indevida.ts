import type { ConteudoGuia } from '../tipos.ts'

export const conteudo: ConteudoGuia = {
  intro:
    'Dívida que não é sua, dívida já paga, valor errado ou registro feito sem aviso: nem toda negativação é legítima. Este guia mostra como reconhecer cada caso e o caminho para contestar, do mais simples ao judicial.',
  resposta: [
    'Negativação indevida é o registro feito sem base: dívida que você não contraiu, dívida já paga, valor errado ou registro sem a comunicação prévia por escrito que o artigo 43 do CDC exige. **Contestar não custa nada**: comece pelo próprio cadastro e pelo credor, com os comprovantes; sem solução, vá ao Procon ou ao consumidor.gov.br; e, se preciso, ao Juizado Especial Cível.',
    'A Justiça costuma reconhecer dano moral nesses casos, exceto quando já havia outro registro legítimo no nome da pessoa (Súmula 385 do STJ).',
  ],
  secoes: [
    {
      titulo: 'Os casos mais comuns',
      blocos: [
        {
          lista: [
            '**Dívida que não é sua**, quase sempre por fraude: alguém usou o seu CPF para abrir conta, linha ou crediário.',
            '**Dívida já paga**, quando o credor não pediu a retirada do registro em cinco dias úteis depois do pagamento (Súmula 548 do STJ).',
            '**Valor ou data errados**, que mudam o tamanho do problema e o prazo do registro.',
            '**Registro sem aviso prévio.** O artigo 43, parágrafo 2º, do CDC exige comunicação por escrito antes do registro, e a Súmula 359 do STJ diz que essa comunicação cabe ao cadastro. O aviso de recebimento não é obrigatório (Súmula 404).',
            '**Registro vencido**, mantido depois dos cinco anos contados do vencimento.',
          ],
        },
      ],
    },
    {
      titulo: 'Como contestar, na ordem',
      blocos: [
        {
          passos: [
            {
              titulo: 'Junte as provas',
              texto:
                'A consulta com o registro, o comprovante de pagamento, o boletim de ocorrência em caso de fraude, as conversas com o credor. Guarde tudo com data.',
            },
            {
              titulo: 'Conteste no cadastro e no credor',
              texto:
                'Serasa, SPC Brasil e Boa Vista têm canal para contestar registro. O artigo 43, parágrafo 3º, do CDC dá ao cadastro cinco dias úteis para comunicar a correção a quem consultou a informação errada.',
            },
            {
              titulo: 'Procon e consumidor.gov.br',
              texto:
                'Sem solução, registre reclamação. No consumidor.gov.br a empresa responde pela própria plataforma. Em Goiás, o Procon estadual atende também pela internet.',
            },
            {
              titulo: 'Juizado Especial Cível',
              texto:
                'Para causas de até 20 salários mínimos, dá para entrar no Juizado sem advogado (Lei 9.099/1995, artigo 9º). Acima disso, e até 40 salários mínimos, o Juizado ainda serve, com advogado. Ali se pede a retirada do registro, com liminar se houver urgência, e a indenização.',
            },
          ],
        },
      ],
    },
    {
      titulo: 'Dano moral: quando cabe',
      blocos: [
        {
          p: 'O entendimento consolidado no STJ é que a negativação indevida gera dano moral sem que a pessoa precise provar o abalo: o próprio registro indevido basta. A exceção está na Súmula 385: se já existia outro registro legítimo no nome da pessoa, não cabe indenização, embora o registro indevido ainda tenha que ser cancelado.',
        },
        {
          nota: 'O valor da indenização é decidido pelo juiz em cada caso. Desconfie de quem promete um número antes do processo.',
        },
      ],
    },
    {
      titulo: 'Quando a negativação é legítima',
      blocos: [
        {
          p: 'Se a dívida existe, foi avisada e está dentro do prazo, ela não é indevida, mesmo que pese. Aí os caminhos são outros: pagar ou negociar, esperar o prazo ou discutir o registro numa ação com pedido de liminar. Estão os três em [como limpar o nome](/limpar-nome), e a forma de consultar cada cadastro em [como saber se o nome está sujo](/nome-sujo).',
        },
      ],
    },
  ],
  perguntas: [
    {
      q: 'Fui negativado sem aviso. É ilegal?',
      a: 'O artigo 43, parágrafo 2º, do CDC exige comunicação por escrito antes do registro, e a Súmula 359 do STJ atribui ao cadastro de inadimplentes o dever de avisar. O aviso de recebimento não é obrigatório (Súmula 404). Se não houve comunicação, o registro pode ser contestado.',
    },
    {
      q: 'Negativaram meu nome por uma dívida que não é minha. O que fazer?',
      a: 'Registre boletim de ocorrência se houver suspeita de fraude, conteste no cadastro e no credor com a documentação, reclame no Procon ou no consumidor.gov.br e, sem solução, procure o Juizado Especial Cível, onde dá para pedir a retirada do registro e indenização. Causas de até 20 salários mínimos dispensam advogado.',
    },
    {
      q: 'Negativação indevida dá direito a indenização?',
      a: 'Em regra, sim: o STJ entende que o dano moral é presumido. A exceção é quando já havia outro registro legítimo no nome da pessoa, conforme a Súmula 385. O valor é decidido pelo juiz em cada caso.',
    },
    {
      q: 'Paguei e o nome continua sujo. É negativação indevida?',
      a: 'Se passaram mais de cinco dias úteis desde o pagamento e o registro continua, sim: a Súmula 548 do STJ dá esse prazo ao credor para pedir a retirada. Guarde o comprovante e cobre o credor; sem solução, Procon, consumidor.gov.br e Juizado Especial Cível.',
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
      nome: 'Súmula 385 do STJ: registro anterior e dano moral',
      url: 'https://scon.stj.jus.br/SCON/sumstj/doc.jsp?b=SUMU&sumula=385',
    },
    {
      nome: 'Súmula 404 do STJ: aviso de recebimento dispensável',
      url: 'https://scon.stj.jus.br/SCON/sumstj/doc.jsp?b=SUMU&sumula=404',
    },
    {
      nome: 'Lei dos Juizados Especiais (Lei 9.099/1995), artigos 3º e 9º',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l9099.htm',
    },
    {
      nome: 'Procon Goiás: como registrar reclamação',
      url: 'https://goias.gov.br/procon/como-proceder-realizar-uma-reclamacao-junto-ao-procon/',
    },
  ],
  chamada: {
    titulo: 'Não sabe se o registro é indevido?',
    texto:
      'Mande o CPF pelo WhatsApp. A consulta mostra o que está registrado, por quem e desde quando, e a conversa aponta o que pode ser contestado de graça antes de qualquer outra coisa.',
    mensagem:
      'Olá! Li o guia sobre negativação indevida no site da Delamayer e quero saber se o registro no meu CPF pode ser contestado.',
    rotulo: 'Conferir o meu CPF',
  },
}
