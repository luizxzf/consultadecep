const cepInput = document.getElementById("cep");
const btnBuscar = document.getElementById("buscarCep");
const erro = document.getElementById("erro");


const logradouro = document.getElementById("logradouro");
const bairro = document.getElementById("bairro");
const cidade = document.getElementById("cidade");
const uf = document.getElementById("uf");


async function buscarCEP() {
    const cep = cepInput.value.trim();

    erro.textContent = "";
    limparCampos();


    if (cep.length !== 8 || isNaN(cep)) {
        erro.textContent = "CEP inválido! Digite apenas 8 números.";
        return;
    }

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

        const data = await response.json();

        if (data.erro) {
            erro.textContent = "CEP não encontrado!";
            return;
        }

    
        logradouro.value = data.logradouro;
        bairro.value = data.bairro;
        cidade.value = data.localidade;
        uf.value = data.uf;

    } catch (error) {
        erro.textContent = "Erro ao buscar o CEP. Tente novamente.";
    }
}

function limparCampos() {
    logradouro.value = "";
    bairro.value = "";
    cidade.value = "";
    uf.value = "";
}

cepInput.addEventListener("blur", buscarCEP);

btnBuscar.addEventListener("click", buscarCEP);
