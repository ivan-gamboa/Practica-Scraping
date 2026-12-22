const { ProxyAgent, fetch } = require('undici')
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchConProxy(url, { proxyManager, maxReintentos = 3, timeoutMs = 5000, headers = {} } = {}) {
    let ultimoError;

    for (let intento = 1; intento <= maxReintentos; intento++) {

        const proxy = proxyManager?.getSiguiente();
        const agent = proxy ? new ProxyAgent(proxy) : undefined;

        try {
            const response = await fetch(url, {
                dispatcher: agent,
                signal: AbortSignal.timeout(timeoutMs),
                headers: headers
            })
            if (response.status === 429 || response.status === 403 || response.status >= 500) {
                throw new Error(`HTTP ${response.status} (proxy: ${proxy || 'sin proxy'})`)
            }
            if (!response.ok) {
                throw new Error(`Error inesperado: ${response.status}`)
            }

            return await response.json();

        } catch (error) {
            ultimoError = error;
            if (intento < maxReintentos) {
                await sleep(500 * intento);
            }
        }
        finally {
            if (agent) {
                await agent.close().catch(() => { });
            }
        }
    }
    throw ultimoError;
}
module.exports = fetchConProxy;
