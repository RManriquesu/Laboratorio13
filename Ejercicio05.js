function reordenarPalabras(oracion) {
    const palabras = oracion.split(" ");
    const mayusculas = palabras.map(palabra => palabra.toUpperCase());
    const ordenadas = mayusculas.sort();

    return ordenadas;
}

console.log(reordenarPalabras("sol luna estrella planeta"));
console.log(reordenarPalabras("gato perro raton"));