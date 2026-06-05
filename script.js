let buscarInput = document.querySelector("#search")


async function buscar(){
    try {
        let erro = document.querySelector("#errotxt")
        let search = buscarInput.value 

        let procurar = await fetch(`https://dragonball-api.com/api/characters?name=${search}`)
        let dados = await procurar.json()

        if (dados.length === 0){
            erro.textContent = "Personagem não encontrado!"
        }else {
            erro.textContent = ""
        }

        let divCards = document.querySelector("#container_cards")
        divCards.innerHTML = ""

        dados.forEach(function(personagem){
            divCards.innerHTML += `
                <div class="cards">
                <img src="${personagem.image}">
                <p class="card-name">${personagem.name}</p>
                <p class="card-race">${personagem.race} · ${personagem.gender}</p>
                <p class="card-affiliation">${personagem.affiliation}</p>
                <p class="card-ki">⚡ KI:${personagem.ki}</p>
                </div>
            `
        })
    }
    catch(err) {
        console.log(err)
    }

    
}