const fetchConProxy = require('../../utils/http.js')

async function fetchCompraGamer(url, config = {}) {
    return await fetchConProxy(url, {
        ...config,
        headers: {
            Accept: 'application/json, text/plain',
            ...(config.headers || {}),
        }
    })
}
module.exports = fetchCompraGamer;
