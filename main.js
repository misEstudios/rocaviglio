const fondo = document.getElementById("fondo");
let indexFoto = 1;

setInterval(() => {
    if (indexFoto >= 5) {
        indexFoto = 1;
    } else {
        indexFoto++;
    }
    fondo.style.backgroundImage = `url(./img/old-town-panama${indexFoto}.jpg)`;
}, 3500)