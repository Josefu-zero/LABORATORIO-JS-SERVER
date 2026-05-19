console.log("Archivo main.js cargado correctamente");

document.addEventListener("DOMContentLoaded", () => {
    console.log("La página se cargó completamente");

    // Consumir la API de docentes
    fetch("/api/docentes")
        .then((response) => response.json())
        .then((data) => {
            console.log("Datos de docentes recibidos:", data);
        })
        .catch((error) => {
            console.error("Error al consumir la API:", error);
        });
});