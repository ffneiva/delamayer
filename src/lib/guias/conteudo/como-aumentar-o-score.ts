import type { ConteudoGuia } from '../tipos.ts'

export const conteudo: ConteudoGuia = {
  intro:
    'Ninguém vende pontos de score, por mais anúncio que diga o contrário. O que existe é um cálculo feito pelos birôs a partir do seu comportamento, e dá para entender o que pesa nele. Este guia explica, com base no que o próprio Serasa publica, e separa o que funciona do que é mito.',
  resposta: [
    'O score sobe com **contas pagas em dia ao longo do tempo**, com o histórico no **Cadastro Positivo**, sem **dívidas negativadas** em aberto, com o **cadastro atualizado** e com **tempo de relacionamento** com o mercado de crédito. Segundo o Serasa, consultas ao CPF têm pouca influência, e pedir crédito em muitos lugares de uma vez pesa contra.',
    'Não existe contratar aumento de score: quem calcula é o birô, e o que muda o número é o seu histórico. E vale lembrar que, para financiamento, o banco decide com o [rating de crédito bancário](/rating), que é outra nota.',
  ],
  secoes: [
    {
      titulo: 'O que pesa no score',
      blocos: [
        {
          lista: [
            '**Pagamentos em dia.** É o centro do cálculo, e boa parte dessa informação chega pelo [Cadastro Positivo](/cadastro-positivo): contas de consumo, cartão, empréstimos e financiamentos.',
            '**Dívidas negativadas.** Registro em aberto derruba a pontuação; quitar ajuda, e o tempo sem novas dívidas ajuda mais.',
            '**Tempo de relacionamento com o crédito.** Quem tem histórico longo de contas e contratos pagos é mais fácil de avaliar.',
            '**Dados cadastrais.** Endereço, telefone e renda atualizados no birô entram na conta.',
            '**Busca por crédito.** Muitos pedidos em pouco tempo sinalizam necessidade urgente de dinheiro.',
          ],
        },
        {
          p: 'Os pesos exatos são do modelo de cada birô e mudam com as versões. O que não muda é a lógica: o score tenta prever se você vai pagar, olhando como você pagou.',
        },
      ],
    },
    {
      titulo: 'O que fazer, na ordem',
      blocos: [
        {
          passos: [
            {
              titulo: 'Resolva o que está negativado',
              texto:
                'Enquanto houver registro em aberto, o resto rende pouco. Os caminhos estão em [como limpar o nome](/limpar-nome).',
            },
            {
              titulo: 'Confira o Cadastro Positivo',
              texto:
                'Veja se as suas contas estão aparecendo e se os pagamentos em dia estão registrados. Quem paga tudo em dia e não aparece no Cadastro Positivo perde pontos.',
            },
            {
              titulo: 'Atualize o cadastro no birô',
              texto: 'Endereço, telefone e renda, nos sites do Serasa, do SPC e da Boa Vista.',
            },
            {
              titulo: 'Pague em dia, de preferência antes do vencimento',
              texto: 'Contas no débito automático evitam o atraso por esquecimento.',
            },
            {
              titulo: 'Peça crédito com intervalo',
              texto:
                'Simular em cinco lugares na mesma semana gera cinco consultas. Escolha onde pedir e espere a resposta.',
            },
          ],
        },
      ],
    },
    {
      titulo: 'Mitos que custam dinheiro',
      blocos: [
        {
          lista: [
            '**"Consultar o próprio score faz ele cair."** Não faz. A sua consulta não conta como pedido de crédito.',
            '**"Dá para pagar para subir o score."** Não dá. Quem cobra por isso cobra pelo que não controla.',
            '**"Nome limpo é score alto."** Nome limpo tira o maior peso negativo, mas o score depende do histórico, que leva tempo para se formar.',
            '**"Score alto é crédito aprovado."** O banco combina o score com o SCR do Banco Central e com o rating interno dele. Por isso existe quem tem score alto e [crédito negado](/credito-negado-motivo).',
          ],
        },
        {
          nota: 'A Delamayer não aumenta score, e nenhuma empresa aumenta. O que se resolve é a restrição no nome, o registro no Banco Central e o rating de crédito bancário.',
        },
      ],
    },
  ],
  perguntas: [
    {
      q: 'Como aumentar o score rápido?',
      a: 'Não existe atalho contratado. O que tem efeito mais rápido é quitar dívidas negativadas; o resto vem com o tempo: contas pagas em dia, Cadastro Positivo ativo, cadastro atualizado no birô e pedidos de crédito espaçados.',
    },
    {
      q: 'Consultar o próprio score diminui a pontuação?',
      a: 'Não. Consultar o próprio score não conta como pedido de crédito e não muda a pontuação. O que pesa é muitas empresas consultarem o seu CPF em pouco tempo, porque isso indica busca por crédito.',
    },
    {
      q: 'Por que o meu score não sobe, mesmo pagando tudo em dia?',
      a: 'As causas mais comuns são Cadastro Positivo sem as suas contas, cadastro desatualizado no birô, pouco tempo de histórico de crédito ou uma dívida registrada que você não sabia que existia. Vale consultar o CPF nos três birôs e conferir o Cadastro Positivo.',
    },
    {
      q: 'Pagar a dívida aumenta o score na hora?',
      a: 'Quitar uma dívida negativada costuma ter efeito rápido na pontuação, porque tira o registro em aberto. Mas o score continua dependendo do histórico, que se forma com o tempo, conta a conta.',
    },
  ],
  fontes: [
    {
      nome: 'Serasa: como o Serasa Score é calculado',
      url: 'https://www.serasa.com.br/score/o-que-e-score/',
    },
    {
      nome: 'Serasa: mitos e verdades sobre o score',
      url: 'https://www.serasa.com.br/score/blog/score-mitos-verdades/',
    },
    {
      nome: 'Serasa: como o Cadastro Positivo influencia o score',
      url: 'https://www.serasa.com.br/score/blog/cadastro-positivo-influencia-score/',
    },
  ],
  chamada: {
    titulo: 'Score bom e crédito negado?',
    texto:
      'Se o score já está alto e o banco continua negando, o problema está em outro lugar: no SCR ou no rating de crédito bancário. Conte o seu caso pelo WhatsApp.',
    mensagem:
      'Olá! Li o guia sobre como aumentar o score no site da Delamayer e quero entender por que o meu crédito está sendo negado.',
    rotulo: 'Entender o meu caso',
  },
}
