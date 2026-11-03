// Página inicial: demonstração ao vivo e lista de módulos.
(function (MT) {
  const el = MT.el;
  MT.montarCabecalho(document.getElementById('cabecalho'));
  MT.montarRodape(document.getElementById('rodape'));

  const demonstracao = [
    '<h1>Olá, mundo!</h1>',
    '<p>Mude este texto!</p>',
    '<ul>',
    '  <li>Sem instalar</li>',
    '  <li>Sem internet</li>',
    '</ul>'
  ].join('\n');

  const iframe = document.getElementById('demo-resultado');
  const previa = MT.criarPrevia(iframe, {});
  new MT.Editor(document.getElementById('demo-editor'), {
    valor: demonstracao,
    rotulo: 'Editor de demonstração',
    aoMudar: function (codigo) { previa.atualizar(codigo); }
  });
  previa.atualizar(demonstracao, true);

  const grade = document.getElementById('lista-modulos');
  MT.catalogo.forEach(function (modulo) {
    const disponivel = modulo.estado === 'disponivel';
    const baixar = modulo.estado === 'nao-baixado';
    const feitas = disponivel ? MT.progresso.concluidas(modulo.id) : 0;
    const percentual = disponivel ? Math.round((feitas / modulo.aulas) * 100) : 0;

    grade.append(el('article', { class: 'cartao-modulo' + (disponivel || baixar ? '' : ' cartao-breve') },
      el('div', { class: 'cartao-simbolo', 'aria-hidden': 'true' }, modulo.simbolo),
      el('h3', {}, modulo.titulo),
      el('p', {}, modulo.descricao),
      modulo.estado === 'em-breve'
        ? el('p', { class: 'selo' }, 'Em breve. Quer escrever este módulo?')
        : el('p', { class: 'cartao-info' }, modulo.aulas + ' aulas · cerca de ' + modulo.minutos + ' minutos'),
      disponivel
        ? el('div', { class: 'progresso', role: 'progressbar', 'aria-valuenow': percentual, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': 'Progresso em ' + modulo.titulo },
            el('span', { style: 'width:' + percentual + '%' }))
        : null,
      disponivel || baixar
        ? el('div', { class: 'cartao-acoes' },
            disponivel ? el('a', { class: 'botao botao-forte', href: 'modulo.html?modulo=' + modulo.id }, feitas ? 'Continuar' : 'Começar') : null,
            el('a', { class: 'botao botao-leve', href: MT.linkDownload(modulo.id), download: true }, 'Baixar módulo'))
        : el('a', { class: 'botao botao-leve', href: '#participe' }, 'Como participar')));
  });
})(window.MundoTech);
