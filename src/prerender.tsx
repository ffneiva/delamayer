import { renderToString } from 'react-dom/server'
import App from './App'
import { carregarGuia } from './lib/guias/carregar'
import { routeFor } from './lib/routes'

export { NAO_ENCONTRADA, ROUTES } from './lib/routes'

/**
 * Renderiza a aplicação inteira para a rota atual de `window.location`.
 *
 * Só o build usa isto (scripts/prerender.mjs). O resultado vai dentro do
 * `#root` de cada HTML estático, para robôs que não executam JavaScript lerem
 * o conteúdo real. No navegador, main.tsx hidrata esse mesmo markup.
 */
export async function renderizar(): Promise<string> {
  // O texto dos guias é carregado sob demanda; o build espera por ele antes de
  // renderizar, para o HTML sair com o guia inteiro (ver lib/guias/carregar.ts).
  await carregarGuia(routeFor(window.location.pathname).path)
  return renderToString(<App />)
}
