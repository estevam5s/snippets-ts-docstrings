<p align="center">
  <img src="icon.png" alt="Logo TypeScript Docstrings" width="128">
</p>

<h1 align="center">TypeScript Docstrings</h1>

<p align="center">Insere comentários JSDoc prontos em TypeScript.</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=EstevamSouza.snippets-ts-docstrings"><img alt="Visual Studio Marketplace" src="https://img.shields.io/badge/Marketplace-0.0.8-0078D4"></a>
  <a href="https://github.com/estevam5s/snippets-ts-docstrings/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/estevam5s/snippets-ts-docstrings/actions/workflows/ci.yml/badge.svg"></a>
  <img alt="VS Code" src="https://img.shields.io/badge/VS%20Code-1.41.0%2B-2C2C32">
  <img alt="Licença MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-2C2C32">
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=EstevamSouza.snippets-ts-docstrings">Marketplace</a> ·
  <a href="https://lojaextensoes.sysresearch.com.br/itens/EstevamSouza.snippets-ts-docstrings">Encaixe</a> ·
  <a href="CHANGELOG.md">Mudanças</a> ·
  <a href="https://github.com/estevam5s/snippets-ts-docstrings/issues">Problemas</a>
</p>

Coloque o cursor na função, classe, interface ou tipo, rode um comando e o bloco de documentação aparece logo acima, pronto para preencher.

## Índice

