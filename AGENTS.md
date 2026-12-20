# Convenções do projeto

- Os dados do negócio (nome, domínio, telefone, CNPJ) ficam só em `src/data/site.ts`. Títulos, canonical, sitemap, robots e llms.txt usam esse arquivo.
- Textos de serviços, regiões, formas de atendimento e guias ficam em `src/data/*`. As rotas só montam a página.
- Toda rota usa `seo()` no `head()`: título, descrição e canonical absoluto próprios. Página nova entra em `src/data/paginas.ts`.
- Fotos dos trabalhos reais ficam em `src/data/fotos.ts`, usam `<Foto>` e aparecem só em blocos identificados como portfólio (página `/portfolio`, inicial e bloco `trabalho` das páginas de região, sem dizer que o trabalho foi feito naquela região). As demais seções usam imagens ilustrativas de `src/data/ilustracoes.ts`, com `<Imagem>`, autor e fonte; nunca apresente uma delas como trabalho nosso. Os dois componentes geram `srcset`, dimensões e carregamento no HTML do servidor.
- Abertura da inicial: `abertura.tsx` move um filme curto com a rolagem. Os arquivos ficam em `src/assets/filme`, e a página precisa continuar completa sem ele.
- Páginas de região precisam de conteúdo próprio. Não duplicar texto trocando o nome do bairro.
- Não publicar endereço, prazos, preços, avaliações ou números que o responsável não tenha confirmado.
- Estilos e cores em `src/styles.css`. Não modificar `src/design-system` nem `lovable.toml`.
