import { ChamadaFinal } from '@/components/Guia'
import { PageHero } from '@/components/PageHero'
import { BUSINESS } from '@/lib/business'
import { GUIAS, GUIAS_ANTERIORES, TEMAS } from '@/lib/guias/indice'
import { routeFor } from '@/lib/routes'

/**
 * /guias: o índice de tudo o que o site explica.
 *
 * É a porta dos guias, que ficam fora do menu (ver `grupo` em routes.ts), e
 * agrupa por assunto as páginas novas junto com as páginas-guia que já
 * existiam: para quem lê, não importa qual veio antes.
 */
export function Guias({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <main id="conteudo">
      <PageHero
        etiqueta="Guias"
        titulo="Guias de crédito,"
        complemento="com resposta direta."
        onNavigate={onNavigate}
      >
        <p>
          O que as pessoas perguntam antes de resolver o nome, o score ou um financiamento,
          respondido de uma vez, com a lei ou a fonte oficial ao lado. Cada guia começa pela
          resposta curta e explica também os caminhos que não passam pela {BUSINESS.shortName}.
        </p>
      </PageHero>

      {TEMAS.map((tema) => {
        const caminhos = [
          ...GUIAS_ANTERIORES.filter((g) => g.tema === tema.id).map((g) => g.path),
          ...GUIAS.filter((g) => g.tema === tema.id).map((g) => g.path),
        ]
        return (
          <section key={tema.id} className="pb-16 md:pb-20">
            <div className="container-x grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
              <div>
                <h2 className="font-display text-[clamp(1.6rem,3.4vw,2.3rem)] leading-tight text-plat-50">
                  {tema.titulo}
                </h2>
                <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-plat-400">
                  {tema.texto}
                </p>
              </div>
              <ul className="divide-y divide-edge border-y border-edge">
                {caminhos.map(routeFor).map((rota) => (
                  <li key={rota.path}>
                    <a
                      href={rota.path}
                      onClick={(e) => {
                        e.preventDefault()
                        onNavigate(rota.path)
                      }}
                      className="group block py-5"
                    >
                      <span className="font-display text-lg leading-snug text-gold-200 transition-colors group-hover:text-gold-100">
                        {rota.title.split(' · ')[0]}
                      </span>
                      <span className="mt-1.5 block text-sm leading-relaxed text-plat-400">
                        {rota.description}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )
      })}

      <ChamadaFinal
        titulo="A sua pergunta não está aqui?"
        texto="Mande pelo WhatsApp. Se a resposta depender do que está no seu CPF ou CNPJ, a consulta detalhada mostra, e a conversa explica o que ela significa."
        mensagem={`Olá! Li os guias no site da ${BUSINESS.shortName} e tenho uma dúvida sobre o meu caso.`}
        origem="guias"
        rotulo="Perguntar no WhatsApp"
      />
    </main>
  )
}
