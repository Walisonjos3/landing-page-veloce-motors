# 🏎️ Veloce Motors

Landing page institucional e vitrine interativa desenvolvida para a **Veloce Motors** (marca fictícia de veículos esportivos, SUVs e elétricos). O projeto foi construído do zero com foco em prática sólida de fundamentos de front-end, manipulação do DOM, animações em CSS e design responsivo.

🔗 **Acesse o projeto online:** [Veloce Motors — GitHub Pages](https://walisonjos3.github.io/veloce-motors/) *(atualize o link após ativar o GitHub Pages)*

---

## ✨ Funcionalidades

- **Navegação fixa com efeito glassmorphism:** cabeçalho translúcido com `backdrop-filter` e rolagem suave (`scroll-behavior: smooth`) entre as seções.
- **Carrossel interativo de destaques:** troca dinâmica entre modelos em destaque com controle de direção via variáveis CSS (`--calculo`), transições escalonadas (`transition-delay`), indicadores visuais e contador numérico.
- **Seção de lançamento exclusivo:** apresentação do modelo destaque com métricas de desempenho (0–100 km/h, potência e autonomia).
- **Vitrine com filtro por categoria:** filtragem instantânea entre **Todos**, **Esportivos**, **SUVs** e **Elétricos** via manipulação de atributos `data-*` e classes CSS.
- **Modal dinâmico de especificações:** leitura sob demanda dos dados de cada veículo ao clicar em *"Ver detalhes"*, exibindo ficha técnica, preço e botão de ação integrado.
- **Agendamento de test-drive integrado:** ao clicar em *"Agendar Test-Drive"* dentro do modal de um veículo, o formulário de contato é preenchido automaticamente com o modelo selecionado.
- **Layout responsivo:** adaptação de tipografia, espaçamentos, posicionamento de controles e grade de modelos para diferentes tamanhos de tela.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** estruturação semântica (`header`, `main`, `section`, `article`, `footer`, `form`) e atributos personalizados (`data-*`).
- **CSS3:** variáveis customizadas (`:root`), cálculos dinâmicos (`calc()`), Flexbox, posicionamento absoluto/relativo, transições e animações baseadas em estado (`.active`), glassmorphism e Media Queries.
- **JavaScript (Vanilla JS):** seleção e manipulação do DOM, eventos de clique, controle de estado do carrossel, filtragem de elementos e preenchimento dinâmico do modal e do formulário.

---

## 📂 Estrutura do Projeto

```text
veloce-motors/
├── assets/
│   └── image/
│       ├── carros/
│       │   ├── eletricos/
│       │   ├── esportivos/
│       │   └── suvs/
│       ├── arrow-botao.svg
│       └── arrow.svg
├── script/
│   └── script.js
├── style/
│   └── style.css
├── index.html
└── README.md
```

---

## 🚀 Como Executar Localmente

1. Clone este repositório:
   ```bash
   git clone https://github.com/walisonjos3/veloce-motors.git
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd veloce-motors
   ```
3. Abra o arquivo `index.html` diretamente no navegador ou utilize a extensão **Live Server** no VS Code.

---

## 👨‍💻 Autor

Desenvolvido por **Walison José** como parte dos estudos práticos em desenvolvimento Front-End.

- GitHub: [@walisonjos3](https://github.com/walisonjos3)
