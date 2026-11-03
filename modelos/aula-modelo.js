// Modelo de aula. Copie para modulos/<módulo>/aulas/ e troque os textos.
// Depois, adicione o nome do arquivo (sem .js) na lista de modulos/<módulo>/modulo.js.
// O guia completo está em CONTRIBUTING.md.
MundoTech.registrarAula('html', { // <- id do módulo
  id: '06-nome-da-aula', // igual ao nome do arquivo
  titulo: 'Nome da aula',
  resumo: 'Uma frase dizendo o que a pessoa vai conseguir fazer.',
  minutos: 15,

  teoria: [
    {
      titulo: 'Primeiro conceito',
      texto: 'Explique com palavras simples. Use `código`, **negrito** e *itálico*.\n\nUma linha em branco começa um novo parágrafo.'
    },
    {
      exemplo: `
<p>Este código aparece com o resultado ao lado.</p>
`,
      legenda: 'Explique o que a pessoa deve notar no exemplo.'
    },
    {
      aviso: 'Um recado importante, em destaque.'
    }
  ],

  etapas: [
    {
      titulo: 'Nome curto da tarefa',
      instrucoes: 'Diga exatamente o que mudar no código.',
      dica: 'Ajuda para quem travou, quase entregando a resposta.',
      codigo: `
<p>Código inicial da primeira etapa.</p>
`,
      solucao: `
<p>Código inicial da primeira etapa.</p>
<p>O que a pessoa precisava adicionar.</p>
`,
      verificar: [
        { descricao: 'A página tem pelo menos 2 parágrafos', seletor: 'p', temTexto: true, minimo: 2 }
      ]
    },
    {
      titulo: 'Próxima tarefa',
      instrucoes: 'Sem o campo `codigo`, a etapa continua do código da etapa anterior.',
      dica: 'Outra dica.',
      solucao: `
<p>Código inicial da primeira etapa.</p>
<p>O que a pessoa precisava adicionar.</p>
<h2>Um subtítulo</h2>
`,
      verificar: [
        { descricao: 'A página tem um subtítulo h2', seletor: 'h2', temTexto: true }
      ]
    }
  ],

  conclusao: 'Uma frase para fechar a aula, dizendo o que a pessoa acabou de conquistar.'
});
