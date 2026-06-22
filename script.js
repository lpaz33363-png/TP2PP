// Obtiene el formulario mediante su ID
const formulario = document.getElementById("miFormulario");

// Escucha el evento submit del formulario
formulario.addEventListener("submit", function(event){

// Evita que la página se recargue automáticamente
event.preventDefault();

// Muestra un mensaje de éxito
alert("Formulario enviado correctamente");

});