const selectCiudad=document.getElementById("ciudad");
const btnConfirmar=document.getElementById("btnConfirmar");
const estadoPedido=document.getElementById("estadoPedido");

const calcularEnvio=(ciudad)=>{
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
                if(!ciudad){
                    reject("Selecciona una ciudad para calcular el envío.");
                    return;
                }
                const tarifas={
                    medellin:8000,
                    bogota:14000,
                    cali:15000,
                };
                
            const costo=tarifas[ciudad];
            if(!costo){
                reject("Por ahora no tenemos cobertura para esa ciudad.");
            }else{
                resolve(`Envio confirmado a ${ciudad.toUpperCase()}: $${costo}.`);
            }
        },1000);
    });
};
btnConfirmar.addEventListener("click",()=>{
    estadoPedido.textContent="Calculando tarifa...";
    estadoPedido.style.color="gray";
    calcularEnvio(selectCiudad.value)
    .then((mensaje)=>{
        estadoPedido.textContent=mensaje;
        estadoPedido.style.color="green";
    })
    .catch((error)=>{
        estadoPedido.textContent=error;
        estadoPedido.style.color="red";
    });
});