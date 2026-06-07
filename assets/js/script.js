// Seletor da Seção About (section)
const about = document.querySelector('#about');

// Seletor da Seção Projects (Carrossel)
const swiperWrapper = document.querySelector('.projects-swiper .swiper-wrapper');
const groupSwiperWrapper = document.querySelector('.group-projects-swiper .swiper-wrapper');

// Seletor do Formulário
const formulario = document.querySelector('#formulario');

// Regex de validação do e-mail
const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

// Função para buscar os dados do Perfil do GitHub
async function getAboutGithub() {
  try {
    const resposta = await fetch('https://api.github.com/users/luannaalcantara');
    const perfil = await resposta.json();

    about.innerHTML = '';

    about.innerHTML = `
      <div class="about-heading">
        <div>
          <span class="section-chip">01 - Sobre</span>
          <h2>Sobre mim</h2>
        </div>
        <p>// dev que pensa em hierarquia, designer que pensa em performance.</p>
      </div>

      <div class="about-body">
        <figure class="about-image">
          <img src="${perfil.avatar_url}" alt="Foto do perfil - ${perfil.name}">
        </figure>

        <article class="about-content">
         
          <p>Depois de construir uma trajetória no Design, percebi que era hora de buscar novos desafios, mais qualidade de vida e espaço para crescer. Decidi recalcular a rota e mergulhei de cabeça no desenvolvimento Full Stack.</p>

          <p>Hoje, meu foco é evoluir tanto na estruturação do Back-end quanto no Front-end, que é onde eu me divirto de verdade vendo as ideias ganharem forma técnica e estética. Sei que tenho um universo de coisas para aprender pela frente, mas trago a maturidade de quem sabe trabalhar com foco e dedicação mesmo em cenários de alta demanda.</p>

          <p>Fora do mundo dos códigos, você provavelmente vai me encontrar jogando videogame, maratonando alguma série ou debatendo o livro do mês no clube do livro que faço parte.</p>

          <p>Bora bater um papo e crescer juntos?</p>

        <div class="about-buttons-data">
          <div class="buttons-container">
            <a href="https://github.com/luannaalcantara" target="_blank" rel="noopener noreferrer" class="botao"> GitHub </a>
                        <a href="https://www.linkedin.com/in/luanna-alc%C3%A2ntara/" target="_blank"rel="noopener noreferrer" class="botao-outline">LinkedIn</a>
          </div>

          <div class="data-container">
            <div class="data-item">
              <span class="data-number">${perfil.followers}</span>
              <span class="data-label">Seguidores</span>
            </div>
            <div class="data-item">
              <span class="data-number">${perfil.public_repos}</span>
              <span class="data-label">Repositórios</span>
            </div>
          </div>
        </div>
        </article>
      </div>
    `;
  } catch (error) {
    console.error('Erro ao buscar dados do GitHub:', error);
  }
}

async function getProjectsGithub() {
  try {
    const [reposUsuario, reposGrupo] = await Promise.all([
      fetch('https://api.github.com/users/luannaalcantara/repos?sort=updated&per_page=100'),
      fetch('https://api.github.com/users/twostacktech/repos?sort=updated&per_page=100')
    ]);

    const meusRepositorios = await reposUsuario.json();
    const repositoriosGrupo = await reposGrupo.json();

    const projetosIndividuais = meusRepositorios
      .slice(0, 6);

    const projetosEmGrupo = repositoriosGrupo
      .filter(repositorio => !repositorio.fork)
      .slice(0, 6);

    renderizarProjetos(projetosIndividuais, swiperWrapper);
    renderizarProjetos(projetosEmGrupo, groupSwiperWrapper);

    // Inicia o Carrossel
    // Função de inicialização do Carrossel - Swiper
    iniciarSwiper('.projects-swiper');
    iniciarSwiper('.group-projects-swiper');

  } catch (error) {
    console.error('Erro ao buscar repositórios:', error);
  }
}

// SWIPER//
function iniciarSwiper(seletor) {
  new Swiper(seletor, {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    watchOverflow: true,

    breakpoints: {
      769: {
        slidesPerView: 2,
      },
      1025: {
        slidesPerView: 3,
      }
    },

    navigation: {
      nextEl: `${seletor} .swiper-button-next`,
      prevEl: `${seletor} .swiper-button-prev`,
    },

    pagination: {
      el: `${seletor} .swiper-pagination`,
      clickable: true,
    },

    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
  });
}

