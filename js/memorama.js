const cartasBase = [

{ id:1, texto:"🍎" },
{ id:1, texto:"APPLE" },

{ id:2, texto:"🐶" },
{ id:2, texto:"DOG" },

{ id:3, texto:"🚗" },
{ id:3, texto:"CAR" },

{ id:4, texto:"🏠" },
{ id:4, texto:"HOUSE" }

];

let cartas =
[...cartasBase]
.sort(()=>Math.random()-0.5);

let tablero =
document.getElementById("tablero");

let primera = null;
let segunda = null;

let bloqueado = false;

let parejas = 0;

cartas.forEach((carta,index)=>{

    const div =
    document.createElement("div");

    div.classList.add(
        "carta",
        "oculta"
    );

    div.dataset.id = carta.id;

    div.dataset.valor = carta.texto;

    div.dataset.index = index;

    div.innerText = carta.texto;

    div.addEventListener(
        "click",
        voltearCarta
    );

    tablero.appendChild(div);

});
function voltearCarta(){

if(
bloqueado ||
!this.classList.contains("oculta")
){
    return;
}

this.classList.remove("oculta");

if(!primera){

    primera = this;

    return;
}

segunda = this;

bloqueado = true;

if(
primera.dataset.id ===
segunda.dataset.id
){

    primera.classList.add(
        "encontrada"
    );

    segunda.classList.add(
        "encontrada"
    );

    parejas++;

    reiniciarTurno();

    if(parejas === 4){

        finalizarJuego();
    }

}else{

    setTimeout(()=>{

        primera.classList.add(
            "oculta"
        );

        segunda.classList.add(
            "oculta"
        );

        reiniciarTurno();

    },1000);

}

}
function reiniciarTurno(){

primera = null;
segunda = null;
bloqueado = false;

}
function finalizarJuego(){

let puntos =
parseInt(
localStorage.getItem("puntos")
) || 0;

puntos += 50;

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

setTimeout(()=>{

    alert(
        "🎉 Congratulations!\n\n" +
        "You earned 50 points!"
    );

    window.location.href =
    "../index.html";

},500);

}