let up = 0
let left = 0
console.log("Hola Mundo");
// Detectar teclas
document.addEventListener("keydown",controlTeclas);
function controlTeclas(evento){
    let tecla = evento.key
    if (tecla == "ArrowUp"){
        up = up-5
        console.log(up)
    }
    if (tecla == "ArrowDown"){
        up = up+5
        console.log(up)
    }
    if (tecla == "ArrowRight"){
        left = left+5
        console.log(left)
    }
    if (tecla == "ArrowLeft"){
        left = left-5
        console.log(left)
    }
}
