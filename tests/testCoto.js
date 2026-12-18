const fs = require('node:fs/promises');
const path = require('node:path');
const parseCoto = require('../parsers/parserCoto.js')


async function testCoto() {
    try {
        const filePath = path.join(__dirname, '..', 'data', 'electro-bestsellers.json')
        const text = await fs.readFile(filePath, 'utf8');
        const data = await JSON.parse(text);
        const array = await parseCoto(data)
        console.log("Cantidad de productos: ", array.length, array);
    }
    catch (error) {
        console.error('Error en la ejecucion del test: ', error.message);
    }
}

testCoto();