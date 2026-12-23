const fetchConProxy = require('../../utils/http.js')

async function fetchCoto(url, config = {}) {
    return await fetchConProxy(url, {
        ...config,
        headers: {
            Accept: 'application/json',
            ...(config.headers || {})
        }
    })
}

module.exports = fetchCoto;