
const carrosseis = document.querySelectorAll(".carrossel-materiais");

carrosseis.forEach((carrossel) => {
    let arrastando = false;
    let inicioX = 0;
    let rolagemInicial = 0;

    carrossel.addEventListener("mousedown", (evento) => {
        arrastando = true;
        inicioX = evento.pageX;
        rolagemInicial = carrossel.scrollLeft;
    });

    window.addEventListener("mouseup", () => {
        arrastando = false;
    });

    carrossel.addEventListener("mouseleave", () => {
        arrastando = false;
    });

    carrossel.addEventListener("mousemove", (evento) => {
        if (!arrastando) return;

        evento.preventDefault();

        const distancia = evento.pageX - inicioX;
        carrossel.scrollLeft = rolagemInicial - distancia;
    });
});

//Controle da fonte

// Controle da fonte

const aumentarFonte = document.getElementById("aumentarFonte");
const diminuirFonte = document.getElementById("diminuirFonte");
const resetarFonte = document.getElementById("resetarFonte");

let tamanhoFonte = 1;

// Guardamos os tamanhos originais dos elementos
const elementosTexto = document.querySelectorAll("body *");

const fontesOriginais = [];

elementosTexto.forEach(function(elemento) {

    // Ignora o menu de acessibilidade e elementos que não são textos
    if (
        elemento.closest(".controle-fonte") ||
        ["IMG", "PICTURE", "SOURCE", "SCRIPT", "STYLE"].includes(elemento.tagName)
    ) {
        return;
    }

    // Guardamos o tamanho original de cada elemento
    const fonteOriginal = parseFloat(getComputedStyle(elemento).fontSize);

    fontesOriginais.push({
        elemento: elemento,
        tamanho: fonteOriginal
    });
});

// Função para aplicar o tamanho
function aplicarFonte() {

    fontesOriginais.forEach(function(item) {

        item.elemento.style.fontSize =
            (item.tamanho * tamanhoFonte) + "px";

    });

}

// Aumentar
aumentarFonte.addEventListener("click", function() {

    if (tamanhoFonte < 2) {
        tamanhoFonte = Math.min(2, tamanhoFonte + 0.1);
        aplicarFonte();
    }

});

// Diminuir
diminuirFonte.addEventListener("click", function() {

    if (tamanhoFonte > 0.8) {
        tamanhoFonte = Math.max(0.8, tamanhoFonte - 0.1);
        aplicarFonte();
    }

});

// Restaurar
resetarFonte.addEventListener("click", function() {

    tamanhoFonte = 1;

    fontesOriginais.forEach(function(item) {
        item.elemento.style.fontSize = "";
    });

});

const acessibilidade = document.getElementById("acessibilidade");
const alternarAcessibilidade = document.getElementById("alternarAcessibilidade");

alternarAcessibilidade.addEventListener("click", function() {

    acessibilidade.classList.toggle("fechado");

    if (acessibilidade.classList.contains("fechado")) {
        alternarAcessibilidade.innerHTML = "&#9664;";
        alternarAcessibilidade.setAttribute("aria-expanded", "false");
        alternarAcessibilidade.setAttribute("aria-label", "Abrir menu de acessibilidade");
    } else {
        alternarAcessibilidade.innerHTML = "&#9654;";
        alternarAcessibilidade.setAttribute("aria-expanded", "true");
        alternarAcessibilidade.setAttribute("aria-label", "Fechar menu de acessibilidade");
    }

});
