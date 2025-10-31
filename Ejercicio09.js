function contarPalabras(texto) {
    const palabras = texto.toLowerCase().split(/\s+/).filter(palabra => palabra.length > 0);
    
    const contador = new Map();

    palabras.forEach(palabra => {
        const count = contador.get(palabra) || 0; 
        contador.set(palabra, count + 1);
    });

    return contador;
}

console.log(contarPalabras("sol luna sol sol estrella luna"));
console.log(contarPalabras("Hola Mundo, hola. mundo."));