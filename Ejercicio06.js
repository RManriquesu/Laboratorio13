const nombresConRepetidos = ["Ana", "Pedro", "Luis", "Ana", "Marta", "Pedro", "Ana"];
const nombresUnicos = new Set(nombresConRepetidos);

console.log(nombresUnicos); 
console.log(Array.from(nombresUnicos));