const p = document.getElementById("barradeferramenta");
const resultado = document.getElementById("resultado");
const ferramentas = [
    "Chave de fenda",
    "Martelo",
    "Serra"
];

function pesquisar() {
    const termo = p.value;
    resultado.innerHTML = "";
    for (let i = 0; i < ferramentas.length; i++) {
        if (ferramentas[i].includes(termo)) {
            resultado.innerHTML += `<p>${ferramentas[i]}</p>`;
            resultado.style.border = "3px solid black";
        }
    }
}

