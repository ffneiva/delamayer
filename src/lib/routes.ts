import { BUSINESS } from './business.ts'
import { GUIAS } from './guias/indice.ts'

/**
 * As rotas do site, com os metadados de cada uma.
 *
 * Este arquivo é importado dos DOIS lados: pelo React em tempo de execução e
 * pelo `vite.config.ts` em tempo de build, que usa a mesma lista para gerar um
 * HTML estático por rota. Por isso ele não toca em `window` nem importa nada
 * de DOM.
 *
 * Por que HTML por rota, e não só trocar o `document.title` no cliente: três
 * das páginas são destino de anúncio e de link colado no Instagram. O robô do
 * Google Ads avalia a página de destino, e o leitor de link do WhatsApp lê só
 * o HTML inicial — nenhum dos dois executa a aplicação antes de decidir o que
 * mostrar.
 */

export type Route = {
  path: string
  /** `<title>` da página. */
  title: string
  description: string
  /** Rótulo curto usado na navegação e na trilha de breadcrumb. */
  label: string
  /** Mantém a página fora do índice do Google (usado só pelo 404). */
  noindex?: boolean
  /**
   * As duas linhas grandes da imagem de compartilhamento.
   *
   * Sem elas a rota herda a imagem da home. Ter uma por rota importa mais do
   * que parece: um link colado no WhatsApp é lido pela imagem antes do texto, e
   * cinco páginas com a mesma arte fazem as cinco parecerem a mesma página.
   */
  ogLinhas?: readonly [string, string]
  /** A linha de apoio da imagem, abaixo do título. */
  ogNota?: string
  /**
   * `guia` marca as páginas que moram em /guias. Elas ficam fora do menu e da
   * lista do rodapé, que com mais de vinte itens deixariam de ser navegação, e
   * são alcançadas pela página /guias e pelos links entre os textos.
   */
  grupo?: 'guia'
}

export const ROUTES: Route[] = [
  {
    path: '/',
    label: 'Início',
    title: 'Limpa nome, rating de crédito e Bacen em Goiânia · Delamayer',
    description:
      'Assessoria de crédito em Goiânia: leitura do CPF e do CNPJ, rating de crédito bancário, Banco Central e limpa nome por ação judicial. Atendimento pelo WhatsApp.',
    ogLinhas: ['Assessoria de crédito', 'em Goiânia.'],
    ogNota: 'CPF e CNPJ · Rating bancário · Banco Central',
  },
  {
    path: '/diagnostico',
    label: 'Diagnóstico',
    title: 'Diagnóstico de crédito grátis · Delamayer, Goiânia',
    description:
      'Cinco perguntas para descobrir onde o seu crédito trava: negativação, rating de crédito bancário ou Banco Central. O resultado sai pronto no WhatsApp.',
    ogLinhas: ['Cinco perguntas', 'e uma leitura honesta.'],
    ogNota: 'Cinco perguntas · Sem custo · Resposta na hora',
  },
  {
    path: '/formulario',
    label: 'Formulário',
    title: 'Fale com um consultor · Delamayer Soluções Financeiras',
    description:
      'Quatro perguntas rápidas sobre o seu nome e o que você quer financiar, e um consultor da Delamayer retorna pelo WhatsApp com as respostas já em mãos.',
    ogLinhas: ['Quatro perguntas.', 'E um consultor te chama.'],
    ogNota: 'As mesmas perguntas do atendimento, adiantadas',
  },
  // As três páginas-guia nasceram da pesquisa de palavras-chave do Google
  // (set. 2026): são as três perguntas mais buscadas do assunto, e o título de
  // cada uma usa as palavras de quem busca, não as da empresa.
  {
    path: '/limpar-nome',
    label: 'Limpar o nome',
    title: 'Como limpar o nome: pagar, esperar ou na Justiça · Delamayer',
    description:
      'Os três caminhos para limpar o nome no Serasa e no SPC: pagar ou negociar, esperar o prazo do registro ou ação judicial com liminar. Quando cada um faz sentido.',
    ogLinhas: ['Limpar o nome', 'tem três caminhos.'],
    ogNota: 'Pagar · Esperar · Ação judicial com liminar',
  },
  {
    path: '/nome-sujo',
    label: 'Nome sujo?',
    title: 'Como saber se o nome está sujo: consulta grátis do CPF',
    description:
      'Onde consultar de graça se o CPF ou o CNPJ está negativado: Serasa, SPC, Boa Vista, cartório de protesto e Registrato do Banco Central. O que cada um mostra.',
    ogLinhas: ['Seu nome está sujo?', 'Dá para ver de graça.'],
    ogNota: 'Serasa · SPC · Boa Vista · Protesto · Banco Central',
  },
  {
    path: '/bacen',
    label: 'Banco Central',
    title: 'Limpar o nome no Banco Central: Registrato e SCR · Delamayer',
    description:
      'Nome limpo no Serasa e crédito negado no banco? O motivo costuma estar no SCR do Banco Central. Como consultar o Registrato grátis e o que cada item significa.',
    ogLinhas: ['Nome limpo no Serasa', 'e sujo no Banco Central?'],
    ogNota: 'Registrato · SCR · Exclusão de Bacen',
  },
  {
    path: '/rating',
    label: 'Score × Rating',
    title: 'Score alto e crédito negado? Rating de crédito bancário',
    description:
      'O score vem do Serasa e do SPC; o rating de crédito bancário é interno do banco e vai de A a F. Por que os dois discordam e o que fazer quando o crédito trava.',
    ogLinhas: ['Score alto,', 'crédito negado.'],
    ogNota: 'O índice que o banco usa e não aparece em consulta',
  },
  {
    path: '/imovel',
    label: 'Imóvel',
    title: 'Financiamento imobiliário com nome negativado · Delamayer',
    description:
      'Tirar a restrição do CPF é o primeiro passo para financiar um imóvel. Veja o que o banco analisa além do nome limpo e como chegar à proposta com tudo resolvido.',
    ogLinhas: ['Nome limpo é o', 'primeiro passo.'],
    ogNota: 'O que o banco analisa além da restrição',
  },
  {
    path: '/guias',
    label: 'Guias',
    title: 'Guias de crédito: nome sujo, score, Bacen e financiamento',
    description:
      'Guias da Delamayer sobre limpar o nome, score e rating de crédito bancário, Banco Central, financiamento e crédito para empresas. Resposta direta e com fonte.',
    ogLinhas: ['Guias de crédito,', 'com resposta direta.'],
    ogNota: 'Nome sujo · Score e rating · Bacen · Financiamento',
  },
  {
    path: '/politica-de-privacidade',
    label: 'Privacidade',
    title: 'Política de privacidade · Delamayer Soluções Financeiras',
    description:
      'Como a Delamayer trata os dados deste site: o que o formulário coleta, o que fica da navegação, por quanto tempo e como exercer seus direitos pela LGPD.',
  },
  // Os guias vêm do índice (guias/indice.ts), que é a fonte deles.
  ...GUIAS.map(
    (g): Route => ({
      path: g.path,
      label: g.label,
      title: g.title,
      description: g.description,
      ogLinhas: g.ogLinhas,
      ogNota: g.ogNota,
      grupo: 'guia',
    }),
  ),
]

