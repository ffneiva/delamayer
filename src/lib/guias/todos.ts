/**
 * Todos os guias, carregados de uma vez.
 *
 * Só para o lado do build e dos testes: seo.ts (JSON-LD e llms.txt, lidos pelo
 * vite.config) e os testes unitários. A aplicação nunca importa este arquivo,
 * porque ele puxaria todos os guias para o bundle principal; ela usa
 * carregar.ts, que busca um guia por vez.
 */

import { conteudo as assessoriaDeCredito } from './conteudo/assessoria-de-credito.ts'
import { conteudo as cadastroPositivo } from './conteudo/cadastro-positivo.ts'
import { conteudo as chequeSemFundoCcf } from './conteudo/cheque-sem-fundo-ccf.ts'
import { conteudo as cnpjNegativado } from './conteudo/cnpj-negativado.ts'
import { conteudo as comoAumentarOScore } from './conteudo/como-aumentar-o-score.ts'
import { conteudo as comoMelhorarORatingBancario } from './conteudo/como-melhorar-o-rating-bancario.ts'
import { conteudo as creditoNegadoMotivo } from './conteudo/credito-negado-motivo.ts'
import { conteudo as financiamentoDeVeiculoNegativado } from './conteudo/financiamento-de-veiculo-negativado.ts'
import { conteudo as limpaNomeEConfiavel } from './conteudo/limpa-nome-e-confiavel.ts'
import { conteudo as limpaNomeGoiania } from './conteudo/limpa-nome-goiania.ts'
import { conteudo as limpaNomeJudicial } from './conteudo/limpa-nome-judicial.ts'
import { conteudo as meiNegativado } from './conteudo/mei-negativado.ts'
import { conteudo as minhaCasaMinhaVidaNomeSujo } from './conteudo/minha-casa-minha-vida-nome-sujo.ts'
import { conteudo as negativacaoIndevida } from './conteudo/negativacao-indevida.ts'
import { conteudo as negociarOuEntrarNaJustica } from './conteudo/negociar-ou-entrar-na-justica.ts'
import { conteudo as prejuizoNoRegistrato } from './conteudo/prejuizo-no-registrato.ts'
import { conteudo as prescricaoDeDivida } from './conteudo/prescricao-de-divida.ts'
import { conteudo as protestoEmCartorio } from './conteudo/protesto-em-cartorio.ts'
import { conteudo as quaisDividasSujamONome } from './conteudo/quais-dividas-sujam-o-nome.ts'
import { conteudo as quantoCustaLimparONome } from './conteudo/quanto-custa-limpar-o-nome.ts'
import { conteudo as rendaParaFinanciamento } from './conteudo/renda-para-financiamento.ts'
import { conteudo as serasaSpcBoaVista } from './conteudo/serasa-spc-boa-vista.ts'
import type { ConteudoGuia } from './tipos.ts'

export const CONTEUDOS: Record<string, ConteudoGuia> = {
  '/limpa-nome-judicial': limpaNomeJudicial,
  '/negociar-ou-entrar-na-justica': negociarOuEntrarNaJustica,
  '/quanto-custa-limpar-o-nome': quantoCustaLimparONome,
  '/limpa-nome-e-confiavel': limpaNomeEConfiavel,
  '/prescricao-de-divida': prescricaoDeDivida,
  '/negativacao-indevida': negativacaoIndevida,
  '/protesto-em-cartorio': protestoEmCartorio,
  '/quais-dividas-sujam-o-nome': quaisDividasSujamONome,
  '/serasa-spc-boa-vista': serasaSpcBoaVista,
  '/como-aumentar-o-score': comoAumentarOScore,
  '/cadastro-positivo': cadastroPositivo,
  '/como-melhorar-o-rating-bancario': comoMelhorarORatingBancario,
  '/prejuizo-no-registrato': prejuizoNoRegistrato,
  '/cheque-sem-fundo-ccf': chequeSemFundoCcf,
  '/credito-negado-motivo': creditoNegadoMotivo,
  '/minha-casa-minha-vida-nome-sujo': minhaCasaMinhaVidaNomeSujo,
  '/financiamento-de-veiculo-negativado': financiamentoDeVeiculoNegativado,
  '/renda-para-financiamento': rendaParaFinanciamento,
  '/cnpj-negativado': cnpjNegativado,
  '/mei-negativado': meiNegativado,
  '/assessoria-de-credito': assessoriaDeCredito,
  '/limpa-nome-goiania': limpaNomeGoiania,
}
