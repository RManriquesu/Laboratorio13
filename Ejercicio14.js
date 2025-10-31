const listaEmpleados = [
    { id: 1, nombre: "Juan", area: "Ventas", salario: 2400 },
    { id: 2, nombre: "Luis", area: "TI", salario: 4000 },
    { id: 3, nombre: "Marta", area: "Ventas", salario: 2600 },
    { id: 4, nombre: "Ana", area: "Recursos Humanos", salario: 3000 }
];
function gestionarEmpleados(empleados) {
    const datosArea = new Map();

    empleados.forEach(empleado => {
        const area = empleado.area;
        const salario = empleado.salario;
        const nombre = empleado.nombre;

        if (!datosArea.has(area)) {
            datosArea.set(area, {
                nombres: [],
                sumaSalarios: 0,
                conteo: 0
            });
        }
        const areaData = datosArea.get(area);
        areaData.nombres.push(nombre);
        areaData.sumaSalarios += salario;
        areaData.conteo += 1;
    });
    const resultadoFinal = {};

    datosArea.forEach((data, area) => {
        const promedio = data.sumaSalarios / data.conteo;
        resultadoFinal[area] = {
            empleados: data.nombres,
            promedio: parseFloat(promedio.toFixed(2)) 
        };
    });
    return resultadoFinal;
}
console.log(gestionarEmpleados(listaEmpleados));
