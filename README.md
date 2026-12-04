# Mundo Tech

Plataforma aberta de cursos interativos de tecnologia, feita por estudantes. Cada aula tem uma teoria curta e uma parte prática: a pessoa escreve o código, vê o resultado na hora e um guia mostra o que mudar para passar para a próxima etapa.

**Acesse:** https://felippevaz.dev/mundo-tech-extensao/

## O que tem neste repositório

| Pasta | Conteúdo |
| --- | --- |
| [`mundo-tech/`](mundo-tech/) | A plataforma, com o módulo de HTML. Veja o [README da plataforma](mundo-tech/README.md) e o [guia de contribuição](mundo-tech/CONTRIBUTING.md) |
| [`docs/`](docs/) | Documentação do projeto de extensão: plano, relatório, apresentação, banner, esboços e telas. Comece pelo [LEIA-ME](docs/LEIA-ME-PRIMEIRO.md) |

## Como usar

Não precisa instalar nada nem criar conta. O progresso fica salvo no navegador que você usou, então continue sempre no mesmo aparelho e no mesmo navegador.

### No computador

Há dois jeitos:

- **Online:** abra o [site](https://felippevaz.dev/mundo-tech-extensao/), escolha um módulo e clique em **Começar**. A tela de prática mostra o guia, o editor e o resultado lado a lado.
- **Sem internet:**
  1. No site, clique em **Baixar módulo**.
  2. Descompacte o `.zip`.
  3. Dê dois cliques em `index.html`.

  Depois de baixado, o módulo funciona sem conexão. A pasta é pequena e pode ser passada adiante em um pendrive.

### No celular

Use a versão online: abra o [site](https://felippevaz.dev/mundo-tech-extensao/) no navegador do celular.

- **Prática:** a tela fica em uma coluna. Primeiro vem o guia da etapa e, logo abaixo, uma barra com **Código** e **Resultado** para alternar entre o editor e o que você criou.
- **Avançar:** quando a etapa fica certa, o botão **Próxima ✓** aparece na mesma barra, sem precisar voltar ao guia.
- **Letra do editor:** use os botões **A-** e **A+**.
- **Sem internet:** baixar o módulo não funciona bem no celular, porque o navegador do celular não abre direito uma página salva no aparelho. Para estudar sem internet, use um computador.

## Como contribuir

Toda ajuda conta, e não precisa ser especialista.

### Sem programar

- Faça uma aula e conte o que ficou confuso.
- Teste com alguém que está começando.
- Corrija um erro de português ou sugira um exemplo melhor.

Para avisar, abra uma [issue](https://github.com/felippevz/mundo-tech-extensao/issues) explicando o que encontrou e em qual aula.

### Com código: criar ou mudar uma aula

Cada aula é um único arquivo `.js` em `mundo-tech/modulos/<módulo>/aulas/`.

1. **Faça um fork** do repositório no GitHub e baixe a sua cópia:

   ```bash
   git clone https://github.com/<seu-usuario>/mundo-tech-extensao.git
   ```

2. **Crie um branch** para a sua mudança:

   ```bash
   git switch -c minha-aula
   ```

3. **Escreva a aula.** Copie `mundo-tech/modelos/aula-modelo.js` para a pasta do módulo e preencha:
   - a teoria;
   - as etapas;
   - o que deve ser conferido em cada etapa.

   O [guia de contribuição](mundo-tech/CONTRIBUTING.md) explica cada campo.

4. **Teste no navegador:**
   - Abra `mundo-tech/verificar-aulas.html`. Ele confere se a solução de cada etapa passa e se o código inicial ainda não passa.
   - Faça a aula do começo ao fim, de preferência também no celular.

5. **Envie e abra um pull request** contando o que você fez:

   ```bash
   git add .
   git commit -m "Cria a aula de tabelas"
   git push origin minha-aula
   ```

### Depois que a mudança é aceita

Quando o pull request entra na `main`, o GitHub Actions publica o site sozinho em menos de um minuto. O `.zip` de cada módulo é gerado de novo, e o botão **Baixar módulo** passa a entregar a versão nova.

## Regras do conteúdo

- **Teoria curta e prática logo depois.**
- **Funciona sem internet:** nada de imagem, fonte ou biblioteca carregada de fora.
- **Acessível:** linguagem simples, imagens com descrição e exemplos que não dependam só de cor.
- **Licença:** só material próprio ou com licença livre.

## Licença

- Código: [MIT](mundo-tech/LICENSE)
- Conteúdo das aulas: [CC BY 4.0](mundo-tech/LICENCA-CONTEUDO.md)

O Mundo Tech é um projeto independente feito por estudantes e não representa nenhuma instituição de ensino.
