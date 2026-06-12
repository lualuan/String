function primeiraUltimaLetra() {
    let texto = document.getElementById("texto").value;

    document.getElementById("resultado").innerHTML =
        "Primeira letra: " + texto.charAt(0) +
        "<br>Última letra: " + texto.charAt(texto.length - 1);
}

function contarCaracteres() {
    let texto = document.getElementById("texto").value;

    document.getElementById("resultado").innerHTML =
        "Quantidade de caracteres: " + texto.length;
}

function converterMaiusculas() {
    let texto = document.getElementById("texto").value;

    document.getElementById("resultado").innerHTML =
        texto.toUpperCase();
}

function converterMinusculas() {
    let texto = document.getElementById("texto").value;

    document.getElementById("resultado").innerHTML =
        texto.toLowerCase();
}

function verificarJava() {
    let texto = document.getElementById("texto").value;

    if (texto.includes("Java")) {
        document.getElementById("resultado").innerHTML =
            "O texto contém a palavra 'Java'.";
    } else {
        document.getElementById("resultado").innerHTML =
            "O texto não contém a palavra 'Java'.";
    }
}

function substituirPalavra() {
    let texto = document.getElementById("texto").value;

    document.getElementById("resultado").innerHTML =
        texto.replace("Java", "JavaScript");
}

function separarNomes() {
    let texto = document.getElementById("texto").value;

    let nomes = texto.split(",");

    document.getElementById("resultado").innerHTML =
        nomes.join("<br>");
}

function removerEspacos() {
    let texto = document.getElementById("texto").value;

    document.getElementById("resultado").innerHTML =
        texto.trim();
}

function mostrarCincoCaracteres() {
    let texto = document.getElementById("texto").value;

    document.getElementById("resultado").innerHTML =
        texto.substring(0, 5);
}

function posicaoPalavra() {
    let texto = document.getElementById("texto").value;

    let posicao = texto.indexOf("Java");

    document.getElementById("resultado").innerHTML =
        "Posição da palavra 'Java': " + posicao;
}