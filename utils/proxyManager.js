class ProxyManager {
    constructor(proxyList = []) {
        this.proxies = proxyList;
        this.index = 0;
    }

    hayProxies() {
        return this.proxies.length > 0;
    }

    getSiguiente() {
        // si no hay proxies devuelve null. Si las hay, recorre la lista y va recorriendo 
        // una por una en bucle (cuando llega a la ultima posicion del array de proxies, 
        // la division devuelve 0 y arranca devuelta)
        if (!this.hayProxies()) return null;
        const proxy = this.proxies[this.index % this.proxies.length];
        this.index += 1;
        return proxy
    }
}
module.exports = ProxyManager;
