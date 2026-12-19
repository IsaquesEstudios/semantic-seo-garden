# Semantic Pages

# Estrutura do Projeto - Foco em SEO On-Page e Semântica

## 1. Arquitetura de Páginas e Navegação (Sitemap)

Crie a estrutura de rotas do projeto focando em uma navegação clara (Silos de Conteúdo) para distribuir bem a autoridade (Link Juice) entre as páginas:

- `/` -> **Home:** Página principal focada na palavra-chave de maior volume. Deve ter um H1 claro com a proposta de valor principal.

- `/sobre` -> **Sobre a Empresa:** Focada nos critérios de E-E-A-T do Google (Experiência, Especialidade, Autoridade e Confiança).

- `/servicos` -> **Página Pilar de Serviços:** Visão geral de tudo o que é oferecido, com links para as páginas específicas.

- `/servicos/nome-do-servico` -> **Páginas de Serviços Específicos:** (Ex: "design-grafico", "criacao-de-sites"). Cada serviço deve ter sua própria página detalhada para ranquear para buscas específicas.

- `/areas-de-atuacao/nome-do-bairro` -> **Páginas de SEO Local:** Páginas dedicadas a regiões específicas para capturar buscas locais (Ex: servicos em [Bairro/Região]).

- `/contato` -> **Contato e Localização:** Deve conter os dados de NAP (Name, Address, Phone) formatados corretamente para SEO Local.

## 2. Regras de HTML Semântico (Obrigatório)

Para que o Google entenda perfeitamente o conteúdo de cada tela, é estritamente proibido o uso excessivo de `<div>` genéricas. Todo o layout gerado deve seguir a semântica do HTML5:

- Use `<header>` para o menu principal e cabeçalhos de seções.

- O conteúdo principal e único de cada página deve estar obrigatoriamente dentro da tag `<main>`.

- Divida os blocos de conteúdo da página usando `<section>`.

- Para listas de serviços, cards ou depoimentos, utilize `<article>`.

- O rodapé deve usar a tag `<footer>`.

- Para menus de navegação, use a tag `<nav>`.

## 3. Hierarquia de Títulos (Hx)

O robô de busca lê os títulos para entender o contexto da página. Siga estas regras rigorosamente na construção visual:

- **H1:** Apenas UM `<h1 />` por página, contendo a palavra-chave principal daquela rota.

- **H2:** Use para dividir os tópicos principais dentro do `<main>`.

- **H3 e H4:** Use para subtópicos ou títulos dentro de cards de serviços.

- **Regra:** Nunca pule a hierarquia (ex: ir de um H1 direto para um H3).

## 4. Otimização de Elementos Visuais e Links

- **Imagens:** Toda tag `<img>` gerada deve conter o atributo `alt="..."` descrevendo o que é a imagem (usando palavras-chave de forma natural).

- **Links Internos:** Todos os botões ou textos que levam para outras páginas devem ser links reais com âncoras descritivas (Evite textos como "Clique aqui". Prefira "Conheça nossos serviços de design").

## 5. Instrução de Execução

Ao iniciar a criação dos componentes e páginas, priorize primeiro a aplicação destas tags semânticas e da hierarquia de títulos no código-fonte, antes mesmo de aplicar os estilos visuais.

Por favor, confirme a leitura e comece gerando o layout da `Home` aplicando todas essas regras de SEO no código.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://semantic-seo-garden.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/de71ba98-44c2-4fc0-a398-78aa4044bf40).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