- [Em números](#em-números)
- [Instalação](#instalação)
- [Demonstração](#demonstração)
- [Como usar](#como-usar)
- [Comandos](#comandos)
- [Extensão irmã](#extensão-irmã)
- [Como funciona](#como-funciona)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Problemas comuns](#problemas-comuns)
- [Perguntas frequentes](#perguntas-frequentes)
- [Desenvolvimento](#desenvolvimento)
- [Publicação e CI](#publicação-e-ci)
- [Outras extensões do autor](#outras-extensões-do-autor)
- [Problemas e sugestões](#problemas-e-sugestões)
- [Licença](#licença)

## Em números

| | |
|---|---|
| Comandos | 43 |
| Bibliotecas de terceiros | nenhuma |
| Roda código no editor | sim |
| VS Code mínimo | 1.41.0 |
| Versão | 0.0.8 |

## Instalação

No VS Code, abra o painel de extensões (`Ctrl+Shift+X`), procure por **Snippets em TypeScript Docstrings** e clique em **Instalar**. Pelo terminal:

```bash
code --install-extension EstevamSouza.snippets-ts-docstrings
```

Também dá para baixar o `.vsix` nas [releases](https://github.com/estevam5s/snippets-ts-docstrings/releases) ou na [página da extensão na Encaixe](https://lojaextensoes.sysresearch.com.br/itens/EstevamSouza.snippets-ts-docstrings) e usar **Instalar do VSIX** no menu do painel de extensões.

## Demonstração

![TypeScript Docstrings em uso](demo.gif)

## Como usar

1. Abra a pasta do projeto.
2. Abra a paleta de comandos com `Ctrl+Shift+P` (no Mac, `Cmd+Shift+P`).
3. Rode `TSDocs: Class` ou outro comando da lista.

## Comandos

| Comando | Identificador |
|---|---|
| TSDocs: Class | `extension.class` |
| TSDocs: Function | `extension.function` |
| TSDocs: Author | `extension.author` |
| TSDocs: Constant variable | `extension.constantVariable` |
| TSDocs: Header | `extension.header` |
| TSDocs: Deprecated item | `extension.deprecated` |
| TSDocs: Generator function | `extension.generator` |
| TSDocs: Global variable | `extension.globalVariable` |
| TSDocs: Read-Only item | `extension.readOnly` |
| TSDocs: this Keyword | `extension.thisKeyword` |
| TSDocs: To-Do | `extension.toDo` |
| TSDocs: Data types notations | `extension.dataTypes` |
| TSDocs: Object | `extension.object` |
| TSDocs: Version | `extension.version` |
| TSDocs: Link | `extension.link` |
| TSDocs: Experimental | `extension.experimental` |
| TSDocs: Suppress | `extension.suppress` |
| TSDocs: Default value | `extension.defaultVal` |
| TSDocs: Summary | `extension.summary` |
| TSDocs: Tutorial | `extension.tutorial` |
| TSDocs: InheritDoc | `extension.inheritDoc` |
| TSDocs: Override | `extension.override` |
| TSDocs: Variation | `extension.variation` |
| TSDocs: Template | `extension.template` |
| TSDocs: Example | `extension.example` |
| TSDocs: Throws | `extension.throws` |
| TSDocs: Package | `extension.package` |
| TSDocs: Public | `extension.public` |
| TSDocs: Private | `extension.private` |
| TSDocs: Interface | `extension.interface` |
| TSDocs: Enum | `extension.enumVariable` |
| TSDocs: Mixin | `extension.mixin` |
| TSDocs: Namespace | `extension.namespace` |
| TSDocs: Typedef | `extension.typedef` |
| TSDocs: Callback | `extension.callback` |
| TSDocs: Constructor | `extension.constructor` |
| TSDocs: Event | `extension.event` |
| TSDocs: Static setter | `extension.staticSetter` |
| TSDocs: Static getter | `extension.staticGetter` |
| TSDocs: Setter | `extension.setter` |
| TSDocs: Method | `extension.method` |
| TSDocs: Async static method | `extension.asyncStaticMethod` |
| TSDocs: Static method | `extension.staticMethod` |

## Extensão irmã

[JavaScript Docstrings](https://github.com/estevam5s/snippets-js-docstrings): Insere comentários JSDoc prontos em JavaScript.

## Como funciona

A extensão só liga quando é usada, e conversa com o editor pela API do VS Code.

```mermaid
flowchart LR
  A[Comando, atalho ou menu] --> B[src/extension.js]
  B --> C[API do VS Code]
  C --> D[Editor, avisos e painéis]
```

## Estrutura do repositório

```text
snippets-ts-docstrings/
├── .github/               integração e publicação (2 arquivos)
├── scripts/               conferência antes de publicar (1 arquivo)
├── src/                   código da extensão (1 arquivo)
├── CHANGELOG.md           o que mudou em cada versão
├── LICENSE                licença MIT
└── package.json           manifesto: nome, versão e o que a extensão oferece
```

## Problemas comuns

| O que acontece | O que fazer |
|---|---|
| O comando não aparece na paleta | Confira se o VS Code é 1.41.0 ou mais novo e recarregue a janela (**Developer: Reload Window**). |
| O comando dá erro | Abra **Ajuda, Alternar Ferramentas do Desenvolvedor**, aba Console, copie a mensagem e mande numa issue. |

## Perguntas frequentes

**Funciona no Cursor, Windsurf ou VSCodium?**

Esses editores usam outra loja. Baixe o `.vsix` nas [releases](https://github.com/estevam5s/snippets-ts-docstrings/releases) e use **Instalar do VSIX**. Não é testada neles.

**Como atualizo?**

O VS Code atualiza sozinho. Para forçar, abra a extensão no painel e clique em **Atualizar**.

**Como removo?**

`code --uninstall-extension EstevamSouza.snippets-ts-docstrings`

## Desenvolvimento

```bash
git clone https://github.com/estevam5s/snippets-ts-docstrings.git
cd snippets-ts-docstrings
node scripts/verificar.mjs   # confere arquivos, JSON, comandos e chaves esquecidas
npm run empacotar             # gera o .vsix
```

Para testar no editor, abra a pasta no VS Code e aperte `F5`, ou instale o `.vsix` gerado com `code --install-extension snippets-ts-docstrings-0.0.8.vsix`.

## Publicação e CI

Cada envio para a `main` passa pelo [GitHub Actions](.github/workflows/ci.yml): confere a extensão e gera o pacote.

Uma tag de versão publica:

```bash
npm version patch            # sobe a versão e cria a tag
git push --follow-tags
```

Se a versão do `package.json` ainda não saiu, crie só a tag: `git tag v0.0.8 && git push origin v0.0.8`.

O fluxo envia o `.vsix` e o código para a [Encaixe](https://lojaextensoes.sysresearch.com.br), que publica no Visual Studio Marketplace, e cria a release aqui com o pacote anexado. O repositório não guarda senha: a loja confere a identidade que o próprio GitHub assina em cada execução e só aceita a extensão deste repositório. Antes de criar a tag, escreva a versão nova no [CHANGELOG.md](CHANGELOG.md).

## Outras extensões do autor

| Grupo | Extensões |
|---|---|
| Atalhos de código | [NestJS Snippets](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.nestjs-snippets-for-vscode) · [Fastify Snippets](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.fastify-snippets-for-vscode) · [Apollo Snippets](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.apollo-snippets) · [Ultimate Snippets](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.js-ultimate-snippets) · [CodeCraft C/C++ Snippets](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.codecraftcplusplussnippets) · [C and C++ Snippets](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.csnippetsforvscode) · [Emoji Programming Languages Badges](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.emoji-programming-languages-badges) |
| Temas e ícones | [The Best Themes for Programmers](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.the-best-themes-for-programmers) · [NestJS Full Color Theme](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.nestjs-codes-vscode-theme) · [Slick Icon Theme](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.slick-icon-theme) · [PyTrack Themes](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.pytrack-themes) |
| Python | [Python Project API](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.generate-python-project) · [Python Project Creator API Master](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.pp-ai-api) · [PyTrack para VS Code](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.pytrack) · [PyTrack Autocomplete](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.pytrack-autocomplete) |
| Pacotes | [Nest Essentials](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.nest-essentials) · [Pack Essentials](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.pack-extension-essentials) · [Node.js Full Pack](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.nodejs-full-pack) |
| Ferramentas | [Algorithm Complexity Analyzer Pro](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.algorithm-complexity-analyzer-pro) · [Emoji Commits](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.the-best-commited-for-vscode) · [JavaScript Docstrings](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.snippets-js-docstrings) · [Barreira ._](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.barreira-appledouble) · [DataForge para VS Code](https://marketplace.visualstudio.com/items?itemName=EstevamSouza.dataforge-language) |

## Problemas e sugestões

Abra uma [issue](https://github.com/estevam5s/snippets-ts-docstrings/issues) com a versão do VS Code, o que você fez e o que esperava ver. O que mudou em cada versão está no [CHANGELOG.md](CHANGELOG.md).

## Licença

[MIT](LICENSE). O código parte do projeto JavaScript Docstrings, de Massi Faqiri (MIT). O aviso original está no arquivo de licença.
