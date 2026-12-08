import type { ConteudoGuia } from '../tipos.ts'

export const conteudo: ConteudoGuia = {
  intro:
    'Entre negociar a dívida e esperar o prazo do registro existe um terceiro caminho: pedir ao juiz que a negativação saia enquanto a dívida é discutida. Este guia explica como esse pedido funciona, em que ele se apoia, o que ele não faz e o que pode dar errado.',
  resposta: [
    'O limpa nome judicial é uma ação em que se pede ao juiz uma **tutela antecipada**, a liminar, para que a negativação saia dos cadastros de inadimplentes enquanto o processo corre. O pedido se apoia nos artigos 42 e 43 do Código de Defesa do Consumidor. Se o juiz concede, ele determina que os órgãos de proteção ao crédito baixem o registro.',
    'Três coisas não mudam: a dívida continua existindo, quem decide é o juiz e não existe data certa para a decisão. A liminar também é provisória e pode ser revista no curso do processo.',
  ],
  secoes: [
    {
      titulo: 'O que é tutela antecipada, sem juridiquês',
      blocos: [
        {
          p: 'Um processo comum termina com uma sentença, e só então a decisão produz efeito. A tutela antecipada, prevista no Código de Processo Civil a partir do artigo 300, é o pedido para que o efeito valha antes, porque esperar o fim do processo causaria um dano difícil de reparar. No caso do nome negativado, o dano é concreto: crédito negado, financiamento travado, conta que não abre.',
        },
        {
          p: 'Para conceder, o juiz olha dois requisitos: elementos que mostrem a **probabilidade do direito** e o **perigo de dano** se a decisão esperar. É por isso que o pedido precisa ser fundamentado caso a caso, com os documentos de quem pede, e não copiado de um modelo.',
        },
      ],
    },
    {
      titulo: 'O que dizem os artigos 42 e 43 do CDC',
      blocos: [
        {
          lista: [
            'O **artigo 42** proíbe que o consumidor inadimplente seja exposto a ridículo, constrangimento ou ameaça na cobrança, e manda devolver em dobro o que foi cobrado indevidamente.',
            'O **artigo 43** regula os cadastros de inadimplentes: o consumidor tem que ser comunicado por escrito antes do registro, pode exigir a correção de dado errado, e nenhum registro pode durar mais de cinco anos.',
          ],
        },
        {
          p: 'A ação discute se o registro, do jeito que foi feito e mantido, respeita essas regras e se ele deve continuar produzindo efeito enquanto a dívida é discutida. É essa discussão que sustenta o pedido de liminar.',
        },
      ],
    },
    {
      titulo: 'Como o processo anda, etapa por etapa',
      blocos: [
        {
          passos: [
            {
              titulo: 'Consulta e leitura do caso',
              texto:
                'Antes de qualquer processo, puxa-se o que está registrado no CPF ou no CNPJ: quais dívidas, em quais cadastros, de quando e de quem. Há casos em que a ação não é o melhor caminho, e é aqui que isso aparece.',
            },
            {
              titulo: 'Contrato',
              texto:
                'Valor, forma de pagamento, prazo estimado e o que não está coberto, por escrito, antes de começar.',
            },
            {
              titulo: 'Protocolo da ação com pedido de liminar',
              texto:
                'A ação é distribuída e recebe um número de processo. Com esse número, o andamento pode ser acompanhado no site do tribunal.',
            },
            {
              titulo: 'Decisão sobre a liminar',
              texto:
                'O juiz concede ou nega. O tempo dessa decisão é do Judiciário e varia de uma vara para outra.',
            },
            {
              titulo: 'Cumprimento e conferência',
              texto:
                'Concedida a liminar, a ordem precisa chegar a cada cadastro e ser cumprida. Só se considera resolvido depois de conferir a consulta, e não presumir que já saiu.',
            },
            {
              titulo: 'O processo continua',
              texto:
                'A liminar não encerra a ação. O credor pode se manifestar e recorrer, e o processo segue até a sentença.',
            },
          ],
        },
      ],
    },
    {
      titulo: 'O que pode dar errado, e o que acontece então',
      blocos: [
        {
          lista: [
            'O juiz pode negar a liminar. O registro continua onde está, e a ação segue para a análise do mérito.',
            'A liminar pode ser revogada, por exemplo depois de um recurso do credor. Nesse caso, o registro pode voltar.',
            'A sentença pode ser desfavorável no fim do processo, com o mesmo efeito.',
            'Durante todo esse tempo, a dívida segue existindo, e o credor continua podendo cobrá-la pelos meios legais.',
          ],
        },
        {
          nota: 'Quem apresenta o limpa nome judicial como solução definitiva, sem falar desses riscos, está contando metade da história. Na Delamayer, eles são explicados antes do contrato, e não depois.',
        },
      ],
    },
    {
      titulo: 'Para quem esse caminho faz sentido',
      blocos: [
        {
          p: 'Para quem precisa do crédito agora, não consegue quitar tudo antes e tem registros travando o CPF ou o CNPJ. Para quem está perto de completar os cinco anos do registro, esperar pode sair mais barato. Para quem consegue pagar com desconto, negociar encerra a dívida de vez.',
        },
        {
          p: 'A comparação lado a lado está em [negociar ou entrar na Justiça](/negociar-ou-entrar-na-justica), e o que compõe o valor do serviço está em [quanto custa limpar o nome](/quanto-custa-limpar-o-nome).',
        },
      ],
    },
  ],
  perguntas: [
    {
      q: 'A liminar apaga a dívida?',
      a: 'Não. A liminar trata do registro nos cadastros de inadimplentes. A dívida continua existindo, continua sendo discutida no processo e pode ser cobrada pelo credor pelos meios legais.',
    },
    {
      q: 'Quanto tempo o juiz leva para decidir a liminar?',
      a: 'Não há prazo fixo. Depende da vara, do volume de processos e do caso. Por isso nenhum serviço sério promete data: o contrato traz uma estimativa e diz o que acontece se ela passar.',
    },
    {
      q: 'A negativação pode voltar depois da liminar?',
      a: 'Pode. A liminar é uma decisão provisória: se for revogada no curso do processo ou se a sentença for desfavorável, o registro pode voltar.',
    },
    {
      q: 'Limpa nome judicial é legal?',
      a: 'É. Pedir tutela antecipada é um direito previsto no Código de Processo Civil, e os cadastros de inadimplentes são regulados pelo artigo 43 do Código de Defesa do Consumidor. O que não é legítimo é prometer o resultado: quem concede ou nega é o juiz.',
    },
    {
      q: 'O limpa nome judicial serve para CNPJ?',
      a: 'Serve. A mesma via se aplica à empresa negativada ou protestada, e a análise de crédito da empresa costuma olhar também o CPF dos sócios, então os dois lados entram na leitura do caso.',
    },
    {
      q: 'Consigo acompanhar o processo?',
      a: 'Sim. Toda ação tem número de processo, e com ele o andamento pode ser consultado no site do tribunal. Desconfie de quem não informa esse número.',
    },
  ],
  fontes: [
    {
      nome: 'Código de Defesa do Consumidor (Lei 8.078/1990), artigos 42 e 43',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm',
    },
    {
      nome: 'Código de Processo Civil (Lei 13.105/2015), artigo 300',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm',
    },
  ],
  chamada: {
    titulo: 'O seu caso cabe numa ação?',
    texto:
      'Mande o CPF pelo WhatsApp. A consulta mostra o que está registrado, e a conversa diz se a ação faz sentido ou se negociar ou esperar sai melhor para você.',
    mensagem:
      'Olá! Li o guia sobre limpa nome judicial no site da Delamayer e quero saber se a ação serve para o meu caso.',
    rotulo: 'Ver o meu caso',
  },
}
