const scrollRevealOption ={
    distance: "50px",
    origin: "bottom",
    duration:1000,
};

ScrollReveal().reveal(".container__right .letter-x", {
    duration: 1000,
    delay: 1000,
});

ScrollReveal().reveal(".container__right img", {
    duration: 1000,
    delay: 1500,
});

ScrollReveal().reveal(".container__left .left__content", {
    ...scrollRevealOption,
    origin: "right",
    delay: 2000,
})

ScrollReveal().reveal(".container__right .right__content", {
    ...scrollRevealOption,
    origin: "left",
    delay: 2000,
})

ScrollReveal().reveal(".container__right .action__btns", {
    duration: 1000,
    delay: 2500,
});

ScrollReveal().reveal(".container_right .socials", {
    duration: 1000,
    delay: 4000,
});


// Cuenta regresiva de ofertas: termina el último día del mes en curso
const countdown = document.getElementById("countdown");

function finDeMes() {
  const ahora = new Date();
  return new Date(ahora.getFullYear(), ahora.getMonth() + 1, 0, 23, 59, 59);
}

function actualizarCountdown() {
  const diferencia = finDeMes() - new Date();
  const dias = Math.floor(diferencia / 86400000);
  const horas = Math.floor((diferencia % 86400000) / 3600000);
  const minutos = Math.floor((diferencia % 3600000) / 60000);
  const segundos = Math.floor((diferencia % 60000) / 1000);
  countdown.textContent = `OFERTAS HASTA: ${dias}d ${horas}h ${minutos}m ${segundos}s`;
}

if (countdown) {
  actualizarCountdown();
  setInterval(actualizarCountdown, 1000);
}
