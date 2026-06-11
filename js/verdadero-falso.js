const preguntas = [

{
texto:"A dog is an animal.",
respuesta:true
},

{
texto:"The sky is green.",
respuesta:false
},

{
texto:"Fish can swim.",
respuesta:true
},

{
texto:"Cars can fly.",
respuesta:false
},

{
texto:"Teachers work at school.",
respuesta:true
}

];

let indice = 0;
let score = 0;

const fraseHTML =
document.getElementById("frase");

const scoreHTML =
document.getElementById("score");

mostrarPregunta();

function mostrarPregunta(){

    if(indice >= preguntas.length){

        finalizarJuego();

        return;
    }

    fraseHTML.innerText =
    preguntas[indice].texto;

}

function finalizarJuego(){

    let puntos =
    parseInt(
    localStorage.getItem("puntos")
    ) || 0;

    puntos += score;

    localStorage.setItem(
    "puntos",
    puntos
    );

    let juegos =
    parseInt(
    localStorage.getItem("juegos")
    ) || 0;

    juegos++;

    localStorage.setItem(
    "juegos",
    juegos
    );

    alert(
        "🏆 Finished!\n\n" +
        "Score: " + score
    );

    window.location.href =
    "../index.html";

}