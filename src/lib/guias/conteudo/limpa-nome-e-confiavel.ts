import { BUSINESS } from '../../business.ts'
import type { ConteudoGuia } from '../tipos.ts'

export const conteudo: ConteudoGuia = {
  intro:
    'O medo é justo: o setor de limpa nome é cheio de anúncio que promete o que a lei não permite. Este guia lista os sinais que separam um serviço sério de um golpe, e o que conferir antes de pagar qualquer empresa, inclusive a Delamayer.',
  resposta: [
    'Um limpa nome é confiável quando **explica o caminho e não promete o resultado**. Desconfie de prazo fechado, de aprovação certa, de promessa de apagar dívida ou de aumentar o score, de pagamento para pessoa física e de quem não entrega contrato nem número de processo.',
    'Antes de pagar, confira o CNPJ na Receita Federal, o histórico no Reclame Aqui e no consumidor.gov.br, o endereço e, se houver ação judicial, o nome e a inscrição do advogado no Cadastro Nacional dos Advogados da OAB.',
  ],
  secoes: [
    {
      titulo: 'As promessas que entregam o golpe',
      blocos: [
        {
          lista: [
            '**Prazo fechado**, do tipo "nome limpo em poucos dias". Se o caminho é judicial, quem decide é o juiz, no tempo do Judiciário. Se é negociação, quem decide é o credor.',
            '**Aprovação certa** de crédito ou financiamento. Nenhuma empresa que não seja o próprio banco decide a aprovação.',
            '**Apagar a dívida.** O que se discute é o registro. A dívida legítima só acaba com pagamento ou acordo.',
            '**Aumentar o score por contrato.** O score é calculado pelos birôs a partir do seu histórico. Ninguém vende pontos. Veja [o que faz o score subir](/como-aumentar-o-score).',
            '**"Blindar" o CPF** contra novas negativações. Não existe proteção que impeça um credor de registrar uma dívida nova e legítima.',
            '**Método secreto.** Serviço sério explica o que vai fazer, com que base legal e o que pode dar errado.',
          ],
        },
      ],
    },
    {
      titulo: 'O que conferir antes de pagar',
      blocos: [
        {
          passos: [
            {
              titulo: 'O CNPJ',
              texto:
                'Consulte na Receita Federal se ele existe, está ativo e tem atividade compatível. O pagamento tem que ir para esse CNPJ.',
            },
            {
              titulo: 'O histórico',
              texto:
                'Procure o nome da empresa no Reclame Aqui e no consumidor.gov.br, e leia as avaliações no Google. Olhe mais o conteúdo das reclamações e as respostas do que a nota.',
            },
            {
              titulo: 'O contrato',
              texto:
                'Peça antes de pagar. Ele precisa dizer o que será feito, o valor, a forma de pagamento, o prazo estimado e o que acontece se ele passar.',
            },
            {
              titulo: 'O advogado e o processo',
              texto:
                'Se o caminho é judicial, a ação é assinada por advogado. Peça o nome e o número de inscrição e confira no Cadastro Nacional dos Advogados. Depois do protocolo, peça o número do processo e acompanhe no site do tribunal.',
            },
            {
              titulo: 'O endereço',
              texto:
                'Empresa que só existe num perfil de rede social e num número de celular é difícil de encontrar quando algo dá errado.',
            },
          ],
        },
      ],
    },
    {
      titulo: 'Golpes comuns em nome de quem está negativado',
      blocos: [
        {
          lista: [
            'Boleto ou Pix de "acordo" no nome de uma pessoa física. O pagamento de acordo vai sempre para a empresa credora.',
            'Site que imita o de um birô ou de um banco, com endereço parecido. Digite o endereço oficial em vez de clicar em link recebido.',
            'Oferta que vale "só até o fim do dia", para não dar tempo de conferir.',
            'Cobrança de "taxa de liberação" para soltar um empréstimo. Empresa séria não cobra antes de liberar crédito.',
          ],
        },
      ],
    },
    {
      titulo: 'Como a Delamayer responde a essa lista',
      blocos: [
        {
          p: `${BUSINESS.razaoSocial}, CNPJ ${BUSINESS.cnpj}, com escritório no ${BUSINESS.address.venue}, ${BUSINESS.address.district}, em ${BUSINESS.address.city}. O contrato vem por escrito, com prazo estimado e o que não está coberto; o número do processo e cada movimentação ficam com o cliente; e o site diz, com todas as letras, [o que a empresa não faz](/assessoria-de-credito): não apaga dívida, não aumenta score, não promete a decisão do juiz e não cobra pelo que é gratuito.`,
        },
        {
          nota: 'Vale o mesmo cuidado com a Delamayer: confira o CNPJ, leia o contrato e acompanhe o processo. Quem não tem nada a esconder não se incomoda.',
        },
      ],
    },
  ],
  perguntas: [
    {
      q: 'Limpa nome é golpe?',
      a: 'O serviço em si não é: negociar dívidas e pedir na Justiça a retirada de um registro são caminhos legais. O golpe está na promessa: prazo fechado, aprovação certa, dívida apagada, score aumentado por contrato e pagamento para pessoa física são os sinais mais comuns.',
    },
    {
      q: 'Como saber se uma empresa de limpa nome é confiável?',
      a: 'Confira o CNPJ na Receita Federal, o histórico no Reclame Aqui e no consumidor.gov.br, peça o contrato antes de pagar e, se houver ação judicial, confira o advogado no Cadastro Nacional dos Advogados da OAB e peça o número do processo. Empresa séria explica o caminho e não promete o resultado.',
    },
    {
      q: 'É seguro mandar o CPF pelo WhatsApp?',
      a: 'O número do CPF basta para a consulta, e é um dado que você informa em qualquer compra. O cuidado é com foto de documento, senha e código de verificação: esses não se mandam no começo da conversa. Na Delamayer, documento com foto só entra na hora do contrato, e só se você decidir contratar.',
    },
    {
      q: 'Paguei uma empresa e o nome não saiu. O que fazer?',
      a: 'Releia o contrato para ver o que foi prometido e em que prazo, peça por escrito a posição do serviço e o número do processo, se houver. Sem resposta, registre reclamação no Procon e no consumidor.gov.br. Se houve promessa enganosa, o Juizado Especial Cível é o caminho para pedir a devolução.',
    },
  ],
  fontes: [
    {
      nome: 'Receita Federal: consulta de CNPJ',
      url: 'https://solucoes.receita.fazenda.gov.br/servicos/cnpjreva/cnpjreva_solicitacao.asp',
    },
    {
      nome: 'OAB: Cadastro Nacional dos Advogados',
      url: 'https://cna.oab.org.br/',
    },
    {
      nome: 'consumidor.gov.br',
      url: 'https://www.consumidor.gov.br/',
    },
    {
      nome: 'Serasa: como identificar golpe de limpa nome',
      url: 'https://www.serasa.com.br/limpa-nome-online/blog/golpe-serasa-limpa-nome-como-identificar/',
    },
    {
      nome: 'Código de Defesa do Consumidor (Lei 8.078/1990), artigos 37 e 43',
      url: 'https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm',
    },
  ],
  chamada: {
    titulo: 'Pergunte o que quiser antes de decidir',
    texto:
      'Mande as suas dúvidas pelo WhatsApp: como é o contrato, quem assina a ação, como acompanhar o processo. A resposta vem antes de qualquer pagamento.',
    mensagem:
      'Olá! Li o guia sobre como saber se um limpa nome é confiável no site da Delamayer e tenho algumas perguntas antes de decidir.',
    rotulo: 'Tirar as dúvidas',
  },
}
