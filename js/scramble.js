const palabras = [

{
categoria:"Animals",
palabra:"DOG"
},

{
categoria:"Animals",
palabra:"CAT"
},

{
categoria:"Objects",
palabra:"BOOK"
},

{
categoria:"Nature",
palabra:"TREE"
},

{
categoria:"Food",
palabra:"APPLE"
}

];

let indice = 0;
let score = 0;

const categoriaHTML =
document.getElementById("categoria");

const palabraHTML =
document.getElementById("palabraMezclada");

const respuestaHTML =
document.getElementById("respuesta");

const scoreHTML =
document.getElementById("score");

cargarPalabra();
function mezclar(texto){

    return texto
        .split("")
        .sort(()=>Math.random()-0.5)
        .join("");

}
function cargarPalabra(){

    if(indice >= palabras.length){

        finalizarJuego();

        return;
    }

    categoriaHTML.innerText =
    palabras[indice].categoria;

    palabraHTML.innerText =
    mezclar(
        palabras[indice].palabra
    );

    respuestaHTML.value = "";

}
function verificar(){

    let respuesta =
    respuestaHTML.value
    .toUpperCase()
    .trim();

    let correcta =
    palabras[indice].palabra;

    if(respuesta === correcta){

        score += 10;

        scoreHTML.innerText =
        score;

        indice++;

        cargarPalabra();

    }else{

        alert(
            "❌ Incorrect!"
        );

    }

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
        "🏆 Finished!\n\n" +
        "Score: " + score
    );

    window.location.href =
    "../index.html";

}