const CHAVE = "203c26af"; 

const campoNome = document.getElementById('campo-nome');
const botaoClicar = document.getElementById('botao-clicar');
const saidaDados = document.getElementById('saida-de-dados');

function mostrarMensagem(texto, ehErro = true) {
    saidaDados.innerHTML = `<p class="texto-feedback" style="color: ${ehErro ? '#d9534f' : '#008cba'};">${texto}</p>`;
}

async function buscarFilme() {
    const nomeFilme = campoNome.value.trim();

    if (nomeFilme === "") {
        mostrarMensagem("Por favor, digite o nome de algum filme.", true);
        return;
    }

    mostrarMensagem("Aguardando a resposta...", false);

    
    const url = `https://www.omdbapi.com/?s=${encodeURIComponent(nomeFilme)}&apikey=${CHAVE}`;

    try {
        const resposta = await fetch(url);
        
        if (!resposta.ok) {
            throw new Error(`Erro na conexão: ${resposta.status}`);
        }

        const dados = await resposta.json();

        
        if (dados.Response === "False" || !dados.Search) {
            
            throw new Error("Não encontrei nada com esse nome! Tente outra palavra-chave.");
        }

        
        colocarDadosNaTela(dados.Search);

    } catch (erro) {
        console.error("Problema:", erro);
        mostrarMensagem(`Houve um erro na busca: ${erro.message}`);
    }
}


function colocarDadosNaTela(listaDeFilmes) {
    saidaDados.innerHTML = '';

    
    let htmlTotal = '';

    listaDeFilmes.forEach(filme => {
     
        const htmlFilme = `
            <div class="cartao-filme cartao-lista">
                <img class="imagem-poster" 
                     src="${filme.Poster !== 'N/A' ? filme.Poster : 'https://via.placeholder.com/120x180?text=Sem+Poster'}" 
                     alt="Poster do filme ${filme.Title}">
                <div class="texto-do-filme">
                    <h2>${filme.Title} (${filme.Year})</h2>
                    <p>Tipo: **${filme.Type.toUpperCase()}**</p>
                    <p>ID IMDB: ${filme.imdbID}</p>
                    <hr>
                </div>
            </div>
        `;
        htmlTotal += htmlFilme;
    });

    saidaDados.innerHTML = htmlTotal;
}

botaoClicar.addEventListener('click', buscarFilme);