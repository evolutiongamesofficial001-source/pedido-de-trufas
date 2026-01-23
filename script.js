// ===== SABORES FIXOS =====
const trufasFixas = [
    { nome: "Brigadeiro", pequena: 3, grande: 6 },
    { nome: "Brigadeiro Branco", pequena: 3, grande: 6 },
    { nome: "Ninho", pequena: 4, grande: 7 },
    { nome: "Maracujá", pequena: 4, grande: 7 },
    { nome: "Morango Trufado", grande: 7 }
];

let trufas = [];
let total = 0;
let quantidade = 0;
let frete = 6;

const lista = document.getElementById("lista-trufas");

// ===== BUSCAR DO FIREBASE =====
async function carregarTrufas() {
    try {
        const res = await fetch(
            "https://like-deslike-e-comentario-default-rtdb.firebaseio.com/trufas.json"
        );
        const data = await res.json();

        const trufasServidor = [];

        if (data) {
            Object.values(data).forEach(t => {
                trufasServidor.push({
                    nome: t.nome,
                    pequena: t.pequena || null,
                    grande: t.grande || null
                });
            });
        }

        // junta fixas + servidor
        trufas = [...trufasFixas, ...trufasServidor];

        criarLista();
    } catch (e) {
        console.error("Erro ao carregar sabores", e);
        trufas = [...trufasFixas];
        criarLista();
    }
}

// ===== CRIAR LISTA =====
function criarLista() {
    lista.innerHTML = "";

    trufas.forEach((trufa, index) => {
        trufa.itens = [];

        const div = document.createElement("div");
        div.className = "trufa";

        let html = `<h3>${trufa.nome}</h3>`;

        ["pequena", "grande"].forEach(tamanho => {
            if (!trufa[tamanho]) return;

            html += `
                <div class="linha">
                    <select id="casca-${index}-${tamanho}">
                        <option value="preta">Casca Preta</option>
                        <option value="branca">Casca Branca</option>
                    </select>

                    <button onclick="add(${index}, '${tamanho}')">
                        + ${tamanho} R$ ${trufa[tamanho].toFixed(2)}
                    </button>

                    <button onclick="remover(${index}, '${tamanho}')">-</button>

                    <span id="q-${index}-${tamanho}">0</span>
                </div>
            `;
        });

        div.innerHTML = html;
        lista.appendChild(div);
    });
}

// ===== ADICIONAR =====
function add(index, tamanho) {
    const trufa = trufas[index];
    const casca = document.getElementById(`casca-${index}-${tamanho}`).value;
    const preco = trufa[tamanho];

    trufa.itens.push({ tamanho, casca, preco });
    total += preco;
    quantidade++;

    atualizarQtd(index, tamanho);
    atualizarResumo();
}

// ===== REMOVER =====
function remover(index, tamanho) {
    const trufa = trufas[index];
    const i = trufa.itens.findIndex(i => i.tamanho === tamanho);
    if (i === -1) return;

    total -= trufa.itens[i].preco;
    trufa.itens.splice(i, 1);
    quantidade--;

    atualizarQtd(index, tamanho);
    atualizarResumo();
}

function atualizarQtd(index, tamanho) {
    const trufa = trufas[index];
    const qtd = trufa.itens.filter(i => i.tamanho === tamanho).length;
    document.getElementById(`q-${index}-${tamanho}`).innerText = qtd;
}

// ===== RESUMO =====
function atualizarResumo() {
    frete = quantidade >= 20 ? 0 : 6;

    document.getElementById("quantidade").innerText = quantidade;
    document.getElementById("total").innerText = total.toFixed(2);
    document.getElementById("frete").innerText = frete.toFixed(2);
    document.getElementById("final").innerText = (total + frete).toFixed(2);
}

// ===== FINALIZAR =====
function finalizarPedido() {
    const nome = document.getElementById("nome").value.trim();
    if (!nome) return alert("Digite seu nome");
    if (quantidade === 0) return alert("Adicione ao menos uma trufa");

    const blocos = [];

    trufas.forEach(trufa => {
        if (trufa.itens.length === 0) return;

        const mapa = {};

        trufa.itens.forEach(item => {
            const chave = `${item.tamanho}-${item.casca}-${item.preco}`;
            if (!mapa[chave]) {
                mapa[chave] = { ...item, qtd: 0 };
            }
            mapa[chave].qtd++;
        });

        const partes = Object.values(mapa).map(i =>
            `${i.qtd}x ${i.tamanho} (casca ${i.casca}) R$${i.preco}`
        );

        blocos.push(`${trufa.nome}: ${partes.join(", ")}`);
    });

    const agora = new Date();

    const pedido = {
        nome,
        pedido: blocos.join(" | "),
        quantidade_total: quantidade,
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
        alert("Pedido enviado com sucesso!");
        location.reload();
    })
    .catch(() => alert("Erro ao enviar pedido"));
}

// ===== INICIAR =====
carregarTrufas();
