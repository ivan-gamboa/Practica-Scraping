process.loadEnvFile('.env');
const scrapeCoto = require('./spiders/cotoSpiderV2');
const parseCoto = require('./parsers/parserCoto.js');
const scrapeCompraGamer = require('./spiders/compraGamerSpider.js');
const parseCompraGamer = require('./parsers/parserCompraGamer.js');
const ProxyManager = require('./utils/proxyManager.js');
const guardarJson = require('./utils/guardarJson.js');

const COTO_ENDPOINTS = [
    {
        seccion: 'electro-bestsellers',
        url: 'https://api.coto.com.ar/api/v1/ms-digital-sitio-bff-web/api/v1/products/recommendations/dias-magicos-electro?section=Products&key=key_r6xzz4IAoTWcipni&pre_filter_expression={"name":"store_availability","value":"200"}&c=cio-fe-web-coto-4.8.0&i=4d60a57b-8b44-413d-827f-1bc9948ffb3f&s=6&origin_referrer=/&us=200&us=200'
    }, {
        seccion: 'picadas',
        url: 'https://api.coto.com.ar/api/v1/ms-digital-sitio-bff-web/api/v1/products/recommendations/picadas-home-131126?section=Products&key=key_r6xzz4IAoTWcipni&pre_filter_expression=%7B%22name%22:%22store_availability%22,%22value%22:%22200%22%7D&c=cio-fe-web-coto-4.8.0&i=4d60a57b-8b44-413d-827f-1bc9948ffb3f&s=7&origin_referrer=/&us=200&us=200'
    }, {
        seccion: 'pescaderia',
        url: 'https://api.coto.com.ar/api/v1/ms-digital-sitio-bff-web/api/v1/products/recommendations/carrusel-de-pescaderia-home?section=Products&key=key_r6xzz4IAoTWcipni&pre_filter_expression=%7B%22name%22:%22store_availability%22,%22value%22:%22200%22%7D&c=cio-fe-web-coto-4.8.0&i=4d60a57b-8b44-413d-827f-1bc9948ffb3f&s=7&origin_referrer=/&us=200&us=200'
    }, {
        seccion: 'home-bestsellers',
        url: 'https://api.coto.com.ar/api/v1/ms-digital-sitio-bff-web/api/v1/products/recommendations/mas-vendidos-home-semestre-1?key=key_r6xzz4IAoTWcipni&pre_filter_expression=%7B%22name%22:%22store_availability%22,%22value%22:%22200%22%7D&c=cio-fe-web-coto-4.8.0&i=4d60a57b-8b44-413d-827f-1bc9948ffb3f&s=7&origin_referrer=/&us=200&us=200'
    }
];
const COMPRAGAMER_ENDPOINTS = [
    {
        seccion: 'productos',
        url: 'https://static.compragamer.com/productos'
    }, {
        seccion: 'subcategorias',
        url: 'https://static.compragamer.com/categorias_sub'
    }, {
        seccion: 'caracteristicas-productos',
        url: 'https://static.compragamer.com/productos_caracteristicas'
    }
];


const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
function randomDelay(minMs = 800, maxMs = 2000) {
    return Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
}

function cargarProxies() {
    return (process.env.PROXIES || '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);
}
async function main() {
    const proxiesList = cargarProxies();
    const proxyManager = new ProxyManager(proxiesList);
    const TodosLosProductos = [];

    /*for (const endpoint of COTO_ENDPOINTS) {
        try {
            const data = await scrapeCoto(endpoint.url, { proxyManager });
            const productos = await parseCoto(data)
            TodosLosProductos.push(...productos);
        } catch (error) {
            console.error(`Fallo en extraer ${api.seccion}`, error.message);
        }
    }*/

    for (let i = 0; i < COMPRAGAMER_ENDPOINTS.length; i++) {

        const endpoint = COMPRAGAMER_ENDPOINTS[i];

        try {
            const data = await scrapeCompraGamer(endpoint.url, { proxyManager })
            const productos = parseCompraGamer(data);
            TodosLosProductos.push(...productos);
        } catch (error) {
            console.error(`Fallo en la extraccion`, error.message);
        }
        if (i < COTO_ENDPOINTS.length - 1) {
            await sleep(randomDelay(800, 2000));
        }
    }

    console.log('Total: ', TodosLosProductos.length)

}
main();