const fs = require('node:fs/promises');
const path = require('node:path');
const parseCompraGamer = require('../parsers/parserCompraGamer.js')


async function testCompraGamer() {
    try {
        const filePath = path.join(__dirname, '..', 'data', 'Productos.json')
        const text = await fs.readFile(filePath, 'utf8');
        const data = await JSON.parse(text);
        const array = parseCompraGamer(data)
        console.log("Cantidad de productos: ", array.length, array);
    }
    catch (error) {
        console.error('Error en la ejecucion del test: ', error.message);
    }
}

testCompraGamer();