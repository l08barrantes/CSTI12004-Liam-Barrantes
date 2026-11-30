// Definir los cupos iniciales.
let cupos = 8;
let ronda = 1;

// Repetir mientras queden cupos.
while (cupos > 0) {

    // Inscribir 3 personas o las que queden.
    const inscritas = Math.min(3, cupos);

    // Restar las personas inscritas.
    cupos -= inscritas;

    // Mostrar los resultados.
    console.log(`Ronda ${ronda}: ${inscritas} personas · quedan ${cupos}`);

    ronda++;
}

// Mostrar que el taller está lleno.
console.log("Taller lleno");
