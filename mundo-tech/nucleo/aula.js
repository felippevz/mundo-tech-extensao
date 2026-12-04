// Página da aula: teoria primeiro, depois a mão na massa com editor, resultado e guia.
(async function (MT) {
  const el = MT.el;
  const raiz = document.getElementById('conteudo');
  MT.montarCabecalho(document.getElementById('cabecalho'));

  const moduloId = MT.parametro('modulo') || 'html';
  let modulo;
  try {
    modulo = await MT.carregarModulo(moduloId);
  } catch (erro) {
    raiz.append(el('div', { class: 'mensagem-erro' },
      el('h1', {}, 'Este módulo não está nesta pasta'),
      el('p', {}, 'Volte para o início e baixe o módulo para estudar neste computador.'),
      el('a', { class: 'botao', href: 'index.html' }, 'Voltar para o início')));
    return;
  }

  const indiceAula = Math.max(0, modulo.aulas.findIndex(function (a) { return a.id === MT.parametro('aula'); }));
  const aula = modulo.aulas[indiceAula];
  const proximaAula = modulo.aulas[indiceAula + 1];
  document.title = aula.titulo + ' · Mundo Tech';

  const dados = MT.progresso.ler(moduloId);
  const estado = MT.progresso.aula(dados, aula.id);
  const salvar = function () { MT.progresso.salvar(moduloId, dados); };

  function linkAula(a, vista) {
    return 'aula.html?modulo=' + moduloId + '&aula=' + a.id + (vista ? '&vista=' + vista : '');
  }

  // Barra da aula
  const abaTeoria = el('button', { class: 'aba', type: 'button', role: 'tab', aoclick: function () { mostrar('teoria'); } }, 'Teoria');
  const abaPratica = el('button', { class: 'aba', type: 'button', role: 'tab', aoclick: function () { mostrar('pratica'); } }, 'Mão na massa');

  let tamanhoFonte = 15;
  try { tamanhoFonte = parseInt(localStorage.getItem('mundotech:fonte'), 10) || 15; } catch (erro) { /* fica o padrão */ }
  function mudarFonte(passo) {
    tamanhoFonte = Math.min(24, Math.max(12, tamanhoFonte + passo));
    try { localStorage.setItem('mundotech:fonte', tamanhoFonte); } catch (erro) { /* segue sem guardar */ }
    document.documentElement.style.setProperty('--fonte-editor', tamanhoFonte + 'px');
  }
  if (tamanhoFonte !== 15) mudarFonte(0);

  raiz.append(el('div', { class: 'barra-aula' },
    el('div', { class: 'barra-titulo' },
      el('a', { href: 'modulo.html?modulo=' + moduloId }, modulo.titulo),
      el('span', { class: 'barra-sep', 'aria-hidden': 'true' }, '/'),
      el('span', {}, 'Aula ' + (indiceAula + 1) + ' de ' + modulo.aulas.length),
      el('strong', {}, aula.titulo)),
    el('div', { class: 'abas', role: 'tablist', 'aria-label': 'Partes da aula' }, abaTeoria, abaPratica)));

  // Teoria
  function blocoTeoria(bloco) {
    if (bloco.exemplo) {
      const codigo = bloco.exemplo.trim();
      const previa = el('iframe', { class: 'exemplo-previa', title: 'Resultado do exemplo' });
      MT.criarPrevia(previa, { pastaBase: 'modulos/' + moduloId + '/' }).atualizar(codigo, true);
      return el('figure', { class: 'exemplo' },
        el('div', { class: 'exemplo-colunas' },
          el('div', {}, el('div', { class: 'exemplo-rotulo' }, 'Código'),
            el('pre', { class: 'exemplo-codigo' }, el('code', { html: MT.realcar(codigo) }))),
          el('div', {}, el('div', { class: 'exemplo-rotulo' }, 'Resultado'), previa)),
        bloco.legenda ? el('figcaption', { html: MT.formatar(bloco.legenda) }) : null);
    }
    if (bloco.aviso) return el('aside', { class: 'aviso', html: MT.formatar(bloco.aviso) });
    return el('section', {},
      bloco.titulo ? el('h2', {}, bloco.titulo) : null,
      el('div', { html: MT.formatar(bloco.texto) }));
  }

  const vistaTeoria = el('article', { class: 'teoria', 'aria-labelledby': 'titulo-aula' },
    el('h1', { id: 'titulo-aula' }, aula.titulo),
    el('p', { class: 'teoria-resumo' }, aula.resumo),
    aula.teoria.map(blocoTeoria),
    el('div', { class: 'teoria-fim' },
      el('p', {}, 'Agora é com você. São ' + aula.etapas.length + ' etapas curtas.'),
      el('button', { class: 'botao botao-forte', type: 'button', aoclick: function () { mostrar('pratica'); } }, 'Ir para a mão na massa')));

  // Mão na massa
  let etapaAtual = Math.min(estado.etapa, aula.etapas.length - 1);
  const pedido = parseInt(MT.parametro('etapa'), 10);
  if (pedido >= 1 && pedido <= aula.etapas.length) etapaAtual = pedido - 1;

  const trilha = el('ol', { class: 'trilha', 'aria-label': 'Etapas da aula' });
  const tituloEtapa = el('h2', { class: 'etapa-titulo', tabindex: '-1' });
  const textoEtapa = el('div', { class: 'etapa-texto' });
  const lista = el('ul', { class: 'checklist', 'aria-live': 'polite' });
  const dica = el('details', { class: 'ajuda' }, el('summary', {}, 'Preciso de uma dica'), el('div', { class: 'ajuda-corpo' }));
  const solucaoCodigo = el('code');
  const solucao = el('details', { class: 'ajuda' },
    el('summary', {}, 'Ver a solução'),
    el('div', { class: 'ajuda-corpo' },
      el('pre', { class: 'exemplo-codigo' }, solucaoCodigo),
      el('button', { class: 'botao botao-leve', type: 'button', aoclick: usarSolucao }, 'Colocar no editor')));
  const botaoAvancar = el('button', { class: 'botao botao-forte botao-largo', type: 'button', disabled: true, aoclick: avancar }, 'Próxima etapa');
  const painelGuia = el('div', { class: 'guia-conteudo' },
    trilha, tituloEtapa, textoEtapa,
    el('h3', { class: 'checklist-titulo' }, 'Para passar de etapa'),
    lista, botaoAvancar, dica, solucao);
  const painelFim = el('div', { class: 'guia-conteudo fim-aula', hidden: true, tabindex: '-1' });

  const avisoTags = el('p', { class: 'aviso-tags', id: 'aviso-tags', role: 'status', hidden: true });
  const areaEditor = el('div', { class: 'painel-corpo' });
  const iframe = el('iframe', { class: 'resultado', title: 'Resultado do seu código' });

  // No celular, editor e resultado dividem o mesmo espaço e a pessoa alterna entre os dois.
  const abaCodigo = el('button', { class: 'aba', type: 'button', role: 'tab', 'aria-selected': 'true', 'aria-controls': 'painel-codigo', aoclick: function () { verNoCelular('codigo'); } }, 'Código');
  const abaResultado = el('button', { class: 'aba', type: 'button', role: 'tab', 'aria-selected': 'false', 'aria-controls': 'painel-resultado', aoclick: function () { verNoCelular('resultado'); } }, 'Resultado');
  const botaoPronto = el('button', { class: 'botao botao-forte botao-pronto', type: 'button', hidden: true, aoclick: avancarNoCelular }, 'Próxima etapa');
  const trocaCelular = el('div', { class: 'troca-celular' },
    el('div', { class: 'abas', role: 'tablist', 'aria-label': 'Mostrar o código ou o resultado' }, abaCodigo, abaResultado),
    botaoPronto);

  const vistaPratica = el('div', { class: 'bancada', 'data-ver': 'codigo' },
    el('aside', { class: 'painel guia', 'aria-label': 'Guia da etapa' }, painelGuia, painelFim),
    trocaCelular,
    el('section', { class: 'painel painel-codigo', id: 'painel-codigo', 'aria-label': 'Editor de código' },
      el('div', { class: 'painel-topo' },
        el('h2', {}, 'Seu código'),
        el('div', { class: 'painel-acoes' },
          el('button', { class: 'botao-mini', type: 'button', 'aria-label': 'Diminuir a letra do editor', aoclick: function () { mudarFonte(-1); } }, 'A-'),
          el('button', { class: 'botao-mini', type: 'button', 'aria-label': 'Aumentar a letra do editor', aoclick: function () { mudarFonte(1); } }, 'A+'),
          el('button', { class: 'botao-mini', type: 'button', aoclick: recomecar }, 'Recomeçar etapa'))),
      areaEditor,
      avisoTags,
      el('p', { class: 'atalho' }, 'Tab cria um recuo. Para sair do editor pelo teclado, aperte Esc e depois Tab.')),
    el('section', { class: 'painel painel-resultado', id: 'painel-resultado', 'aria-label': 'Resultado' },
      el('div', { class: 'painel-topo' }, el('h2', {}, 'Resultado')),
      el('div', { class: 'painel-corpo painel-branco' }, iframe)));

  raiz.append(vistaTeoria, vistaPratica);

  const editor = new MT.Editor(areaEditor, {
    rotulo: 'Editor de código',
    descricao: 'aviso-tags',
    aoMudar: function (codigo) {
      estado.codigos[etapaAtual] = codigo;
      salvar();
      previa.atualizar(codigo);
      mostrarAviso(codigo);
    }
  });

  const previa = MT.criarPrevia(iframe, {
    pastaBase: 'modulos/' + moduloId + '/',
    aoCarregar: function (doc) { conferir(doc); }
  });

  function codigoInicialDa(indice) {
    const etapa = aula.etapas[indice];
    if (etapa.codigo) return etapa.codigo.trim();
    return aula.etapas[indice - 1].solucao.trim();
  }

  function codigoDa(indice) {
    if (estado.codigos[indice] !== undefined) return estado.codigos[indice];
    // Cada etapa continua de onde a pessoa parou na etapa anterior.
    if (!aula.etapas[indice].codigo && estado.codigos[indice - 1] !== undefined) return estado.codigos[indice - 1];
    return codigoInicialDa(indice);
  }

  function mostrarAviso(codigo) {
    const aviso = MT.avisoDeTags(codigo);
    avisoTags.hidden = !aviso;
    avisoTags.textContent = aviso || '';
  }

  function conferir(doc) {
    const etapa = aula.etapas[etapaAtual];
    const resultados = MT.verificar(MT.documentoDe(doc, editor.valor), editor.valor, etapa.verificar);
    lista.replaceChildren(...resultados.map(function (r) {
      return el('li', { class: r.ok ? 'feito' : '' },
        el('span', { class: 'check', 'aria-hidden': 'true' }, r.ok ? '✓' : ''),
        el('span', {}, r.descricao),
        el('span', { class: 'leitor' }, r.ok ? ' (feito)' : ' (falta fazer)'));
    }));
    // O navegador perdoa tag aberta, mas quem está aprendendo só passa com o código correto.
    const tudoCerto = resultados.every(function (r) { return r.ok; }) && !MT.avisoDeTags(editor.valor);
    if (tudoCerto && !estado.feitas.includes(etapaAtual)) {
      estado.feitas.push(etapaAtual);
      salvar();
      desenharTrilha();
    }
    botaoAvancar.disabled = !(tudoCerto || estado.feitas.includes(etapaAtual));
    atualizarPronto();
  }

  // Botão de avançar que aparece junto da troca, para não precisar voltar ao guia no celular.
  function atualizarPronto() {
    botaoPronto.hidden = botaoAvancar.disabled || painelGuia.hidden;
    const ultima = etapaAtual === aula.etapas.length - 1;
    botaoPronto.textContent = (ultima ? 'Concluir' : 'Próxima') + ' ✓';
    botaoPronto.setAttribute('aria-label', botaoAvancar.textContent);
  }

  function verNoCelular(qual) {
    vistaPratica.dataset.ver = qual;
    abaCodigo.setAttribute('aria-selected', String(qual === 'codigo'));
    abaResultado.setAttribute('aria-selected', String(qual === 'resultado'));
  }

  function avancarNoCelular() {
    verNoCelular('codigo');
    avancar();
    vistaPratica.querySelector('.guia').scrollIntoView({ block: 'start' });
  }

  function desenharTrilha() {
    trilha.replaceChildren(...aula.etapas.map(function (etapa, i) {
      const liberada = i === 0 || estado.feitas.includes(i - 1) || estado.feitas.includes(i);
      return el('li', {},
        el('button', {
          type: 'button',
          class: 'trilha-passo' + (i === etapaAtual ? ' atual' : '') + (estado.feitas.includes(i) ? ' feita' : ''),
          disabled: !liberada,
          'aria-current': i === etapaAtual ? 'step' : null,
          'aria-label': 'Etapa ' + (i + 1) + ': ' + etapa.titulo,
          aoclick: function () { irPara(i); }
        }, String(i + 1)));
    }));
  }

  function irPara(indice) {
    etapaAtual = indice;
    estado.etapa = indice;
    salvar();
    const etapa = aula.etapas[indice];
    painelGuia.hidden = false;
    painelFim.hidden = true;
    tituloEtapa.textContent = 'Etapa ' + (indice + 1) + ' de ' + aula.etapas.length + ': ' + etapa.titulo;
    textoEtapa.innerHTML = MT.formatar(etapa.instrucoes);
    dica.open = false;
    solucao.open = false;
    dica.querySelector('.ajuda-corpo').innerHTML = MT.formatar(etapa.dica);
    solucaoCodigo.innerHTML = MT.realcar(etapa.solucao.trim());
    botaoAvancar.textContent = indice === aula.etapas.length - 1 ? 'Concluir a aula' : 'Próxima etapa';
    botaoAvancar.disabled = !estado.feitas.includes(indice);
    atualizarPronto();
    desenharTrilha();
    const codigo = codigoDa(indice);
    estado.codigos[indice] = codigo;
    salvar();
    editor.valor = codigo;
    mostrarAviso(codigo);
    previa.atualizar(codigo, true);
  }

  function avancar() {
    if (etapaAtual < aula.etapas.length - 1) {
      irPara(etapaAtual + 1);
      tituloEtapa.focus();
    } else {
      estado.concluida = true;
      salvar();
      mostrarFim();
    }
  }

  function mostrarFim() {
    painelGuia.hidden = true;
    painelFim.hidden = false;
    atualizarPronto();
    painelFim.replaceChildren(
      el('p', { class: 'fim-selo', 'aria-hidden': 'true' }, '✓'),
      el('h2', {}, 'Aula concluída'),
      el('p', {}, aula.conclusao || 'Você fez cada etapa escrevendo o próprio código.'),
      proximaAula
        ? el('a', { class: 'botao botao-forte botao-largo', href: linkAula(proximaAula) }, 'Próxima aula: ' + proximaAula.titulo)
        : el('a', { class: 'botao botao-forte botao-largo', href: 'modulo.html?modulo=' + moduloId }, 'Ver o módulo completo'),
      el('button', { class: 'botao botao-leve botao-largo', type: 'button', aoclick: function () { irPara(aula.etapas.length - 1); } }, 'Rever a última etapa'));
    painelFim.focus();
  }

  function recomecar() {
    const codigo = codigoInicialDa(etapaAtual);
    estado.codigos[etapaAtual] = codigo;
    salvar();
    editor.valor = codigo;
    mostrarAviso(codigo);
    previa.atualizar(codigo, true);
    editor.area.focus();
  }

  function usarSolucao() {
    const codigo = aula.etapas[etapaAtual].solucao.trim();
    estado.codigos[etapaAtual] = codigo;
    salvar();
    editor.valor = codigo;
    mostrarAviso(codigo);
    previa.atualizar(codigo, true);
  }

  let bancadaIniciada = false;
  function mostrar(vista) {
    const pratica = vista === 'pratica';
    vistaTeoria.hidden = pratica;
    vistaPratica.hidden = !pratica;
    document.body.classList.toggle('modo-bancada', pratica);
    abaTeoria.setAttribute('aria-selected', String(!pratica));
    abaPratica.setAttribute('aria-selected', String(pratica));
    if (pratica && !bancadaIniciada) {
      bancadaIniciada = true;
      irPara(etapaAtual);
    }
    window.scrollTo(0, 0);
  }

  // Quem volta para uma aula já começada cai direto na prática.
  const comecou = estado.feitas.length > 0 || estado.etapa > 0;
  mostrar(MT.parametro('vista') || (comecou ? 'pratica' : 'teoria'));
})(window.MundoTech);
