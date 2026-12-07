import { LinkDoTexto } from '@/components/Guia'
import { pedacosDe } from '@/lib/guias/texto'
import type { Rico } from '@/lib/guias/tipos'

/** Desenha um texto com `**negrito**` e `[link](/rota)` (ver lib/guias/texto.ts). */
export function TextoRico({ texto }: { texto: Rico }) {
  return (
    <>
      {pedacosDe(texto).map((p, i) => {
        // A posição é a identidade do pedaço: o texto é estático e nunca reordena.
        const chave = `${i}-${p.tipo}`
        if (p.tipo === 'forte')
          return (
            <strong key={chave} className="font-medium text-plat-50">
              {p.valor}
            </strong>
          )
        if (p.tipo === 'link')
          return (
            <LinkDoTexto key={chave} href={p.href}>
              {p.valor}
            </LinkDoTexto>
          )
        return <span key={chave}>{p.valor}</span>
      })}
    </>
  )
}
