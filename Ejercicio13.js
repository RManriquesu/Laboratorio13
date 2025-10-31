const tiendaA = { laptop: 3500.5, mouse: 100.35, teclado: 250.9 };
const tiendaB = { mouse: 95.2, monitor: 720.457, teclado: 260.1 };

function combinarCatalogos(tiendaA, tiendaB) {
    const catalogoCombinado = {};

    const productosA = Object.keys(tiendaA);
    const productosB = Object.keys(tiendaB);
    const todosLosProductos = new Set([...productosA, ...productosB]); 

    for (const producto of todosLosProductos) {
        const precioA = tiendaA[producto];
        const precioB = tiendaB[producto];
        let precioFinal;

        if (precioA !== undefined && precioB !== undefined) {
            precioFinal = Math.min(precioA, precioB);
        } else if (precioA !== undefined) {
            precioFinal = precioA;
        } else {
            precioFinal = precioB;
        }

        catalogoCombinado[producto] = parseFloat(precioFinal.toFixed(2));
    }

    return catalogoCombinado;
}

console.log(combinarCatalogos(tiendaA, tiendaB));
