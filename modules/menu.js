const prompt = require('prompt-sync')();
const { listarPoemas } = require("./listarPoemas");
const { crearPoemas } = require("./crearPoemas");
const { actualizarPoema } = require("./actualizarPoemas");
const { leerPoema } = require("./leerPoemas");
const { eliminarPoemas } = require("./eliminarPoemas");

async function menu() {

    let salir = false;

    while (!salir) {

        console.log(`
=======================================================
        Biblioteca de Poemas Alejandría
=======================================================
1. Listar Poemas
2. Crear Poema
3. Actualizar Poema
4. Leer Poema
5. Eliminar Poema
6. Salir
=======================================================
`);

        let operacion = prompt("Selecciona una opción: ");

        switch (operacion) {

            case '1':
                await listarPoemas();
                break;

            case '2':
                await crearPoemas();
                break;

            case '3':
                await actualizarPoema();
                break;

            case '4':
                await leerPoema();
                break;

            case '5':
                await eliminarPoemas();
                break;

            case '6':
                console.log('Hasta luego');
                salir = true;
                break;

            default:
                console.log("Opción inválida");
        }
    }
}

module.exports = { menu };