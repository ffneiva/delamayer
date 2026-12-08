import type { ConteudoGuia } from '../tipos.ts'

export const conteudo: ConteudoGuia = {
  intro:
    'Um cheque devolvido duas vezes por falta de fundos coloca o CPF num cadastro do Banco Central que não aparece no Serasa, mas aparece para os bancos. Este guia explica o que é o CCF, como consultar de graça e como sair dele.',
  resposta: [
    'O **CCF**, Cadastro de Emitentes de Cheques sem Fundos, é mantido pelo Banco Central e reúne quem teve cheque devolvido por falta de fundos na segunda apresentação, entre outros motivos. A consulta é gratuita no **Registrato**, com a conta gov.br.',
    'Para sair antes do prazo, é preciso **pagar o cheque** a quem o recebeu, comprovar o pagamento ao banco onde você tem a conta e pedir a exclusão, que pode ter tarifa. Sem pagamento, o registro sai sozinho depois de **cinco anos**, mas a dívida continua existindo.',
  ],
  secoes: [
    {
      titulo: 'Como o nome entra no CCF',
      blocos: [
        {
          p: 'Um cheque sem saldo é devolvido na primeira apresentação. Se for apresentado de novo e voltar outra vez por falta de fundos, o banco inclui o emitente no CCF. Também levam ao cadastro a devolução por conta encerrada e por prática espúria. O registro é feito pelo banco onde está a conta, e o sistema é operado pelo Banco do Brasil por conta do Banco Central.',
        },
        {
          p: 'Quem está no CCF costuma ter o talão de cheques suspenso e encontra dificuldade para abrir conta e conseguir crédito, porque os bancos consultam o cadastro.',
        },
      ],
    },
    {
      titulo: 'Como sair, passo a passo',
      blocos: [
        {
          passos: [
            {
              titulo: 'Consulte o Registrato',
              texto:
                'O Relatório de Cheques sem Fundos mostra quais cheques, de qual banco e de quando. É gratuito e sai na hora.',
            },
            {
              titulo: 'Encontre quem recebeu o cheque e pague',
              texto:
                'Pague o valor, com os encargos combinados, e peça de volta o cheque original. Se não for possível recuperá-lo, peça uma declaração de quitação do beneficiário, com firma reconhecida.',
            },
            {
              titulo: 'Peça a exclusão ao seu banco',
              texto:
                'Leve o cheque ou a declaração ao banco onde você tem a conta. O banco pode cobrar a tarifa de exclusão do CCF, que é uma das tarifas permitidas pelo Banco Central.',
            },
            {
              titulo: 'Confira de novo',
              texto:
                'Depois do prazo informado pelo banco, consulte o Registrato para confirmar a exclusão.',
            },
          ],
        },
      ],
    },
    {
      titulo: 'Depois de cinco anos',
      blocos: [
        {
          p: 'Sem pagamento, a ocorrência é excluída do CCF automaticamente cinco anos depois de registrada. É a mesma lógica da negativação: o registro tem prazo, a dívida não. O credor do cheque ainda pode cobrá-la enquanto a cobrança não prescrever. O que muda com o tempo está em [dívida caduca](/prescricao-de-divida).',
        },
        {
          nota: 'O CCF é um dos três relatórios do Registrato, ao lado do SCR e do de contas e relacionamentos. Vale puxar os três de uma vez. Veja [como ler o Registrato](/bacen).',
        },
      ],
    },
  ],
  perguntas: [
    {
      q: 'Como saber se estou no CCF?',
      a: 'Consultando o Relatório de Cheques sem Fundos no Registrato do Banco Central, com a conta gov.br. A consulta é gratuita e mostra os cheques registrados, o banco e a data.',
    },
    {
      q: 'Como tirar o nome do CCF?',
      a: 'Pague o cheque a quem o recebeu e recupere o original, ou consiga uma declaração de quitação com firma reconhecida. Leve ao banco onde você tem a conta e peça a exclusão, que pode ter tarifa. Depois, confira no Registrato.',
    },
    {
      q: 'Quanto tempo o nome fica no CCF?',
      a: 'Sem pagamento, a ocorrência sai automaticamente cinco anos depois de registrada. Com pagamento e pedido de exclusão, sai antes. Nos dois casos, a dívida com quem recebeu o cheque só acaba com o pagamento.',
    },
    {
      q: 'Estar no CCF suja o nome no Serasa?',
      a: 'O CCF é um cadastro do Banco Central, separado dos birôs. Mas o cheque devolvido também pode ser negativado ou protestado por quem o recebeu, e aí aparece no Serasa, no SPC, na Boa Vista ou na pesquisa de protesto.',
    },
  ],
  fontes: [
    {
      nome: 'gov.br: obter relatório de cheque sem fundo',
      url: 'https://www.gov.br/pt-br/servicos/obter-relatorio-de-cheque-sem-fundo',
    },
    {
      nome: 'Resolução CMN 1.682/1990: devolução de cheques e CCF',
      url: 'https://normativos.bcb.gov.br/Lists/Normativos/Attachments/44941/Res_1682_v4_L.pdf',
    },
    {
      nome: 'Serasa: como sair do CCF',
      url: 'https://www.serasa.com.br/limpa-nome-online/blog/nome-sair-do-ccf/',
    },
  ],
  chamada: {
    titulo: 'CCF, SCR e birôs de uma vez',
    texto:
      'Mande o CPF pelo WhatsApp. A leitura cruza o que está no Banco Central com o que está nos birôs e nos cartórios, e mostra por onde começar.',
    mensagem:
      'Olá! Li o guia sobre o CCF no site da Delamayer e quero ajuda para resolver o cheque sem fundo no meu CPF.',
    rotulo: 'Ver o meu caso',
  },
}
