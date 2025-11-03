# Proyecto: API de Autenticación Simple (Evidencias AA5)

Este repositorio contiene el desarrollo de las evidencias AA5-EV01 y AA5-EV02, enfocadas en la construcción y prueba de un servicio web básico.

## Descripción del Proyecto

El objetivo principal es un servicio web (API) construido con **Node.js** y **Express** que gestiona la autenticación de usuarios.

Para mantener la simplicidad, la API utiliza un objeto de JavaScript en memoria como base de datos simulada. Los datos se reinician si el servidor se detiene.

### Funcionalidades (Endpoints)

* `POST /registro`: Permite registrar un nuevo usuario. Realiza validaciones para asegurar que el usuario no exista previamente.
* `POST /login`: Permite la autenticación de un usuario existente. Valida que el usuario exista y que la contraseña sea correcta.

---

## Contenido del Repositorio

Este proyecto está dividido en dos entregables principales:

### 1. Evidencia (AA5-EV01): Construcción de API
Corresponde al código fuente del proyecto (`index.js`, `package.json`, etc.). Es la lógica del servidor que permite el registro y el inicio de sesión.

### 2. Evidencia (AA5-EV02): Testing de API con Postman
Incluye los artefactos y documentos generados durante la fase de pruebas:

* `documento_pruebas.pdf`: Documento formal con los pantallazos y resultados de las pruebas ejecutadas en Postman (casos de éxito y error).
* `endpoints.txt`: Archivo de texto que documenta las rutas de la API, sus métodos y los cuerpos (body) esperados.
* `video_testing.mp4`: Video (presentación) que demuestra la ejecución de las pruebas en Postman.

---

## Instrucciones de Ejecución

Para ejecutar este proyecto localmente:

1.  Clonar el repositorio.
2.  Instalar las dependencias (solo Express):
    ```bash
    npm install express
    ```
3.  Iniciar el servidor:
    ```bash
    node index.js
    ```
4.  El servidor estará corriendo en `http://localhost:3000`.