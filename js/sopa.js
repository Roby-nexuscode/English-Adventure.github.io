const palabras = [
    "APPLE",
    "DOG",
    "BOOK",
    "CAR"
];

const matriz = [

['A','P','P','L','E','R','T','Y','U','I'],
['D','O','G','W','Q','A','S','D','F','G'],
['B','O','A','K','H','J','K','L','Z','X'],
['C','A','T','V','B','N','M','Q','W','E'],
['R','T','Y','U','I','O','C','A','R','D'],
['F','G','H','J','K','L','Q','W','E','R'],
['T','Y','U','I','O','P','A','S','D','F'],
['G','H','J','K','L','Q','W','E','R','T'],
['Y','U','B','O','O','K','S','D','F','G'],
['H','J','K','L','Q','W','E','R','T','Y']

];

const tablero =
document.getElementById("tablero");

const listaPalabras =
document.getElementById("listaPalabras");

let seleccionActual = "";

let encontradas = [];

palabras.forEach(palabra=>{

    let li =
    document.createElement("li");

    li.id = palabra;

    li.innerText = palabra;

    listaPalabras.appendChild(li);

});


matriz.forEach(fila=>{

    fila.forEach(letra=>{

        const celda =
        document.createElement("div");

        celda.classList.add("celda");

        celda.innerText = letra;

        celda.onclick =
        ()=> seleccionar(celda);

        tablero.appendChild(celda);

    });

});

function seleccionar(celda){

    if(
        celda.classList.contains(
            "encontrada"
        )
    ){
        return;
    }

    celda.classList.add(
        "seleccionada"
    );

    seleccionActual +=
    celda.innerText;

    comprobar();

}


function comprobar(){

    if(
        palabras.includes(
            seleccionActual
        )
    ){

        encontradas.push(
            seleccionActual
        );

        document
        .getElementById(
            seleccionActual
        )
        .style.textDecoration =
        "line-through";

        document
        .querySelectorAll(
            ".seleccionada"
        )
        .forEach(celda=>{

            celda.classList.remove(
                "seleccionada"
            );

            celda.classList.add(
                "encontrada"
            );

        });

        seleccionActual = "";

        verificarVictoria();

    }

    if(
        seleccionActual.length > 10
    ){

        limpiarSeleccion();

    }

}

function limpiarSeleccion(){

    document
    .querySelectorAll(
        ".seleccionada"
    )
    .forEach(celda=>{

        celda.classList.remove(
            "seleccionada"
        );

    });

    seleccionActual = "";

}

function verificarVictoria(){

    if(
        encontradas.length ===
        palabras.length
    ){

        let puntos =
        parseInt(
        localStorage.getItem(
        "puntos"
        )) || 0;

        puntos += 100;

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
            "🏆 Word Search Completed!\n\n+100 Points"
            );

            window.location.href =
            "../index.html";

        },500);

    }

}

