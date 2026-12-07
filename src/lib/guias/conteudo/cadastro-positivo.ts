import type { ConteudoGuia } from '../tipos.ts'

export const conteudo: ConteudoGuia = {
  intro:
    'O Cadastro Positivo é o oposto da negativação: em vez de registrar o que você deixou de pagar, registra o que você paga em dia. Muita gente está nele sem saber, e muita gente pensa em sair sem saber o que perde. Este guia explica.',
  resposta: [
    'O **Cadastro Positivo** é o banco de dados com o histórico de pagamentos do consumidor: contas de consumo, cartão, empréstimos e financiamentos pagos em dia. Desde a Lei Complementar 166/2019, a inclusão é **automática**, e sair é um direito gratuito, a qualquer momento.',
    'Ele entra no cálculo do score: quem paga em dia e não tem histórico no Cadastro Positivo tende a ter pontuação mais baixa. Por isso, para quem paga as contas em dia, sair quase sempre atrapalha mais do que ajuda.',
  ],
  secoes: [
    {
      titulo: 'Como ele funciona',
      blocos: [
        {
          p: 'Bancos, financeiras e empresas de serviços continuados, como energia, água e telefone, enviam o histórico de pagamentos a gestores de bancos de dados autorizados pelo Banco Central, entre eles Serasa, Boa Vista, SPC Brasil e Quod. Esses gestores usam a informação para calcular a nota de crédito e a disponibilizam, nos termos da lei, a quem vai conceder crédito.',
        },
        {
          p: 'A lei é a 12.414/2011, a Lei do Cadastro Positivo, alterada pela Lei Complementar 166/2019, que trocou a adesão voluntária pela inclusão automática com direito de saída.',
        },
      ],
    },
    {
      titulo: 'Os seus direitos',
      blocos: [
        {
          lista: [
            'Consultar de graça as suas informações no Cadastro Positivo.',
            'Pedir a correção de dado errado.',
            'Sair, de graça, a qualquer momento, e voltar quando quiser. O pedido feito a um gestor vale para os demais, porque ele é obrigado a repassá-lo.',
            'Saber quais elementos e critérios são considerados na nota de crédito, preservado o segredo empresarial.',
          ],
        },
      ],
    },
    {
      titulo: 'Vale a pena sair?',
      blocos: [
        {
          p: 'Para quem paga em dia, quase nunca. O Cadastro Positivo é justamente o que mostra ao mercado o seu lado bom. Sem ele, a análise fica com menos informação, e falta de informação conta contra.',
        },
        {
          p: 'Para quem tem atrasos frequentes, sair não apaga negativação, não muda o SCR do Banco Central e não impede que o banco veja o seu relacionamento com ele. O efeito prático costuma ser só perder a chance de reconstruir o histórico.',
        },
        {
          nota: 'O Cadastro Positivo não é o rating do banco. O rating de crédito bancário é interno de cada instituição e não aparece em consulta nenhuma. Veja [score e rating](/rating).',
        },
      ],
    },
    {
      titulo: 'Como consultar e conferir',
      blocos: [
        {
          p: 'Nos sites e aplicativos dos gestores, com o seu CPF: veja quais contas aparecem, se os pagamentos estão registrados como em dia e se há algum dado errado. Se uma conta que você paga em dia não aparece, ou aparece em atraso indevidamente, peça a correção ao gestor. O efeito no score está em [como aumentar o score](/como-aumentar-o-score).',
        },
      ],
    },
  ],
  perguntas: [
    {
      q: 'O que é o Cadastro Positivo?',
      a: 'É o banco de dados com o histórico de pagamentos do consumidor: contas de consumo, cartão, empréstimos e financiamentos pagos em dia. É regulado pela Lei 12.414/2011 e, desde a Lei Complementar 166/2019, a inclusão é automática, com direito de sair de graça.',
    },
    {
      q: 'Como sair do Cadastro Positivo?',
      a: 'Pedindo o cancelamento a qualquer gestor, como Serasa, Boa Vista, SPC Brasil ou Quod. O pedido é gratuito e o gestor que o recebe é obrigado a repassá-lo aos demais. Você pode voltar quando quiser.',
    },
    {
      q: 'Sair do Cadastro Positivo aumenta o score?',
      a: 'Em regra, não. Quem paga em dia tende a perder pontos, porque o Cadastro Positivo é o que mostra os pagamentos em dia. E sair não apaga negativação nem muda o que os bancos veem no SCR do Banco Central.',
    },
    {
      q: 'Conta de luz e de água entram no Cadastro Positivo?',
      a: 'Entram. Desde a Lei Complementar 166/2019, as empresas de serviços continuados, como energia, água, gás e telefone, também enviam o histórico de pagamentos aos gestores do Cadastro Positivo.',
    },
  ],
  fontes: [
    {
      nome: 'Lei do Cadastro Positivo (Lei 12.414/2011)',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12414.htm',
    },
    {
      nome: 'Lei Complementar 166/2019',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp166.htm',
    },
    {
      nome: 'Serasa: como o Cadastro Positivo influencia o score',
      url: 'https://www.serasa.com.br/score/blog/cadastro-positivo-influencia-score/',
    },
  ],
  chamada: {
    titulo: 'Histórico bom e crédito travado?',
    texto:
      'Quando o Cadastro Positivo está em dia e o banco ainda nega, o motivo costuma estar no SCR ou no rating de crédito bancário. Conte o seu caso pelo WhatsApp.',
    mensagem:
      'Olá! Li o guia sobre Cadastro Positivo no site da Delamayer e quero entender o que está travando o meu crédito.',
    rotulo: 'Entender o meu caso',
  },
}
