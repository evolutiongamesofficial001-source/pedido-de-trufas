const trufas = [
    { nome: "Brigadeiro", pequena: 3, grande: 6 },
    { nome: "Brigadeiro Branco", pequena: 3, grande: 6 },
    { nome: "Ninho", pequena: 4, grande: 7 },
    { nome: "Maracujá", pequena: 4, grande: 7 },
    { nome: "Morango Trufado", grande: 7 }
];

let total = 0;
let quantidade = 0;
let frete = 6;

const lista = document.getElementById("lista-trufas");

trufas.forEach((trufa, index) => {
    trufa.qtdPequena = 0;
    trufa.qtdGrande = 0;

    const div = document.createElement("div");
    div.className = "trufa";

    let html = `<h3>${trufa.nome}</h3>`;

    if (trufa.pequena) {
        html += `
        <div class="opcoes">
            <button onclick="add(${index}, 'pequena')">
                Pequena R$ ${trufa.pequena.toFixed(2)}
            </button>
        </div>
        <div class="contador">Pequena: <span id="p-${index}">0</span></div>
        `;
    }

    if (trufa.grande) {
        html += `
        <div class="opcoes">
            <button onclick="add(${index}, 'grande')">
                Grande R$ ${trufa.grande.toFixed(2)}
            </button>
        </div>
        <div class="contador">Grande: <span id="g-${index}">0</span></div>
        `;
    }

    div.innerHTML = html;
    lista.appendChild(div);
});

function add(index, tamanho) {
    const trufa = trufas[index];

    if (tamanho === "pequena") {
        total += trufa.pequena;
        trufa.qtdPequena++;
        document.getElementById(`p-${index}`).innerText = trufa.qtdPequena;
    }

    if (tamanho === "grande") {
        total += trufa.grande;
        trufa.qtdGrande++;
        document.getElementById(`g-${index}`).innerText = trufa.qtdGrande;
    }

    quantidade++;
    atualizarResumo();
}

function atualizarResumo() {
    frete = quantidade >= 20 ? 0 : 6;

    document.getElementById("total").innerText = total.toFixed(2);
    document.getElementById("frete").innerText = frete.toFixed(2);
    document.getElementById("final").innerText = (total + frete).toFixed(2);
    document.getElementById("quantidade").innerText = quantidade;
}

function finalizarPedido() {
    alert(
        `Quantidade: ${quantidade}\n` +
        `Total: R$ ${total.toFixed(2)}\n` +
        `Frete: R$ ${frete.toFixed(2)}\n` +
        `Valor Final: R$ ${(total + frete).toFixed(2)}`
    );
}