function ehProjetoEmGrupo(repositorio) {
  const termos = ['grupo', 'equipe', 'team', 'integrador', 'projeto-final', 'projeto final'];
  const nome = repositorio.name.toLowerCase();
  const descricao = (repositorio.description || '').toLowerCase();
  const topics = repositorio.topics.join(' ').toLowerCase();

  return termos.some(termo =>
    nome.includes(termo) || descricao.includes(termo) || topics.includes(termo)
  );
}

function renderizarProjetos(repositorios, wrapper) {
  if (!wrapper) return;

  wrapper.innerHTML = '';

  const linguagens = {
    'JavaScript': 'javascript',
    'TypeScript': 'typescript',
    'Python': 'python',
    'Java': 'java',
    'HTML': 'html',
    'CSS': 'css',
    'PHP': 'php',
    'C#': 'csharp',
    'Go': 'go',
    'Kotlin': 'kotlin',
    'Swift': 'swift',
    'C': 'c',
    'C++': 'c_plus',
    'GitHub': 'github'
  };

  repositorios.forEach(repositorio => {
    const linguagem = repositorio.language || 'GitHub';
    const logo = linguagens[linguagem] ?? linguagens['GitHub'];
    const urlLogo = `./assets/icons/languages/${logo}.svg`;

    const nomeFormatado = repositorio.name
      .replace(/[-_]/g, ' ')
      .replace(/[^a-zA-Z0-9\s]/g, '')
      .toUpperCase();

    const truncar = (texto, limite) => texto.length > limite
      ? texto.substring(0, limite) + '...'
      : texto;

    const descricao = repositorio.description
      ? truncar(repositorio.description, 100)
      : 'Projeto desenvolvido no GitHub';

    const tags = repositorio.topics.length > 0
      ? repositorio.topics.slice(0, 3).map(topic => `<span class="tag">${topic}</span>`).join('')
      : `<span class="tag">${linguagem}</span>`;

    const botaoDeploy = repositorio.homepage
      ? `<a href="${repositorio.homepage}" target="_blank" class="botao-outline botao-sm">Deploy</a>`
      : '';

    const botoesAcao = `
      <div class="project-buttons">
        <a href="${repositorio.html_url}" target="_blank" class="botao botao-sm">
          GitHub
        </a>
        ${botaoDeploy}
      </div>
    `;

    wrapper.innerHTML += `
      <div class="swiper-slide">
        <article class="project-card">
          <div class="project-image">
            <img src="${urlLogo}"
              alt="Icone ${linguagem}"
              onerror="this.onerror=null; this.src='./assets/icons/languages/github.svg';">
          </div>

          <div class="project-content">
            <h3>${nomeFormatado}</h3>
            <p>${descricao}</p>
            <div class="project-tags">${tags}</div>
            ${botoesAcao}
          </div>
        </article>
      </div>
    `;
  });
}
// Função de Validação do Formulário
formulario.addEventListener('submit', function (event) {
  event.preventDefault();

  document.querySelectorAll('form span')
    .forEach(span => span.innerHTML = '');

  let isValid = true;

  const nome = document.querySelector('#nome');
  const erroNome = document.querySelector('#erro-nome');

  if (nome.value.trim().length < 3) {
    erroNome.innerHTML = 'O Nome deve ter no mínimo 3 caracteres.';
    if (isValid) nome.focus();
    isValid = false;
  }

  const email = document.querySelector('#email');
  const erroEmail = document.querySelector('#erro-email');

  if (!email.value.trim().match(emailRegex)) {
    erroEmail.innerHTML = 'Digite um e-mail válido.';
    if (isValid) email.focus();
    isValid = false;
  }

  const assunto = document.querySelector('#assunto');
  const erroAssunto = document.querySelector('#erro-assunto');

  if (assunto.value.trim().length < 5) {
    erroAssunto.innerHTML = 'O Assunto deve ter no mínimo 5 caracteres.';
    if (isValid) assunto.focus();
    isValid = false;
  }

  const mensagem = document.querySelector('#mensagem');
  const erroMensagem = document.querySelector('#erro-mensagem');

  if (mensagem.value.trim().length === 0) {
    erroMensagem.innerHTML = 'A mensagem não pode ser vazia.';
    if (isValid) mensagem.focus();
    isValid = false;
  }

  if (isValid) {
    const submitButton = formulario.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = 'Enviando...';

    formulario.submit()
  }
});


// EXECUÇÃO //
getAboutGithub();
getProjectsGithub();
