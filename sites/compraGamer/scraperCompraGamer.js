const fetchCompraGamer = require("./fetcherCompraGamer");
const parseCompraGamer = require("./parserCompraGamer");

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
function randomDelay(minMs = 800, maxMs = 2000) {
    return Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
}

async function scrapeCompraGamer(proxyManager, endpoints = []) {
    const TodosLosProductos = []
    for (let i = 0; i < endpoints.length; i++) {

        const endpoint = endpoints[i];

        try {
            const data = await fetchCompraGamer(endpoint.url, { proxyManager })
            const productos = parseCompraGamer(data);
            TodosLosProductos.push(...productos);
        } catch (error) {
            console.error(`Fallo en la extraccion`, error.message);
        }
        if (i < endpoints.length - 1) {
            //delay entre peticiones para evitar sobrecarga, el -1 evita que en la ultima vuelta haga un sleep innecesario
            await sleep(randomDelay(800, 2000));
        }
    }
    return TodosLosProductos;
}
module.exports = scrapeCompraGamer;