// Página do módulo: lista as aulas e mostra até onde a pessoa chegou.
(async function (MT) {
  const el = MT.el;
  const raiz = document.getElementById('conteudo');
  MT.montarCabecalho(document.getElementById('cabecalho'));
  MT.montarRodape(document.getElementById('rodape'));

  const moduloId = MT.parametro('modulo') || 'html';
  let modulo;
  try {
    modulo = await MT.carregarModulo(moduloId);
  } catch (erro) {
    raiz.append(el('div', { class: 'mensagem-erro' },
      el('h1', {}, 'Este módulo não está nesta pasta'),
      el('p', {}, 'Volte para o início e baixe o módulo para estudar neste computador.'),
      el('a', { class: 'botao botao-forte', href: 'index.html' }, 'Voltar para o início')));
    return;
  }

  document.title = modulo.titulo + ' · Mundo Tech';
  const dados = MT.progresso.ler(moduloId);
  const feitas = modulo.aulas.filter(function (a) { return dados.aulas[a.id] && dados.aulas[a.id].concluida; }).length;
  const percentual = Math.round((feitas / modulo.aulas.length) * 100);
  const proxima = modulo.aulas.find(function (a) { return !(dados.aulas[a.id] && dados.aulas[a.id].concluida); });

  raiz.append(
    el('section', { class: 'faixa-modulo' }, el('div', { class: 'largura' },
      el('a', { class: 'voltar', href: 'index.html#modulos' }, 'Todos os módulos'),
      el('h1', {}, modulo.titulo),
      el('p', {}, modulo.descricao),
      el('div', { class: 'progresso progresso-claro', role: 'progressbar', 'aria-valuenow': percentual, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': 'Progresso no módulo' },
        el('span', { style: 'width:' + percentual + '%' })),
      el('p', { class: 'faixa-info' }, feitas + ' de ' + modulo.aulas.length + ' aulas concluídas'))),
    el('section', { class: 'largura lista-aulas', 'aria-label': 'Aulas do módulo' },
      el('ol', {}, modulo.aulas.map(function (aula, i) {
        const concluida = dados.aulas[aula.id] && dados.aulas[aula.id].concluida;
        return el('li', {},
          el('a', { class: 'linha-aula' + (concluida ? ' concluida' : ''), href: 'aula.html?modulo=' + moduloId + '&aula=' + aula.id },
            el('span', { class: 'linha-numero', 'aria-hidden': 'true' }, concluida ? '✓' : String(i + 1)),
            el('span', { class: 'linha-texto' },
              el('strong', {}, aula.titulo),
              el('span', {}, aula.resumo)),
            el('span', { class: 'linha-meta' },
              (concluida ? 'Concluída · ' : '') + aula.minutos + ' min · ' + aula.etapas.length + ' etapas'),
            proxima && proxima.id === aula.id ? el('span', { class: 'linha-seta' }, feitas ? 'Continuar' : 'Começar') : null));
      }))));
})(window.MundoTech);
