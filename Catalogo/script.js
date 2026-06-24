const botao = document.getElementById('btnMensagem');
const mensagem = document.getElementById('mensagem');

if (botao && mensagem) {
  botao.addEventListener('click', () => {
    mensagem.textContent = 'Hoje é um ótimo dia para saborear algo especial!';
  });
}
