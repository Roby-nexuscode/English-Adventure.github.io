const preguntas = [

{
imagen:"../assets/img/apple.jpg",
correcta:"APPLE",
opciones:[
"APPLE",
"ORANGE",
"BANANA",
"PEAR"
]
},

{
imagen:"../assets/img/dog.jpg",
correcta:"DOG",
opciones:[
"DOG",
"CAT",
"HORSE",
"COW"
]
},

{
imagen:"../assets/img/car.jpg",
correcta:"CAR",
opciones:[
"CAR",
"BUS",
"TRAIN",
"PLANE"
]
},

{
imagen:"../assets/img/book.jpg",
correcta:"BOOK",
opciones:[
"BOOK",
"PENCIL",
"TABLE",
"CHAIR"
]
}

];

let indice = 0;
let score = 0;

const imagenHTML =
document.getElementById("imagen");

const opcionesHTML =
document.getElementById("opciones");

const scoreHTML =
document.getElementById("score");

cargarPregunta();

function cargarPregunta(){

    if(indice >= preguntas.length){

        finalizarJuego();

        return;
    }

    let pregunta =
    preguntas[indice];

    imagenHTML.src =
    pregunta.imagen;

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

    let correcta =
    preguntas[indice].correcta;

    if(opcion === correcta){

        score += 10;

        scoreHTML.innerText =
        score;

    }

    indice++;

    cargarPregunta();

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