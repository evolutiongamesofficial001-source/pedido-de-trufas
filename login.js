const URL = "https://contas-trufas-default-rtdb.firebaseio.com/usuarios.json";

function login() {
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    if (!email || !senha) {
        alert("Preencha email e senha");
        return;
    }

    fetch(URL)
        .then(res => res.json())
        .then(dados => {
            let encontrado = false;

            for (let id in dados) {
                if (
                    dados[id].email === email &&
                    dados[id].senha === senha
                ) {
                    encontrado = true;
                    break;
                }
            }

            if (encontrado) {
                window.location.href = "pedidos.html";
            } else {
                alert("Email ou senha incorretos");
            }
        })
        .catch(() => {
            alert("Erro ao conectar ao servidor");
        });
}
