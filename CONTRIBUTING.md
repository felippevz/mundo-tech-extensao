# Como contribuir

Toda ajuda conta: corrigir uma palavra, sugerir um exemplo, testar uma aula com alguém que está começando ou escrever um módulo inteiro. Você não precisa pedir permissão.

## Regras do conteúdo

Toda aula precisa seguir três princípios:

1. **Teoria curta e prática logo depois.** Quem aprende precisa escrever código na mesma aula.
2. **Funcionar sem internet.** Nada de imagem, fonte ou biblioteca carregada de fora. Coloque os arquivos na pasta `recursos` do módulo.
3. **Ser acessível.** Linguagem simples, imagens com descrição e exemplos que não dependam só de cor.

Só envie material que você mesmo escreveu ou que tenha licença livre. Tudo aqui fica sob CC BY 4.0.

## Criar uma aula em 4 passos

### 1. Copie o modelo

Copie `modelos/aula-modelo.js` para `modulos/<módulo>/aulas/` e dê um nome numerado, como `06-tabelas.js`. Depois, adicione esse nome na lista de `modulos/<módulo>/modulo.js`.

Se o módulo aparece no catálogo, atualize também o número de aulas em `modulos/catalogo.js`.

### 2. Escreva a teoria

A teoria é uma lista de blocos:

| Bloco | Para que serve |
| --- | --- |
| `{ titulo, texto }` | Uma parte da explicação |
| `{ exemplo, legenda }` | Código com o resultado ao lado |
| `{ aviso }` | Um recado em destaque |

Dentro do texto, use `` `código` ``, `**negrito**`, `*itálico*` e uma linha em branco (`\n\n`) para um novo parágrafo. Não é preciso escrever HTML nem usar `&lt;`.

### 3. Escreva as etapas

Cada etapa é uma tarefa pequena:

| Campo | O que é |
| --- | --- |
| `titulo` | Nome curto da tarefa |
| `instrucoes` | O que a pessoa deve mudar |
| `dica` | Ajuda para quem travou |
| `codigo` | Código inicial. Obrigatório na primeira etapa. Sem ele, a etapa continua do código da etapa anterior |
| `solucao` | O código completo, já resolvido |
| `verificar` | A lista de conferências |

### Regras de `verificar`

A plataforma confere o resultado sozinha a partir destas regras. Toda regra precisa de uma `descricao`, escrita para quem está aprendendo.

| Campo | O que confere |
| --- | --- |
| `seletor` | Elementos da página, com seletor CSS. Ex.: `'ul > li'` |
| `minimo` e `maximo` | Quantidade esperada. O mínimo padrão é 1 |
| `temTexto: true` | O elemento não está vazio |
| `textoContem` | O texto inclui este trecho (ignora acentos e maiúsculas) |
| `textoDiferente` | O texto não é igual a este, útil para "troque este texto" |
| `atributo` | O atributo existe e está preenchido |
| `atributoContem` | O atributo inclui este trecho |
| `codigoContem` | O código escrito inclui este trecho, útil para comentários |

Exemplo:

```js
verificar: [
  { descricao: 'A lista tem pelo menos 3 itens', seletor: 'ul > li', temTexto: true, minimo: 3 },
  { descricao: 'O link tem endereço', seletor: 'a', atributo: 'href', atributoContem: 'http' }
]
```

Tags abertas e não fechadas também impedem o avanço. A plataforma mostra um aviso sozinha, então você não precisa criar uma regra para isso.

### 4. Teste e envie

Abra `verificar-aulas.html` no navegador. A página confere, em cada etapa, se a solução passa e se o código inicial ainda não passa.

Depois, faça a aula do começo ao fim como se fosse um aluno. Se puder, peça para alguém que está começando testar.

Tudo certo? Faça um fork do repositório, envie suas mudanças para um branch e abra um pull request contando o que você criou.

## Criar um módulo novo

1. Crie `modulos/<id-do-modulo>/` com um `modulo.js` (use `modulos/html/modulo.js` como exemplo) e a pasta `aulas/`.
2. Em `modulos/catalogo.js`, mude o módulo para `estado: 'disponivel'` e informe `aulas` e `minutos`.

Por segurança, a área de resultado não executa JavaScript. Quem for criar um módulo de JavaScript precisa abrir uma discussão primeiro, porque será preciso adaptar a prévia.

## Convivência

Trate as pessoas com respeito. Muita gente aqui está dando o primeiro passo em tecnologia ou em um projeto aberto, e nenhuma pergunta é boba.
