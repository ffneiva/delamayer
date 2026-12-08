import type { ConteudoGuia } from './tipos.ts'

/**
 * Busca o texto de um guia sob demanda.
 *
 * Cada `import()` abaixo vira um chunk próprio no build, baixado só por quem
 * abre aquele guia (ver indice.ts para o porquê). A lista é escrita à mão, e
 * não com `import.meta.glob`, porque o mesmo conteúdo também é lido pelo
 * vite.config (via seo.ts e todos.ts), e o carregador de configuração do Vite
 * não entende `glob`. O teste de guias confere que as duas listas e o índice
 * têm exatamente as mesmas rotas.
 */
type Modulo = { conteudo: ConteudoGuia }

export const CARREGADORES: Record<string, () => Promise<Modulo>> = {
  '/limpa-nome-judicial': () => import('./conteudo/limpa-nome-judicial.ts'),
  '/negociar-ou-entrar-na-justica': () => import('./conteudo/negociar-ou-entrar-na-justica.ts'),
  '/quanto-custa-limpar-o-nome': () => import('./conteudo/quanto-custa-limpar-o-nome.ts'),
  '/limpa-nome-e-confiavel': () => import('./conteudo/limpa-nome-e-confiavel.ts'),
  '/prescricao-de-divida': () => import('./conteudo/prescricao-de-divida.ts'),
  '/negativacao-indevida': () => import('./conteudo/negativacao-indevida.ts'),
  '/protesto-em-cartorio': () => import('./conteudo/protesto-em-cartorio.ts'),
  '/quais-dividas-sujam-o-nome': () => import('./conteudo/quais-dividas-sujam-o-nome.ts'),
  '/serasa-spc-boa-vista': () => import('./conteudo/serasa-spc-boa-vista.ts'),
  '/como-aumentar-o-score': () => import('./conteudo/como-aumentar-o-score.ts'),
  '/cadastro-positivo': () => import('./conteudo/cadastro-positivo.ts'),
  '/como-melhorar-o-rating-bancario': () => import('./conteudo/como-melhorar-o-rating-bancario.ts'),
  '/prejuizo-no-registrato': () => import('./conteudo/prejuizo-no-registrato.ts'),
  '/cheque-sem-fundo-ccf': () => import('./conteudo/cheque-sem-fundo-ccf.ts'),
  '/credito-negado-motivo': () => import('./conteudo/credito-negado-motivo.ts'),
  '/minha-casa-minha-vida-nome-sujo': () => import('./conteudo/minha-casa-minha-vida-nome-sujo.ts'),
  '/financiamento-de-veiculo-negativado': () =>
    import('./conteudo/financiamento-de-veiculo-negativado.ts'),
  '/renda-para-financiamento': () => import('./conteudo/renda-para-financiamento.ts'),
  '/cnpj-negativado': () => import('./conteudo/cnpj-negativado.ts'),
  '/mei-negativado': () => import('./conteudo/mei-negativado.ts'),
  '/assessoria-de-credito': () => import('./conteudo/assessoria-de-credito.ts'),
  '/limpa-nome-goiania': () => import('./conteudo/limpa-nome-goiania.ts'),
}

const prontos = new Map<string, ConteudoGuia>()

/** O conteúdo já baixado, ou `undefined`. Síncrono: é o que a hidratação lê. */
export function conteudoPronto(caminho: string): ConteudoGuia | undefined {
  return prontos.get(caminho)
}

/**
 * Baixa o guia da rota, se ela for um guia. Nas outras rotas resolve na hora.
 *
 * O main.tsx espera por isto antes de hidratar: o HTML pré-renderizado já está
 * na tela, então a espera não aparece, e a primeira renderização do navegador
 * sai igual à do build, sem divergência de hidratação.
 */
export async function carregarGuia(caminho: string): Promise<ConteudoGuia | undefined> {
  const pronto = prontos.get(caminho)
  if (pronto) return pronto
  const carregar = CARREGADORES[caminho]
  if (!carregar) return undefined
  const { conteudo } = await carregar()
  prontos.set(caminho, conteudo)
  return conteudo
}
