# 📚 Biblioteca de Poemas Alejandría

CLI desarrollada en **Node.js** para gestionar una biblioteca de poemas almacenados como archivos `.txt`.
El sistema permite crear, listar, leer, actualizar y eliminar poemas desde la terminal mediante una arquitectura modular.

---

## 🚀 Características

* 📄 Crear nuevos poemas
* 📚 Listar poemas existentes
* ✏️ Actualizar poemas
* 📖 Leer poemas (abre el archivo en el editor del sistema)
* 🗑️ Eliminar poemas por índice
* 🧱 Arquitectura modular
* 🛣️ Manejo profesional de rutas con `path`
* ⚙️ Gestión de procesos del sistema con `child_process`
* 🔁 Menú interactivo en consola

---

## 🧠 Objetivo del Proyecto

Este proyecto fue desarrollado como práctica de:

* CRUD basado en archivos
* Modularización en Node.js
* Manejo del sistema de archivos (`fs`)
* Uso correcto de rutas absolutas con `__dirname` y `path.join`
* Gestión de procesos hijos (`spawn`)
* Arquitectura básica backend en entorno CLI

---

## 🗂️ Estructura del Proyecto

```
BIBLIOTECA_POEMAS
│
├── modules/
│   ├── actualizarPoema.js
│   ├── crearPoema.js
│   ├── eliminarPoema.js
│   ├── leerPoemas.js
│   ├── listarPoemas.js
│   └── menu.js
│
├── poemas/
│   ├── a_adrina.txt
│   ├── a_un_pesimista.txt
│   ├── adgelios.txt
│   ├── amor_y_misericordia.txt
│   ├── estrellas_fijas.txt
│   ├── fuego_en_el_altar.txt
│   ├── idilio.txt
│   ├── juntos_los_dos.txt
│   ├── las_noches_del_hogar.txt
│   ├── mariposas.txt
│   └── providencia.txt
│
├── index.js
├── package.json
└── package-lock.json
```

---

## ⚙️ Instalación

1️⃣ Clonar el repositorio:

```bash
git clone <tu-repositorio>
```

2️⃣ Entrar al proyecto:

```bash
cd BIBLIOTECA_POEMAS
```

3️⃣ Instalar dependencias:

```bash
npm install
```

---

## ▶️ Ejecución

```bash
node index.js
```

Se mostrará el menú interactivo:

```
1. Listar Poemas
2. Crear Poema
3. Actualizar Poema
4. Leer Poema
5. Eliminar Poema
6. Salir
```

---

## 🧩 Arquitectura

El proyecto sigue una estructura modular:

* `index.js` → Punto de entrada
* `menu.js` → Controlador principal del flujo
* Cada operación CRUD está separada en su propio módulo
* Carpeta `poemas/` contiene los archivos `.txt`

Las rutas se manejan utilizando:

```js
path.join(__dirname, '..', 'poemas')
```

Esto garantiza independencia del directorio desde donde se ejecute el proyecto.

---

## 🔎 Tecnologías Utilizadas

* Node.js
* fs / fs.promises
* path
* child_process (spawn)
* prompt-sync

---

## 💡 Conceptos Técnicos Aplicados

* Event Loop
* Manejo de procesos hijos
* Streams (stdin, stdout, stderr)
* Modularización
* Control de flujo con async/await
* Arquitectura desacoplada

---

## 📌 Posibles Mejoras Futuras

* Soporte multiplataforma para apertura de archivos
* Validaciones más robustas
* Conversión a API REST con Express
* Persistencia con base de datos
* Interfaz gráfica
* Testing automatizado

---

## 👨‍💻 Autor

Desarrollado por **Alejandro Londoño**
Proyecto académico enfocado en el fortalecimiento de fundamentos backend con Node.js.

---
