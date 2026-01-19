const URL = "https://contas-trufas-default-rtdb.firebaseio.com/usuarios.json";

function cadastrar() {
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;
    const telefone = document.getElementById("telefone").value;
    const cidade = document.getElementById("cidade").value;

    if (!nome || !email || !senha || !telefone || !cidade) {
        alert("Preencha todos os campos");
        return;
    }

    fetch(URL, {
        method: "POST",
        body: JSON.stringify({
            nome,
            email,
            senha,
            telefone,
            cidade
        })
    })
    .then(() => {
        alert("Conta criada com sucesso!");
        window.location.href = "login.html";
    })
    .catch(() => {
        alert("Erro ao criar conta");
    });
}
