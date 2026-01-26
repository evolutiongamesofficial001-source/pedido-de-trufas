const trufasFixas = [];

let trufas = [];
let total = 0;
let quantidade = 0;
let frete = 6;

const lista = document.getElementById("lista-trufas");

async function carregarTrufas() {
    try {
        const res = await fetch(
            "https://like-deslike-e-comentario-default-rtdb.firebaseio.com/trufas.json"
        );
        const data = await res.json();

        if (data) {
            trufas = Object.values(data).map(t => ({
                nome: t.nome,
                pequena: t.pequena || null,
                grande: t.grande || null,
                itens: []
            }));
        }

        criarLista();
    } catch {
        criarLista();
    }
}

function criarLista() {
    lista.innerHTML = "";

    trufas.forEach((trufa, index) => {
        const div = document.createElement("div");
        div.className = "trufa";

        let html = `<h3>${trufa.nome}</h3>`;

        ["pequena", "grande"].forEach(t => {
            if (!trufa[t]) return;

            html += `
                <div class="linha">
                    <select id="casca-${index}-${t}">
                        <option value="preta">Casca Preta</option>
                        <option value="branca">Casca Branca</option>
                    </select>
                    <button onclick="add(${index}, '${t}')">
                        + ${t} R$ ${trufa[t].toFixed(2)}
                    </button>
                    <button onclick="remover(${index}, '${t}')">-</button>
                    <span id="q-${index}-${t}">0</span>
                </div>
            `;
        });

        div.innerHTML = html;
        lista.appendChild(div);
    });
}

function add(index, tamanho) {
    const trufa = trufas[index];
    const casca = document.getElementById(`casca-${index}-${tamanho}`).value;
    const preco = trufa[tamanho];

    trufa.itens.push({ tamanho, casca, preco });
    total += preco;
    quantidade++;

    atualizarResumo();
    atualizarQtd(index, tamanho);
}

function remover(index, tamanho) {
    const trufa = trufas[index];
    const i = trufa.itens.findIndex(i => i.tamanho === tamanho);
    if (i === -1) return;

    total -= trufa.itens[i].preco;
    trufa.itens.splice(i, 1);
    quantidade--;

    atualizarResumo();
    atualizarQtd(index, tamanho);
}

function atualizarQtd(index, tamanho) {
    const qtd = trufas[index].itens.filter(i => i.tamanho === tamanho).length;
    document.getElementById(`q-${index}-${tamanho}`).innerText = qtd;
}

function atualizarResumo() {
    frete = quantidade >= 20 ? 0 : 6;
    document.getElementById("quantidade").innerText = quantidade;
    document.getElementById("total").innerText = total.toFixed(2);
    document.getElementById("frete").innerText = frete.toFixed(2);
    document.getElementById("final").innerText = (total + frete).toFixed(2);
}

// ENTREGA / RETIRADA
function atualizarEntrega() {
    const tipo = document.getElementById("tipoEntrega").value;
    document.getElementById("retirada").style.display = tipo === "Retirada" ? "block" : "none";
    document.getElementById("entrega").style.display = tipo === "Entrega" ? "block" : "none";
}

// COPIAR ENDEREÇO
function copiarEndereco() {
    const texto = "Bairro Jardim Ana Carolina, Rua Franklin Machado de Oliveira, 30";
    navigator.clipboard.writeText(texto);
    alert("Endereço copiado!");
}

function finalizarPedido() {
    const nome = document.getElementById("nome").value.trim();
    const pagamento = document.getElementById("pagamento").value;
    const tipoEntrega = document.getElementById("tipoEntrega").value;

    if (!nome) return alert("Digite seu nome");
    if (!pagamento) return alert("Selecione o pagamento");
    if (quantidade === 0) return alert("Adicione ao menos uma trufa");

    let endereco = "";

    if (tipoEntrega === "Retirada") {
        endereco = "Bairro Jardim Ana Carolina, Rua Franklin Machado de Oliveira, 30";
    } else {
        const rua = document.getElementById("rua").value;
        const bairro = document.getElementById("bairro").value;
        const numero = document.getElementById("numero").value;
        if (!rua || !bairro || !numero) return alert("Preencha o endereço");
        endereco = `${rua}, ${numero} - ${bairro}`;
    }

    const agora = new Date();

    const pedido = {
        nome,
        pagamento,
        tipo_entrega: tipoEntrega,
        endereco,
        quantidade,
        total: total.toFixed(2),
        frete: frete.toFixed(2),
        valor_final: (total + frete).toFixed(2),
        data: agora.toLocaleDateString("pt-BR"),
        hora: agora.toLocaleTimeString("pt-BR")
    };

    fetch("https://trufas-da-ana-default-rtdb.firebaseio.com/pedidos.json", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pedido)
    })
    .then(() => {
        alert("Pedido enviado!");
        location.reload();
    });
}

carregarTrufas();
