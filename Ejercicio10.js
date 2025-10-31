function invertirMap(map) {
    const mapInvertido = new Map();

    map.forEach((valor, clave) => {
        mapInvertido.set(valor, clave);
    });

    return mapInvertido;
}

let capitales = new Map([
    ["Perú", "Lima"],
    ["Chile", "Santiago"],
    ["Argentina", "Buenos Aires"]
]);

console.log(invertirMap(capitales));