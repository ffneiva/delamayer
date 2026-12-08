import { describe, expect, it } from 'vitest'
import { CARREGADORES, carregarGuia, conteudoPronto } from '@/lib/guias/carregar'
import { GUIAS, GUIAS_ANTERIORES, guiaDe, LEITURAS_DAS_PAGINAS, TEMAS } from '@/lib/guias/indice'
import { linksDe, pedacosDe, textoPuro } from '@/lib/guias/texto'
import type { ConteudoGuia } from '@/lib/guias/tipos'
import { CONTEUDOS } from '@/lib/guias/todos'
import { NAO_ENCONTRADA, ROTAS_PRINCIPAIS, ROUTES, routeFor } from '@/lib/routes'
import { buildJsonLd, buildLlmsTxt } from '@/lib/seo'

/**
 * Os guias.
 *
 * São o maior volume de texto do site e o mais fácil de escorregar: um guia
 * escrito com pressa promete prazo, cita uma rota que não existe ou declara no
 * JSON-LD uma pergunta que a página não mostra. Estes testes pegam as três
 * coisas antes do deploy, e aplicam aos guias as mesmas palavras proibidas que
 * o teste do diagnóstico aplica à triagem.
 */

const PROMESSAS_PROIBIDAS = [
  /\bgarant(imos|ido|ia|e)\b/i,
  /\b100%\s*(de\s*)?(aprova|sucesso|garant)/i,
  /\bem at[ée]\s+\d+\s*(dias|horas|semanas)/i,
  /\bapagamos\b/i,
  /\bblindagem jur[ií]dica\b/i,
]

/**
 * O que o Felipe pediu para os textos dos sites: nada de travessão, nada que
 * envelheça ("hoje", ano corrente), nada de emoji.
 */
const TEXTO_PROIBIDO = [/[–—]/, /\bhoje\b/i, /\b20(2[4-9]|3\d)\b/, /\p{Extended_Pictographic}/u]

/** Todo o texto de um guia, achatado, para varrer de uma vez. */
function textosDe(c: ConteudoGuia): string[] {
  return [
    c.intro,
    ...c.resposta,
    ...c.secoes.flatMap((s) => [
      s.titulo,
      ...s.blocos.flatMap((b) => {
        if ('p' in b) return [b.p]
        if ('lista' in b) return b.lista
        if ('passos' in b) return b.passos.flatMap((p) => [p.titulo, p.texto])
        if ('tabela' in b) return [b.tabela.legenda, ...b.tabela.colunas, ...b.tabela.linhas.flat()]
        return [b.nota]
      }),
    ]),
    ...c.perguntas.flatMap((p) => [p.q, p.a]),
    c.chamada.titulo,
    c.chamada.texto,
    c.chamada.mensagem,
    c.chamada.rotulo,
  ]
}

describe('o texto com marcação', () => {
  it('separa negrito, link e texto comum', () => {
    expect(pedacosDe('Veja **isto** e [aquilo](/rating).')).toEqual([
      { tipo: 'texto', valor: 'Veja ' },
      { tipo: 'forte', valor: 'isto' },
      { tipo: 'texto', valor: ' e ' },
      { tipo: 'link', valor: 'aquilo', href: '/rating' },
      { tipo: 'texto', valor: '.' },
    ])
  })

  it('não transforma link externo nem colchete solto em link', () => {
    expect(linksDe('[fora](https://exemplo.com) e [solto]')).toEqual([])
    expect(textoPuro('[solto] e **x**')).toBe('[solto] e x')
  })
})

describe('índice, carregadores e conteúdo andam juntos', () => {
  const caminhos = GUIAS.map((g) => g.path).sort()

  it('as três listas têm exatamente as mesmas rotas', () => {
    expect(Object.keys(CARREGADORES).sort()).toEqual(caminhos)
    expect(Object.keys(CONTEUDOS).sort()).toEqual(caminhos)
  })

  it('todo guia é rota, fora do menu, e com metadados no tamanho do Google', () => {
    for (const guia of GUIAS) {
      const rota = routeFor(guia.path)
      expect(rota.path, guia.path).toBe(guia.path)
      expect(rota.grupo).toBe('guia')
      expect(ROTAS_PRINCIPAIS).not.toContain(rota)
      expect(rota.title.length, rota.title).toBeLessThanOrEqual(60)
      expect(rota.description.length, guia.path).toBeGreaterThan(70)
      expect(rota.description.length, guia.path).toBeLessThanOrEqual(160)
    }
  })

  it('as rotas não se repetem', () => {
    const todas = ROUTES.map((r) => r.path)
    expect(new Set(todas).size).toBe(todas.length)
  })

  it('todo tema tem guias, e /guias inclui as páginas-guia antigas', () => {
    for (const tema of TEMAS) {
      expect(
        GUIAS.some((g) => g.tema === tema.id),
        tema.id,
      ).toBe(true)
    }
    for (const antiga of GUIAS_ANTERIORES) expect(routeFor(antiga.path).path).toBe(antiga.path)
  })

  it('as páginas antigas indicam guias que existem', () => {
    for (const [pagina, caminhos] of Object.entries(LEITURAS_DAS_PAGINAS)) {
      expect(routeFor(pagina).path).toBe(pagina)
      for (const c of caminhos) expect(guiaDe(c), `${pagina} -> ${c}`).toBeDefined()
    }
  })

  it('guiaDe só reconhece guias', () => {
    expect(guiaDe('/rating')).toBeUndefined()
    expect(guiaDe(GUIAS[0].path)).toBe(GUIAS[0])
  })
})

