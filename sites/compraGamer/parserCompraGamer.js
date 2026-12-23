const SUBCATEGORIA_PLACADEVIDEO = new Set([6, 62, 116]);


function parseCompraGamer(jsonData) {
    const productosFiltrados = [];

    for (const producto of jsonData) {
        if (!producto || typeof producto != 'object') continue;

        const idSubcategoria = Number(producto.id_subcategoria);
        if (!SUBCATEGORIA_PLACADEVIDEO.has(idSubcategoria)) continue;

        productosFiltrados.push({
            id_producto: producto.id_producto,
            nombre: producto.nombre,
            precio: producto.precioEspecial,
            precio_Lista: producto.precioLista,
            stock: producto.stock,
            es_outlet: producto.es_outlet ? 'si' : 'no',
            garantia_tienda: producto.garantia,
            garantia_oficial: producto.garantia_oficial,
            sku: producto.codigo_principal ?? '',
        })
    }
    return productosFiltrados;
}
module.exports = parseCompraGamer;