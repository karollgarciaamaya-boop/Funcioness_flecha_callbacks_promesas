//Captura el formulario (por etiqueta HTML)
const formulario = document.querySelector('form');

//Captura el campo de texto (por clase CSS)
const nombre = document.querySelector('.inputForm');
//Captura el elemento donde se mostrará el error (por id)
const errorNombre = document.querySelector('#errorNombre')

//Función flecha guardada en una constante para reutilizarla en dos lugares:
//1. Mientras el usuario escribe ('input')
//2. Cuando el usuario envía el formulario('submit')
const validarNombre = () =>{
    //Lee lo que escribió el usuario en 'nombre' y quita espacios extra al inicio y al final
    const nombreValue = nombre.value.trim();
    
    if(nombreValue == ""){
        //Usa 'Error nombre para mostrar el mensaje en pantalla
        errorNombre.textContent = "El nombre no puede estar vacío";
        return false;
    } else if(nombreValue.length < 2){
        //Revisa la longitud usando "NombreValue" y muestra aviso en errorNombre
        errorNombre.textContent = "El nombre debe tener almenos 2 caracteres";
        return false;
    }
    else{
        //Si es valido, limpia el mensaje de error y devuelve true
        errorNombre.textContent = "";
        return true;
    }
        
};

//Cada vez que el usuario escribe o borra en "nombre", se ejecuta validarNombre

nombre.addEventListener("input", validarNombre);

//Cuando se envía "formulario", se ejecuta esta función flecha anónima con el parámetro "evento"
formulario.addEventListener("submit",(evento) =>{
    //Evita que la pagina se recargue al enviar el formulario
    evento.preventDefault();

    //Llama a "validarNombre()" para comprobar si todo está bien antes de mostrar la alerta
    if(validarNombre()){
        alert(`Hola ${nombre.value.trim() } gracias por tu mensaje te responderemos a la brevedad`);
    }
    
});