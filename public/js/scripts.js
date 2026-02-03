/**
 *  Envia a tarefa a ser cadastrada para o back-end
 */
function criarTarefa() {
    alert('envia os dados para a rota /cadastrar');
}

/**
 *  Envia o prompt para a API do Gemini 
 */
function gerarDescricao() {
    alert('Mensagem2')

}

/**
 *  Buscando os dados no nosso back-end
 */

fetch("http://127.0.0.1:5000/tarefas")
    .then( resposta => resposta.json())
    .then( html => {
        document.querySelector('#lista').innerHTML = html;
    })

