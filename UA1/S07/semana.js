// Guardar los días y sus talleres en una matriz.
const semana = [
    ["Martes", "Cocina inicial", "Tartas"],
    ["Miércoles", "Masa madre"],
    ["Jueves", "Cocina intermedia"],
    ["Viernes", "Pan de campo"],
    ["Sábado", "Bollería", "Decoración"]
];

// Recorrer cada día.
for (const dia of semana) {

    // Calcular la cantidad de talleres.
    const cantidad = dia.length - 1;

    // Obtener los nombres de los talleres.
    const nombres = dia.slice(1).join(", ");

    // Mostrar los resultados.
    console.log(`${dia[0]} (${cantidad}): ${nombres}`);
}