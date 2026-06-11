const preguntas = [

{
frase:"I ___ a student.",
opciones:["am","is","are"],
correcta:"am"
},

{
frase:"She ___ my sister.",
opciones:["am","is","are"],
correcta:"is"
},

{
frase:"They ___ friends.",
opciones:["am","is","are"],
correcta:"are"
},

{
frase:"He ___ playing soccer.",
opciones:["am","is","are"],
correcta:"is"
},

{
frase:"We ___ at school.",
opciones:["am","is","are"],
correcta:"are"
}

];

let indice = 0;
let score = 0;

const fraseHTML =
document.getElementById("frase");

const opcionesHTML =
document.getElementById("opciones");

const scoreHTML =
document.getElementById("score");

mostrarPregunta();

function mostrarPregunta(){

    if(indice >= preguntas.length){

        finalizarJuego();

        return;
    }

    let pregunta =
    preguntas[indice];

    fraseHTML.innerText =
    pregunta.frase;

    opcionesHTML.innerHTML = "";

    pregunta.opciones.forEach(opcion=>{

        let boton =
        document.createElement("button");

        boton.className =
        "btn btn-primary opcion";

        boton.innerText =
        opcion;

        boton.onclick =
        ()=> verificar(opcion);

        opcionesHTML.appendChild(
            boton
        );

    });

}


function verificar(opcion){

    if(
        opcion ===
        preguntas[indice].correcta
    ){

        score += 10;

        scoreHTML.innerText =
        score;

    }

    indice++;

    mostrarPregunta();

}

function finalizarJuego(){

    let puntos =
    parseInt(
    localStorage.getItem(
    "puntos"
    )) || 0;

    puntos += score;

    localStorage.setItem(
    "puntos",
    puntos
    );

    let juegos =
    parseInt(
    localStorage.getItem(
    "juegos"
    )) || 0;

    juegos++;

    localStorage.setItem(
    "juegos",
    juegos
    );

    alert(
        "🏆 Complete the Sentence Finished!\n\n" +
        "Score: " + score
    );

    window.location.href =
    "../index.html";

}
