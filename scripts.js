// Carrega os dados salvos ao abrir a página
window.onload = function () {

    document.getElementById("nome").value =
        localStorage.getItem("nome") || "";

    document.getElementById("email").value =
        localStorage.getItem("email") || "";

    document.getElementById("cep").value =
        localStorage.getItem("cep") || "";

    document.getElementById("logradouro").value =
        localStorage.getItem("logradouro") || "";

    document.getElementById("bairro").value =
        localStorage.getItem("bairro") || "";

    document.getElementById("cidade").value =
        localStorage.getItem("cidade") || "";

    document.getElementById("estado").value =
        localStorage.getItem("estado") || "";
};

// Busca endereço ao preencher o CEP
document.getElementById("cep").addEventListener("blur", function () {

    let cep = this.value;

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(function (resposta) {
            return resposta.json();
        })
        .then(function (dados) {

            document.getElementById("logradouro").value =
                dados.logradouro;

            document.getElementById("bairro").value =
                dados.bairro;

            document.getElementById("cidade").value =
                dados.localidade;

            document.getElementById("estado").value =
                dados.uf;

            salvarDados();
        })
        .catch(function () {
            alert("Erro ao consultar CEP");
        });
});

// Salvar automaticamente quando alterar qualquer campo
let campos = document.querySelectorAll("input");

campos.forEach(function (campo) {

    campo.addEventListener("input", salvarDados);

});

function salvarDados() {

    localStorage.setItem(
        "nome",
        document.getElementById("nome").value
    );

    localStorage.setItem(
        "email",
        document.getElementById("email").value
    );

    localStorage.setItem(
        "cep",
        document.getElementById("cep").value
    );

    localStorage.setItem(
        "logradouro",
        document.getElementById("logradouro").value
    );

    localStorage.setItem(
        "bairro",
        document.getElementById("bairro").value
    );

    localStorage.setItem(
        "cidade",
        document.getElementById("cidade").value
    );

    localStorage.setItem(
        "estado",
        document.getElementById("estado").value
    );
}