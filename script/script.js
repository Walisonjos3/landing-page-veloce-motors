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

// VALIDAÇÃO EM TEMPO REAL DO E-MAIL + ENVIO SIMULADO DO CONTATO
const formularioContato = document.querySelector('#form-contato');
const campoNome = document.querySelector('#nome');
const campoEmail = document.querySelector('#email');
const campoModelo = document.querySelector('#modelo');
const feedbackEmail = document.querySelector('#feedback-email');
const mensagemContato = document.querySelector('#mensagem-contato');

// TODO: Quando conectar um serviço real de envio de e-mail,
// coloque aqui o e-mail ou endpoint da pessoa responsável pela Veloce Motors.
const EMAIL_RESPONSAVEL = 'contato@velocemotors.com.br';

// Verifica formato básico de e-mail: texto antes do '@', '@' único, texto depois do '@' e '.' no domínio
function validarFormatoEmail(valorEmail) {
    const textoLimpo = valorEmail.trim();
    const indiceArroba = textoLimpo.indexOf('@');

    if (indiceArroba <= 0) {
        return false;
    }

    if (textoLimpo.indexOf('@', indiceArroba + 1) !== -1) {
        return false;
    }

    const parteDominio = textoLimpo.slice(indiceArroba + 1);
    const indicePonto = parteDominio.indexOf('.');
    const ultimoPonto = parteDominio.lastIndexOf('.');

    if (indicePonto <= 0 || ultimoPonto === parteDominio.length - 1) {
        return false;
    }

    if (textoLimpo.includes(' ')) {
        return false;
    }

    return true;
}

if (campoEmail && feedbackEmail) {
    campoEmail.addEventListener('input', () => {
        const valorAtual = campoEmail.value.trim();

        feedbackEmail.classList.remove('valido', 'invalido');

        if (valorAtual === '') {
            feedbackEmail.textContent = '';
            return;
        }

        const emailValido = validarFormatoEmail(valorAtual);

        if (emailValido) {
            feedbackEmail.textContent = 'E-mail válido';
            feedbackEmail.classList.add('valido');
        } else {
            feedbackEmail.textContent = 'E-mail inválido';
            feedbackEmail.classList.add('invalido');
        }
    });
}

if (formularioContato) {
    formularioContato.addEventListener('submit', (evento) => {
        evento.preventDefault();

        const nomeDigitado = campoNome.value.trim();
        const emailDigitado = campoEmail.value.trim();
        const modeloEscolhido = campoModelo.value;
        const textoModeloEscolhido = campoModelo.options[campoModelo.selectedIndex].text;

        mensagemContato.classList.remove('sucesso', 'erro');

        if (!nomeDigitado || !emailDigitado || !modeloEscolhido) {
            mensagemContato.textContent = 'Preencha seu nome, e-mail e selecione um modelo de interesse.';
            mensagemContato.classList.add('erro');
            return;
        }

        const emailValido = validarFormatoEmail(emailDigitado);

        if (!emailValido) {
            mensagemContato.textContent = 'Digite um e-mail válido antes de solicitar o atendimento.';
            mensagemContato.classList.add('erro');
            if (feedbackEmail) {
                feedbackEmail.textContent = 'E-mail inválido';
                feedbackEmail.classList.remove('valido');
                feedbackEmail.classList.add('invalido');
            }
            return;
        }

        // Simulação de envio para demonstração no portfólio
        const dadosAtendimento = {
            destinatario: EMAIL_RESPONSAVEL,
            clienteNome: nomeDigitado,
            clienteEmail: emailDigitado,
            modelo: modeloEscolhido,
            modeloLabel: textoModeloEscolhido
        };

        console.log('Simulação de envio de atendimento:', dadosAtendimento);

        mensagemContato.textContent =
            `Solicitação registrada para ${nomeDigitado} (${textoModeloEscolhido}). ` +
            `Em produção, este envio será direcionado para ${EMAIL_RESPONSAVEL}.`;
        mensagemContato.classList.add('sucesso');

        formularioContato.reset();
        if (feedbackEmail) {
            feedbackEmail.textContent = '';
            feedbackEmail.classList.remove('valido', 'invalido');
        }
    });
}

// FILTRO DA VITRINI DE CARROS

