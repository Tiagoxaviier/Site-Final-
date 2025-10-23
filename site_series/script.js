// Seleciona o formulário
const formulario = document.querySelector('.sugestao');

// Função para mostrar mensagem ao enviar o formulário
function mostrarMensagem(event) {
    event.preventDefault();
    const nome = document.getElementById('nome').value; //pega o nome adicionado pelo usuario
    const serie = document.getElementById('serie-filme').value; // agora a serie 
    alert(`Obrigado, ${nome}! Sua sugestão "${serie}" foi enviada com sucesso!`); // manda uma mensagem de sucesso e o nome da serie 
    formulario.reset();
}

formulario.addEventListener('submit', mostrarMensagem);

// Função para alterar a cor de fundo
function alterarCorDeFundo() {
    const cores = ['#1a1a1a', '#2e003e', '#003366', '#004d00', '#660000']; // sao as cores disponiveis 
    const corAleatoria = cores[Math.floor(Math.random() * cores.length)]; // gera a aleatoriedade das cores
    document.body.style.background = corAleatoria;
}

// Cria botão dinamicamente
const botaoTema = document.createElement('button');
botaoTema.textContent = "Alterar Tema";
botaoTema.classList.add('botao-tema'); // só adiciona a classe, estilo vai no CSS
botaoTema.addEventListener('click', alterarCorDeFundo);
document.body.appendChild(botaoTema);

// Função para mostrar a data e hora atual no rodapé
function mostrarDataAtual() {
    const rodape = document.querySelector('.rodape .nome');

    // Cria um elemento <p> para a data/hora
    const dataHora = document.createElement('p');
    dataHora.id = 'data-hora-rodape';

    // Atualiza a data/hora a cada segundo
    setInterval(() => {
        const agora = new Date();
        const dia = String(agora.getDate()).padStart(2, '0');
        const mes = String(agora.getMonth() + 1).padStart(2, '0'); // meses começam do 0
        const ano = agora.getFullYear();
        const hora = String(agora.getHours()).padStart(2, '0');
        const minutos = String(agora.getMinutes()).padStart(2, '0');
        const segundos = String(agora.getSeconds()).padStart(2, '0');

        dataHora.textContent = `Data/Hora atual: ${dia}/${mes}/${ano} ${hora}:${minutos}:${segundos}`;
    }, 1000);

    rodape.appendChild(dataHora);
}

// Chama a função para iniciar
mostrarDataAtual();
