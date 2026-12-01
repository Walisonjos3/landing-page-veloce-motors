
// BLOCO DESTAQUE
const secaoDestaque = document.querySelector('#destaque');
const botaoAnterior = document.querySelector('#prev');
const botaoProximo = document.querySelector('#next');
const itens = secaoDestaque.querySelectorAll('.card-list');
const indicadoresPontos = secaoDestaque.querySelectorAll('.number-indicators ul li');
const contadorNumero = secaoDestaque.querySelector('.number');

let indiceAtual = 0;
const primeiroIndice = 0;
const ultimoIndice = itens.length - 1;

function atualizarCarrossel() {
    const itemAtivoAtual = secaoDestaque.querySelector('.card-list.active');
    const pontoAtivoAtual = secaoDestaque.querySelector('.number-indicators ul li.active');

    if (itemAtivoAtual) {
        itemAtivoAtual.classList.remove('active');
    }

    if (pontoAtivoAtual) {
        pontoAtivoAtual.classList.remove('active');
    }

    itens[indiceAtual].classList.add('active');

    if (indicadoresPontos[indiceAtual]) {
        indicadoresPontos[indiceAtual].classList.add('active');
    }

    if (contadorNumero) {
        contadorNumero.textContent = String(indiceAtual + 1).padStart(2, '0');
    }
}

botaoProximo.addEventListener('click', () => {
    secaoDestaque.style.setProperty('--calculo', '1');
    indiceAtual = indiceAtual + 1 > ultimoIndice ? primeiroIndice : indiceAtual + 1;
    atualizarCarrossel();
});

botaoAnterior.addEventListener('click', () => {
    secaoDestaque.style.setProperty('--calculo', '-1');
    indiceAtual = indiceAtual - 1 < primeiroIndice ? ultimoIndice : indiceAtual - 1;
    atualizarCarrossel();
});

// MENU TOGGLE

document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const linksMenu = document.querySelectorAll('.nav-menu a');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('ativo');
            navMenu.classList.toggle('aberto');
        });

        linksMenu.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('ativo');
                navMenu.classList.remove('aberto');
            });
        });
    } else {
        console.error('Erro: ID menuToggle ou navMenu não encontrado no HTML!');
    }
});