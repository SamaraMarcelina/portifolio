lucide.createIcons();

const cards = document.querySelectorAll('.card-projeto');
const modal = document.getElementById('modal-geral');
const modalImagem = document.getElementById('modal-imagem');
const modalTitulo = document.getElementById('modal-titulo');
const modalDescricao = document.getElementById('modal-descricao');
const modalLink = document.getElementById('modal-link');
const fecharModalBtn = document.getElementById('fecharModal');
const btnFechar = document.getElementById('btn-fechar');

// Abre o modal com dados do card clicado
cards.forEach(card => {
  card.addEventListener('click', () => {
    modalTitulo.textContent = card.dataset.titulo;
    modalDescricao.textContent = card.dataset.descricao;
    modalImagem.style.backgroundImage = `url('${card.dataset.imagem}')`;
    modalLink.href = card.dataset.link;
    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden', 'false');
  });
});

// Fecha o modal
function fecharModal() {
  modal.style.display = 'none';
  modal.setAttribute('aria-hidden', 'true');
}

fecharModalBtn.addEventListener('click', fecharModal);
btnFechar.addEventListener('click', fecharModal);

window.addEventListener('click', e => {
  if (e.target === modal) fecharModal();
});

window.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal.style.display === 'flex') fecharModal();
});


function aplicarMascaraTelefone(valor) {
  valor = valor.replace(/\D/g, ""); // Remove tudo que não for número
  valor = valor.replace(/^(\d{2})(\d)/g, "($1) $2");
  valor = valor.replace(/(\d{5})(\d{4})$/, "$1-$2");
  return valor;
}

// Detecta digitação e aplica máscara automaticamente
const campoTelefone = document.getElementById('telefone');
campoTelefone.addEventListener('input', (e) => {
  e.target.value = aplicarMascaraTelefone(e.target.value);
});

// Validação simples do formulário
document.getElementById('formContato').addEventListener('submit', function(e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const telefone = document.getElementById('telefone').value.trim();
  const email = document.getElementById('email').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();

  if (!nome || !telefone || !email || !mensagem) {
    alert('Por favor, preencha todos os campos.');
    return;
  }

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email)) {
    alert('Digite um e-mail válido.');
    return;
  }

  if (telefone.length < 15) {
    alert('Digite um número de telefone completo.');
    return;
  }

  alert('Mensagem enviada com sucesso!');
  document.getElementById('formContato').reset();
});

function dark() {
  var element = document.body;
  element.classList.toggle("darkmode");
}

function createParticles() {
  const container = document.getElementById("particle-bg");
  if (!container) return;

  for (let i = 0; i < 60; i++) {
    const particle = document.createElement("div");
    particle.classList.add("particle");

    // posição aleatória no eixo X
    particle.style.left = Math.random() * 100 + "vw";

    // tamanho aleatório
    const size = 2 + Math.random() * 5;
    particle.style.width = size + "px";
    particle.style.height = size + "px";

    // duração e atraso variáveis
    particle.style.animationDuration = 3 + Math.random() * 6 + "s";
    particle.style.animationDelay = Math.random() * 5 + "s";

    container.appendChild(particle);
  }
}

createParticles();