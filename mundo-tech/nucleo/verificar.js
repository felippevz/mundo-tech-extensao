// Confere todas as aulas disponíveis: a solução passa e o início ainda não passa.
(async function (MT) {
  const el = MT.el;
  MT.montarCabecalho(document.getElementById('cabecalho'));
  const linhas = document.getElementById('linhas');
  let problemas = 0;
  let total = 0;

  function carregar(iframe, previa, codigo) {
    return new Promise(function (resolve) {
      iframe.addEventListener('load', function aoCarregar() {
        iframe.removeEventListener('load', aoCarregar);
        resolve(iframe.contentDocument);
      });
      previa.atualizar(codigo, true);
    });
  }

  for (const item of MT.catalogo.filter(function (m) { return m.estado === 'disponivel'; })) {
    const modulo = await MT.carregarModulo(item.id);
    if (modulo.aulas.length !== item.aulas) {
      problemas++;
      linhas.append(el('tr', {}, el('td', { colspan: 4, class: 'erro' }, 'catalogo.js diz ' + item.aulas + ' aulas em ' + item.id + ', mas existem ' + modulo.aulas.length + '.')));
    }
    const iframe = el('iframe', { hidden: true, title: 'Área de teste' });
    document.body.append(iframe);
    const previa = MT.criarPrevia(iframe, { pastaBase: 'modulos/' + item.id + '/' });

    for (const aula of modulo.aulas) {
      for (let i = 0; i < aula.etapas.length; i++) {
        const etapa = aula.etapas[i];
        const inicio = (etapa.codigo || aula.etapas[i - 1].solucao).trim();
        const fim = etapa.solucao.trim();

        const docFim = await carregar(iframe, previa, fim);
        const passa = MT.verificar(MT.documentoDe(docFim, fim), fim, etapa.verificar).every(function (r) { return r.ok; });
        const docInicio = await carregar(iframe, previa, inicio);
        const naoPassa = !MT.verificar(MT.documentoDe(docInicio, inicio), inicio, etapa.verificar).every(function (r) { return r.ok; });
        const semErroDeTag = !MT.avisoDeTags(fim);

        total++;
        if (!passa || !naoPassa || !semErroDeTag) problemas++;
        linhas.append(el('tr', {},
          el('td', {}, aula.titulo),
          el('td', {}, (i + 1) + '. ' + etapa.titulo),
          el('td', { class: passa && semErroDeTag ? 'ok' : 'erro' }, passa && semErroDeTag ? 'Sim' : 'NÃO'),
          el('td', { class: naoPassa ? 'ok' : 'erro' }, naoPassa ? 'Sim' : 'NÃO')));
      }
    }
    iframe.remove();
  }

  const resumo = document.getElementById('resumo');
  resumo.textContent = problemas
    ? problemas + ' problema(s) em ' + total + ' etapas.'
    : 'Tudo certo: ' + total + ' etapas conferidas.';
  resumo.className = problemas ? 'erro' : 'ok';
  document.body.dataset.resultado = problemas ? 'falhou' : 'passou';
})(window.MundoTech);
