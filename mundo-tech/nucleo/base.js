// Base da plataforma: registro de módulos, carregamento de arquivos e progresso.
// Tudo funciona abrindo o arquivo com dois cliques (file://), sem servidor e sem internet.
window.MundoTech = window.MundoTech || {};

(function (MT) {
  // Endereço do repositório (link do topo) e do site no GitHub Pages, de onde sai o .zip de cada módulo.
  MT.config = {
    repositorio: 'https://github.com/felippevz/mundo-tech-extensao',
    site: 'https://felippevaz.dev/mundo-tech-extensao/',
  };

  MT.catalogo = [];
  MT.modulos = {};

  MT.registrarModulo = function (modulo) {
    MT.modulos[modulo.id] = Object.assign({}, modulo, { arquivos: modulo.aulas, aulas: [] });
  };

  MT.registrarAula = function (moduloId, aula) {
    MT.modulos[moduloId].aulas.push(aula);
  };

  MT.parametro = function (nome) {
    return new URLSearchParams(location.search).get(nome);
  };

  MT.idValido = function (id) {
    return typeof id === 'string' && /^[a-z0-9-]+$/.test(id);
  };

  MT.carregarScript = function (src) {
    return new Promise(function (resolve, reject) {
      const script = document.createElement('script');
      script.src = src;
      script.onload = resolve;
      script.onerror = function () { reject(new Error('Não foi possível abrir ' + src)); };
      document.head.appendChild(script);
    });
  };

  // Carrega o módulo e as aulas na ordem definida em modulo.js.
  MT.carregarModulo = async function (id) {
    if (!MT.idValido(id)) throw new Error('Módulo inválido.');
    await MT.carregarScript('modulos/' + id + '/modulo.js');
    const modulo = MT.modulos[id];
    for (const arquivo of modulo.arquivos) {
      await MT.carregarScript('modulos/' + id + '/aulas/' + arquivo + '.js');
    }
    return modulo;
  };

  MT.linkDownload = function (id) {
    const arquivo = 'mundo-tech-' + id + '.zip';
    // No site, o .zip está ao lado das páginas. Na cópia baixada (file://), o link aponta para o site.
    if (/^https?:$/.test(location.protocol)) return 'baixar/' + arquivo;
    return MT.config.site ? MT.config.site + 'baixar/' + arquivo : 'dist/' + arquivo;
  };

  MT.escapar = function (texto) {
    return String(texto)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  };

  // Texto das aulas: `código`, **negrito**, *itálico* e linha em branco para novo parágrafo.
  // Quem escreve aula não precisa saber escapar HTML.
  MT.formatar = function (texto) {
    const paragrafos = Array.isArray(texto) ? texto : String(texto).split(/\n\s*\n/);
    return paragrafos.map(function (p) {
      const html = MT.escapar(p.trim())
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\*([^*]+)\*/g, '<em>$1</em>');
      return '<p>' + html + '</p>';
    }).join('');
  };

  // Atalho para criar elementos sem montar HTML em string.
  MT.el = function (tag, atributos, ...filhos) {
    const elemento = document.createElement(tag);
    Object.entries(atributos || {}).forEach(function ([nome, valor]) {
      if (valor === false || valor === null || valor === undefined) return;
      if (nome === 'html') elemento.innerHTML = valor;
      else if (nome.startsWith('ao')) elemento.addEventListener(nome.slice(2), valor);
      else if (valor === true) elemento.setAttribute(nome, '');
      else elemento.setAttribute(nome, valor);
    });
    filhos.flat().forEach(function (filho) {
      if (filho !== null && filho !== undefined) elemento.append(filho);
    });
    return elemento;
  };

  // Progresso fica só neste computador. Nada é enviado para lugar nenhum.
  const memoria = {};
  MT.progresso = {
    ler: function (moduloId) {
      const chave = 'mundotech:v1:' + moduloId;
      try {
        return JSON.parse(localStorage.getItem(chave)) || { aulas: {} };
      } catch (erro) {
        return memoria[chave] || { aulas: {} };
      }
    },
    salvar: function (moduloId, dados) {
      const chave = 'mundotech:v1:' + moduloId;
      memoria[chave] = dados;
      try {
        localStorage.setItem(chave, JSON.stringify(dados));
      } catch (erro) { /* navegação privada: segue só em memória */ }
    },
    aula: function (dados, aulaId) {
      dados.aulas[aulaId] = dados.aulas[aulaId] || { etapa: 0, codigos: {}, feitas: [], concluida: false };
      return dados.aulas[aulaId];
    },
    concluidas: function (moduloId) {
      return Object.values(MT.progresso.ler(moduloId).aulas).filter(function (a) { return a.concluida; }).length;
    }
  };

  MT.marca = '<svg class="marca-icone" viewBox="0 0 40 40" aria-hidden="true">'
    + '<circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" stroke-width="3"/>'
    + '<path d="M2 20h7M31 20h7M20 2c-5 5-7.5 11-7.5 18M20 2c5 5 7.5 11 7.5 18M20 38c-5-5-7.5-11-7.5-18M20 38c5-5 7.5-11 7.5-18" fill="none" stroke="currentColor" stroke-width="2" opacity=".55"/>'
    + '<path d="M16.5 14.5 11 20l5.5 5.5M23.5 14.5 29 20l-5.5 5.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'
    + '</svg>';

  // O padrão é o tema claro. Quem preferir troca no botão do topo, e a escolha fica guardada.
  function temaGuardado() {
    try { return localStorage.getItem('mundotech:tema'); } catch (erro) { return null; }
  }
  function aplicarTema(tema) {
    if (tema === 'escuro') document.documentElement.setAttribute('data-tema', 'escuro');
    else document.documentElement.removeAttribute('data-tema');
  }
  aplicarTema(temaGuardado());

  MT.montarCabecalho = function (destino) {
    destino.innerHTML = '<a class="pular" href="#conteudo">Pular para o conteúdo</a>'
      + '<header class="topo"><div class="topo-interno">'
      + '<a class="marca" href="index.html">' + MT.marca + '<span>Mundo Tech</span></a>'
      + '<nav class="topo-nav" aria-label="Principal">'
      + '<a href="index.html#modulos">Módulos</a>'
      + '<a href="index.html#participe">Como participar</a>'
      + (MT.config.repositorio ? '<a href="' + MT.escapar(MT.config.repositorio) + '">GitHub</a>' : '')
      + '<button class="botao-tema" type="button"></button>'
      + '</nav></div></header>';

    const botao = destino.querySelector('.botao-tema');
    const rotular = function () {
      botao.textContent = document.documentElement.getAttribute('data-tema') === 'escuro' ? 'Tema claro' : 'Tema escuro';
    };
    botao.addEventListener('click', function () {
      const novo = document.documentElement.getAttribute('data-tema') === 'escuro' ? 'claro' : 'escuro';
      aplicarTema(novo);
      try { localStorage.setItem('mundotech:tema', novo); } catch (erro) { /* vale só nesta página */ }
      rotular();
    });
    rotular();
  };

  MT.montarRodape = function (destino) {
    destino.innerHTML = '<footer class="rodape"><div class="rodape-interno">'
      + '<p><strong>Mundo Tech</strong> é um projeto aberto e independente, feito por estudantes e por quem mais quiser colaborar.</p>'
      + '<p>Código sob licença MIT. Conteúdo das aulas sob licença CC BY 4.0.</p>'
      + '</div></footer>';
  };
})(window.MundoTech);
