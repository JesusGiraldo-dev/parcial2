// 1. Mensaje de bienvenida (Console)
window.onload = () => {
    console.log("Bienvenido al parcial de Programación Multimedia - Edición Neón");
};

// 2. Botón Cambiar Fondo (Corregido y Ajustado)
const botonFondo = document.getElementById('cambiarFondo');
// Usamos una variable para rastrear el estado actual
let fondoAlternativo = false;

botonFondo.addEventListener('click', () => {
    if (!fondoAlternativo) {
        // Cambiamos a un azul oscuro profundo (navy) que combina con el neón
        document.body.style.backgroundColor = "#001a33"; 
        botonFondo.textContent = "Restaurar Fondo";
    } else {
        // Restauramos el color negro por defecto del CSS
        document.body.style.backgroundColor = ""; 
        botonFondo.textContent = "Cambiar Ambiente";
    }
    // Invertimos el estado
    fondoAlternativo = !fondoAlternativo;
    
    // Log para verificar en consola
    console.log(`Ambiente cambiado. Alternativo: ${fondoAlternativo}`);
});

// 3. Contador de clics en imágenes de galería (Console)
// Usamos data-id para identificar la imagen
const imagenesGaleria = document.querySelectorAll('.tarjeta-imagen img');
imagenesGaleria.forEach(img => {
    img.addEventListener('click', () => {
        const id = img.getAttribute('data-id');
        console.log(`Has hecho clic en la imagen del Proyecto ${id}`);
    });
});

// 4. Validación de Formulario (Alerts)
const formulario = document.getElementById('formularioContacto');
formulario.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevenir el envío real
    
    const nombre = document.getElementById('nombre').value;
    const correo = document.getElementById('correo').value;
    const mensaje = document.getElementById('mensaje').value;
    
    // Regex básico para validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validaciones solicitadas
    if (nombre.trim() === "") {
        alert("Error: El campo Nombre no puede estar vacío.");
    } else if (!emailRegex.test(correo)) {
        alert("Error: Por favor, ingrese un correo electrónico válido.");
    } else if (mensaje.length < 20) {
        alert("Error: El mensaje debe tener al menos 20 caracteres.");
    } else {
        // Si todo está correcto
        alert("¡Formulario validado y enviado con éxito (simulado)!");
        formulario.reset(); // Limpiar el formulario
    }
});