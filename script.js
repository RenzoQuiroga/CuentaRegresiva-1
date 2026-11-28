
// Elementos de la página
const fecha = document.getElementById("fecha");
const iniciar = document.getElementById("iniciar");
const reiniciar = document.getElementById("reiniciar");

const dias = document.getElementById("dias");
const horas = document.getElementById("horas");
const minutos = document.getElementById("minutos");
const segundos = document.getElementById("segundos");

const diasReloj = document.getElementById("dias-reloj");
const porcentaje = document.getElementById("porcentaje");
const progreso = document.getElementById("progreso");
const estado = document.getElementById("estado");

// Variables de la cuenta regresiva
let fechaObjetivo;
let tiempoTotal;
let intervalo;

// Circunferencia del reloj
const circunferencia = 2 * Math.PI * 135;

progreso.style.strokeDasharray = circunferencia;

// Formatear números con dos dígitos
function formatear(numero) {
    return String(numero).padStart(2, "0");
}

// Actualizar la cuenta regresiva
function actualizarContador() {

    const ahora = Date.now();
    const restante = Math.max(0, fechaObjetivo - ahora);

    const totalSegundos = Math.ceil(restante / 1000);
    // Reproducir sonido cuando cambia el segundo
if (totalSegundos !== ultimoSegundo) {

    if (ultimoSegundo !== null && restante > 0) {
        reproducirTick();
    }

    ultimoSegundo = totalSegundos;

}
    const d = Math.floor(totalSegundos / 86400);
    const h = Math.floor((totalSegundos % 86400) / 3600);
    const m = Math.floor((totalSegundos % 3600) / 60);
    const s = totalSegundos % 60;

    // Actualizar los números
    dias.textContent = formatear(d);
    horas.textContent = formatear(h);
    minutos.textContent = formatear(m);
    segundos.textContent = formatear(s);

    diasReloj.textContent = formatear(d);

    // Calcular el porcentaje restante
    const proporcion = Math.min(1, restante / tiempoTotal);

    porcentaje.textContent =
        (proporcion * 100).toFixed(2) + "% restante";

    // Reducir el círculo progresivamente
    progreso.style.strokeDashoffset =
        circunferencia * (1 - proporcion);

    // Finalizar la cuenta regresiva
    if (restante === 0) {
detenerAudio();
        clearInterval(intervalo);
intervalo = null;
        estado.textContent = "¡Llegó el momento!";
        progreso.style.opacity = "0";

    }
}

// Iniciar la cuenta regresiva
iniciar.addEventListener("click", function () {

    const objetivo = new Date(fecha.value).getTime();
    const ahora = Date.now();

    if (!fecha.value || !Number.isFinite(objetivo)) {
        estado.textContent = "Seleccioná una fecha y hora.";
        return;
    }

    if (objetivo <= ahora) {
        estado.textContent = "Seleccioná una fecha futura.";
        return;
    }

    clearInterval(intervalo);
intervalo = null;
    fechaObjetivo = objetivo;
    tiempoTotal = fechaObjetivo - ahora;
    ultimoSegundo = null;

if (sonidoActivado) {
    prepararAudio();
}
    progreso.style.opacity = "1";

    estado.textContent = "Cuenta regresiva en progreso";

    intervalo = setInterval(actualizarContador, 1000);

    actualizarContador();

});

// Reiniciar la cuenta regresiva
reiniciar.addEventListener("click", function () {
detenerAudio();
    clearInterval(intervalo);
intervalo = null;
    fecha.value = "";

    dias.textContent = "00";
    horas.textContent = "00";
    minutos.textContent = "00";
    segundos.textContent = "00";

    diasReloj.textContent = "00";

    porcentaje.textContent = "100% restante";

    progreso.style.strokeDashoffset = 0;
    progreso.style.opacity = "1";

    estado.textContent = "Ingresá una fecha para comenzar";

});

// Configuración del sonido
const botonSonido = document.getElementById("sonido");

let sonidoActivado = true;
let ultimoSegundo = null;

const audioTick = new Audio("sonidos/tick.mp3");

audioTick.preload = "auto";
audioTick.volume = 1;
audioTick.loop = true;

// Preparar el audio
function prepararAudio() {

    if (!sonidoActivado) return;

    audioTick.currentTime = 0;

    audioTick.play().catch(error => {
        console.log("Error de audio:", error);
    });

}

// Generar sonido cinematográfico
function reproducirTick() {

    if (!sonidoActivado) return;

    if (audioTick.paused) {

        audioTick.play().catch(error => {
            console.log("Error de audio:", error);
        });

    }

}
function detenerAudio() {

    audioTick.pause();
    audioTick.currentTime = 0;

}

// Activar o desactivar sonido
botonSonido.addEventListener("click", function () {

    sonidoActivado = !sonidoActivado;

    if (sonidoActivado) {

        if (intervalo && fechaObjetivo > Date.now()) {
            prepararAudio();
        }

        botonSonido.textContent = "🔊 Sonido activado";
        botonSonido.classList.remove("desactivado");

    } else {

        detenerAudio();

        botonSonido.textContent = "🔇 Sonido desactivado";
        botonSonido.classList.add("desactivado");

    }

});
