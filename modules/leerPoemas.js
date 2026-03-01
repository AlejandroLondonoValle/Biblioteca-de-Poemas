const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const prompt = require('prompt-sync')();

const rutaPoemas = path.join(__dirname, '..', 'poemas');

async function leerPoema() {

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
            prompt("\nIngresa el número del poema que deseas leer: ")
        );

        if (
            isNaN(indiceSeleccionado) ||
            indiceSeleccionado < 1 ||
            indiceSeleccionado > poemas.length
        ) {
            console.log("Índice inválido.");
            return;
        }

        const poemaAleer = poemas[indiceSeleccionado - 1];
        const rutaArchivo = path.join(rutaPoemas, poemaAleer);

        if (!fs.existsSync(rutaArchivo)) {
            console.log("El poema no existe.");
            return;
        }

        // Se crea una constante (hija) la cual se encarga de abrir el archivo con notepad
        // Se usa Spawn para abrir el archivo con notepad, lanza mas rapido y seguro ya que no usa shell
        const child = spawn('notepad', [rutaArchivo], {
            detached: true, // detached: true → Hace que el proceso hijo sea independiente del proceso principal (Node)
            stdio: 'ignore' // stdio: 'ignore' → Desconecta los canales de entrada/salida del proceso hijo para que Node no espere comunicación (procesos stream standart)
            // elementos stream standart del : stdin (entrada), stdout (salida) y stderr (error), 
        });

        // On es la funcion de escucha de eventos, en este caso se usa para detectar si hay un error al abrir el archivo
        child.on('error', (err) => {
            // Se devuelve un log con el error
            console.log("Error al abrir el poema:", err.message);
        });

        child.unref(); // Hace que Node no espere a que el proceso termine, sino que lo termina y desprende la responsabilidad del proceso hijo sin importar que siga vivo


        console.log("Poema abierto correctamente");
    } catch (error) {
        console.error("Error al leer el poema:", error);
    }
}

module.exports = { leerPoema };

