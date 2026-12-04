# Mundo Tech

Plataforma aberta de cursos interativos de tecnologia. Você estuda online, no computador ou no celular, ou baixa só o módulo que quer e usa sem internet. Em todas as aulas você aprende escrevendo código: o editor, o resultado e um guia que mostra o que mudar para passar para a próxima etapa.

Feito por estudantes e aberto para qualquer pessoa que queira adicionar material.

## Por que existe

Muita gente quer aprender tecnologia, mas esbarra em internet ruim, computador simples ou curso pago. O Mundo Tech foi pensado para esses casos:

- **Funciona sem internet.** Depois de baixado, o módulo não precisa de conexão.
- **Não precisa instalar nada.** Basta um navegador.
- **É leve.** Um módulo cabe em um pendrive e pode ser repassado para outras pessoas.
- **Ensina fazendo.** Cada aula junta teoria curta e prática com verificação automática.
- **É aberto.** Qualquer pessoa pode corrigir, melhorar ou criar aulas.

## Como estudar

Online, no computador ou no celular: abra https://felippevaz.dev/mundo-tech-extensao/ e escolha um módulo.

Sem internet:

1. No site, clique em **Baixar módulo** no módulo que quer estudar.
2. Descompacte a pasta.
3. Dê dois cliques em `index.html`.

Seu progresso fica salvo no navegador desse computador. A plataforma não pede cadastro e não envia nenhum dado.

## Módulos

| Módulo | Situação |
| --- | --- |
| HTML: sua primeira página | Disponível, 5 aulas e 17 etapas práticas |
| CSS: dando estilo | Procurando quem escreva |
| JavaScript: dando vida | Procurando quem escreva |
| Git e GitHub | Procurando quem escreva |

## Como colaborar

Leia o [guia de contribuição](CONTRIBUTING.md). Cada aula é um único arquivo, e o guia mostra como criar, testar e enviar a sua. Corrigir um erro de digitação também ajuda muito.

## Como o projeto está organizado

```
index.html            página inicial e catálogo
modulo.html           lista de aulas de um módulo
aula.html             teoria e mão na massa
verificar-aulas.html  confere se as aulas estão corretas
nucleo/               código da plataforma (sem dependências)
modulos/catalogo.js   lista de módulos
modulos/html/         módulo de HTML (aulas e imagens)
modelos/              modelo para criar uma aula
scripts/              gera o .zip de cada módulo
```

Gerar o pacote de um módulo (precisa de Node.js 18 ou mais novo):

```bash
node scripts/empacotar-modulo.mjs html
```

O arquivo sai em `dist/mundo-tech-html.zip`. Não é preciso fazer isso para publicar: a cada envio para a `main` que mexa nesta pasta, o GitHub Actions gera os pacotes e publica o site no GitHub Pages, com os `.zip` na pasta `baixar/`. Ao criar uma tag `v*`, os pacotes também vão para uma Release.

## Licença

- Código: [MIT](LICENSE)
- Conteúdo das aulas: [CC BY 4.0](LICENCA-CONTEUDO.md)

O Mundo Tech é um projeto independente e não representa nenhuma instituição de ensino.
