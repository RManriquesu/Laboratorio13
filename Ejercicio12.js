function contarLetras(texto) {
    const textoLimpio = texto.toLowerCase().replace(/[^a-z]/g, '');

    const contador = {};

    for (const letra of textoLimpio) {
        contador[letra] = (contador[letra] || 0) + 1; 
    }
    return contador;
}

console.log(contarLetras("banana"));
console.log(contarLetras("Programacion Web"));