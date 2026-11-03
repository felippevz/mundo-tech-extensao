MundoTech.registrarAula('html', {
  id: '05-pagina-completa',
  titulo: 'Uma página completa',
  resumo: 'Junte tudo em uma página de apresentação, com a estrutura usada em sites reais.',
  minutos: 25,

  teoria: [
    {
      titulo: 'O esqueleto de toda página',
      texto: 'Até agora o navegador completou o que faltava para você. Um arquivo HTML completo tem sempre as mesmas partes:\n\n`<!doctype html>` avisa que o arquivo é HTML moderno. `<html>` envolve tudo. `<head>` guarda informações sobre a página, que não aparecem nela. `<body>` guarda o que aparece.'
    },
    {
      exemplo: `
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <title>Nome na aba</title>
</head>
<body>
  <p>Só o body aparece aqui.</p>
</body>
</html>
`,
      legenda: 'O atributo `lang` informa o idioma, e os leitores de tela usam isso para pronunciar certo. O `title` é o texto que aparece na aba do navegador. O `meta charset` faz os acentos funcionarem.'
    },
    {
      titulo: 'Partes com significado',
      texto: 'Dentro do `body`, organizamos a página em regiões: `<header>` é o cabeçalho, `<main>` é o conteúdo principal, `<section>` é uma seção desse conteúdo e `<footer>` é o rodapé.\n\nVisualmente elas não mudam quase nada, mas quem usa leitor de tela consegue pular direto para a região que quer.'
    },
    {
      aviso: 'Seu código pronto pode virar um arquivo de verdade. Copie o código do editor, cole no Bloco de Notas, salve como `minha-pagina.html` e abra com dois cliques.'
    }
  ],

  etapas: [
    {
      titulo: 'Dê um nome à aba',
      instrucoes: 'O esqueleto já está pronto. Dentro do `<head>`, adicione um `<title>` com o seu nome. Ele não aparece no resultado: esse texto vai para a aba do navegador.\n\nDepois, na tag `<html>`, adicione o atributo `lang="pt-BR"`.',
      dica: 'Dentro do head: `<title>Página da Maria</title>`. E a tag html fica assim: `<html lang="pt-BR">`.',
      codigo: `
<!doctype html>
<html>
<head>
  <meta charset="utf-8">
</head>
<body>
  <h1>Seu nome aqui</h1>
  <p>Uma frase sobre você.</p>
  <p>Feito no Mundo Tech.</p>
</body>
</html>
`,
      solucao: `
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <title>Página da Maria</title>
</head>
<body>
  <h1>Seu nome aqui</h1>
  <p>Uma frase sobre você.</p>
  <p>Feito no Mundo Tech.</p>
</body>
</html>
`,
      verificar: [
        { descricao: 'O head tem um title com texto', seletor: 'head title', temTexto: true },
        { descricao: 'A tag html tem lang="pt-BR"', seletor: 'html', atributo: 'lang', atributoContem: 'pt' }
      ]
    },
    {
      titulo: 'Crie o cabeçalho e o conteúdo',
      instrucoes: 'Coloque o `h1` dentro de `<header>` e `</header>`. Depois, coloque a frase sobre você dentro de `<main>` e `</main>`.',
      dica: 'Fica assim no body: `<header>`, a linha do h1, `</header>`, `<main>`, o parágrafo, `</main>`.',
      solucao: `
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <title>Página da Maria</title>
</head>
<body>
  <header>
    <h1>Seu nome aqui</h1>
  </header>
  <main>
    <p>Uma frase sobre você.</p>
  </main>
  <p>Feito no Mundo Tech.</p>
</body>
</html>
`,
      verificar: [
        { descricao: 'O h1 está dentro de header', seletor: 'header h1' },
        { descricao: 'Existe um parágrafo dentro de main', seletor: 'main p' }
      ]
    },
    {
      titulo: 'Faça o rodapé',
      instrucoes: 'A última linha ainda está solta. Coloque o parágrafo `Feito no Mundo Tech.` dentro de `<footer>` e `</footer>`.',
      dica: 'Fica assim: `<footer><p>Feito no Mundo Tech.</p></footer>`, depois do `</main>`.',
      solucao: `
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <title>Página da Maria</title>
</head>
<body>
  <header>
    <h1>Seu nome aqui</h1>
  </header>
  <main>
    <p>Uma frase sobre você.</p>
  </main>
  <footer>
    <p>Feito no Mundo Tech.</p>
  </footer>
</body>
</html>
`,
      verificar: [
        { descricao: 'Existe um footer com texto', seletor: 'footer', temTexto: true },
        { descricao: 'O footer vem depois do main', seletor: 'main ~ footer' }
      ]
    },
    {
      titulo: 'Agora a página é sua',
      instrucoes: 'Transforme o modelo na sua página de apresentação usando tudo que aprendeu:\n\nTroque `Seu nome aqui` pelo seu nome. Dentro de `main`, crie duas `<section>`, cada uma com um `h2`. Em uma delas, coloque uma lista. Em qualquer uma, coloque um link.',
      dica: 'Exemplo de seção: `<section><h2>Do que eu gosto</h2><ul><li>Música</li></ul></section>`. Faça outra igual, com outro título, e coloque um link nela.',
      solucao: `
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <title>Página da Maria</title>
</head>
<body>
  <header>
    <h1>Maria</h1>
  </header>
  <main>
    <p>Estou aprendendo a criar páginas.</p>
    <section>
      <h2>Do que eu gosto</h2>
      <ul>
        <li>Música</li>
        <li>Jogos</li>
      </ul>
    </section>
    <section>
      <h2>Onde aprendo</h2>
      <p><a href="https://pt.wikipedia.org">Lendo a Wikipédia</a></p>
    </section>
  </main>
  <footer>
    <p>Feito no Mundo Tech.</p>
  </footer>
</body>
</html>
`,
      verificar: [
        { descricao: 'O título tem o seu nome', seletor: 'header h1', temTexto: true, textoDiferente: 'Seu nome aqui' },
        { descricao: 'O main tem 2 seções, cada uma com h2', seletor: 'main section h2', temTexto: true, minimo: 2 },
        { descricao: 'Uma seção tem uma lista com itens', seletor: 'main section li', temTexto: true },
        { descricao: 'A página tem um link com endereço', seletor: 'main a', atributo: 'href' }
      ]
    }
  ],

  conclusao: 'Você criou uma página completa com a mesma estrutura usada em sites de verdade. O próximo passo é aprender a dar estilo a ela, ou ajudar outra pessoa a começar.'
});
