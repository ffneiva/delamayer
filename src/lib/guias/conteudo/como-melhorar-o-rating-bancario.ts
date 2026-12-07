import type { ConteudoGuia } from '../tipos.ts'

export const conteudo: ConteudoGuia = {
  intro:
    'O rating de crédito bancário é a nota que o banco dá ao cliente por dentro, e é ela que decide financiamento, limite e taxa. Ele não aparece em consulta nenhuma, mas responde a comportamentos que dá para entender. Este guia reúne o que o banco olha e a ordem certa antes de pedir crédito.',
  resposta: [
    'O rating melhora com **relacionamento**: movimentação real na conta, de preferência com a renda caindo ali; **uso moderado** do limite do cartão e do cheque especial; **renda e cadastro atualizados** no banco; pagamentos em dia; e **SCR sem pendências** no Banco Central. Muitos pedidos de crédito seguidos e operações antigas em atraso no SCR pesam contra.',
    'Diferente do score, o rating é de cada banco: melhorar num não melhora no outro. E ele muda em ciclos de revisão da instituição, por isso a preparação começa meses antes do pedido.',
  ],
  secoes: [
    {
      titulo: 'O que o banco olha para dar a nota',
      blocos: [
        {
          lista: [
            '**Tempo e intensidade do relacionamento.** Cliente antigo, com conta movimentada, é cliente conhecido. Conta aberta e parada não diz nada.',
            '**Onde a renda cai.** Salário, pró-labore ou faturamento entrando na conta mostram capacidade de pagamento com dado do próprio banco.',
            '**Folga no limite.** Pagar em dia mantém o score, mas viver no teto do cartão e do cheque especial sinaliza aperto, e é isso que o rating mede.',
            '**O que está no SCR.** O banco vê as suas operações com todas as instituições, inclusive atrasos e prejuízos. Veja [como ler o Registrato](/bacen).',
            '**Cadastro e renda declarada.** Renda desatualizada no cadastro do banco limita o crédito que ele pode oferecer.',
            '**Procura por crédito.** Propostas em vários lugares ao mesmo tempo leem como urgência.',
          ],
        },
      ],
    },
    {
      titulo: 'A ordem certa antes de pedir crédito',
      blocos: [
        {
          passos: [
            {
              titulo: 'Tire as restrições do caminho',
              texto:
                'Negativação, protesto e atraso no SCR derrubam qualquer análise. Primeiro o [nome limpo](/limpar-nome), depois o resto.',
            },
            {
              titulo: 'Escolha o banco do pedido',
              texto:
                'O rating é de cada instituição. Concentrar a movimentação no banco onde se vai pedir o crédito rende mais do que espalhar.',
            },
            {
              titulo: 'Atualize renda e cadastro no banco',
              texto: 'Com comprovante, no aplicativo ou na agência.',
            },
            {
              titulo: 'Use o limite com folga',
              texto:
                'Nos meses antes do pedido, evite o cheque especial e mantenha a fatura longe do teto do limite.',
            },
            {
              titulo: 'Espere o ciclo e só então peça',
              texto:
                'O rating responde em ciclos de revisão. Pedir cedo demais gera uma recusa registrada; esperar o ciclo dá tempo para os dados novos entrarem.',
            },
          ],
        },
      ],
    },
    {
      titulo: 'O que derruba o rating sem você perceber',
      blocos: [
        {
          lista: [
            'Uma dívida quitada que o credor não atualizou no SCR.',
            'Cheque especial usado todo mês, mesmo que por poucos dias.',
            'Salário que passou a cair em outro banco.',
            'Uma sequência de simulações e propostas em lugares diferentes.',
            'Um parcelamento de fatura, que indica dificuldade de pagar o total.',
          ],
        },
      ],
    },
    {
      titulo: 'Onde entra a Delamayer',
      blocos: [
        {
          p: 'O destravamento do rating de crédito bancário é o único serviço da Delamayer que não é judicial: é operacional. O trabalho é ler o relacionamento com cada instituição, identificar o que trava a nota, banco a banco, e atualizar o sistema financeiro com o máximo de informações específicas do cliente, na ordem certa. Não há promessa de aprovação: quem aprova é o banco.',
        },
        {
          nota: 'A diferença entre score e rating, e por que um pode estar alto e o outro baixo, está explicada em [score e rating](/rating).',
        },
      ],
    },
  ],
  perguntas: [
    {
      q: 'Como melhorar o rating bancário?',
      a: 'Com relacionamento e folga: concentre a movimentação e a renda no banco onde vai pedir crédito, use o limite do cartão e do cheque especial com moderação, mantenha renda e cadastro atualizados, pague em dia e confira se o SCR do Banco Central não tem pendências. Evite pedir crédito em vários lugares ao mesmo tempo.',
    },
    {
      q: 'Como consultar o meu rating bancário?',
      a: 'Não dá: o rating é interno de cada banco e não aparece em consulta nenhuma. O que você consegue ver é o que alimenta parte dele: o SCR do Banco Central, no Registrato, e o seu score nos birôs.',
    },
    {
      q: 'Quanto tempo o rating leva para melhorar?',
      a: 'Depende do banco, porque cada um revisa a nota no seu ciclo. Em geral, o efeito de uma mudança de comportamento leva alguns meses para aparecer. Por isso a preparação começa antes de pedir o crédito.',
    },
    {
      q: 'Rating bom num banco vale para os outros?',
      a: 'Não. Cada banco calcula o seu rating com os próprios critérios e com o relacionamento que você tem com ele. O que todos veem em comum é o SCR do Banco Central e o score dos birôs.',
    },
  ],
  fontes: [
    {
      nome: 'Banco Central: Sistema de Informações de Crédito (SCR)',
      url: 'https://www.bcb.gov.br/estabilidadefinanceira/scr',
    },
    {
      nome: 'Banco Central: Registrato',
      url: 'https://www.bcb.gov.br/cidadaniafinanceira/registrato',
    },
    {
      nome: 'Matéria da TV Serra Dourada (SBT Goiás) sobre score e rating',
      url: 'https://www.youtube.com/watch?v=lF44FdFNcn4',
    },
  ],
  chamada: {
    titulo: 'O que trava o seu rating, banco a banco',
    texto:
      'Conte pelo WhatsApp onde você quer pedir crédito e o que aconteceu nas últimas tentativas. A leitura começa pelo SCR e pelo relacionamento com cada instituição.',
    mensagem:
      'Olá! Li o guia sobre como melhorar o rating bancário no site da Delamayer e quero entender o que trava o meu crédito no banco.',
    rotulo: 'Ver o meu rating',
  },
}
