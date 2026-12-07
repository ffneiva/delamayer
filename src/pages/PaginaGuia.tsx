import { useEffect, useState } from 'react'
import { ChamadaFinal } from '@/components/Guia'
import { LeiaTambem } from '@/components/LeiaTambem'
import { Reveal, SplitHeading } from '@/components/Reveal'
import { TextoRico } from '@/components/TextoRico'
import type { FaqItem } from '@/lib/business'
import { carregarGuia, conteudoPronto } from '@/lib/guias/carregar'
import type { GuiaMeta } from '@/lib/guias/indice'
import type { Bloco, ConteudoGuia } from '@/lib/guias/tipos'
import { Faq } from '@/sections/Faq'

/**
 * A página de um guia.
 *
 * O desenho é editorial de propósito: uma coluna de texto, títulos e filetes,
 * sem cartão e sem rótulo acima do título. É uma página de leitura longa, e o
 * que ajuda a ler é a hierarquia do texto, não a moldura em volta dele.
 *
 * A ordem é a mesma em todos: a resposta direta logo abaixo do título (o
 * trecho que o Google recorta e que os assistentes de IA citam), o
 * aprofundamento, as perguntas, as fontes e o contato.
 */
export function PaginaGuia({
  guia,
  onNavigate,
}: {
  guia: GuiaMeta
  onNavigate: (path: string) => void
}) {
  const conteudo = useConteudo(guia.path)

  return (
    <main id="conteudo">
      <header className="relative pt-36 pb-12 md:pt-44 md:pb-14">
        <div className="container-x">
          <nav aria-label="Trilha de navegação" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-[0.8rem] text-plat-500">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('/')
                  }}
                  className="transition-colors hover:text-gold-300"
                >
                  Início
                </a>
              </li>
              <li aria-hidden>/</li>
              <li>
                <a
                  href="/guias"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('/guias')
                  }}
                  className="transition-colors hover:text-gold-300"
                >
                  Guias
                </a>
              </li>
              <li aria-hidden>/</li>
              <li className="text-gold-400">{guia.label}</li>
            </ol>
          </nav>

          <h1 className="max-w-[22ch] font-display text-[clamp(2.1rem,5.6vw,4.2rem)] leading-[1.04] font-semibold">
            <SplitHeading text={guia.h1[0]} className="text-plat-50" />{' '}
            <SplitHeading text={guia.h1[1]} className="text-plat-600" stagger={0.05} />
          </h1>

          {conteudo ? (
            <Reveal delay={0.12}>
              <p className="mt-7 max-w-2xl text-[1.04rem] leading-relaxed text-plat-400">
                <TextoRico texto={conteudo.intro} />
              </p>
            </Reveal>
          ) : null}
        </div>
      </header>

      {conteudo ? (
        <Corpo guia={guia} conteudo={conteudo} />
      ) : (
        <div aria-hidden className="container-x pb-32">
          <div className="skeleton h-40 max-w-3xl rounded-lg" />
        </div>
      )}
    </main>
  )
}

/**
 * O conteúdo da rota, já pronto (hidratação e pré-render) ou buscado agora
 * (navegação dentro do site, quando o chunk do guia ainda não veio).
 */
function useConteudo(caminho: string): ConteudoGuia | undefined {
  const [conteudo, setConteudo] = useState(() => conteudoPronto(caminho))

  useEffect(() => {
    let vivo = true
    setConteudo(conteudoPronto(caminho))
    carregarGuia(caminho)
      .then((c) => {
        if (vivo) setConteudo(c)
      })
      .catch((erro) => console.error('guia não carregou', erro))
    return () => {
      vivo = false
    }
  }, [caminho])

  return conteudo
}

