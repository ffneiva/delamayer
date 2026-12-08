import { routeFor } from '@/lib/routes'

/**
 * "Continue lendo": links para as páginas que seguem o assunto.
 *
 * Está nos guias e nas páginas-guia antigas, nos dois sentidos, porque é por
 * esses links que o robô descobre e entende a relação entre as páginas; um
 * guia que só é alcançado pelo índice parece, para o buscador, uma página
 * solta.
 */
export function LeiaTambem({
  caminhos,
  titulo = 'Continue lendo',
}: {
  caminhos: string[]
  titulo?: string
}) {
  const rotas = caminhos.map(routeFor).filter((r) => r.path !== '/404')
  if (!rotas.length) return null

  return (
    <section className="pb-20 md:pb-24">
      <div className="container-x">
        <div className="max-w-3xl">
          <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] leading-tight text-plat-50">
            {titulo}
          </h2>
          <ul className="mt-6 divide-y divide-edge border-y border-edge">
            {rotas.map((rota) => (
              <li key={rota.path}>
                <a href={rota.path} className="group block py-5">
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
      </div>
    </section>
  )
}
