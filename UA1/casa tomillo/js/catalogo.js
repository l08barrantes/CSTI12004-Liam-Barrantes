// Guardar los siete talleres en un vector de objetos.
const talleres = [
    { nombre: "Cocina de la casa · Inicial", precio: 68000 },
    { nombre: "Cocina de la casa · Intermedio", precio: 72000 },
    { nombre: "Panadería · Masa madre", precio: 95000 },
    { nombre: "Panadería · Pan de campo", precio: 70000 },
    { nombre: "Panadería · Bollería", precio: 88000 },
    { nombre: "Repostería · Tartas", precio: 82000 },
    { nombre: "Repostería · Decoración", precio: 58000 }
];

// Crear las variables para los cálculos.
let suma = 0;
let caros = 0;
let masCaro = talleres[0];

// Recorrer los talleres.
for (const t of talleres) {
    console.log(`${t.nombre}: ₡${t.precio.toLocaleString("es-CR")}`);

    suma += t.precio;

    if (t.precio > 80000) {
        caros++;
    }

    if (t.precio > masCaro.precio) {
        masCaro = t;
    }
}

// Mostrar los resultados.
console.log(`Talleres: ${talleres.length}`);
console.log(`Promedio: ₡${Math.round(suma / talleres.length).toLocaleString("es-CR")}`);
console.log(`Más de ₡80 000: ${caros}`);
console.log(`El más caro: ${masCaro.nombre}`);
