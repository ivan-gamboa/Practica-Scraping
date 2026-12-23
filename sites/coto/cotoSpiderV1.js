const { firefox } = require('playwright')

module.exports = scrapeCoto;

async function verify(locator) {
    if ((await locator.count()) === 0) return null;
    const text = await locator.first().textContent();
    return text ? text.trim() : null;
}

async function scrapeCoto() {

    let browser;
    let productos = [];

    try {
        browser = await firefox.launch({ headless: false })
        const context = await browser.newContext();
        const page = await context.newPage();

        await page.goto('https://www.coto.com.ar/', { waitUntil: 'domcontentloaded' });
        const cards = page.locator('[class="mini-product-card"]');
        await cards.first().waitFor({ state: 'visible' });

        const count = await cards.count();

        for (let i = 0; i < count; i++) {
            const card = cards.nth(i);

            const nombre = await verify(card.locator('.mini-product-card__name'));
            const id = await card.getAttribute('data-cnstrc-item-id');
            const precioNormal = await verify(card.locator('.mini-product-card__regular-price'));
            const precioOferta = await verify(card.locator('.mini-product-card__price'));
            const ofertaBadge = await verify(card.locator('.mini-product-card__badge--oferta'));

            productos.push({
                nombre,
                id,
                precioNormal,
                precioOferta,
                ofertaBadge
            });
        }

    }
    catch (error) {
        console.error('CotoSpider falló en la extraccion: ', error.message);
    }
    finally {
        if (browser) {
            await browser.close();
        }
    }
    return productos;
}