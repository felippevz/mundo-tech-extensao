MundoTech.registrarAula('html', {
  id: '04-imagens',
  titulo: 'Imagens que todo mundo entende',
  resumo: 'Coloque imagens na página e descreva cada uma para quem não pode vê-las.',
  minutos: 15,

  teoria: [
    {
      titulo: 'A tag img',
      texto: 'A tag `<img>` mostra uma imagem. Ela é diferente das outras: **não tem tag de fechamento**, porque não guarda texto dentro. Tudo vai em atributos.\n\nO atributo `src` diz onde está o arquivo da imagem.'
    },
    {
      exemplo: `
<img src="recursos/planeta.svg" alt="Planeta azul com um anel">
`,
      legenda: 'Esta imagem vem junto com o módulo, na pasta `recursos`, então funciona sem internet.'
    },
    {
      titulo: 'O atributo alt é acessibilidade',
      texto: 'O atributo `alt` guarda uma **descrição da imagem**. Pessoas cegas usam programas que leem a tela em voz alta, e esses programas leem o `alt`. Ele também aparece quando a imagem não consegue carregar.\n\nUma boa descrição diz o que a imagem mostra, como se você estivesse contando para alguém por telefone.'
    },
    {
      titulo: 'Imagem com legenda',
      texto: 'Para juntar uma imagem e sua legenda, coloque as duas dentro de `<figure>`. A legenda fica em `<figcaption>`. A legenda aparece para todo mundo, e o `alt` substitui a imagem para quem não pode vê-la.'
    }
  ],

  etapas: [
    {
      titulo: 'Coloque a imagem',
      instrucoes: 'Abaixo do título, adicione a tag `<img>` com o atributo `src` apontando para `recursos/planeta.svg`.',
      dica: 'Escreva exatamente: `<img src="recursos/planeta.svg">`.',
      codigo: `
<h1>Nosso planeta</h1>
<p>A Terra é o único planeta conhecido com vida.</p>
`,
      solucao: `
<h1>Nosso planeta</h1>
<p>A Terra é o único planeta conhecido com vida.</p>
<img src="recursos/planeta.svg">
`,
      verificar: [
        { descricao: 'Existe uma imagem com o arquivo planeta.svg', seletor: 'img', atributo: 'src', atributoContem: 'recursos/planeta.svg' }
      ]
    },
    {
      titulo: 'Descreva a imagem',
      instrucoes: 'Adicione o atributo `alt` na imagem, com uma descrição do que aparece nela. Olhe a imagem no resultado para escrever.',
      dica: 'A tag fica assim: `<img src="recursos/planeta.svg" alt="Planeta azul com um anel amarelo">`.',
      solucao: `
<h1>Nosso planeta</h1>
<p>A Terra é o único planeta conhecido com vida.</p>
<img src="recursos/planeta.svg" alt="Planeta azul com um anel amarelo">
`,
      verificar: [
        { descricao: 'A imagem tem o atributo alt preenchido', seletor: 'img', atributo: 'alt' }
      ]
    },
    {
      titulo: 'Coloque uma legenda',
      instrucoes: 'Coloque a imagem dentro de `<figure>` e `</figure>`. Dentro de `figure`, depois da imagem, escreva uma legenda com `<figcaption>`.',
      dica: 'A ordem é: `<figure>`, a tag `<img ...>`, `<figcaption>Sua legenda</figcaption>` e `</figure>`.',
      solucao: `
<h1>Nosso planeta</h1>
<p>A Terra é o único planeta conhecido com vida.</p>
<figure>
  <img src="recursos/planeta.svg" alt="Planeta azul com um anel amarelo">
  <figcaption>Desenho de um planeta imaginário.</figcaption>
</figure>
`,
      verificar: [
        { descricao: 'A imagem está dentro de figure', seletor: 'figure img' },
        { descricao: 'Existe uma legenda figcaption com texto', seletor: 'figure figcaption', temTexto: true }
      ]
    }
  ],

  conclusao: 'Toda imagem que você colocar daqui em diante pode ter um alt. É um detalhe pequeno que abre a página para mais pessoas.'
});
