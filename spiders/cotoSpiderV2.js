module.exports = fetchCoto;

const { ProxyAgent, fetch } = require('undici');
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchCoto(url, { proxyManager, maxReintentos = 3, timeoutmMs = 5000 } = {}) {
    let ultimoError;

    for (let intento = 1; intento <= maxReintentos; intento++) {

        const proxy = proxyManager.getSiguiente();
        const agent = proxy ? new ProxyAgent(proxy) : undefined;

        try {
            const response = await fetch(url, {
                dispatcher: agent,
                signal: AbortSignal.timeout(timeoutmMs),
                headers: {
                    'Accept': 'application/json',
                    'User-Agent': 'Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:154.0) Gecko/20100101 Firefox/154.0'
                }
            });

            if (response.status === 429 || response.status === 403 || response.status >= 500) {
                throw new Error(`HTTP ${response.status} (proxy: ${proxy || 'sin proxy'})`)
            }

            if (!response.ok) {
                throw new Error(`Error inesperado: HTTP ${response.status}`);
            }
            return await response.json();
        }
        catch (error) {
            ultimoError = error;
            if (intento < maxReintentos) {
                await sleep(500 * intento); //sube la espera cuanto mas reintentos haya en el mismo endpoint
            }
        }
        finally {
            if (agent) {
                await agent.close().catch(() => { });
                //cierra el ProxyAgent
            }
        }
    }
    throw ultimoError;
}