function iniciarFiltrosVitrine() {
    const botoesFiltro = document.querySelectorAll('.btn-modelos button');
    const cardsVitrine = document.querySelectorAll('#modelos .card-car');

    for (let i = 0; i < botoesFiltro.length; i++) {
        botoesFiltro[i].addEventListener('click', () => {
            const textoBotao = botoesFiltro[i].textContent.trim().toLowerCase();

            // Atualiza qual botão está ativo
            for (let j = 0; j < botoesFiltro.length; j++) {
                botoesFiltro[j].classList.remove('btn-active');
                botoesFiltro[j].classList.add('btn-modelo');
            }
            botoesFiltro[i].classList.remove('btn-modelo');
            botoesFiltro[i].classList.add('btn-active');

            // Verifica o span de categoria de cada card
            for (let k = 0; k < cardsVitrine.length; k++) {
                const spanCategoria = cardsVitrine[k].querySelector('.text-modelo-destaque');
                const textoCategoria = spanCategoria ? spanCategoria.textContent.trim().toLowerCase() : '';

                if (textoBotao === 'todos') {
                    cardsVitrine[k].classList.remove('oculto');
                } else if (textoBotao === 'esportivos' && textoCategoria.includes('esportiv')) {
                    cardsVitrine[k].classList.remove('oculto');
                } else if (textoBotao === 'suvs' && textoCategoria.includes('suv')) {
                    cardsVitrine[k].classList.remove('oculto');
                } else if (textoBotao === 'elétricos' && (textoCategoria.includes('elétric') || textoCategoria.includes('eletric'))) {
                    cardsVitrine[k].classList.remove('oculto');
                } else {
                    cardsVitrine[k].classList.add('oculto');
                }
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', iniciarFiltrosVitrine);


// MODAL DE DETALHES DO CARRO

function iniciarModalDetalhes() {
    const modalFundo = document.querySelector('#modal-carro');
    const botaoFechar = document.querySelector('#fechar-modal');
    const botaoIrContato = document.querySelector('#ir-contato-modal');
    const botoesVerDetalhes = document.querySelectorAll('#modelos .info-destaque button');

    const modalImagem = document.querySelector('#modal-imagem');
    const modalCategoria = document.querySelector('#modal-categoria');
    const modalNome = document.querySelector('#modal-nome');
    const modalAno = document.querySelector('#modal-ano');
    const modalDetalhes = document.querySelector('#modal-detalhes');
    const modalPreco = document.querySelector('#modal-preco');
    const selectModelo = document.querySelector('#modelo');

    if (!modalFundo) {
        return;
    }

    function fecharModal() {
        modalFundo.classList.remove('ativo');
        document.body.style.overflow = '';
    }

    for (let i = 0; i < botoesVerDetalhes.length; i++) {
        botoesVerDetalhes[i].addEventListener('click', () => {
            const cardClicado = botoesVerDetalhes[i].closest('.card-car');
            if (!cardClicado) {
                return;
            }

            const imgCard = cardClicado.querySelector('.card-img img');
            const categoriaCard = cardClicado.querySelector('.text-modelo-destaque');
            const nomeCard = cardClicado.querySelector('.card-title h3');
            const anoCard = cardClicado.querySelector('.card-title span');
            const precoCard = cardClicado.querySelector('.info-destaque span');
            const itensDetalhe = cardClicado.querySelectorAll('.card-datalhe .text');

            if (imgCard && modalImagem) {
                modalImagem.src = imgCard.src;
                modalImagem.alt = imgCard.alt;
            }

            if (categoriaCard && modalCategoria) {
                modalCategoria.textContent = categoriaCard.textContent.trim();
            }

            if (nomeCard && modalNome) {
                modalNome.textContent = nomeCard.textContent.trim();
            }

            if (anoCard && modalAno) {
                modalAno.textContent = anoCard.textContent.trim();
            }

            if (precoCard && modalPreco) {
                modalPreco.textContent = precoCard.textContent.trim();
            }

            if (modalDetalhes) {
                modalDetalhes.innerHTML = '';
                for (let j = 0; j < itensDetalhe.length; j++) {
                    const linha = document.createElement('p');
                    linha.textContent = itensDetalhe[j].textContent.trim();
                    modalDetalhes.appendChild(linha);
                }
            }

            // Se existir opção no <select id="modelo"> com o mesmo nome do carro, já deixa selecionado
            if (selectModelo && nomeCard) {
                const nomeMinusculo = nomeCard.textContent.trim().toLowerCase();
                for (let k = 0; k < selectModelo.options.length; k++) {
                    const valorOpcao = selectModelo.options[k].value.trim().toLowerCase();
                    if (valorOpcao === nomeMinusculo) {
                        selectModelo.value = selectModelo.options[k].value;
                        break;
                    }
                }
            }

            modalFundo.classList.add('ativo');
            document.body.style.overflow = 'hidden';
        });
    }

    if (botaoFechar) {
        botaoFechar.addEventListener('click', fecharModal);
    }

    modalFundo.addEventListener('click', (evento) => {
        if (evento.target === modalFundo) {
            fecharModal();
        }
    });

    if (botaoIrContato) {
        botaoIrContato.addEventListener('click', () => {
            fecharModal();
            const secaoContato = document.querySelector('#contato');
            if (secaoContato) {
                secaoContato.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', iniciarModalDetalhes);