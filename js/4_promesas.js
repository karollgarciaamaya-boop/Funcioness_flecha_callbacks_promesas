
const form1 = document.getElementById("form1");
const inputNombre = document.getElementById("nombre");
const errorNombre = document.getElementById("errorNombre");

// 1. Función flecha que recibe "nombre" y devuelve una Promesa
const validarNombre = (nombre) => {
    // Creamos y retornamos la Promesa; "cumplir" (resolve) y "rechazar" (reject) son funciones que JS nos entrega
    return new Promise((cumplir, rechazar) => {
        // setTimeout simula que la validación tarda 1.5 segundos (como consultar algo)
        setTimeout(() => {
            // 1. Aquí se usa el parámetro "nombre" para limpiar espacios en blanco
            const limpio = nombre.trim();

            // Revisa si tiene menos de 3 caracteres y rechaza la promesa con un mensaje
            if (limpio.length < 3) {
                rechazar("El nombre debe tener al menos 3 caracteres.");
            // Revisa si contiene algún número (/\d/.test) y también rechaza la promesa
            } else if (/\d/.test(limpio)) {
                rechazar("El nombre no puede contener números.");
            // Si pasa ambas validaciones, cumple la promesa y envía el mensaje de éxito
            } else {
                cumplir(`¡Hola, ${limpio}! Nombre válido.`);
            }
        }, 1500);
    });
};

// 2. Escuchar el envío del formulario usando .then() para éxito y .catch() para error
form1.addEventListener("submit", (event) => {
    // Evita que la página se recargue al enviar el formulario
    event.preventDefault();

    // Muestra un estado temporal mientras se resuelve la promesa
    errorNombre.textContent = "Validando nombre...";
    errorNombre.style.color = "gray";

    // Llamamos a validarNombre pasando lo escrito en "inputNombre"
    validarNombre(inputNombre.value)
        // Si dentro de la promesa se llamó a "cumplir(...)", entra aquí y recibe ese valor como "mensajeExito"
        .then((mensajeExito) => {
            errorNombre.textContent = mensajeExito;
            errorNombre.style.color = "green";
        })
        // Si dentro de la promesa se llamó a "rechazar(...)", entra aquí y recibe ese valor como "mensajeError"
        .catch((mensajeError) => {
            errorNombre.textContent = mensajeError;
            errorNombre.style.color = "red";
        });
});
