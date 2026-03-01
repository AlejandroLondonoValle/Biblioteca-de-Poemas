const fs = require('fs');
const path = require('path');
const prompt = require('prompt-sync')();

// Ruta absoluta correcta a la carpeta poemas
const rutaPoemas = path.join(__dirname, '..', 'poemas');

async function eliminarPoemas() {

    try {

        const poemas = fs.readdirSync(rutaPoemas);

        if (poemas.length === 0) {
            console.log("No hay poemas en la biblioteca.");
            return;
        }

        console.log("\n Lista de poemas:\n");

        poemas.forEach((poema, index) => {
            console.log(`${index + 1}. ${poema}`);
        });

        const indiceSeleccionado = parseInt(
            prompt("\nIngresa el número del poema que deseas eliminar: ")
        );

        if (
            isNaN(indiceSeleccionado) ||
            indiceSeleccionado < 1 ||
            indiceSeleccionado > poemas.length
        ) {
            console.log("Índice inválido.");
            return;
        }

        const poemaAEliminar = poemas[indiceSeleccionado - 1];

        const rutaArchivo = path.join(rutaPoemas, poemaAEliminar);

        if (!fs.existsSync(rutaArchivo)) {
            console.log("El poema no existe.");
            return;
        }

        fs.unlinkSync(rutaArchivo);

        console.log(`Poema "${poemaAEliminar}" eliminado con éxito.`);

    } catch (error) {
        console.error("Error al eliminar el poema:", error);
    }
}

module.exports = { eliminarPoemas };