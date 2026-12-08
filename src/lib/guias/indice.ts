/**
 * O índice dos guias: só o que precisa existir antes de o texto chegar.
 *
 * ── Por que os guias não moram no business.ts ──────────────────────────────
 *
 * A regra do projeto é "texto que o visitante lê fica em lib, nunca em
 * componente", e ela continua valendo: o texto de cada guia está em
 * `conteudo/<rota>.ts`, como dado. O que muda é o arquivo. O business.ts entra
 * inteiro no bundle principal, e o orçamento do caminho crítico é de 170 kB
 * comprimidos; os guias somam mais texto do que o resto do site junto. Se
 * entrassem ali, quem abre a home pelo anúncio baixaria todos eles.
 *
 * Então cada guia é um chunk próprio, buscado só na rota dele (carregar.ts), e
 * este índice, que é pequeno, fica no bundle principal: é dele que saem as
 * rotas, o título, a trilha e a lista da página /guias.
 */

export type TemaGuia = 'nome' | 'score' | 'financiamento' | 'perfil'

export const TEMAS: { id: TemaGuia; titulo: string; texto: string }[] = [
  {
    id: 'nome',
    titulo: 'Nome sujo e como limpar',
    texto: 'Consulta, negativação, protesto, prazos da lei e os caminhos para tirar o registro.',
  },
  {
    id: 'score',
    titulo: 'Score, rating e Banco Central',
    texto: 'Os índices que decidem o crédito, o que o banco enxerga e como cada um muda.',
  },
  {
    id: 'financiamento',
    titulo: 'Financiamento',
    texto: 'Imóvel, carro e renda: o que a análise olha além do nome limpo.',
  },
  {
    id: 'perfil',
    titulo: 'Empresa, MEI e atendimento',
    texto: 'CNPJ, MEI, o que faz uma assessoria de crédito e o atendimento em Goiânia.',
  },
]

export type GuiaMeta = {
  path: string
  label: string
  title: string
  description: string
  ogLinhas: readonly [string, string]
  ogNota: string
  tema: TemaGuia
  /** As duas partes do `<h1>`, a segunda em tom apagado (como no PageHero). */
  h1: readonly [string, string]
  /** O título do bloco de resposta direta. */
  pergunta: string
  /** O assunto, para o `about` do JSON-LD. */
  sobre: string
  /** Páginas do site, guias ou não, que continuam o assunto. */
  relacionadas: string[]
}

