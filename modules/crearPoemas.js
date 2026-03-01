const path = require('path');
const fs = require('fs');
const prompt = require('prompt-sync')();

// Ruta absoluta correcta a la carpeta poemas
const rutaPoemas = path.join(__dirname, '..', 'poemas');

async function crearPoemas() {

    let nombreNuevoPoema = prompt("Ingresa el nombre del nuevo poema: ");

    const rutaArchivo = path.join(rutaPoemas, `${nombreNuevoPoema}.txt`);

    if (fs.existsSync(rutaArchivo)) {

        console.log(`El poema ${nombreNuevoPoema} ya existe en la biblioteca`);
        let decisionUsuario = prompt("Desea Sobre escribirlo? (s/n): ");

        if (decisionUsuario === 's') {
            try {

                let nuevoPoema = prompt("Ingresa el nuevo poema: ");

                fs.writeFileSync(rutaArchivo, nuevoPoema, 'utf-8');

                console.log('Poema Sobre Escrito con éxito');

            } catch (err) {
                console.error("Error al Sobre escribir el nuevo poema");
            }
        } else {
            console.log('No se ha sobre escrito el poema');
        }

    } else {

        try {

            let nuevoPoema = prompt("Ingresa el nuevo poema: ");

            fs.writeFileSync(rutaArchivo, nuevoPoema, 'utf-8');

            console.log('Poema Creado con éxito');

        } catch (err) {
            console.error("Error al crear el nuevo poema", err);
        }

    }
}

module.exports = { crearPoemas };