// Editor de código sem dependências e a prévia que mostra o resultado ao lado.
(function (MT) {
  const VAZIAS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);

  function realcarTag(tag) {
    const fim = tag.endsWith('>') ? tag.slice(tag.endsWith('/>') ? -2 : -1) : '';
    const corpo = fim ? tag.slice(0, -fim.length) : tag;
    const nome = corpo.match(/^<\/?[^\s]*/)[0];
    const resto = corpo.slice(nome.length).replace(/([^\s=]+)(=)?("[^"]*"?|'[^']*'?)?/g, function (_, atributo, igual, valor) {
      return '<span class="t-atributo">' + MT.escapar(atributo) + '</span>'
        + (igual || '')
        + (valor ? '<span class="t-valor">' + MT.escapar(valor) + '</span>' : '');
    });
    return '<span class="t-tag">' + MT.escapar(nome) + '</span>' + resto
      + (fim ? '<span class="t-tag">' + MT.escapar(fim) + '</span>' : '');
  }

  MT.realcar = function (codigo) {
    const padrao = /<!--[\s\S]*?(?:-->|$)|<![^>]*>?|<\/?[a-zA-Z][^>]*>?/g;
    let saida = '';
    let posicao = 0;
    let achado;
    while ((achado = padrao.exec(codigo))) {
      saida += MT.escapar(codigo.slice(posicao, achado.index));
      saida += achado[0].startsWith('<!--')
        ? '<span class="t-comentario">' + MT.escapar(achado[0]) + '</span>'
        : achado[0].startsWith('<!')
          ? '<span class="t-comentario">' + MT.escapar(achado[0]) + '</span>'
          : realcarTag(achado[0]);
      posicao = achado.index + achado[0].length;
    }
    return saida + MT.escapar(codigo.slice(posicao));
  };

  // Procura o erro mais comum de quem está começando: tag aberta e não fechada.
  MT.avisoDeTags = function (codigo) {
    const limpo = codigo.replace(/<!--[\s\S]*?(-->|$)/g, '');
    if (/<[a-zA-Z][^<>]*$/.test(limpo)) return 'A última tag está sem o sinal >. Toda tag termina com >.';
    const padrao = /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)(?:\s[^<>]*)?>/g;
    const abertas = [];
    let achado;
    while ((achado = padrao.exec(limpo))) {
      const nome = achado[2].toLowerCase();
      if (VAZIAS.has(nome)) continue;
      if (!achado[1]) {
        abertas.push(nome);
      } else if (abertas[abertas.length - 1] === nome) {
        abertas.pop();
      } else if (abertas.includes(nome)) {
        return 'A tag <' + abertas[abertas.length - 1] + '> foi aberta, mas não foi fechada com </' + abertas[abertas.length - 1] + '>.';
      } else {
        return 'Existe um </' + nome + '> sem o <' + nome + '> que abre essa tag.';
      }
    }
    if (abertas.length) {
      const ultima = abertas[abertas.length - 1];
      return 'A tag <' + ultima + '> foi aberta, mas não foi fechada com </' + ultima + '>.';
    }
    return null;
  };

  MT.Editor = function (destino, opcoes) {
    const linhas = MT.el('div', { class: 'editor-linhas', 'aria-hidden': 'true' });
    const codigo = MT.el('code');
    const realce = MT.el('pre', { class: 'editor-realce', 'aria-hidden': 'true' }, codigo);
    const area = MT.el('textarea', {
      class: 'editor-area',
      spellcheck: 'false',
      autocapitalize: 'off',
      autocomplete: 'off',
      autocorrect: 'off',
      wrap: 'off',
      'aria-label': opcoes.rotulo || 'Editor de código',
      'aria-describedby': opcoes.descricao
    });
    destino.append(MT.el('div', { class: 'editor' }, linhas, MT.el('div', { class: 'editor-campo' }, realce, area)));

    function desenhar() {
      codigo.innerHTML = MT.realcar(area.value) + '\n';
      const total = area.value.split('\n').length;
      if (linhas.childElementCount !== total) {
        linhas.textContent = Array.from({ length: total }, function (_, i) { return i + 1; }).join('\n');
      }
      sincronizar();
    }

    function sincronizar() {
      realce.scrollTop = area.scrollTop;
      realce.scrollLeft = area.scrollLeft;
      linhas.scrollTop = area.scrollTop;
    }

    function inserir(texto) {
      // execCommand mantém o Ctrl+Z funcionando; setRangeText é a alternativa.
      if (!document.execCommand('insertText', false, texto)) {
        area.setRangeText(texto, area.selectionStart, area.selectionEnd, 'end');
        area.dispatchEvent(new Event('input'));
      }
    }

    area.addEventListener('input', function () {
      desenhar();
      if (opcoes.aoMudar) opcoes.aoMudar(area.value);
    });
    area.addEventListener('scroll', sincronizar);

    // Esc solta o foco do Tab, para quem navega só pelo teclado conseguir sair do editor.
    let tabLivre = false;
    area.addEventListener('keydown', function (evento) {
      if (evento.key === 'Escape') {
        tabLivre = true;
      } else if (evento.key === 'Tab' && !tabLivre && !evento.shiftKey) {
        evento.preventDefault();
        inserir('  ');
      } else if (evento.key === 'Enter') {
        const antes = area.value.slice(0, area.selectionStart);
        const recuo = antes.slice(antes.lastIndexOf('\n') + 1).match(/^\s*/)[0];
        evento.preventDefault();
        inserir('\n' + recuo);
      } else if (evento.key !== 'Shift') {
        tabLivre = false;
      }
    });

    this.area = area;
    Object.defineProperty(this, 'valor', {
      get: function () { return area.value; },
      set: function (texto) {
        area.value = texto;
        area.scrollTop = 0;
        area.scrollLeft = 0;
        desenhar();
      }
    });
    this.valor = opcoes.valor || '';
  };

  // Coloca o endereço base logo no início para `recursos/foto.svg` funcionar na prévia.
  function montarDocumento(codigo, pastaBase) {
    if (!pastaBase) return codigo;
    const base = '<base href="' + MT.escapar(new URL(pastaBase, location.href).href) + '">';
    return /<head[^>]*>/i.test(codigo)
      ? codigo.replace(/<head[^>]*>/i, function (tag) { return tag + base; })
      : base + codigo;
  }

  // O código roda em um iframe sem permissão de script: mostra a página, mas não executa nada.
  MT.criarPrevia = function (iframe, opcoes) {
    let espera = null;
    iframe.setAttribute('sandbox', 'allow-same-origin');

    iframe.addEventListener('load', function () {
      let doc = null;
      try { doc = iframe.contentDocument; } catch (erro) { doc = null; }
      if (doc) {
        // Links e formulários não saem da área de resultado.
        ['click', 'submit'].forEach(function (tipo) {
          doc.addEventListener(tipo, function (evento) {
            if (tipo === 'submit' || (evento.target.closest && evento.target.closest('a'))) evento.preventDefault();
          });
        });
      }
      if (opcoes.aoCarregar) opcoes.aoCarregar(doc);
    });

    return {
      atualizar: function (codigo, imediato) {
        clearTimeout(espera);
        const aplicar = function () { iframe.srcdoc = montarDocumento(codigo, opcoes.pastaBase); };
        if (imediato) aplicar();
        else espera = setTimeout(aplicar, 250);
      }
    };
  };

  function normalizar(texto) {
    return String(texto || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  }

  function passaNaRegra(elemento, regra) {
    const texto = normalizar(elemento.textContent);
    if (regra.temTexto && !texto) return false;
    if (regra.textoContem && !texto.includes(normalizar(regra.textoContem))) return false;
    if (regra.textoDiferente && texto === normalizar(regra.textoDiferente)) return false;
    if (regra.atributo) {
      const valor = elemento.getAttribute(regra.atributo);
      if (!valor || !valor.trim()) return false;
      if (regra.atributoContem && !normalizar(valor).includes(normalizar(regra.atributoContem))) return false;
    }
    return true;
  }

  // Lê as regras declaradas na aula. Veja CONTRIBUTING.md para a lista completa.
  MT.verificar = function (doc, codigo, regras) {
    return regras.map(function (regra) {
      let ok = true;
      if (regra.codigoContem) ok = normalizar(codigo).includes(normalizar(regra.codigoContem));
      if (ok && regra.seletor) {
        const achados = Array.from(doc.querySelectorAll(regra.seletor)).filter(function (el) { return passaNaRegra(el, regra); });
        const minimo = regra.minimo === undefined ? 1 : regra.minimo;
        ok = achados.length >= minimo && (regra.maximo === undefined || achados.length <= regra.maximo);
      }
      return { descricao: regra.descricao, ok: ok };
    });
  };

  MT.documentoDe = function (doc, codigo) {
    return doc || new DOMParser().parseFromString(codigo, 'text/html');
  };
})(window.MundoTech);
