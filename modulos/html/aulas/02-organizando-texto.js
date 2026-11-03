MundoTech.registrarAula('html', {
  id: '02-organizando-texto',
  titulo: 'Organizando o texto',
  resumo: 'Dê destaque para o que importa e deixe recados no código.',
  minutos: 15,

  teoria: [
    {
      titulo: 'Cada tag tem um significado',
      texto: 'Escolher a tag certa não serve só para mudar a aparência. Programas que leem a tela para pessoas cegas e sites de busca usam as tags para entender o texto. Uma página bem marcada é uma página mais acessível.'
    },
    {
      titulo: 'Destaque no meio da frase',
      texto: 'Algumas tags ficam dentro de um parágrafo. `<strong>` marca algo **importante** e aparece em negrito. `<em>` dá *ênfase* e aparece em itálico.'
    },
    {
      exemplo: `
<p>Beba <strong>bastante</strong> água.</p>
<p>Você <em>precisa</em> testar isto.</p>
`,
      legenda: 'A tag que abre dentro do parágrafo precisa fechar dentro dele também.'
    },
    {
      titulo: 'Recados no código',
      texto: 'Um **comentário** é um texto que só aparece no código, nunca na página. Ele começa com `<!--` e termina com `-->`. Serve para explicar algo para você mesmo ou para quem vai ler depois.'
    },
    {
      exemplo: `
<!-- Não esquecer de revisar esta parte -->
<p>Só esta linha aparece na página.</p>
`
    }
  ],

  etapas: [
    {
      titulo: 'Transforme em título',
      instrucoes: 'A primeira linha, `Como estudar melhor`, deveria ser o título da página, mas está marcada como parágrafo. Troque as tags `<p>` e `</p>` dessa linha por `<h1>` e `</h1>`.',
      dica: 'Mude as duas pontas da linha: `<h1>Como estudar melhor</h1>`.',
      codigo: `
<p>Como estudar melhor</p>
<p>Estudar um pouco todos os dias funciona mais do que estudar muito de uma vez.</p>
<p>Fazer exercícios ajuda a lembrar do conteúdo.</p>
`,
      solucao: `
<h1>Como estudar melhor</h1>
<p>Estudar um pouco todos os dias funciona mais do que estudar muito de uma vez.</p>
<p>Fazer exercícios ajuda a lembrar do conteúdo.</p>
`,
      verificar: [
        { descricao: 'O texto "Como estudar melhor" está em um h1', seletor: 'h1', textoContem: 'como estudar melhor' },
        { descricao: 'Restaram 2 parágrafos', seletor: 'p', minimo: 2, maximo: 2 }
      ]
    },
    {
      titulo: 'Destaque o importante',
      instrucoes: 'No primeiro parágrafo, coloque as palavras `todos os dias` dentro de `<strong>` e `</strong>`.',
      dica: 'A frase fica assim: `Estudar um pouco <strong>todos os dias</strong> funciona...`.',
      solucao: `
<h1>Como estudar melhor</h1>
<p>Estudar um pouco <strong>todos os dias</strong> funciona mais do que estudar muito de uma vez.</p>
<p>Fazer exercícios ajuda a lembrar do conteúdo.</p>
`,
      verificar: [
        { descricao: '"todos os dias" está dentro de strong', seletor: 'p strong', textoContem: 'todos os dias' }
      ]
    },
    {
      titulo: 'Dê ênfase',
      instrucoes: 'No segundo parágrafo, coloque a palavra `exercícios` dentro de `<em>` e `</em>`. Ela vai aparecer em itálico.',
      dica: 'A frase fica assim: `Fazer <em>exercícios</em> ajuda a lembrar do conteúdo.`',
      solucao: `
<h1>Como estudar melhor</h1>
<p>Estudar um pouco <strong>todos os dias</strong> funciona mais do que estudar muito de uma vez.</p>
<p>Fazer <em>exercícios</em> ajuda a lembrar do conteúdo.</p>
`,
      verificar: [
        { descricao: '"exercícios" está dentro de em', seletor: 'p em', textoContem: 'exercicios' }
      ]
    },
    {
      titulo: 'Deixe um recado',
      instrucoes: 'Na primeira linha do código, escreva um comentário para você mesmo, como `<!-- Dicas que eu quero lembrar -->`. Repare que nada muda no resultado.',
      dica: 'O comentário começa com `<!--` e termina com `-->`. Coloque o cursor no início da primeira linha, escreva o comentário e aperte Enter.',
      solucao: `
<!-- Dicas que eu quero lembrar -->
<h1>Como estudar melhor</h1>
<p>Estudar um pouco <strong>todos os dias</strong> funciona mais do que estudar muito de uma vez.</p>
<p>Fazer <em>exercícios</em> ajuda a lembrar do conteúdo.</p>
`,
      verificar: [
        { descricao: 'O código tem um comentário aberto com <!--', codigoContem: '<!--' },
        { descricao: 'O comentário foi fechado com -->', codigoContem: '-->' }
      ]
    }
  ],

  conclusao: 'Agora você sabe escolher a tag pelo significado, e não só pela aparência.'
});
