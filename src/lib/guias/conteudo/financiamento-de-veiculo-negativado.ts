import type { ConteudoGuia } from '../tipos.ts'

export const conteudo: ConteudoGuia = {
  intro:
    '"Aprovamos negativado" é um dos anúncios mais vistos nas lojas de carro. Às vezes é verdade, quase sempre com custo alto. Este guia explica o que a financeira analisa, por que a restrição encarece ou trava o financiamento e o que resolver antes de ir à loja.',
  resposta: [
    'Financiar carro com nome sujo é difícil, e quando a financeira aprova, costuma pedir **entrada maior, prazo menor ou juros mais altos**. A análise olha a restrição no CPF, o **SCR do Banco Central**, a renda comprovada e a parcela.',
    'O carro fica em **alienação fiduciária**: ele é da financeira até a última parcela, com o gravame registrado no Detran. Antes de assinar, desconfie de quem cobra taxa antecipada para "liberar" o crédito.',
  ],
  secoes: [
    {
      titulo: 'O que a financeira analisa',
      blocos: [
        {
          lista: [
            '**Restrição ativa**: negativação e protesto. Muitas financeiras recusam na entrada; outras aceitam com condição pior.',
            '**SCR**: atraso ou prejuízo com outro banco pesa tanto quanto a negativação. Veja [prejuízo no Registrato](/prejuizo-no-registrato).',
            '**Renda e parcela**: a prestação tem que caber na renda comprovada, somada ao que você já paga.',
            '**Entrada**: quanto maior, menor o risco para a financeira, e é por isso que ela pesa tanto para quem tem restrição.',
          ],
        },
      ],
    },
    {
      titulo: 'Como funciona a alienação fiduciária',
      blocos: [
        {
          p: 'No financiamento de veículo, o carro fica alienado à financeira até a quitação: você usa e é responsável por ele, mas a propriedade plena só vem com a última parcela. O gravame é registrado no Detran e aparece no documento do veículo. Quitado o contrato, a financeira dá baixa no gravame.',
        },
        {
          p: 'Se as parcelas atrasarem, a financeira pode pedir a busca e apreensão do veículo na Justiça. Por isso a parcela precisa caber com folga, e não só no limite.',
        },
      ],
    },
    {
      titulo: 'O que resolver antes de ir à loja',
      blocos: [
        {
          passos: [
            {
              titulo: 'Consulte o CPF e o Registrato',
              texto:
                'Saber o que a financeira vai ver evita a surpresa no balcão. Veja [como saber se o nome está sujo](/nome-sujo).',
            },
            {
              titulo: 'Tire as restrições do caminho',
              texto:
                'Com o nome limpo, as condições oferecidas costumam mudar. Veja os caminhos em [como limpar o nome](/limpar-nome).',
            },
            {
              titulo: 'Junte a entrada e calcule a parcela',
              texto: 'Some a parcela às dívidas atuais e veja se sobra folga no orçamento.',
            },
            {
              titulo: 'Compare o custo efetivo total',
              texto:
                'A taxa de juros é só uma parte. O custo efetivo total, que a financeira é obrigada a informar, inclui tarifas, seguros e impostos.',
            },
          ],
        },
        {
          nota: 'Pedir financiamento em várias lojas no mesmo dia gera várias consultas ao CPF e pesa na análise. Escolha onde pedir.',
        },
      ],
    },
  ],
  perguntas: [
    {
      q: 'Dá para financiar carro com nome sujo?',
      a: 'É difícil, mas algumas financeiras aprovam, em geral com entrada maior, prazo menor ou juros mais altos. A análise olha a restrição no CPF, o SCR do Banco Central, a renda comprovada e a parcela. Resolver a restrição antes costuma mudar as condições oferecidas.',
    },
    {
      q: 'O que é carro alienado?',
      a: 'É o carro financiado que fica em nome da financeira, como alienação fiduciária, até a quitação. O gravame é registrado no Detran e aparece no documento. Depois da última parcela, a financeira dá baixa e a propriedade passa a ser plena.',
    },
    {
      q: 'Financiamento para negativado com taxa antecipada é confiável?',
      a: 'Não. Cobrar uma taxa antes de liberar o crédito é o sinal mais comum de golpe. Financeira séria analisa, aprova e só então cobra o que está no contrato.',
    },
    {
      q: 'Com nome limpo e score alto, o financiamento sai?',
      a: 'Aumenta a chance, mas não é aprovação certa. A financeira olha também o SCR do Banco Central, a renda comprovada e o relacionamento com ela, que entra no rating de crédito bancário.',
    },
  ],
  fontes: [
    {
      nome: 'Serasa: financiar carro com nome negativado',
      url: 'https://www.serasa.com.br/limpa-nome-online/blog/financiar-carro-com-nome-negativado/',
    },
    {
      nome: 'Resolução CMN 3.517/2007: informação do custo efetivo total (CET)',
      url: 'https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolu%C3%A7%C3%A3o&numero=3517',
    },
    {
      nome: 'Decreto-Lei 911/1969: alienação fiduciária e busca e apreensão',
      url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del0911.htm',
    },
  ],
  chamada: {
    titulo: 'Vá à loja sabendo o que a financeira vai ver',
    texto:
      'Mande o CPF pelo WhatsApp. A consulta mostra restrições e o que está no Banco Central, e a conversa diz o que resolver antes de pedir o financiamento.',
    mensagem:
      'Olá! Li o guia sobre financiamento de carro com nome sujo no site da Delamayer e quero saber o que resolver antes de financiar.',
    rotulo: 'Ver o meu caso',
  },
}
