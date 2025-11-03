// --- 1. Importar las herramientas ---

// Importamos 'express', el framework para construir la API
const express = require('express');

// Creamos una instancia de la aplicación express
const app = express();

// Definimos el puerto en el que correrá el servidor
const PORT = 3000;

// --- 2. Middlewares (Ayudantes) ---

// Usamos un 'middleware' para que el servidor entienda JSON.
// Esto es crucial para leer el usuario y contraseña que envía el cliente.
app.use(express.json());

// --- 3. Base de Datos (Simulada) ---

// Para mantenerlo simple, usaremos un objeto de JavaScript como
// base de datos en memoria. Los datos se perderán si el servidor se reinicia.
// La 'llave' es el nombre de usuario, el 'valor' es la contraseña.
let usuariosDB = {};

// --- 4. Definición de Rutas (Endpoints) ---

/**
 * @route   POST /registro
 * @desc    Indicador 1: Servicio para registrar un nuevo usuario.
 */
app.post('/registro', (req, res) => {

    // Obtenemos 'usuario' y 'contrasena' del cuerpo (body) de la petición
    const { usuario, contrasena } = req.body;

    // Verificación básica: Asegurarnos de que ambos campos vengan
    if (!usuario || !contrasena) {
        return res.status(400).json({ mensaje: "Error: Usuario y contraseña son requeridos." });
    }

    // Verificación: El usuario ya existe en nuestra DB simulada?
    if (usuariosDB.hasOwnProperty(usuario)) {
        return res.status(409).json({ mensaje: "Error: El usuario ya existe." });
    }

    // Si todo está bien, guardamos el usuario
    usuariosDB[usuario] = contrasena;

    // Enviamos una respuesta de éxito
    console.log("Usuarios actuales:", usuariosDB); // Para depurar en consola
    res.status(201).json({ mensaje: "Usuario registrado satisfactoriamente." });
});

/**
 * @route   POST /login
 * @desc    Indicadores 2 y 3: Servicio de inicio de sesión y validación.
 */
app.post('/login', (req, res) => {

    // Obtenemos 'usuario' y 'contrasena' del body
    const { usuario, contrasena } = req.body;

    // Verificación básica
    if (!usuario || !contrasena) {
        return res.status(400).json({ mensaje: "Error: Usuario y contraseña son requeridos." });
    }

    // --- Validación (Indicador 3) ---
    // 1. Verificamos que el usuario exista en nuestra 'DB'
    // 2. Verificamos que la contraseña enviada sea igual a la guardada
    const usuarioEncontrado = usuariosDB.hasOwnProperty(usuario);
    const contrasenaCoincide = (usuariosDB[usuario] === contrasena);

    if (usuarioEncontrado && contrasenaCoincide) {
        // Requisito cumplido: Autenticación satisfactoria
        res.status(200).json({ mensaje: "Autenticación satisfactoria" });
    } else {
        // Requisito cumplido: Error en la autenticación
        res.status(401).json({ mensaje: "Error en la autenticación" });
    }
});

// --- 5. Iniciar el Servidor ---

// Ponemos el servidor a "escuchar" peticiones en el puerto definido
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});