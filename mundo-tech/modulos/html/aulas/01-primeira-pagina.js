MundoTech.registrarAula('html', {
  id: '01-primeira-pagina',
  titulo: 'Sua primeira página',
  resumo: 'Entenda o que é HTML e mude uma página de verdade em poucos minutos.',
  minutos: 15,

  teoria: [
    {
      titulo: 'O que é HTML',
      texto: 'Toda página da internet é, no fundo, um arquivo de texto. O HTML é a linguagem usada nesse texto para dizer ao navegador o que cada parte é: isto é um título, isto é um parágrafo, isto é um link.\n\nHTML não é difícil de começar: você escreve, abre no navegador e já vê o resultado.'
    },
    {
      titulo: 'Tags: as etiquetas do texto',
      texto: 'Para marcar uma parte do texto, usamos **tags**. Quase toda tag tem duas partes: uma que abre, como `<p>`, e outra que fecha, como `</p>`. A que fecha tem uma barra. O texto fica entre as duas.'
    },
    {
      exemplo: `
<h1>Bem-vindo</h1>
<p>Este é um parágrafo.</p>
`,
      legenda: '`h1` é o título principal da página e `p` é um parágrafo. Repare que o navegador não mostra as tags, só usa elas para saber como exibir o texto.'
    },
    {
      titulo: 'Títulos de vários tamanhos',
      texto: 'Existem seis níveis de título, de `h1` até `h6`. O `h1` é o mais importante. O `h2` abre uma parte da página, e assim por diante.'
    },
    {
      aviso: 'Pode errar à vontade. Nada do que você escrever aqui quebra o computador, e o botão **Recomeçar etapa** sempre traz o código de volta.'
    }
  ],

  etapas: [
    {
      titulo: 'Coloque seu nome',
      instrucoes: 'No editor há um título com o texto `Olá, mundo!`. Troque esse texto pelo seu nome, mantendo as tags `<h1>` e `</h1>` no lugar. Depois, veja o resultado mudar.',
      dica: 'Apague só o que está entre `<h1>` e `</h1>` e escreva seu nome ali. Exemplo: `<h1>Maria</h1>`.',
      codigo: `
<h1>Olá, mundo!</h1>
<p>Esta é a minha primeira página.</p>
`,
      solucao: `
<h1>Maria</h1>
<p>Esta é a minha primeira página.</p>
`,
      verificar: [
        { descricao: 'A página tem um título h1', seletor: 'h1', temTexto: true },
        { descricao: 'O título não diz mais "Olá, mundo!"', seletor: 'h1', temTexto: true, textoDiferente: 'Olá, mundo!' }
      ]
    },
    {
      titulo: 'Escreva um parágrafo',
      instrucoes: 'Agora conte algo sobre você. Depois do parágrafo que já existe, crie mais um usando `<p>` e `</p>`.',
      dica: 'Copie a linha do parágrafo, cole na linha de baixo e troque o texto. Exemplo: `<p>Eu gosto de música.</p>`.',
      solucao: `
<h1>Maria</h1>
<p>Esta é a minha primeira página.</p>
<p>Eu gosto de música e de jogos.</p>
`,
      verificar: [
        { descricao: 'A página tem pelo menos 2 parágrafos', seletor: 'p', minimo: 2 },
        { descricao: 'Os dois parágrafos têm texto', seletor: 'p', temTexto: true, minimo: 2 }
      ]
    },
    {
      titulo: 'Crie um subtítulo',
      instrucoes: 'Toda página cresce em partes. Depois dos parágrafos, adicione um subtítulo com `<h2>` e `</h2>`, por exemplo `Meus objetivos`. Repare que ele aparece menor do que o `h1`.',
      dica: 'A linha nova fica no fim do código: `<h2>Meus objetivos</h2>`.',
      solucao: `
<h1>Maria</h1>
<p>Esta é a minha primeira página.</p>
<p>Eu gosto de música e de jogos.</p>
<h2>Meus objetivos</h2>
`,
      verificar: [
        { descricao: 'A página tem um subtítulo h2 com texto', seletor: 'h2', temTexto: true },
        { descricao: 'O h2 vem depois do h1', seletor: 'h1 ~ h2' }
      ]
    }
  ],

  conclusao: 'Você já escreveu HTML de verdade: títulos e parágrafos são a base de qualquer página.'
});
