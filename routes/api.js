const express = require("express");
const router = express.Router();

let productos = [
    { id: 1, nombre: "Laptop", precio: 850 },
    { id: 2, nombre: "Mouse", precio: 15 },
    { id: 3, nombre: "Teclado", precio: 35 }
];

let cursos = [
    { id: 1, nombre: "Aplicaciones Web", nivel: "Intermedio", horas: 64 },
    { id: 2, nombre: "Programación II", nivel: "Básico", horas: 80 },
    { id: 3, nombre: "Desarrollo Basado en Plataformas", nivel: "Intermedio", horas: 96 }
];

let docentes = [
    { id: 1, nombre: "Ana Torres", correo: "ana.torres@universidad.edu", area: "Desarrollo Web" },
    { id: 2, nombre: "Carlos Pérez", correo: "carlos.perez@universidad.edu", area: "Bases de Datos" },
    { id: 3, nombre: "María López", correo: "maria.lopez@universidad.edu", area: "Ingeniería de Software" }
];


let asignaturas = [
    { id: 1, nombre: "Aplicaciones Web", semestre: "Quinto", creditos: 4 }
];

// Ruta base API
router.get("/", (req, res) => {
    res.json({
        mensaje: "API funcionando correctamente",
        rutas: ["/api/productos", "/api/cursos", "/api/docentes"]
    });
});

// Rutas Productos
router.get("/productos", (req, res) => {
    res.json({ total: productos.length, datos: productos });
});

router.get("/productos/:id", (req, res) => {
    const id = Number(req.params.id);
    const producto = productos.find((item) => item.id === id);
    if (!producto) {
        return res.status(404).json({ mensaje: "Producto no encontrado" });
    }
    res.json(producto);
});

router.post("/productos", (req, res) => {
    const { nombre, precio } = req.body;
    if (!nombre || !precio) {
        return res.status(400).json({ mensaje: "El nombre y el precio son obligatorios" });
    }
    const nuevoProducto = { id: productos.length + 1, nombre, precio };
    productos.push(nuevoProducto);
    res.status(201).json({ mensaje: "Producto creado correctamente", producto: nuevoProducto });
});

// Rutas Cursos
router.get("/cursos", (req, res) => {
    res.json({ total: cursos.length, datos: cursos });
});

router.get("/cursos/:id", (req, res) => {
    const id = Number(req.params.id);
    const curso = cursos.find((item) => item.id === id);
    if (!curso) {
        return res.status(404).json({ mensaje: "Curso no encontrado" });
    }
    res.json(curso);
});

router.post("/cursos", (req, res) => {
    const { nombre, nivel, horas } = req.body;
    if (!nombre || !nivel || !horas) {
        return res.status(400).json({ mensaje: "El nombre, nivel y horas son obligatorios" });
    }
    const nuevoCurso = { id: cursos.length + 1, nombre, nivel, horas };
    cursos.push(nuevoCurso);
    res.status(201).json({ mensaje: "Curso creado correctamente", curso: nuevoCurso });
});

// Rutas Docentes
router.get("/docentes", (req, res) => {
    res.json({ total: docentes.length, datos: docentes });
});

router.get("/docentes/:id", (req, res) => {
    const id = Number(req.params.id);
    const docente = docentes.find((item) => item.id === id);
    if (!docente) {
        return res.status(404).json({ mensaje: "Docente no encontrado" });
    }
    res.json(docente);
});

router.post("/docentes", (req, res) => {
    const { nombre, correo, area } = req.body;
    if (!nombre || !correo || !area) {
        return res.status(400).json({ mensaje: "El nombre, correo y área son obligatorios" });
    }
    const nuevoDocente = { id: docentes.length + 1, nombre, correo, area };
    docentes.push(nuevoDocente);
    res.status(201).json({ mensaje: "Docente creado correctamente", docente: nuevoDocente });
});

// GET /api/asignaturas
router.get("/asignaturas", (req, res) => {
    res.json({ total: asignaturas.length, datos: asignaturas });
});

// GET /api/asignaturas/:id
router.get("/asignaturas/:id", (req, res) => {
    const id = Number(req.params.id);
    const asignatura = asignaturas.find((item) => item.id === id);
    if (!asignatura) {
        return res.status(404).json({ mensaje: "Asignatura no encontrada" });
    }
    res.json(asignatura);
});

// POST /api/asignaturas
router.post("/asignaturas", (req, res) => {
    const { nombre, semestre, creditos } = req.body;
    if (!nombre || !semestre || !creditos) {
        return res.status(400).json({ mensaje: "El nombre, semestre y créditos son obligatorios" });
    }
    const nuevaAsignatura = { id: asignaturas.length + 1, nombre, semestre, creditos };
    asignaturas.push(nuevaAsignatura);
    res.status(201).json({ mensaje: "Asignatura creada correctamente", asignatura: nuevaAsignatura });
});



module.exports = router;