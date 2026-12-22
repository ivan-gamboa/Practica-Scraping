const fs = require('node:fs/promises');
const path = require('node:path');

async function guardarJson(data, nombre) {
    const filePath = path.join(__dirname, '..', 'data', `${nombre}.json`);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

module.exports = guardarJson;