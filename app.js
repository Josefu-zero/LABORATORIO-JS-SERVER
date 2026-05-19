const express = require("express");
const path = require("node:path");
const apiRoutes = require("./routes/api");

const app = express();
const port = 3000;

// Middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Rutas de páginas HTML
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/acerca", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "acerca.html"));
});

app.get("/contacto", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "contacto.html"));
});

app.get("/docentes", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "docentes.html"));
});

// Procesar formulario de contacto
app.post("/contacto", (req, res) => {
    const { nombre, correo, mensaje } = req.body;
    res.send(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <title>Formulario recibido</title>
            <link rel="stylesheet" href="/css/estilos.css">
        </head>
        <body>
            <header><h1>Formulario recibido</h1></header>
            <main>
                <section class="card">
                    <h2>Datos enviados</h2>
                    <p><strong>Nombre:</strong> ${nombre}</p>
                    <p><strong>Correo:</strong> ${correo}</p>
                    <p><strong>Mensaje:</strong> ${mensaje}</p>
                    <a class="boton" href="/contacto">Volver</a>
                </section>
            </main>
        </body>
        </html>
    `);
});


// Rutas API
app.use("/api", apiRoutes);

// Manejo de error 404
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, "public", "404.html"));
});

// Iniciar servidor
app.listen(port, () => {
    console.log(`Servidor Express ejecutándose en http://localhost:${port}`);
});