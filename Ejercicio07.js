function tieneDuplicados(arr) {
    const setUnicos = new Set(arr);

    return arr.length !== setUnicos.size;
}

console.log(tieneDuplicados([1, 2, 3, 4, 5]));
console.log(tieneDuplicados([1, 2, 3, 4, 2])); 
console.log(tieneDuplicados(["a", "b", "c", "a"])); 