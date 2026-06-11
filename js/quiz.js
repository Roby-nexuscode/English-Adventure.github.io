const preguntas = [

{
pregunta:"What color is the sky?",
opciones:["Red","Blue","Green","Yellow"],
correcta:"Blue"
},

{
pregunta:"How do you say 'Perro' in English?",
opciones:["Dog","Cat","Bird","Fish"],
correcta:"Dog"
},

{
pregunta:"What animal says Meow?",
opciones:["Dog","Cow","Cat","Horse"],
correcta:"Cat"
},

{
pregunta:"How many days are in a week?",
opciones:["5","6","7","8"],
correcta:"7"
}

];

let indice = 0;
let score = 0;

let tiempo = 15;
let intervalo;

const preguntaHTML =
document.getElementById("pregunta");

const opcionesHTML =
document.getElementById("opciones");

const scoreHTML =
document.getElementById("score");

const barra =
document.getElementById("barra");

const numeroPregunta =
document.getElementById("numeroPregunta");

const timer =
document.getElementById("timer");

mostrarPregunta();

function mostrarPregunta(){

if(indice >= preguntas.length){

    terminarJuego();

    return;
}

numeroPregunta.innerText =
indice + 1;

let porcentaje =
((indice)/preguntas.length)*100;

barra.style.width =
porcentaje + "%";

preguntaHTML.innerText =
preguntas[indice].pregunta;

opcionesHTML.innerHTML="";

preguntas[indice].opciones.forEach(opcion=>{

    let boton =
    document.createElement("button");

    boton.className =
    "btn btn-primary opcion";

    boton.innerText =
    opcion;

    boton.onclick =
    ()=> verificar(opcion);

    opcionesHTML.appendChild(boton);

});

iniciarTemporizador();

}

function iniciarTemporizador(){

clearInterval(intervalo);

tiempo = 15;

timer.innerText = tiempo;

intervalo = setInterval(()=>{

    tiempo--;

    timer.innerText = tiempo;

    if(tiempo <= 0){

        clearInterval(intervalo);

        Swal.fire({
            icon:'error',
            title:'Time Over!',
            text:'You lost this question.'
        });

        indice++;

        mostrarPregunta();
    }

},1000);

}
function verificar(opcion){

clearInterval(intervalo);

if(opcion === preguntas[indice].correcta){

    score += 10;

    Swal.fire({
        icon:'success',
        title:'Correct!',
        timer:1200,
        showConfirmButton:false
    });

}else{

    Swal.fire({
        icon:'error',
        title:'Incorrect',
        text:'Answer: '
        + preguntas[indice].correcta
    });

}

scoreHTML.innerText = score;

indice++;

setTimeout(()=>{
    mostrarPregunta();
},1200);

}
function terminarJuego(){

let total =
localStorage.getItem("puntos") || 0;

total =
parseInt(total) + score;

localStorage.setItem(
"puntos",
total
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

barra.style.width = "100%";

Swal.fire({

    icon:'success',

    title:'Quiz Finished!',

    html:
    `
    Score: ${score}<br>
    Total Points: ${total}
    `

}).then(()=>{

    window.location.href =
    "../index.html";

});

}