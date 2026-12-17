const scrapeCoto = require('./spiders/cotoSpiderV2');
const parseCoto = require('./parsers/parserCoto.js')

const CotoAPI = 'https://api.coto.com.ar/api/v1/ms-digital-sitio-bff-web/api/v1/products/recommendations/dias-magicos-electro?section=Products&key=key_r6xzz4IAoTWcipni&pre_filter_expression={"name":"store_availability","value":"200"}&c=cio-fe-web-coto-4.8.0&i=4d60a57b-8b44-413d-827f-1bc9948ffb3f&s=6&origin_referrer=/&us=200&us=200'

async function main() {
    const datosCoto = await scrapeCoto(CotoAPI);
    console.log(await parseCoto(datosCoto));
}
main();