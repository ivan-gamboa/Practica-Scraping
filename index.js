const scrapeCoto = require('./spiders/cotoSpider');

async function main() {
    const datos = await scrapeCoto();
    console.log(datos);
}

main();