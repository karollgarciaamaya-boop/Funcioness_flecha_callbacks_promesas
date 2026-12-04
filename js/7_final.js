
// ============================================================
// 1. CAPTURA DE ELEMENTOS DEL DOM
// ============================================================
const formRegistro = document.getElementById("formRegistro");
const inputNombre = document.getElementById("nombre");
const inputDocumento = document.getElementById("documento");
const inputCorreo = document.getElementById("correo");
const selectPrograma = document.getElementById("programa");

const errorNombre = document.getElementById("errorNombre");
const errorDocumento = document.getElementById("errorDocumento");
const errorCorreo = document.getElementById("errorCorreo");
const errorPrograma = document.getElementById("errorPrograma");

const estadoSistema = document.getElementById("estadoSistema");
const tablaAprendices = document.getElementById("tablaAprendices");
const contador = document.getElementById("contador");
const btnLimpiarTodo = document.getElementById("btnLimpiarTodo");


// ============================================================
// 2. ARRAY + LOCALSTORAGE (Cargar datos guardados al iniciar)
// ============================================================
// Si ya hay datos en LocalStorage los convertimos con JSON.parse; si no,
// iniciamos un arreglo vacío []
let aprendices = JSON.parse(localStorage.getItem("aprendices")) || [];

// Función flecha para guardar el arreglo actualizado en LocalStorage
const guardarEnLocalStorage = () => {
    localStorage.setItem("aprendices", JSON.stringify(aprendices));
};

// Función flecha que recorre el arreglo con .map() y dibuja la tabla en el HTML
const renderizarTabla = () => {
    contador.textContent = aprendices.length;

    if (aprendices.length === 0) {
        tablaAprendices.innerHTML = `<tr><td colspan="6">No hay aprendices registrados todavía.</td></tr>`;
        return;
    }

    tablaAprendices.innerHTML = aprendices
        .map((aprendiz, index) => `
            <tr>
                <td>${aprendiz.documento}</td>
                <td>${aprendiz.nombre}</td>
                <td>${aprendiz.correo}</td>
                <td>${aprendiz.programa}</td>
                <td>${aprendiz.modalidad}</td>
                <td><button type="button" onclick="eliminarAprendiz(${index})">Eliminar</button></td>
            </tr>
        `)
        .join("");
};

// Función flecha para eliminar un elemento del arreglo con .splice() y
// actualizar LocalStorage
const eliminarAprendiz = (indice) => {
    aprendices.splice(indice, 1);
    guardarEnLocalStorage();
    renderizarTabla();
};

// Pintar la tabla apenas carga la página
renderizarTabla();


// ============================================================
// 3. VALIDACIONES EN TIEMPO REAL (Funciones Flecha + eventos "input"/"change")
// ============================================================
const validarNombre = () => {
    const valor = inputNombre.value.trim();
    if (valor.length < 3) {
        errorNombre.textContent = "El nombre debe tener al menos 3 caracteres.";
        return false;
    }
    errorNombre.textContent = "";
    return true;
};

const validarDocumento = () => {
    const valor = inputDocumento.value.trim();
    // Valida que tenga entre 6 y 12 dígitos y solo números
    if (!/^\d{6,12}$/.test(valor)) {
        errorDocumento.textContent = "El documento debe tener entre 6 y 12 números.";
        return false;
    }
    errorDocumento.textContent = "";
    return true;
};

const validarCorreo = () => {
    const valor = inputCorreo.value.trim();
    if (!valor.includes("@") || !valor.includes(".")) {
        errorCorreo.textContent = "Ingresa un correo electrónico válido.";
        return false;
    }
    errorCorreo.textContent = "";
    return true;
};

const validarPrograma = () => {
    if (selectPrograma.value === "") {
        errorPrograma.textContent = "Debes seleccionar un programa.";
        return false;
    }
    errorPrograma.textContent = "";
    return true;
};

