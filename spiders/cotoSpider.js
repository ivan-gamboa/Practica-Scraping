const { firefox } = require('playwright')

module.exports = scrapeCoto;

async function scrapeCoto() {
    let browser;
    let titulo;

    try {
        browser = await firefox.launch({ headless: true })
        const context = await browser.newContext();
        const page = await context.newPage();

        await page.goto('https://www.coto.com.ar/');
        titulo = await page.title();
    }
    catch (error) {
        console.error(["CotoSpider fallo en la estraccion"])
    }
    finally {
        if (browser) {
            await browser.close();
        }
    }
    return titulo;
}