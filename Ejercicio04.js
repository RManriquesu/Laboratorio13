function filtrarYTransformar(arr) {
    const noNegativos = arr.filter(numero => numero >= 0);
    const cuadrados = noNegativos.map(numero => numero ** 2);

    return cuadrados.reduce((acumulador, valorActual) => acumulador + valorActual, 0);
}

console.log(filtrarYTransformar([2, 3, 4, -1, 5])); 
console.log(filtrarYTransformar([-5, 1, 10, -2])); 