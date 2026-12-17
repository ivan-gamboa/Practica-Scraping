module.exports = parseCoto;

async function parseCoto(apiData) {
    const resultados = apiData?.response?.results ?? [];

    return resultados.map((item) => {
        const producto = item?.data ?? {};

        return {
            id: producto.id ?? producto.sku_id ?? '',
            nombre: item?.value ?? '',
            marca: producto.product_brand ?? '',
            url: producto.url ?? '',
            precioLista: producto.product_list_price ?? ''
        };
    });
}