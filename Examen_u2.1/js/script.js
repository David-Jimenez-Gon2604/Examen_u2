const figura = document.getElementById("figura");
const btnTransformar = document.getElementById("btnTransformar");
const btnColor = document.getElementById("btnColor");

// Control de la forma
let esCirculo = false;
// Control de los colores
let colorActual = 0;

// BOTÓN TRANSFORMAR LAS FIGURAS
btnTransformar.addEventListener("click", function () {

    if (esCirculo) {
        figura.style.borderRadius = "0";
    } else {
        figura.style.borderRadius = "50%";
    }

    esCirculo = !esCirculo;

});

// BOTÓN RECOLOOOOOR
btnColor.addEventListener("click", function () {

    if (colorActual === 0) {

        // Color A
        figura.style.backgroundColor = "#2563eb"; // Azul

        colorActual = 1;

    } else if (colorActual === 1) {

        // Color B
        figura.style.backgroundColor = "#D1D94A"; // Rojo

        colorActual = 2;

    } else {

        // Color C
        figura.style.backgroundColor = "#16a34a"; // Verde

        colorActual = 0;

    }

});