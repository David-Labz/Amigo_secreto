let nomes = []
let campo = document.querySelector("input")
let lista = document.querySelector(".name-list")
let resultado = document.querySelector(".result-list")
function adicionarAmigo() {
    let inputName = campo.value
    nomes.push(inputName)
    if(!inputName.trim()){
        alert("Por favor, insira um nome.")
    }
    


    lista.innerHTML = '';
    nomes.forEach((name) => {
         lista.innerHTML += `<li>${name}</li>`
         campo.value = '';
    });
}

function sortearAmigo() {
    lista.innerHTML = ''
    let sorteio = Math.floor(Math.random() * nomes.length)
    resultado.innerHTML = `O amigo secreto sorteado é: ${nomes[sorteio]}`

}