export const GUIAS: GuiaMeta[] = [
  // ── Nome sujo e como limpar ──────────────────────────────────────────────
  {
    path: '/limpa-nome-judicial',
    label: 'Limpa nome judicial',
    title: 'Limpa nome judicial: como funciona a liminar · Delamayer',
    description:
      'Como funciona a ação para tirar o nome do Serasa e do SPC por liminar: o pedido, quem decide, o que acontece com a dívida e o que pode dar errado.',
    ogLinhas: ['Limpa nome judicial,', 'passo a passo.'],
    ogNota: 'O pedido, a liminar e o que acontece com a dívida',
    tema: 'nome',
    h1: ['Limpa nome judicial,', 'sem mistério.'],
    pergunta: 'Como funciona o limpa nome judicial',
    sobre: 'Ação judicial com pedido de liminar para retirar negativação',
    relacionadas: [
      '/negociar-ou-entrar-na-justica',
      '/quanto-custa-limpar-o-nome',
      '/limpa-nome-e-confiavel',
      '/limpar-nome',
    ],
  },
  {
    path: '/negociar-ou-entrar-na-justica',
    label: 'Negociar ou Justiça',
    title: 'Negociar a dívida ou entrar na Justiça? · Delamayer',
    description:
      'Comparação honesta entre negociar a dívida com o credor e pedir a retirada do registro por ação judicial: custo, efeito na dívida, prazo e para quem serve.',
    ogLinhas: ['Negociar ou', 'entrar na Justiça?'],
    ogNota: 'Custo, efeito na dívida e para quem cada um serve',
    tema: 'nome',
    h1: ['Negociar ou entrar', 'na Justiça?'],
    pergunta: 'Negociar ou entrar na Justiça, em resumo',
    sobre: 'Negociação de dívida e ação judicial para retirar negativação',
    relacionadas: ['/limpa-nome-judicial', '/prescricao-de-divida', '/limpar-nome'],
  },
  {
    path: '/quanto-custa-limpar-o-nome',
    label: 'Quanto custa',
    title: 'Quanto custa limpar o nome? O que entra na conta',
    description:
      'Por que nenhuma assessoria séria dá preço antes de ver o CPF, o que compõe o valor, os caminhos gratuitos e como o pagamento costuma ser combinado.',
    ogLinhas: ['Quanto custa', 'limpar o nome?'],
    ogNota: 'O que compõe o valor e o que é de graça',
    tema: 'nome',
    h1: ['Quanto custa', 'limpar o nome?'],
    pergunta: 'Quanto custa limpar o nome, em resumo',
    sobre: 'Custo de limpar o nome',
    relacionadas: ['/limpa-nome-judicial', '/limpa-nome-e-confiavel', '/nome-sujo'],
  },
  {
    path: '/limpa-nome-e-confiavel',
    label: 'É confiável?',
    title: 'Limpa nome é confiável? Como reconhecer golpe · Delamayer',
    description:
      'Os sinais que separam uma assessoria de crédito séria de um golpe: promessa de prazo, pagamento para pessoa física, falta de contrato e de número de processo.',
    ogLinhas: ['Limpa nome é golpe?', 'Como conferir.'],
    ogNota: 'Os sinais que separam serviço sério de promessa',
    tema: 'nome',
    h1: ['Limpa nome é confiável?', 'Confira antes de pagar.'],
    pergunta: 'Como saber se um limpa nome é confiável',
    sobre: 'Como reconhecer golpe de limpa nome',
    relacionadas: ['/assessoria-de-credito', '/quanto-custa-limpar-o-nome', '/limpa-nome-judicial'],
  },
  {
    path: '/prescricao-de-divida',
    label: 'Prescrição de dívida',
    title: 'Dívida caduca em 5 anos? Prescrição e nome limpo',
    description:
      'O que muda depois de cinco anos: o registro sai do Serasa, a cobrança judicial prescreve, mas a dívida não some. O que dizem o CDC, o Código Civil e o STJ.',
    ogLinhas: ['Dívida caduca', 'em cinco anos?'],
    ogNota: 'Prazo do registro, prescrição e o que continua',
    tema: 'nome',
    h1: ['Dívida caduca?', 'Depende do que se pergunta.'],
    pergunta: 'Dívida caduca em cinco anos, em resumo',
    sobre: 'Prescrição de dívida e prazo da negativação',
    relacionadas: ['/limpar-nome', '/negociar-ou-entrar-na-justica', '/prejuizo-no-registrato'],
  },
  {
    path: '/negativacao-indevida',
    label: 'Negativação indevida',
    title: 'Negativação indevida: como contestar e tirar o nome',
    description:
      'Nome sujo por dívida que não é sua, já paga ou sem aviso prévio: como contestar no cadastro, no Procon, no consumidor.gov.br e na Justiça, com o que diz a lei.',
    ogLinhas: ['Negativado sem dever?', 'Dá para contestar.'],
    ogNota: 'Dívida que não é sua, já paga ou sem aviso',
    tema: 'nome',
    h1: ['Negativação indevida:', 'como contestar.'],
    pergunta: 'O que fazer com uma negativação indevida',
    sobre: 'Negativação indevida e contestação de registro',
    relacionadas: ['/nome-sujo', '/serasa-spc-boa-vista', '/limpa-nome-goiania'],
  },
  {
    path: '/protesto-em-cartorio',
    label: 'Protesto em cartório',
    title: 'Protesto em cartório: como consultar e cancelar',
    description:
      'O que é o protesto de título, como consultar de graça no CPF ou CNPJ, como cancelar com a carta de anuência e por que pagar a dívida não basta.',
    ogLinhas: ['Protesto em cartório:', 'consultar e cancelar.'],
    ogNota: 'Carta de anuência, custas e a dívida ativa de Goiás',
    tema: 'nome',
    h1: ['Protesto em cartório:', 'como sair dele.'],
    pergunta: 'Como cancelar um protesto, em resumo',
    sobre: 'Protesto de título em cartório e cancelamento',
    relacionadas: ['/nome-sujo', '/cnpj-negativado', '/quais-dividas-sujam-o-nome'],
  },
  {
    path: '/quais-dividas-sujam-o-nome',
    label: 'Que dívidas sujam',
    title: 'Quais dívidas sujam o nome: luz, água, celular, IPVA',
    description:
      'Conta de luz, água, celular, cartão, boleto, IPVA e imposto: quais atrasos viram negativação, quais viram protesto ou dívida ativa, e a partir de quando.',
    ogLinhas: ['Quais dívidas', 'sujam o nome?'],
    ogNota: 'Contas de casa, cartão, impostos e a regra do aviso',
    tema: 'nome',
    h1: ['Quais dívidas', 'sujam o nome.'],
    pergunta: 'Quais dívidas sujam o nome, em resumo',
    sobre: 'Dívidas que geram negativação, protesto e dívida ativa',
    relacionadas: ['/negativacao-indevida', '/protesto-em-cartorio', '/serasa-spc-boa-vista'],
  },
  {
    path: '/serasa-spc-boa-vista',
    label: 'Serasa, SPC e Boa Vista',
    title: 'Serasa, SPC e Boa Vista: qual a diferença?',
    description:
      'Os três cadastros de crédito do país não são a mesma coisa: quem alimenta cada um, por que uma dívida aparece num e não no outro e qual o banco consulta.',
    ogLinhas: ['Serasa, SPC e Boa Vista:', 'qual a diferença?'],
    ogNota: 'Quem alimenta cada cadastro e quem consulta',
    tema: 'nome',
    h1: ['Serasa, SPC e Boa Vista:', 'não é tudo igual.'],
    pergunta: 'A diferença entre Serasa, SPC e Boa Vista',
    sobre: 'Birôs de crédito: Serasa, SPC Brasil e Boa Vista',
    relacionadas: ['/nome-sujo', '/bacen', '/como-aumentar-o-score'],
  },

  // ── Score, rating e Banco Central ────────────────────────────────────────
  {
    path: '/como-aumentar-o-score',
    label: 'Aumentar o score',
    title: 'Como aumentar o score de verdade (e o que é mito)',
    description:
      'O que pesa no score de crédito segundo o próprio Serasa: pagamento em dia, Cadastro Positivo, dívidas e tempo de mercado. E os mitos que custam dinheiro.',
    ogLinhas: ['Score baixo?', 'O que faz subir.'],
    ogNota: 'O que pesa de verdade e o que é mito',
    tema: 'score',
    h1: ['Aumentar o score:', 'o que funciona.'],
    pergunta: 'Como aumentar o score, em resumo',
    sobre: 'Score de crédito',
    relacionadas: ['/cadastro-positivo', '/rating', '/como-melhorar-o-rating-bancario'],
  },
  {
    path: '/cadastro-positivo',
    label: 'Cadastro Positivo',
    title: 'Cadastro Positivo: o que é e se vale a pena sair',
    description:
      'O Cadastro Positivo registra as contas que você paga em dia. Como ele entra no score, como consultar, como sair de graça e por que sair raramente ajuda.',
    ogLinhas: ['Cadastro Positivo:', 'ficar ou sair?'],
    ogNota: 'Como ele entra no score e como consultar',
    tema: 'score',
    h1: ['Cadastro Positivo:', 'ficar ou sair?'],
    pergunta: 'O que é o Cadastro Positivo, em resumo',
    sobre: 'Cadastro Positivo',
    relacionadas: ['/como-aumentar-o-score', '/serasa-spc-boa-vista', '/rating'],
  },
  {
    path: '/como-melhorar-o-rating-bancario',
    label: 'Melhorar o rating',
    title: 'Como melhorar o rating bancário: o que o banco olha',
    description:
      'O rating de crédito bancário é a nota interna de cada banco. O que pesa nele, o que derruba a nota sem você perceber e a ordem certa antes de pedir crédito.',
    ogLinhas: ['Rating bancário:', 'como melhorar.'],
    ogNota: 'O que o banco olha e você não vê',
    tema: 'score',
    h1: ['Melhorar o rating', 'de crédito bancário.'],
    pergunta: 'Como melhorar o rating bancário, em resumo',
    sobre: 'Rating de crédito bancário',
    relacionadas: ['/rating', '/credito-negado-motivo', '/prejuizo-no-registrato'],
  },
  {
    path: '/prejuizo-no-registrato',
    label: 'Prejuízo no SCR',
    title: 'Prejuízo no Registrato: o que é e quanto tempo fica',
    description:
      'O que significa dívida vencida e em prejuízo no SCR do Banco Central, por quanto tempo a informação aparece para os bancos e o que fazer para sair dela.',
    ogLinhas: ['Prejuízo no Registrato:', 'o que significa.'],
    ogNota: 'Vencido, prejuízo e o prazo do SCR',
    tema: 'score',
    h1: ['Prejuízo no SCR:', 'o que significa.'],
    pergunta: 'O que é prejuízo no Registrato, em resumo',
    sobre: 'Operações em prejuízo no SCR do Banco Central',
    relacionadas: ['/bacen', '/cheque-sem-fundo-ccf', '/credito-negado-motivo'],
  },
  {
    path: '/cheque-sem-fundo-ccf',
    label: 'Cheque sem fundo (CCF)',
    title: 'CCF: como sair do cadastro de cheque sem fundo',
    description:
      'O que é o CCF do Banco Central, como saber se o seu CPF está lá pelo Registrato, como pedir a exclusão depois de pagar e o que acontece depois de cinco anos.',
    ogLinhas: ['Cheque sem fundo:', 'como sair do CCF.'],
    ogNota: 'Consulta grátis, exclusão e o prazo de cinco anos',
    tema: 'score',
    h1: ['Cheque sem fundo:', 'como sair do CCF.'],
    pergunta: 'Como sair do CCF, em resumo',
    sobre: 'Cadastro de Emitentes de Cheques sem Fundos',
    relacionadas: ['/bacen', '/prejuizo-no-registrato', '/nome-sujo'],
  },
  {
    path: '/credito-negado-motivo',
    label: 'Crédito negado',
    title: 'Crédito negado: como descobrir o motivo · Delamayer',
    description:
      'O banco não costuma dizer por que negou. Onde procurar a resposta: cadastros, Registrato, rating, renda e o direito de revisão de decisão automatizada da LGPD.',
    ogLinhas: ['Crédito negado', 'sem explicação?'],
    ogNota: 'Onde procurar o motivo, um lugar por vez',
    tema: 'score',
    h1: ['Crédito negado:', 'onde está o motivo.'],
    pergunta: 'Como descobrir por que o crédito foi negado',
    sobre: 'Motivos de recusa de crédito',
    relacionadas: [
      '/rating',
      '/bacen',
      '/como-melhorar-o-rating-bancario',
      '/financiamento-de-veiculo-negativado',
    ],
  },

  // ── Financiamento ────────────────────────────────────────────────────────
  {
    path: '/minha-casa-minha-vida-nome-sujo',
    label: 'Minha Casa Minha Vida',
    title: 'Minha Casa Minha Vida com nome sujo: dá para financiar?',
    description:
      'O que a análise de crédito da Caixa olha no Minha Casa Minha Vida, por que a restrição no CPF pesa e como se preparar antes de levar a proposta ao banco.',
    ogLinhas: ['Minha Casa Minha Vida', 'com nome sujo?'],
    ogNota: 'O que a Caixa analisa e como se preparar',
    tema: 'financiamento',
    h1: ['Minha Casa Minha Vida', 'com nome sujo.'],
    pergunta: 'Dá para financiar pelo Minha Casa Minha Vida com nome sujo?',
    sobre: 'Minha Casa Minha Vida e análise de crédito',
    relacionadas: ['/imovel', '/renda-para-financiamento', '/bacen'],
  },
  {
    path: '/financiamento-de-veiculo-negativado',
    label: 'Financiar carro',
    title: 'Financiamento de carro com nome sujo: o que esperar',
    description:
      'Por que a financeira recusa ou encarece o financiamento de veículo para quem está negativado, o que ela analisa e o que resolver antes de ir à loja.',
    ogLinhas: ['Financiar carro', 'com nome sujo?'],
    ogNota: 'O que a financeira analisa e o que resolver antes',
    tema: 'financiamento',
    h1: ['Financiar carro', 'com nome sujo.'],
    pergunta: 'Dá para financiar carro com nome sujo?',
    sobre: 'Financiamento de veículo e análise de crédito',
    relacionadas: ['/credito-negado-motivo', '/limpar-nome', '/rating'],
  },
  {
    path: '/renda-para-financiamento',
    label: 'Renda e financiamento',
    title: 'Renda para financiar imóvel: autônomo, MEI e composição',
    description:
      'Quanto da renda a parcela pode comprometer, como autônomo e MEI comprovam renda, quando compor renda com outra pessoa e o que usar do FGTS.',
    ogLinhas: ['Renda para financiar:', 'o que o banco aceita.'],
    ogNota: 'Comprometimento, autônomo, MEI e composição',
    tema: 'financiamento',
    h1: ['Renda para financiar:', 'o que o banco aceita.'],
    pergunta: 'Quanta renda é preciso para financiar, em resumo',
    sobre: 'Comprovação de renda para financiamento imobiliário',
    relacionadas: ['/imovel', '/minha-casa-minha-vida-nome-sujo', '/mei-negativado'],
  },

  // ── Empresa, MEI e atendimento ───────────────────────────────────────────
  {
    path: '/cnpj-negativado',
    label: 'CNPJ negativado',
    title: 'CNPJ negativado: como limpar o nome da empresa',
    description:
      'Como consultar e regularizar o CNPJ negativado ou protestado, o efeito do CPF dos sócios na análise e o que resolver antes de pedir capital de giro.',
    ogLinhas: ['CNPJ negativado:', 'como regularizar.'],
    ogNota: 'Empresa, sócios e o pedido de capital de giro',
    tema: 'perfil',
    h1: ['CNPJ negativado:', 'por onde começar.'],
    pergunta: 'Como limpar o nome da empresa, em resumo',
    sobre: 'Regularização de CNPJ negativado',
    relacionadas: ['/mei-negativado', '/protesto-em-cartorio', '/bacen'],
  },
  {
    path: '/mei-negativado',
    label: 'MEI negativado',
    title: 'MEI negativado: DAS atrasado suja o CPF?',
    description:
      'Como as dívidas do MEI chegam ao CPF do titular: DAS em atraso, dívida ativa da União, protesto e negativação. Como consultar e regularizar no Regularize.',
    ogLinhas: ['MEI negativado:', 'o CPF vai junto?'],
    ogNota: 'DAS atrasado, dívida ativa e protesto',
    tema: 'perfil',
    h1: ['MEI negativado:', 'o CPF vai junto.'],
    pergunta: 'DAS atrasado suja o nome do MEI, em resumo',
    sobre: 'Dívidas do microempreendedor individual',
    relacionadas: ['/cnpj-negativado', '/protesto-em-cartorio', '/renda-para-financiamento'],
  },
  {
    path: '/assessoria-de-credito',
    label: 'Assessoria de crédito',
    title: 'O que faz uma assessoria de crédito (e o que não faz)',
    description:
      'Diferença entre assessoria de crédito, correspondente bancário e advogado; o que dá para contratar, o que é gratuito e o que nenhuma empresa pode prometer.',
    ogLinhas: ['Assessoria de crédito:', 'o que ela faz.'],
    ogNota: 'O que se contrata e o que nenhuma empresa promete',
    tema: 'perfil',
    h1: ['Assessoria de crédito:', 'o que ela faz.'],
    pergunta: 'O que faz uma assessoria de crédito, em resumo',
    sobre: 'Assessoria de crédito',
    relacionadas: ['/limpa-nome-e-confiavel', '/limpa-nome-goiania', '/diagnostico'],
  },
  {
    path: '/limpa-nome-goiania',
    label: 'Limpa nome em Goiânia',
    title: 'Limpa nome em Goiânia: atendimento e onde recorrer',
    description:
      'Limpa nome, rating e Banco Central em Goiânia e região: como é o atendimento da Delamayer no Setor Oeste e os canais públicos de Goiás para o consumidor.',
    ogLinhas: ['Limpa nome', 'em Goiânia.'],
    ogNota: 'Setor Oeste · Atendimento pelo WhatsApp',
    tema: 'perfil',
    h1: ['Limpa nome em Goiânia,', 'do jeito certo.'],
    pergunta: 'Limpa nome em Goiânia, em resumo',
    sobre: 'Assessoria de crédito em Goiânia',
    relacionadas: ['/assessoria-de-credito', '/negativacao-indevida', '/protesto-em-cartorio'],
  },
]

