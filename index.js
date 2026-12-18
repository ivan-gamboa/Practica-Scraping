const scrapeCoto = require('./spiders/cotoSpiderV2');
const parseCoto = require('./parsers/parserCoto.js')

const COTO_URLS = [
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
]
async function main() {
    const TodosLosProductos = [];
    for (const api of COTO_URLS) {
        const data = await scrapeCoto(api.url, api.seccion);
        const productos = await parseCoto(data)
        TodosLosProductos.push(...productos);
    }
    console.log('Total: ', TodosLosProductos.length, TodosLosProductos)
}
main();