function Corpo({ guia, conteudo }: { guia: GuiaMeta; conteudo: ConteudoGuia }) {
  const perguntas: FaqItem[] = conteudo.perguntas.map((p, i) => ({
    id: `${guia.path.slice(1)}-${i + 1}`,
    tema: 'geral',
    q: p.q,
    a: p.a,
  }))

  return (
    <>
      <section className="pb-6">
        <div className="container-x">
          <div className="max-w-3xl border-l-2 border-gold-600 py-1 pl-6 md:pl-8">
            <h2 className="font-display text-xl leading-snug text-gold-200 md:text-2xl">
              {guia.pergunta}
            </h2>
            <div className="mt-4 space-y-4 text-[1.04rem] leading-relaxed text-plat-200">
              {conteudo.resposta.map((paragrafo) => (
                <p key={paragrafo.slice(0, 48)}>
                  <TextoRico texto={paragrafo} />
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {conteudo.secoes.map((secao) => (
        <section key={secao.titulo} className="pt-16 md:pt-20">
          <div className="container-x">
            <div className="max-w-3xl">
              <h2 className="font-display text-[clamp(1.6rem,3.4vw,2.3rem)] leading-tight text-plat-50">
                {secao.titulo}
              </h2>
              <div className="mt-6 space-y-5 text-[1rem] leading-relaxed text-plat-300">
                {secao.blocos.map((bloco) => (
                  // O próprio texto identifica o bloco: dois blocos iguais na mesma seção não existem.
                  <BlocoDoGuia key={JSON.stringify(bloco).slice(0, 96)} bloco={bloco} />
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      <Faq itens={perguntas} etiqueta={null} titulo="Perguntas" complemento="sobre o assunto." />

      <section className="pb-16 md:pb-20">
        <div className="container-x">
          <div className="max-w-3xl border-t border-edge pt-8">
            <h2 className="font-display text-lg text-plat-100">Fontes</h2>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-plat-400">
              {conteudo.fontes.map((fonte) => (
                <li key={fonte.url}>
                  <a
                    href={fonte.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-plat-700 underline-offset-4 transition-colors hover:text-gold-200"
                  >
                    {fonte.nome}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <LeiaTambem caminhos={guia.relacionadas} />

      <ChamadaFinal
        titulo={conteudo.chamada.titulo}
        texto={conteudo.chamada.texto}
        mensagem={conteudo.chamada.mensagem}
        origem={guia.path.slice(1)}
        rotulo={conteudo.chamada.rotulo}
      />
    </>
  )
}

function BlocoDoGuia({ bloco }: { bloco: Bloco }) {
  if ('p' in bloco)
    return (
      <p>
        <TextoRico texto={bloco.p} />
      </p>
    )

  if ('lista' in bloco)
    return (
      <ul className="space-y-3 pl-5 marker:text-gold-600 [list-style:disc]">
        {bloco.lista.map((item) => (
          <li key={item.slice(0, 48)} className="pl-1">
            <TextoRico texto={item} />
          </li>
        ))}
      </ul>
    )

  if ('passos' in bloco)
    return (
      <ol className="space-y-5 pl-6 marker:font-display marker:text-gold-500 [list-style:decimal]">
        {bloco.passos.map((passo) => (
          <li key={passo.titulo} className="pl-2">
            <p className="font-display text-[1.06rem] text-plat-50">{passo.titulo}</p>
            <p className="mt-1.5">
              <TextoRico texto={passo.texto} />
            </p>
          </li>
        ))}
      </ol>
    )

  if ('tabela' in bloco)
    return (
      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] border-collapse text-left text-[0.92rem]">
          <caption className="pb-3 text-left text-sm text-plat-500">{bloco.tabela.legenda}</caption>
          <thead>
            <tr className="border-b border-gold-800">
              {bloco.tabela.colunas.map((coluna) => (
                <th
                  key={coluna}
                  scope="col"
                  className="py-3 pr-4 font-display font-normal text-plat-50"
                >
                  {coluna}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bloco.tabela.linhas.map((linha) => (
              <tr key={linha[0]} className="border-b border-edge align-top">
                {linha.map((celula, i) =>
                  i === 0 ? (
                    <th key={celula} scope="row" className="py-3 pr-4 font-normal text-plat-200">
                      {celula}
                    </th>
                  ) : (
                    <td key={bloco.tabela.colunas[i]} className="py-3 pr-4 text-plat-400">
                      {celula}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )

  return (
    <p className="border-l border-gold-700 pl-5 text-plat-200">
      <TextoRico texto={bloco.nota} />
    </p>
  )
}
