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
categoria:"Transport",
palabra:"CAR"
}

];

const juego =
palabras[
Math.floor(
Math.random()*palabras.length
)
];

let palabra =
juego.palabra;

let categoria =
juego.categoria;

let errores = 0;

let maxErrores = 6;

let letrasAdivinadas = [];

const categoriaHTML =
document.getElementById("categoria");

const palabraHTML =
document.getElementById("palabra");

const tecladoHTML =
document.getElementById("teclado");

const intentosHTML =
document.getElementById("intentos");

const dibujoHTML =
document.getElementById("dibujo");

categoriaHTML.innerText =
categoria;

actualizarPalabra();

crearTeclado();

actualizarDibujo();
function crearTeclado(){

const letras =
"ABCDEFGHIJKLMNOPQRSTUVWXYZ";

for(let letra of letras){

    const boton =
    document.createElement("button");

    boton.innerText = letra;

    boton.className =
    "btn btn-primary letra";

    boton.addEventListener(
        "click",
        ()=> seleccionarLetra(
            letra,
            boton
        )
    );

    tecladoHTML.appendChild(
        boton
    );

}

}
function seleccionarLetra(
letra,
boton
){

boton.disabled = true;

if(
palabra.includes(letra)
){

    letrasAdivinadas.push(
        letra
    );

}else{

    errores++;

    actualizarDibujo();

}

actualizarPalabra();

comprobarEstado();

}
function actualizarPalabra(){

let texto = "";

for(let letra of palabra){

    if(
    letrasAdivinadas.includes(
        letra
    )
    ){

        texto += letra + " ";

    }else{

        texto += "_ ";
    }

}

palabraHTML.innerText =
texto;

intentosHTML.innerText =
maxErrores - errores;

}
function actualizarDibujo(){

const dibujos = [

`
 +---+
 |   |
     |
     |
     |
     |
=========
`,

`
 +---+
 |   |
 O   |
     |
     |
     |
=========
`,

`
 +---+
 |   |
 O   |
 |   |
     |
     |
=========
`,

`
 +---+
 |   |
 O   |
/|   |
     |
     |
=========
`,

`
 +---+
 |   |
 O   |
/|\\  |
     |
     |
=========
`,

`
 +---+
 |   |
 O   |
/|\\  |
/    |
     |
=========
`,

`
 +---+
 |   |
 O   |
/|\\  |
/ \\  |
     |
=========
`

];

dibujoHTML.innerText =
dibujos[errores];

}
function comprobarEstado(){

const gano =
palabra
.split("")
.every(letra =>
letrasAdivinadas.includes(
letra
));

if(gano){

    let puntos =
    parseInt(
    localStorage.getItem(
    "puntos"
    )) || 0;

    puntos += 50;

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

    setTimeout(()=>{

        alert(
        "🎉 You Win!\n\n" +
        "Word: " +
        palabra +
        "\n\n+50 Points"
        );

        location.reload();

    },300);

}

if(
errores >= maxErrores
){

    setTimeout(()=>{

        alert(
        "❌ Game Over\n\n" +
        "Word: " +
        palabra
        );

        location.reload();

    },300);

}

}
