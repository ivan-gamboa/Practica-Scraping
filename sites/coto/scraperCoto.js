const fetchCoto = require("./fetcherCoto");
const parserCoto = require("./parserCoto");

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
function randomDelay(minMs = 800, maxMs = 2000) {
    return Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
}

async function scrapeCoto(proxyManager, endpoints = []) {
    const TodosLosProductos = []
    for (let i = 0; i < endpoints.length; i++) {

        const endpoint = endpoints[i];

        try {
            const data = await fetchCoto(endpoint.url, { proxyManager })
            const productos = parserCoto(data);
            TodosLosProductos.push(...productos);
        }
        catch (error) {
            console.error(`Fallo en la extraccion`, error.message);
        }
        if (i < endpoints.length - 1) {
            await sleep(randomDelay(800, 2000));
        }
    }
    return TodosLosProductos;
}
module.exports = scrapeCoto