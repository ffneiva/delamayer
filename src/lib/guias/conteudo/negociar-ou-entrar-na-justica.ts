import type { ConteudoGuia } from '../tipos.ts'

export const conteudo: ConteudoGuia = {
  intro:
    'Negociar com o credor e pedir a retirada do registro na Justiça resolvem problemas diferentes. Um encerra a dívida; o outro trata do registro enquanto ela é discutida. Este guia compara os dois lado a lado, sem puxar para nenhum.',
  resposta: [
    '**Negociar** encerra a dívida: depois do pagamento, ou da primeira parcela do acordo, o credor tem cinco dias úteis para pedir a retirada do registro (Súmula 548 do STJ). É o caminho para quem consegue pagar ou parcelar.',
    '**Entrar na Justiça** trata do registro, não da dívida: uma ação com pedido de liminar pode tirar a negativação enquanto o processo corre, mas a decisão é do juiz, não tem data certa e é provisória. É o caminho para quem precisa de crédito antes de conseguir quitar.',
  ],
  secoes: [
    {
      titulo: 'Os dois caminhos lado a lado',
      blocos: [
        {
          tabela: {
            legenda: 'Comparação entre negociar a dívida e a ação judicial com pedido de liminar',
            colunas: ['', 'Negociar com o credor', 'Ação judicial com liminar'],
            linhas: [
              [
                'O que resolve',
                'A dívida e, com ela, o registro',
                'O registro, enquanto o processo corre',
              ],
              ['A dívida', 'Acaba, quando o acordo é cumprido', 'Continua existindo e é discutida'],
              ['Quem decide', 'Você e o credor', 'O juiz'],
              ['Custo', 'O valor do acordo', 'O valor do serviço, combinado antes'],
              [
                'Quando o nome sai',
                'Cinco dias úteis após o pagamento',
                'Depois da decisão, sem data certa',
              ],
              ['É definitivo?', 'Sim, se o acordo for cumprido', 'Não: a liminar pode ser revista'],
            ],
          },
        },
      ],
    },
    {
      titulo: 'Quando negociar é melhor',
      blocos: [
        {
          lista: [
            'Quando a dívida é uma só, ou poucas, e o desconto oferecido cabe no bolso.',
            'Quando você quer encerrar o assunto de vez, sem processo.',
            'Quando o credor oferece parcelamento que não aperta o orçamento: acordo que não se cumpre volta a negativar.',
          ],
        },
        {
          p: 'Plataformas como o Serasa Limpa Nome reúnem ofertas de vários credores, e o próprio credor costuma ter canal de negociação. Antes de pagar, confira se o boleto ou o Pix está no nome da empresa credora: pagamento para pessoa física é sinal de golpe.',
        },
      ],
    },
    {
      titulo: 'Quando a ação judicial faz mais sentido',
      blocos: [
        {
          lista: [
            'Quando há vários registros e quitar todos antes de pedir crédito não é possível.',
            'Quando o crédito é necessário agora: um financiamento em andamento, capital de giro, um imóvel com prazo.',
            'Quando há indício de que o registro foi feito ou mantido de forma irregular.',
          ],
        },
        {
          p: 'O passo a passo da ação, o que ela pede e o que pode dar errado estão em [limpa nome judicial](/limpa-nome-judicial).',
        },
      ],
    },
    {
      titulo: 'O terceiro caminho, que ninguém vende: esperar',
      blocos: [
        {
          p: 'Nenhum registro pode ficar mais de cinco anos nos cadastros, contados do vencimento da dívida (artigo 43 do CDC e Súmula 323 do STJ). Para quem está perto do fim desse prazo e não precisa de crédito agora, esperar pode ser a escolha mais barata. O que muda e o que não muda depois de cinco anos está em [dívida caduca](/prescricao-de-divida).',
        },
        {
          nota: 'Uma consulta bem feita mostra a data de cada registro. É ela que diz se esperar é uma opção real ou só uma esperança.',
        },
      ],
    },
  ],
  perguntas: [
    {
      q: 'É melhor negociar a dívida ou entrar na Justiça?',
      a: 'Depende do que você precisa. Negociar encerra a dívida e é o caminho para quem consegue pagar ou parcelar. A ação judicial trata do registro enquanto a dívida é discutida e serve para quem precisa de crédito antes de conseguir quitar. Para quem está perto dos cinco anos do registro, esperar pode ser melhor que os dois.',
    },
    {
      q: 'Depois de negociar, em quanto tempo o nome fica limpo?',
      a: 'O credor tem cinco dias úteis, contados do pagamento, para pedir a retirada do registro, conforme a Súmula 548 do STJ. Em acordo parcelado, as plataformas de negociação costumam contar a partir do pagamento da primeira parcela.',
    },
    {
      q: 'Posso negociar depois de entrar com a ação?',
      a: 'Pode. A ação não impede acordo com o credor, e um acordo pode encerrar a discussão. O que se combina deve ficar por escrito e ser informado no processo.',
    },
    {
      q: 'Se eu negociar e atrasar uma parcela, o nome volta a ficar sujo?',
      a: 'Pode voltar. O acordo descumprido permite ao credor registrar de novo a dívida. Por isso a parcela tem que caber no orçamento, e não só parecer pequena.',
    },
  ],
  fontes: [
    {
      nome: 'Súmula 548 do STJ: prazo para retirar o registro após o pagamento',
      url: 'https://scon.stj.jus.br/SCON/sumstj/doc.jsp?b=SUMU&sumula=548',
    },
    {
      nome: 'Código de Defesa do Consumidor (Lei 8.078/1990), artigo 43',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm',
    },
    {
      nome: 'Serasa: prazo para limpar o nome depois de pagar',
      url: 'https://www.serasa.com.br/limpa-nome-online/blog/prazo-para-limpar-o-nome/',
    },
  ],
  chamada: {
    titulo: 'Qual dos três serve para você',
    texto:
      'A resposta depende do que está no seu CPF: quantos registros, de quando e de quem. Mande o número pelo WhatsApp e a conversa diz qual caminho faz sentido, mesmo quando é negociar ou esperar.',
    mensagem:
      'Olá! Li o guia sobre negociar ou entrar na Justiça no site da Delamayer e quero saber qual caminho serve para o meu caso.',
    rotulo: 'Ver o meu caso',
  },
}
