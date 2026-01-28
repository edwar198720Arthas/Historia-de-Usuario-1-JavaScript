// TASK 1: Configuración inicial del proyecto
// Archivo: sistema_interactivo.js
// Este programa solicita datos al usuario y valida su edad para mostrar un mensaje personalizado.

// TASK 2: Entrada de datos del usuario
// Usamos prompt() para capturar la información. 
// Nota: prompt() siempre devuelve un string (texto).
const nombreUsuario = prompt("Por favor, ingresa tu nombre:");
let edadEntrada = prompt("Por favor, ingresa tu edad:");

// Convertimos la entrada de edad a un número para poder validarla correctamente
let edad = Number(edadEntrada);

// TASK 3: Validación de la edad
// Verificamos si la conversión falló (NaN) o si el campo quedó vacío.
if (isNaN(edad) || edadEntrada === "") {
    console.error("Error: Por favor, ingresa una edad válida en números.");
    alert("Hubo un error con la edad. Revisa la consola (F12) para más detalles.");
} else {
    
    // TASK 4: Condicionales y mensajes dinámicos
    if (edad < 18) {
        // Mensaje para menores de edad
        const mensajeMenor = `Hola ${nombreUsuario}, eres menor de edad. ¡Sigue aprendiendo y disfrutando del código!`;
        console.log(mensajeMenor);
        alert(mensajeMenor);
    } else {
        // Mensaje para mayores de edad (18 o más)
        const mensajeMayor = `Hola ${nombreUsuario}, eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación!`;
        console.log(mensajeMayor);
        alert(mensajeMayor);
    }
}