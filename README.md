# 💻 Projeto Portfólio Pessoal

O **Portfólio Pessoal** é um site profissional moderno e minimalista projetado para apresentar minhas habilidades, projetos recentes e canais de contato de forma clara, interativa e totalmente responsiva. 

O grande diferencial deste projeto é a **automação**: ele consome dados dinâmicos da API do GitHub, garantindo que as informações de perfil e os repositórios em destaque estejam sempre atualizados sem a necessidade de manutenção manual no código.

---

## 🚀 Tecnologias Utilizadas

O projeto foi construído utilizando boas práticas de desenvolvimento front-end, semântica e componentização visual:

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23F7DF1E.svg?style=for-the-badge&logo=javascript&logoColor=black)

* **HTML5:** Estruturação semântica focada em acessibilidade e SEO.
* **CSS3:** Layouts modernos (Flexbox/Grid), variáveis globais para fácil manutenção e animações fluidas.
* **JavaScript (ES6+):** Manipulação assíncrona do DOM, consumo de APIs e lógica de validação.
* **Swiper.js:** Biblioteca para o carrossel interativo e responsivo de projetos.
* **Form Submit:** Serviço de envio de e-mails integrado diretamente ao formulário HTML.
* **GitHub API:** Integração assíncrona para listagem dinâmica de repositórios.

---

## 🎯 Funcionalidades Principais

* **Interface Fluid & Responsive:** Experiência visual otimizada para Desktop, Tablet e Mobile.
* **Integração com GitHub API:** Carregamento dinâmico da foto, bio e repositórios direto da plataforma.
* **Carrossel Interativo:** Exibição dos principais projetos com navegação por toque e clique via Swiper.js.
* **Formulário de Contato Inteligente:** Validação robusta no front-end para evitar envios em branco, integrada a uma página dedicada de sucesso (`success.html`).
* **Navegação Fluida:** Menu fixo (*sticky*) com rolagem suave (*smooth scroll*) entre as seções.

---

## 📁 Estrutura de Arquivos

A arquitetura do projeto foi organizada de forma limpa e modular:

```text
portfolio/
│
├── index.html        # Página principal do portfólio
├── success.html      # Página de confirmação de envio do formulário
│
├── assets/
│   ├── css/
│   │   └── styles.css    # Estilizações, variáveis e media queries
│   ├── js/
│   │   └── scripts.js   # Lógica da API, carrossel e validações de formulário
│   ├── img/             # Imagens e ilustrações do projeto
│   └── icons/           # Ícones de linguagens e redes sociais
│
└── README.md

🔧 Executando o Projeto Localmente
Siga os passos abaixo para rodar e testar o projeto em sua máquina:

Pré-requisitos
Um editor de código (recomendado: VS Code)

Extensão Live Server instalada no VS Code

Passo a Passo
Clone o repositório:
git clone https://github.com/luannaalcantara/Portfolio

Acesse a pasta do projeto:
cd Portfolio

Abra no editor:
code .


Inicie o servidor local:
Abra o arquivo index.html, clique com o botão direito em qualquer parte da tela e selecione "Open with Live Server". O site abrirá automaticamente no seu navegador padrão.

🌐 Deploy & Demonstração
O projeto está publicado e pode ser acessado em tempo real através do GitHub Pages:

🔗 https://luannaalcantara.github.io/Portfolio/

✉️ Contribuições e Feedback
Sugestões de melhorias, correções de bugs ou novas ideias são sempre bem-vindas!

Sinta-se à vontade para abrir uma Issue com sua sugestão.

Ou envie um Pull Request com suas alterações.