// Escuchamos mientras el usuario escribe o selecciona
inputNombre.addEventListener("input", validarNombre);
inputDocumento.addEventListener("input", validarDocumento);
inputCorreo.addEventListener("input", validarCorreo);
selectPrograma.addEventListener("change", validarPrograma);


// ============================================================
// 4. CALLBACK + PROMESA (Validar duplicado y guardar registro)
// ============================================================

// CALLBACK: Función flecha que recibe los datos y una función callback para
// notificar estado
const prepararRegistro = (nuevoAprendiz, callback) => {
    callback("Verificando datos del formulario...");

    setTimeout(() => {
        // Limpiamos los textos antes de pasarlos a la Promesa
        const datosLimpios = {
            nombre: nuevoAprendiz.nombre.trim(),
            documento: nuevoAprendiz.documento.trim(),
            correo: nuevoAprendiz.correo.trim().toLowerCase(),
            programa: nuevoAprendiz.programa,
            modalidad: nuevoAprendiz.modalidad,
            observaciones: nuevoAprendiz.observaciones.trim()
        };

        // Ejecutamos el callback enviando los datos ya listos
        callback(null, datosLimpios);
    }, 600);
};

// PROMESA: Función flecha que verifica si el documento ya existe en el Array y guarda
const guardarAprendizPromesa = (datosAprendiz) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // .some() revisa si ya existe alguien con ese mismo documento
            const yaExiste = aprendices.some(
                (item) => item.documento === datosAprendiz.documento
            );

            if (yaExiste) {
                reject(`El documento ${datosAprendiz.documento} ya está registrado.`);
            } else {
                aprendices.push(datosAprendiz);
                guardarEnLocalStorage();
                resolve(`¡Aprendiz ${datosAprendiz.nombre} registrado con éxito!`);
            }
        }, 900);
    });
};


// ============================================================
// 5. EVENTO SUBMIT CON NEW FORMDATA()
// ============================================================
formRegistro.addEventListener("submit", (event) => {
    event.preventDefault();

    // Ejecutamos todas las validaciones antes de continuar
    const nombreOk = validarNombre();
    const docOk = validarDocumento();
    const correoOk = validarCorreo();
    const programaOk = validarPrograma();

    if (!nombreOk || !docOk || !correoOk || !programaOk) {
        estadoSistema.textContent = "Corrige los campos marcados en rojo antes de guardar.";
        estadoSistema.style.color = "red";
        return;
    }

    // Capturamos TODOS los campos del formulario de una sola vez usando new FormData()
    // (Importante: cada input/select/textarea del HTML debe tener su atributo "name")
    const formData = new FormData(formRegistro);
    const datosFormulario = Object.fromEntries(formData.entries());

    // 1ro: Pasamos por el CALLBACK para preparar/limpiar los datos
    prepararRegistro(datosFormulario, (mensajeEstado, datosLimpios) => {
        // Si aún no hay datosLimpios, significa que es un mensaje intermedio de estado
        if (!datosLimpios) {
            estadoSistema.textContent = mensajeEstado;
            estadoSistema.style.color = "gray";
            return;
        }

        // 2do: Cuando el callback entrega los datosLimpios, ejecutamos la PROMESA
        guardarAprendizPromesa(datosLimpios)
            .then((mensajeExito) => {
                estadoSistema.textContent = mensajeExito;
                estadoSistema.style.color = "green";
                renderizarTabla();
                formRegistro.reset();
            })
            .catch((mensajeError) => {
                estadoSistema.textContent = mensajeError;
                estadoSistema.style.color = "red";
            });
    });
});

// Botón extra para vaciar tanto el Array como el LocalStorage
btnLimpiarTodo.addEventListener("click", () => {
    aprendices = [];
    guardarEnLocalStorage();
    renderizarTabla();
    estadoSistema.textContent = "Todos los registros fueron eliminados.";
    estadoSistema.style.color = "orange";
});
