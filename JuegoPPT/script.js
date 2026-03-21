// Variables para llevar el puntaje de usuario, PC y empates.
let puntos_usuario = 0;
let puntos_pc = 0;
let empates = 0;
// Función para desactivar los botones de juego al finalizar la partida.
function desactivarBotones() {
    document.getElementById("btn-piedra").disabled = true;
    document.getElementById("btn-papel").disabled = true;
    document.getElementById("btn-tijera").disabled = true;
}
// Función para activar los botones de juego al reiniciar la partida.
function activarBotones() {
    document.getElementById("btn-piedra").disabled = false;
    document.getElementById("btn-papel").disabled = false;
    document.getElementById("btn-tijera").disabled = false;
}
// Función principal que se ejecuta cada vez que el usuario hace una elección (piedra, papel o tijera).
function jugar(eleccion_usuario) {
    const opciones = ["piedra", "papel", "tijera"];
    const pc = opciones[Math.floor(Math.random() * opciones.length)];
    
    let resultado = "";
    let color = "";

    if (eleccion_usuario === pc) {
        resultado = "Empate 🤝";
        empates++;
        color = "gray";
    } else if (
        (eleccion_usuario === "piedra" && pc === "tijera") ||
        (eleccion_usuario === "tijera" && pc === "papel") ||
        (eleccion_usuario === "papel" && pc === "piedra")
    ) {
        resultado = "Ganaste 😎";
        color = "green";
        puntos_usuario++;
    } else {
        resultado = "Perdiste 😢";
        color = "red";
        puntos_pc++;
    }

    // Actualizar Interfaz
    const label_resultado = document.getElementById("label-resultado");
    label_resultado.innerText = `Tú: ${eleccion_usuario}\nPC: ${pc}\n\n${resultado}`;
    label_resultado.style.color = color;

    document.getElementById("label-puntaje").innerText = 
        `Puntos Tú: ${puntos_usuario} | PC: ${puntos_pc} | Empates: ${empates}`;

    // Lógica de finalización (Meta: 5 puntos)
    if (puntos_usuario === 5 || puntos_pc === 5) {
        if (puntos_usuario === 5) {
            label_resultado.innerText = "¡FELICIDADES! GANASTE EL JUEGO 🎉";
            label_resultado.style.color = "green";
        } else {
            label_resultado.innerText = "LO SIENTO, PERDISTE EL JUEGO 😢";
            label_resultado.style.color = "red";
        }
        desactivarBotones();
        document.getElementById("btn-reiniciar").style.display = "inline-block";
    }
}

function reiniciar() {
    puntos_usuario = 0;
    puntos_pc = 0;
    empates = 0;

    document.getElementById("label-resultado").innerText = "";
    document.getElementById("label-puntaje").innerText = "Puntos → Tú: 0 | PC: 0 | Empates: 0";
    document.getElementById("btn-reiniciar").style.display = "none";
    activarBotones();
}