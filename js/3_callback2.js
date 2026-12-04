
const formCallback2 = document.getElementById("formCallback2");
const inputTarea = document.getElementById("tarea");
const selectPrioridad = document.getElementById("prioridad");
const resultadoCallback2 = document.getElementById("resultadoCallback2");

// Función que recibe la tarea, la prioridad y una función callback
function procesarTarea(tarea, prioridad, callback) {
    setTimeout(() => {
        // 1. Aquí se usa "tarea":
        const tareaLimpia = tarea.trim();

        if (tareaLimpia === "") {
            // 3. Aquí se llama a "callback" (y se le pasan 2 valores: mensaje y color)
            callback("Escribe una tarea antes de continuar.", "red");
        // 2. Aquí se usa "prioridad":
        } else if (prioridad === "alta") {
            callback("URGENTE: " + tareaLimpia, "orange");
        } else {
            callback("NORMAL: " + tareaLimpia, "green");
        }

    }, 1000);
}

formCallback2.addEventListener("submit", (event) => {
    event.preventDefault();

    resultadoCallback2.textContent = "Procesando tarea...";
    resultadoCallback2.style.color = "gray";

    // Llamamos a procesarTarea y le pasamos los 3 argumentos:
    procesarTarea(
        inputTarea.value,       // 1. Este valor llena el parámetro "tarea"
        selectPrioridad.value,  // 2. Este valor llena el parámetro "prioridad"
        (mensaje, color) => {   // 3. Esta función flecha llena el parámetro "callback"

            resultadoCallback2.textContent = mensaje;
            resultadoCallback2.style.color = color;

        }
    );
});
