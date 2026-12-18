module.exports = fetchCoto;

const fs = require('node:fs/promises');
const path = require('node:path');

async function saveJson(filePath, data) {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    const content = JSON.stringify(data, null, 2);
    await fs.writeFile(filePath, content, 'utf8');
}

async function fetchCoto(url, seccion) {
    const name = seccion;
    try {
        const response = await fetch(url, {
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'Mozilla/5.0'
            }
        });

        if (!response.ok) {
            throw new Error(response.status);
        }
        const data = await response.json();

        // Lo guardo para tener un modelo en donde probar cosas sin llamar a la API 500 veces, 
        // aparte dsp puedo verificar los datos q me trae el parser
        await saveJson(path.join(__dirname, '..', 'data', `${name}.json`), data);

        return data;
    }
    catch (error) {
        console.error('Fallo en la extraccion: error', error.message);
    }
}