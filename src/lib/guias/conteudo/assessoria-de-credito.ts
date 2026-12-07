import type { ConteudoGuia } from '../tipos.ts'

export const conteudo: ConteudoGuia = {
  intro:
    'Assessoria de crédito, correspondente bancário, advogado, plataforma de negociação: tudo aparece misturado no mesmo anúncio. São papéis diferentes, com regras diferentes. Este guia explica o que cada um faz e o que uma assessoria pode, e não pode, entregar.',
  resposta: [
    'Uma **assessoria de crédito** lê a situação financeira do cliente, como restrições, SCR do Banco Central, rating e renda, e organiza o caminho para chegar ao crédito: o que resolver, em que ordem e por qual via. Ela **não é banco**, não concede crédito e não decide aprovação.',
    'Quando o caminho é judicial, a ação é assinada por **advogado**. Quando o caminho é negociar, quem decide é o **credor**. O que nenhuma empresa pode prometer é o resultado: a decisão do juiz, a aprovação do banco ou um prazo fechado.',
  ],
  secoes: [
    {
      titulo: 'Quem é quem',
      blocos: [
        {
          tabela: {
            legenda: 'Os papéis que aparecem quando o assunto é crédito',
            colunas: ['', 'O que faz', 'Em nome de quem'],
            linhas: [
              [
                'Assessoria de crédito',
                'Diagnóstico, plano e execução do caminho até o crédito',
                'Do cliente',
              ],
              [
                'Correspondente bancário',
                'Oferece produtos de um banco, como financiamento e consignado',
                'Do banco contratante',
              ],
              ['Advogado', 'Assina e conduz ações judiciais', 'Do cliente, com inscrição na OAB'],
              [
                'Plataforma de negociação',
                'Reúne ofertas de acordo de vários credores',
                'Dos credores parceiros',
              ],
              ['Banco', 'Analisa e concede o crédito', 'Dele mesmo'],
            ],
          },
        },
        {
          p: 'A diferença que mais importa: o correspondente trabalha para o banco, e a assessoria trabalha para o cliente. Um mostra o produto; a outra diz se aquele produto é o certo e o que falta para conseguir.',
        },
      ],
    },
    {
      titulo: 'O que a Delamayer entrega',
      blocos: [
        {
          lista: [
            '**Diagnóstico de crédito**: o que as instituições enxergam quando digitam o seu CPF ou CNPJ, com negativações, protestos, Cadastro Positivo e Banco Central.',
            '**Limpa nome**, por ação judicial com pedido de liminar. Veja [limpa nome judicial](/limpa-nome-judicial).',
            '**Exclusão de Bacen**, pela mesma via judicial. Veja [limpar o nome no Banco Central](/bacen).',
            '**Destravamento do rating de crédito bancário**, o único dos três que é operacional, e não judicial. Veja [como melhorar o rating](/como-melhorar-o-rating-bancario).',
            '**Preparação para financiamento** e **atendimento a CNPJ e MEI**.',
          ],
        },
      ],
    },
    {
      titulo: 'O que a Delamayer não faz',
      blocos: [
        {
          lista: [
            '**Não apaga dívida legítima.** A ação trata do registro; a dívida continua existindo e continua sendo discutida no processo.',
            '**Não aumenta score.** Ninguém aumenta: quem calcula são os birôs, a partir do histórico de pagamento.',
            '**Não promete a decisão do juiz** nem prazo fechado. A liminar é pedida, não comprada.',
            '**Não cobra pelo que é gratuito.** Consultar o próprio CPF é de graça nos sites oficiais, e o site mostra onde.',
          ],
        },
        {
          nota: 'Esta lista existe porque o setor é conhecido por prometer exatamente essas quatro coisas. Publicidade enganosa é proibida pelo artigo 37 do Código de Defesa do Consumidor.',
        },
      ],
    },
    {
      titulo: 'Quando você não precisa de assessoria',
      blocos: [
        {
          p: 'Quando a dívida é uma só e o credor oferece um acordo que cabe no bolso, negociar direto resolve. Quando a negativação é indevida, contestar é gratuito, e o caminho está em [negativação indevida](/negativacao-indevida). A assessoria faz sentido quando o problema tem mais de uma camada: vários registros, Banco Central, rating, renda, e um financiamento com data.',
        },
        {
          p: 'Para conferir qualquer empresa do setor antes de contratar, veja [limpa nome é confiável?](/limpa-nome-e-confiavel).',
        },
      ],
    },
  ],
  perguntas: [
    {
      q: 'O que faz uma assessoria de crédito?',
      a: 'Lê a situação financeira do cliente, como restrições, SCR do Banco Central, rating e renda, e organiza o caminho até o crédito: o que resolver, em que ordem e por qual via. Não é banco, não concede crédito e não decide aprovação.',
    },
    {
      q: 'Qual a diferença entre assessoria de crédito e correspondente bancário?',
      a: 'O correspondente bancário atua em nome de um banco, oferecendo os produtos dele. A assessoria de crédito atua em nome do cliente, diz qual caminho faz sentido e o que falta resolver antes de pedir o crédito.',
    },
    {
      q: 'A assessoria de crédito consegue aprovar o financiamento?',
      a: 'Não. Quem aprova é o banco, com os critérios dele. O que a assessoria faz é tirar do caminho o que reprovaria a análise e levar o pedido com tudo resolvido.',
    },
    {
      q: 'Preciso de advogado para limpar o nome na Justiça?',
      a: 'A ação judicial é assinada por advogado. Nos Juizados Especiais Cíveis, causas de até 20 salários mínimos podem ser propostas sem advogado, o que costuma servir para negativação indevida.',
    },
  ],
  fontes: [
    {
      nome: 'Código de Defesa do Consumidor (Lei 8.078/1990), artigo 37',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm',
    },
    {
      nome: 'Banco Central: correspondentes no país',
      url: 'https://www.bcb.gov.br/estabilidadefinanceira/correspondentes',
    },
    {
      nome: 'Lei dos Juizados Especiais (Lei 9.099/1995), artigo 9º',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l9099.htm',
    },
  ],
  chamada: {
    titulo: 'Comece pelo diagnóstico',
    texto:
      'Mande o CPF ou o CNPJ pelo WhatsApp. A consulta mostra o que as instituições enxergam, e a conversa diz se o seu caso precisa de assessoria ou se você resolve sozinho.',
    mensagem:
      'Olá! Li o guia sobre assessoria de crédito no site da Delamayer e quero começar pelo diagnóstico do meu caso.',
    rotulo: 'Fazer o diagnóstico',
  },
}
