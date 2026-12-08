import { expect, test } from '@playwright/test'
import { GUIAS } from '../../src/lib/guias/indice'

/**
 * Os guias, contra o build de produção.
 *
 * O que só aqui dá para conferir: que o HTML de cada guia chega com o texto
 * inteiro (o chunk do guia é carregado sob demanda, e o pré-render precisa ter
 * esperado por ele), que a hidratação não reclama de divergência no console e
 * que a navegação dentro do site busca o guia quando ele ainda não veio.
 */

test.describe('cada guia', () => {
  test('responde 200, com o próprio título, texto no HTML e sem erro no console', async ({
    page,
    request,
  }) => {
    test.setTimeout(180_000)
    const erros: string[] = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') erros.push(`${page.url()}: ${msg.text()}`)
    })
    page.on('pageerror', (erro) => erros.push(`${page.url()}: ${erro.message}`))

    for (const guia of [{ path: '/guias', title: 'Guias de crédito', pergunta: '' }, ...GUIAS]) {
      // O HTML cru, antes de qualquer JavaScript: é o que o robô e a IA leem.
      const cru = await request.get(`${guia.path}/`)
      expect(cru.status(), guia.path).toBe(200)
      const html = await cru.text()
      if (guia.pergunta) expect(html, guia.path).toContain(guia.pergunta)

      await page.goto(`${guia.path}/`)
      await expect(page, guia.path).toHaveTitle(new RegExp(guia.title.slice(0, 16)))
      await expect(page.locator('h1')).toHaveCount(1)
      await expect(page.locator('h1')).toBeVisible()
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `https://delamayer.com.br${guia.path}`,
      )

      const dados = JSON.parse(
        (await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}',
      )
      const tipos = dados['@graph'].map((no: { '@type': string }) => no['@type'])
      expect(tipos, guia.path).toContain('BreadcrumbList')
      if (guia.pergunta) {
        expect(tipos, guia.path).toContain('Article')
        expect(tipos, guia.path).toContain('FAQPage')
      } else {
        expect(tipos).toContain('CollectionPage')
      }

      const whatsapp = await page
        .locator('main a[href*="wa.me"]')
        .evaluateAll((els) => els.map((el) => el.getAttribute('href') ?? ''))
      expect(whatsapp.length, guia.path).toBeGreaterThan(0)
      for (const href of whatsapp) expect(href).toContain('wa.me/5562995006161')
    }

    expect(erros, erros.join('\n')).toEqual([])
  })
})

test.describe('navegação até um guia', () => {
  test('de /guias para um guia, o texto chega sem recarregar a página', async ({ page }) => {
    const guia = GUIAS[0]
    await page.goto('/guias/')
    await page.locator(`main a[href="${guia.path}"]`).first().click()

    await expect(page).toHaveURL(new RegExp(`${guia.path}$`))
    await expect(page).toHaveTitle(new RegExp(guia.title.slice(0, 16)))
    await expect(page.getByRole('heading', { name: guia.pergunta })).toBeVisible()
  })

  test('as páginas antigas apontam para os guias', async ({ page }) => {
    await page.goto('/limpar-nome/')
    await expect(page.locator('main a[href="/limpa-nome-judicial"]').first()).toBeAttached()
  })
})
