const fs = require('fs/promises');
const path = require('path');

// Ruta absoluta correcta a la carpeta poemas
const rutaPoemas = path.join(__dirname, '..', 'poemas');

async function listarPoemas() {
    
    try {

        const archivos = await fs.readdir(rutaPoemas);

        if (archivos.length === 0) {
            console.log("No hay poemas en la biblioteca.\n");
            return;
        }

        archivos.forEach((archivo, index) => {
            const id = index + 1;

            console.log({
                id,
                nombre: archivo
            });
        });

        console.log('\n');

    } catch (error) {
        console.error("Error al leer la carpeta:", error);
    }
}

module.exports = { listarPoemas };