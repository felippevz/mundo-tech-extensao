MundoTech.registrarAula('html', {
  id: '03-listas-e-links',
  titulo: 'Listas e links',
  resumo: 'Organize informações em listas e ligue uma página a outra.',
  minutos: 20,

  teoria: [
    {
      titulo: 'Dois tipos de lista',
      texto: 'Use `<ul>` quando a ordem não importa, como uma lista de compras. Use `<ol>` quando a ordem importa, como um passo a passo: o navegador numera sozinho.\n\nNos dois casos, cada item fica dentro de um `<li>`. Aqui uma tag fica **dentro** da outra, e por isso costumamos usar um recuo: ele deixa o código mais fácil de ler.'
    },
    {
      exemplo: `
<ul>
  <li>Arroz</li>
  <li>Feijão</li>
</ul>
<ol>
  <li>Lavar</li>
  <li>Cozinhar</li>
</ol>
`,
      legenda: '`ul` gera marcadores e `ol` gera números. O `li` é igual nas duas.'
    },
    {
      titulo: 'Links',
      texto: 'O link é o que faz a internet ser uma rede. Ele usa a tag `<a>` com um **atributo** chamado `href`, que guarda o endereço de destino.\n\nAtributos são informações extras que ficam na tag que abre, no formato `nome="valor"`.'
    },
    {
      exemplo: `
<a href="https://pt.wikipedia.org">Abrir a Wikipédia</a>
`,
      legenda: 'O texto entre as tags é o que a pessoa clica. O endereço fica no `href`.'
    },
    {
      aviso: 'Aqui na área de resultado, os links não abrem de propósito, para você não sair da aula. Numa página publicada eles funcionam normalmente.'
    }
  ],

  etapas: [
    {
      titulo: 'Crie uma lista',
      instrucoes: 'Os três interesses abaixo estão soltos em parágrafos. Transforme em uma lista: coloque um `<ul>` em volta e troque cada `<p>` por `<li>`.',
      dica: 'Fica assim: `<ul>`, depois uma linha `<li>Música</li>` para cada item, e no fim `</ul>`.',
      codigo: `
<h1>Meus interesses</h1>
<p>Música</p>
<p>Jogos</p>
<p>Tecnologia</p>
`,
      solucao: `
<h1>Meus interesses</h1>
<ul>
  <li>Música</li>
  <li>Jogos</li>
  <li>Tecnologia</li>
</ul>
`,
      verificar: [
        { descricao: 'Existe uma lista ul', seletor: 'ul' },
        { descricao: 'A lista tem pelo menos 3 itens com texto', seletor: 'ul > li', temTexto: true, minimo: 3 },
        { descricao: 'Não sobrou nenhum p com os itens', seletor: 'p', minimo: 0, maximo: 0 }
      ]
    },
    {
      titulo: 'Agora um passo a passo',
      instrucoes: 'Abaixo da lista, adicione um subtítulo `<h2>` com o texto `Como aprender` e uma lista numerada `<ol>` com pelo menos 2 passos.',
      dica: 'Depois do `</ul>`, escreva `<h2>Como aprender</h2>`, depois `<ol>`, os itens `<li>` e por fim `</ol>`.',
      solucao: `
<h1>Meus interesses</h1>
<ul>
  <li>Música</li>
  <li>Jogos</li>
  <li>Tecnologia</li>
</ul>
<h2>Como aprender</h2>
<ol>
  <li>Ler a teoria</li>
  <li>Praticar</li>
</ol>
`,
      verificar: [
        { descricao: 'Existe o subtítulo "Como aprender"', seletor: 'h2', textoContem: 'como aprender' },
        { descricao: 'A lista numerada tem pelo menos 2 itens', seletor: 'ol > li', temTexto: true, minimo: 2 }
      ]
    },
    {
      titulo: 'Adicione um link',
      instrucoes: 'No fim do código, crie um parágrafo com um link para um site de que você gosta. Use `<a href="https://...">` e escreva um texto que explique para onde o link leva. Evite textos como "clique aqui".',
      dica: 'Exemplo: `<p><a href="https://pt.wikipedia.org">Ler mais na Wikipédia</a></p>`.',
      solucao: `
<h1>Meus interesses</h1>
<ul>
  <li>Música</li>
  <li>Jogos</li>
  <li>Tecnologia</li>
</ul>
<h2>Como aprender</h2>
<ol>
  <li>Ler a teoria</li>
  <li>Praticar</li>
</ol>
<p><a href="https://pt.wikipedia.org">Ler mais na Wikipédia</a></p>
`,
      verificar: [
        { descricao: 'Existe um link com endereço começando em http', seletor: 'a', atributo: 'href', atributoContem: 'http' },
        { descricao: 'O link tem um texto para clicar', seletor: 'a', temTexto: true }
      ]
    }
  ],

  conclusao: 'Listas e links aparecem em quase toda página. Você acabou de usar os dois.'
});
