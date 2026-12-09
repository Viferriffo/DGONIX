// Formulario de contacto (solo front-end: muestra un mensaje de confirmación)
const formulario = document.getElementById("form-contacto");
const mensaje = document.getElementById("mensaje-enviado");

formulario.addEventListener("submit", (e) => {
  e.preventDefault();
  formulario.reset();
  mensaje.hidden = false;
});
