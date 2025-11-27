// Pegando os elementos
const input = document.getElementById("mensagemInput");
const botao = document.getElementById("botaoMostrar");

// Evento de clique no botão
botao.addEventListener("click", function () {
    
    const texto = input.value; // pega o texto digitado

    Swal.fire({
        title: 'Mensagem digitada:',
        text: texto,
        icon: 'info'
    });

});

