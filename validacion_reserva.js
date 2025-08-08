const form = document.getElementById('reservas_lavadero');
const errorMessage = document.getElementById('error-message');

form.addEventListener("submit", (event)=>{
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    //reiniciar el mensaje de error
    errorMessage.textContent = "";

    //validar los campos vacíos
    if(email === "" || password === ""){
        errorMessage.textContent = "Todos los campos son obligatorios";
        event.preventDefault(); //evita que se envíe el formulario
        
    }
})