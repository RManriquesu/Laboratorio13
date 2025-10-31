const preciosProductos = new Map([
    ["leche", 3.50],
    ["pan", 1.80],
    ["huevos", 5.00],
    ["manzanas", 4.20]
]);

const listaCompras = [
    { producto: "leche", cantidad: 2 },
    { producto: "pan", cantidad: 1 },
    { producto: "huevos", cantidad: 1 },
    { producto: "naranjas", cantidad: 3 }
];

function calcularPrecioTotal(lista, preciosMap) {
    let total = 0;

    lista.forEach(item => {
        const precioUnitario = preciosMap.get(item.producto); 

        if (precioUnitario !== undefined) {
            total += precioUnitario * item.cantidad;
        } else {
            console.log(`Advertencia: Producto '${item.producto}' no encontrado en el catálogo de precios.`);
        }
    });

    return total.toFixed(2); 
}

const precioTotal = calcularPrecioTotal(listaCompras, preciosProductos);
console.log(`El precio total de la lista de compras es: S/${precioTotal}`);
