process.loadEnvFile('.env');
const scrapeCompraGamer = require('./sites/compraGamer/scraperCompraGamer.js');
const ProxyManager = require('./utils/proxyManager.js');
const guardarJson = require('./utils/guardarJson.js');
const { COMPRAGAMER_ENDPOINTS, COTO_ENDPOINTS } = require('./config/sources.js');
const scrapeCoto = require('./sites/coto/scraperCoto.js');


function cargarProxies() {
    return (process.env.PROXIES || '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);
}
async function main() {
    const proxiesList = cargarProxies();
    const proxyManager = new ProxyManager(proxiesList);
    //const productosCompraGamer = await scrapeCompraGamer(proxyManager, COMPRAGAMER_ENDPOINTS)
    const productosCoto = await scrapeCoto(proxyManager, COTO_ENDPOINTS)

    console.log('Total: ', productosCoto.length)

}
main();