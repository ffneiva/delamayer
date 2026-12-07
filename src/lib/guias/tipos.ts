/**
 * A forma de um guia.
 *
 * O guia é dado, não componente: o mesmo objeto vira a página, o FAQPage e o
 * Article do JSON-LD e o texto do llms-full.txt. É a regra do business.ts
 * aplicada a um volume de texto que não cabe nele (ver indice.ts).
 *
 * `Rico` é texto com duas marcações, e só duas: `**negrito**` e
 * `[rótulo](/rota)` para link interno. Mais que isso viraria Markdown, e
 * Markdown pede um parser que pesaria mais do que o próprio texto.
 */
export type Rico = string

export type Bloco =
  | { p: Rico }
  | { lista: Rico[] }
  /** Etapas em ordem. A ordem importa, por isso não é uma lista comum. */
  | { passos: { titulo: string; texto: Rico }[] }
  | { tabela: { legenda: string; colunas: string[]; linhas: string[][] } }
  /** Um parágrafo destacado por um filete à esquerda: o que não pode passar batido. */
  | { nota: Rico }

type Secao = { titulo: string; blocos: Bloco[] }

type PerguntaGuia = { q: string; a: string }

type Fonte = { nome: string; url: string }

export type ConteudoGuia = {
  /** O parágrafo do topo, abaixo do título. */
  intro: Rico
  /**
   * A resposta direta à pergunta da página.
   *
   * Precisa fazer sentido lida sozinha, fora da página: é o trecho que o
   * Google recorta para o resultado em destaque e o que um assistente de IA
   * transcreve.
   */
  resposta: Rico[]
  secoes: Secao[]
  /** Viram o acordeão da página e o FAQPage do JSON-LD, os dois iguais. */
  perguntas: PerguntaGuia[]
  /** Lei, súmula ou página oficial que sustenta o que o guia afirma. */
  fontes: Fonte[]
  chamada: { titulo: string; texto: string; mensagem: string; rotulo: string }
}
