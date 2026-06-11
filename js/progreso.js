function obtenerNivel(puntos){

    if(puntos >= 1000) return 10;
    if(puntos >= 800) return 8;
    if(puntos >= 600) return 6;
    if(puntos >= 400) return 4;
    if(puntos >= 200) return 2;

    return 1;
}

function obtenerMedalla(puntos){

    if(puntos >= 1000)
        return "👑 English Master";

    if(puntos >= 500)
        return "🥇 Gold";

    if(puntos >= 300)
        return "🥈 Silver";

    if(puntos >= 100)
        return "🥉 Bronze";

    return "None";
}

function cargarProgreso(){

    let puntos =
    parseInt(
        localStorage.getItem("puntos")
    ) || 0;

    let juegos =
    parseInt(
        localStorage.getItem("juegos")
    ) || 0;

    document.getElementById("puntos").innerText =
    puntos;

    document.getElementById("nivel").innerText =
    obtenerNivel(puntos);

    document.getElementById("medalla").innerText =
    obtenerMedalla(puntos);

    document.getElementById("juegos").innerText =
    juegos;
}