/** As páginas-guia que já existiam, para a lista de /guias as mostrar no tema certo. */
export const GUIAS_ANTERIORES: { path: string; tema: TemaGuia }[] = [
  { path: '/nome-sujo', tema: 'nome' },
  { path: '/limpar-nome', tema: 'nome' },
  { path: '/rating', tema: 'score' },
  { path: '/bacen', tema: 'score' },
  { path: '/imovel', tema: 'financiamento' },
]

export function guiaDe(caminho: string): GuiaMeta | undefined {
  return GUIAS.find((g) => g.path === caminho)
}

/**
 * Os guias que cada página antiga indica no "Continue lendo".
 *
 * É o outro sentido dos links: os guias apontam para as páginas antigas (em
 * `relacionadas`), e elas apontam de volta para os guias.
 */
export const LEITURAS_DAS_PAGINAS = {
  '/limpar-nome': [
    '/limpa-nome-judicial',
    '/negociar-ou-entrar-na-justica',
    '/prescricao-de-divida',
    '/quanto-custa-limpar-o-nome',
  ],
  '/nome-sujo': [
    '/serasa-spc-boa-vista',
    '/protesto-em-cartorio',
    '/quais-dividas-sujam-o-nome',
    '/negativacao-indevida',
  ],
  '/bacen': ['/prejuizo-no-registrato', '/cheque-sem-fundo-ccf', '/credito-negado-motivo'],
  '/rating': ['/como-melhorar-o-rating-bancario', '/como-aumentar-o-score', '/cadastro-positivo'],
  '/imovel': [
    '/renda-para-financiamento',
    '/minha-casa-minha-vida-nome-sujo',
    '/financiamento-de-veiculo-negativado',
  ],
} as const satisfies Record<string, readonly string[]>
