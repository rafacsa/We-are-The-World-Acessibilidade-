const contraste = document.getElementById('alto-contraste');
const diminuirFonte = document.getElementById('diminuir-fonte');
const aumentarFonte = document.getElementById('aumentar-fonte');
let tamanhoFonte = 16;

contraste.addEventListener('change', () => {
    document.body.classList.toggle('alto-contraste', contraste.checked);
});

aumentarFonte.addEventListener('click', () => {
    tamanhoFonte = Math.min(tamanhoFonte + 1, 22);
    document.documentElement.style.fontSize = tamanhoFonte + 'px';
});

diminuirFonte.addEventListener('click', () => {
    tamanhoFonte = Math.max(tamanhoFonte - 1, 12);
    document.documentElement.style.fontSize = tamanhoFonte + 'px';
});

document.getElementById('form-ajuda').addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = document.getElementById('nome').value || "Amigo";
    const tipoAjuda = document.getElementById('tipo-ajuda').value;
    const msg = `Obrigado, ${nome}! Registramos seu interesse em: ${tipoAjuda}.`;
    document.getElementById('mensagem-retorno').textContent = msg;
    e.target.reset();
});