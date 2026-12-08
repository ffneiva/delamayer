import type { Rico } from './tipos.ts'

/**
 * As duas marcações do texto dos guias, em pedaços prontos para desenhar.
 *
 * Função pura e separada do componente para ser testada sem DOM: um link mal
 * fechado não pode virar um colchete solto na página nem um link para lugar
 * nenhum.
 */
export type Pedaco =
  | { tipo: 'texto'; valor: string }
  | { tipo: 'forte'; valor: string }
  | { tipo: 'link'; valor: string; href: string }

const MARCAS = /\*\*([^*]+)\*\*|\[([^\]]+)\]\((\/[^)\s]*)\)/g

export function pedacosDe(rico: Rico): Pedaco[] {
  const pedacos: Pedaco[] = []
  let ultimo = 0
  for (const achado of rico.matchAll(MARCAS)) {
    const inicio = achado.index ?? 0
    if (inicio > ultimo) pedacos.push({ tipo: 'texto', valor: rico.slice(ultimo, inicio) })
    if (achado[1] !== undefined) pedacos.push({ tipo: 'forte', valor: achado[1] })
    else pedacos.push({ tipo: 'link', valor: achado[2], href: achado[3] })
    ultimo = inicio + achado[0].length
  }
  if (ultimo < rico.length) pedacos.push({ tipo: 'texto', valor: rico.slice(ultimo) })
  return pedacos
}

/** O texto sem marcação, para o JSON-LD e o llms.txt. */
export function textoPuro(rico: Rico): string {
  return pedacosDe(rico)
    .map((p) => p.valor)
    .join('')
}

/** Os destinos de link de um texto, para conferir que toda rota citada existe. */
export function linksDe(rico: Rico): string[] {
  return pedacosDe(rico).flatMap((p) => (p.tipo === 'link' ? [p.href] : []))
}