/** As rotas do menu e do rodapé: tudo menos os guias, que moram em /guias. */
export const ROTAS_PRINCIPAIS: Route[] = ROUTES.filter((r) => !r.grupo)

/**
 * Rota usada quando o endereço não existe.
 *
 * `noindex` é o ponto: sem ele, uma URL errada devolveria a home com status
 * 200 — o *soft 404* que o Google trata como sinal de site mal cuidado.
 */
export const NAO_ENCONTRADA: Route = {
  path: '/404',
  label: 'Não encontrada',
  title: 'Página não encontrada · Delamayer',
  description: 'Este endereço não existe no site da Delamayer Soluções Financeiras.',
  noindex: true,
}

/** Normaliza o pathname (ignora barra final e diferenças de caixa). */
function limpar(pathname: string): string {
  return pathname.replace(/\/+$/, '').toLowerCase() || '/'
}

/** Devolve a rota correspondente, ou a de 404 se o endereço não existir. */
export function routeFor(pathname: string): Route {
  return ROUTES.find((r) => r.path === limpar(pathname)) ?? NAO_ENCONTRADA
}

export function canonicalFor(route: Route): string {
  return route.path === '/' ? `${BUSINESS.url}/` : `${BUSINESS.url}${route.path}`
}

/**
 * Nome do arquivo da imagem de compartilhamento da rota.
 *
 * A home fica em `og.png` porque é o nome que qualquer um procura primeiro; as
 * demais viram `og-<rota>.png`. Rotas sem `ogLinhas` — hoje só a política de
 * privacidade, que ninguém compartilha — caem na arte da home em vez de exigir
 * uma peça que nunca seria vista.
 *
 * É a MESMA função usada pelo gerador de imagens (scripts/make-brand.mjs) e
 * pelo plugin que reescreve o `<head>` de cada rota no build. Dois lugares
 * derivando o nome por conta própria é como uma meta tag acaba apontando para
 * um arquivo que não existe.
 */
export function ogArquivoDe(route: Route): string {
  if (!route.ogLinhas || route.path === '/') return 'og.png'
  return `og-${route.path.replace(/^\//, '')}.png`
}

export function ogUrlDe(route: Route): string {
  return `${BUSINESS.url}/${ogArquivoDe(route)}`
}