describe('cada guia', () => {
  for (const guia of GUIAS) {
    const conteudo = CONTEUDOS[guia.path]

    it(`${guia.path}: tem resposta direta, profundidade, perguntas, fontes e contato`, () => {
      expect(conteudo.resposta.length).toBeGreaterThanOrEqual(1)
      expect(textoPuro(conteudo.resposta[0]).length).toBeGreaterThan(120)
      expect(conteudo.secoes.length).toBeGreaterThanOrEqual(3)
      expect(conteudo.perguntas.length).toBeGreaterThanOrEqual(4)
      expect(conteudo.fontes.length).toBeGreaterThanOrEqual(2)
      for (const fonte of conteudo.fontes) expect(fonte.url).toMatch(/^https:\/\//)
      expect(conteudo.chamada.mensagem).toContain('Delamayer')
    })

    it(`${guia.path}: não promete o que a lei não permite`, () => {
      for (const texto of textosDe(conteudo)) {
        for (const proibida of [...PROMESSAS_PROIBIDAS, ...TEXTO_PROIBIDO]) {
          expect(texto, `${guia.path}: "${texto.slice(0, 80)}"`).not.toMatch(proibida)
        }
      }
    })

    it(`${guia.path}: todo link interno leva a uma rota que existe`, () => {
      const links = textosDe(conteudo).flatMap(linksDe)
      expect(links.length, 'um guia sem link para outra página fica solto').toBeGreaterThan(0)
      for (const href of [...links, ...guia.relacionadas]) {
        expect(routeFor(href), `${guia.path} -> ${href}`).not.toBe(NAO_ENCONTRADA)
        expect(href, 'link para a própria página').not.toBe(guia.path)
      }
    })

    it(`${guia.path}: o JSON-LD declara as perguntas que a página mostra, e o artigo`, () => {
      const grafo = buildJsonLd(guia.path)['@graph'] as Record<string, unknown>[]
      const faq = grafo.find((no) => no['@type'] === 'FAQPage') as {
        mainEntity: { name: string }[]
      }
      expect(faq.mainEntity.map((q) => q.name)).toEqual(conteudo.perguntas.map((p) => p.q))
      const artigo = grafo.find((no) => no['@type'] === 'Article') as { citation: unknown[] }
      expect(artigo.citation).toHaveLength(conteudo.fontes.length)
    })
  }

  it('todo guia é alcançado por pelo menos uma outra página', () => {
    const apontados = new Set(
      GUIAS.flatMap((g) => [...g.relacionadas, ...textosDe(CONTEUDOS[g.path]).flatMap(linksDe)]),
    )
    for (const guia of GUIAS) expect(apontados.has(guia.path), guia.path).toBe(true)
  })
})

describe('/guias e o llms.txt', () => {
  it('/guias lista todos os guias no ItemList', () => {
    const grafo = buildJsonLd('/guias')['@graph'] as Record<string, unknown>[]
    const colecao = grafo.find((no) => no['@type'] === 'CollectionPage') as {
      mainEntity: { itemListElement: { url: string }[] }
    }
    expect(colecao.mainEntity.itemListElement.map((i) => i.url)).toEqual(
      GUIAS.map((g) => `https://delamayer.com.br${g.path}`),
    )
  })

  it('o llms.txt traz a resposta direta de cada guia', () => {
    const texto = buildLlmsTxt()
    for (const guia of GUIAS) {
      expect(texto).toContain(`### ${guia.pergunta}`)
      expect(texto).toContain(textoPuro(CONTEUDOS[guia.path].resposta[0]))
    }
  })
})

describe('o carregador', () => {
  it('cada carregador busca o conteúdo da própria rota', async () => {
    for (const [caminho, carregar] of Object.entries(CARREGADORES)) {
      expect((await carregar()).conteudo, caminho).toBe(CONTEUDOS[caminho])
    }
  })

  it('não conhece rotas que não são guia', async () => {
    expect(await carregarGuia('/rating')).toBeUndefined()
  })

  it('baixa o guia uma vez e passa a devolvê-lo na hora', async () => {
    const caminho = GUIAS[0].path
    expect(conteudoPronto(caminho)).toBeUndefined()
    const conteudo = await carregarGuia(caminho)
    expect(conteudo).toBe(CONTEUDOS[caminho])
    expect(conteudoPronto(caminho)).toBe(conteudo)
    expect(await carregarGuia(caminho)).toBe(conteudo)
  })
})
