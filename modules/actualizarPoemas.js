const path = require('path');
const fs = require('fs');
const prompt = require('prompt-sync')();
const { crearPoemas } = require("./crearPoemas");

// Ruta absoluta correcta a la carpeta poemas
const rutaPoemas = path.join(__dirname, '..', 'poemas');

async function actualizarPoema() {

    let nombrePoema = prompt("Ingresa el nombre del poema a actualizar: ");

    const rutaArchivo = path.join(rutaPoemas, `${nombrePoema}.txt`);

    if (!fs.existsSync(rutaArchivo)) {

        console.log(`El poema ${nombrePoema} no existe en la biblioteca`);
        let decisionUsuario = prompt("Desea crearlo? (s/n): ");

        if (decisionUsuario === 's') {
            await crearPoemas();
        } else {
            console.log('No se ha creado el poema');
        }

    } else {

        try {

            let poemaActualizado = prompt("Ingresa el poema actualizado: ");

            fs.writeFileSync(rutaArchivo, poemaActualizado, 'utf-8');

            console.log('Poema Actualizado con éxito');

        } catch (err) {
            console.error("Error al actualizar el poema", err);
        }

    }
}

module.exports = { actualizarPoema };