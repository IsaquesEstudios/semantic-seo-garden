# Análise de SEO: site de fotografia de produtos

Data: 19/12/2026. Site analisado: https://semantic-seo-garden.lovable.app (14 páginas) e o código deste repositório.
Nenhum código foi alterado.

## 1. Conclusão

**Nota geral estimada: 58 de 100.** A base técnica é boa. O que segura o site é identidade, credibilidade e conteúdo.

| Área | Peso | Nota | Motivo principal |
|---|---|---|---|
| Técnico | 22% | 60 | Sem domínio próprio, canonical inválido, formulário sem envio |
| Conteúdo | 23% | 45 | Contradições, afirmações sem prova, páginas curtas |
| Títulos e estrutura | 20% | 65 | Boas URLs; home e serviço disputam o mesmo termo |
| Dados estruturados | 10% | 45 | Várias "empresas" repetidas no mesmo endereço |
| Velocidade | 10% | 95 | 94 a 97 no celular, 99 no computador |
| Buscas com IA | 10% | 55 | HTML legível, mas marca e provas fracas |
| Imagens | 5% | 30 | Imagens com sinais de IA, sem portfólio real |

As notas por área são avaliação minha, exceto velocidade, que foi medida.

**As cinco coisas que mais importam, em ordem:**

1. Definir nome próprio e domínio próprio.
2. Fazer o contato funcionar (formulário e WhatsApp).
3. Trocar as imagens por trabalhos reais e retirar o que não puder ser provado.
4. Reescrever tudo em torno das três formas de atendimento.
5. Criar as páginas por zona de São Paulo, com conteúdo realmente diferente em cada uma.

## 2. Problemas encontrados

### Críticos

| Problema | Evidência | Correção |
|---|---|---|
| O formulário não envia | `src/routes/contato.tsx`: o `<form>` não tem destino nem código de envio. Ao enviar, a página recarrega e os dados vão para a URL | Envio real, com confirmação na tela, mais botão de WhatsApp |
| Sem domínio próprio | Sitemap e robots.txt apontam para `lovable.app` | Registrar domínio antes de investir em conteúdo |
| A marca é a da agência | "Isaques Estudios" está em títulos, rodapé, logo e dados estruturados | Marca própria; a agência vira uma linha em "Sobre" |
| Menu invisível no celular | Na home, logo e menu ficam brancos sobre fundo branco. Causa: `.editorial-header` em `src/styles.css` | Corrigir cores do cabeçalho no celular |
| Fotos com sinais de IA | Rótulos com letras embaralhadas; o plano do projeto previa gerar as imagens. Os textos alternativos dizem que foram feitas pelo estúdio | Portfólio real |

### Altos

| Problema | Evidência | Correção |
|---|---|---|
| Textos se contradizem | A home diz "estúdios alugados". `src/data/services.ts` fala em "nosso estúdio" (linhas 62, 214, 298 e 459) e "estúdio móvel" (68 e 381) | Reescrever com as três modalidades |
| Afirmações a comprovar | "Desde 2013", "mais de 500 campanhas", Phase One e Hasselblad (`src/routes/sobre.tsx`), seguro para joias, gerador | Manter só o que for verdade |
| Canonical relativo | O Lighthouse reprova em todas as páginas medidas: "Is not an absolute URL" | Usar endereço completo |
| Páginas de bairro fracas | 163 a 185 palavras cada; 38% a 40% dos trechos se repetem entre elas | Substituir por páginas de zona completas |
| Página de regiões não existe | `/areas-de-atuacao` dá erro 404 | Criar a página principal de regiões |
| Disputa interna | Home e `/servicos/fotografo-de-produtos` miram "fotógrafo de produtos em SP" | Home fica com o termo; a outra vira fotografia publicitária |
| Dados estruturados confusos | Cada bairro se declara uma empresa local com o mesmo endereço | Uma empresa só, com áreas atendidas |
| Contato fraco | Página com 71 palavras; diz aceitar WhatsApp, mas não tem link | Links diretos em todas as páginas |

### Médios

- O título principal da home é só "FOTOGRAFIA DE PRODUTOS", sem "São Paulo".
- Endereço: o site diz "Rua da Harmonia", Vila Madalena. O CEP 05435-000 consta como "Rua Harmonia", Sumarezinho.
- A imagem de compartilhamento (WhatsApp, redes) é uma captura automática do Lovable.
- Links de Instagram e LinkedIn levam às páginas iniciais das redes, sem perfil.
- O carregamento tardio das imagens só é aplicado depois que o JavaScript roda, então não vem no HTML inicial.
- Não há versões menores das fotos para celular; na home sobram cerca de 167 KB.
- A fonte do Google atrasa a primeira exibição em cerca de 0,8 s no teste de celular.
- Falta favicon (erro 404), e há textos com contraste baixo.
- Falta a trilha de navegação nos dados estruturados.
- `llms.txt` ainda diz "Estúdio na Vila Madalena".

### O que está bom e deve ficar

- O conteúdo já vem pronto no HTML; Google e robôs de IA conseguem ler.
- Páginas inexistentes devolvem erro 404 correto.
- Um título principal por página, títulos e descrições únicos e textos alternativos em todas as imagens.
- As páginas de serviço têm de 476 a 579 palavras e boa estrutura.
- O projeto compila sem erros.

## 3. Concorrência

Buscas feitas no Google Brasil, em 19/12/2026. As posições variam conforme local e usuário.

**Padrões observados**

- "Fotógrafo de produtos são paulo" mostra anúncios e resposta de IA antes dos sites.
- "Fotografia de produtos para e-commerce são paulo" mostra mapa com empresas avaliadas.
- "Fotógrafo de produtos zona leste sp" tem resposta de IA própria, listando estúdios com nota e avaliações. O Google trata zona como busca local.

| Concorrente | Ponto forte | Brecha |
|---|---|---|
| Thiago Tasso / Estúdio Tasso (Tatuapé) | Página com cerca de 1.500 palavras, depoimentos, perguntas e 101 avaliações | Não publica valores |
| fotografiadeprodutos.com.br | Preços públicos a partir de R$ 7, quatro passos claros, muitos exemplos | Visual carregado, foco em preço baixo |
| ZM Photo | Página direta para marketplaces | Cerca de 200 palavras |
| Color Point (Zona Leste) | Zona no título; aparece com cerca de 350 palavras | Fotografia é um serviço entre vários |
| Fotografia Still (Zona Sul) | Desde 2009, cita a zona e o metrô | Não usa título principal |
| Raul da Mota | Aparece bem | Página de produtos quase sem texto |

**Onde dá para ganhar**

- Nos mapas de site que consegui ler desses concorrentes, não encontrei páginas dedicadas a cada zona.
- Nenhum deixa tão clara a escolha entre enviar, receber a equipe ou acompanhar no estúdio. Esse é o seu diferencial.
- Avaliações pesam: quem aparece na resposta da Zona Leste tem, na maioria, 50 ou mais.

## 4. Estrutura recomendada

### Três formas de atendimento

| Página sugerida | Para quem |
|---|---|
| `/como-funciona/envie-seu-produto` | Não precisa estar presente; serve para quem está longe |
| `/como-funciona/no-seu-local` | Produtos grandes, frágeis, caros ou em grande volume |
| `/como-funciona/acompanhe-no-estudio` | Quer dirigir a sessão; locação orçada à parte |

Não vale disputar "aluguel de estúdio fotográfico": quem busca isso quer alugar o espaço, não contratar o fotógrafo.

### Regiões de São Paulo

Página principal `/areas-de-atuacao`, com cinco páginas:

| Página | Temas para validar com você |
|---|---|
| Centro | Bom Retiro (moda), Santa Ifigênia (eletrônicos), General Osório (motos) |
| Zona Leste | Tatuapé, Mooca, Brás, Penha; confecção e indústria |
| Zona Oeste | Pinheiros, Vila Madalena, Lapa, Itaim Bibi; marcas, design e móveis |
| Zona Sul | Moema, Vila Mariana, Santo Amaro; gastronomia e beleza |
| Zona Norte | Santana, Vila Guilherme, Casa Verde; comércio e distribuição |

**Cuidado essencial:** a política de spam do Google trata como abuso páginas feitas para várias regiões que levam ao mesmo destino. Trocar só o nome da zona pode prejudicar o site inteiro. Cada página precisa de:

- trabalho real feito na região, com fotos;
- como funciona retirada, entrega e deslocamento ali, com prazo e custo;
- opções reais de estúdio para locação por perto;
- segmentos fortes da região e perguntas próprias;
- avaliação de cliente da região, quando houver.

Os quatro bairros atuais seriam incorporados às zonas, com redirecionamento. Antes, é preciso conferir no Search Console se algum já recebe visitas. Bairros só voltam a ter página própria quando houver trabalho real para mostrar.

**Expectativa:** as sugestões de busca que consultei não trouxeram combinações de "produtos" com zonas, sinal de procura provavelmente pequena. As zonas ajudam, mas a maior parte da oportunidade está nos serviços.

### Serviços

| Página | Termo principal |
|---|---|
| Home | fotografia de produtos em São Paulo |
| E-commerce e marketplaces | fotografia de produtos para e-commerce; fotos para Mercado Livre e Shopee |
| Publicitária | fotografia publicitária de produtos |
| Still | fotografia still |
| Comida, joias, motos | fotógrafo de alimentos; de joias; de motos |
| Novas, se você atender | cosméticos, bebidas, moda, móveis |
| Preços | quanto custa fotografia de produtos |
| Portfólio | trabalhos reais, separados por categoria |

As URLs atuais de serviço devem ser mantidas.

### Guias de apoio

1. Quanto custa fotografia de produtos em São Paulo.
2. Tamanho e padrão de fotos para Mercado Livre.
3. Como embalar e enviar produtos para fotografar.
4. Fundo branco ou foto ambientada: quando usar.
5. Como montar o briefing das fotos.

## 5. Google Maps e buscas com IA

- **Um único Perfil da Empresa**, com o nome real da marca. Não criar um por zona.
- Se clientes não são recebidos no endereço, ele deve ficar oculto. O Google aceita até 20 áreas de cobertura.
- Pedir avaliação a cada cliente real, sem oferecer nada em troca.
- Nas páginas, responder de forma direta, com números verdadeiros: prazo, valor inicial, o que está incluído.
- As perguntas frequentes ficam pela utilidade. O Google deixou de exibi-las como destaque visual em maio de 2026.

## 6. Ordem de trabalho

| Fase | O que entra | Depende de | Como saber se funcionou |
|---|---|---|---|
| 1. Fundação | Marca, domínio, contato, cabeçalho no celular, canonical, dados estruturados | Nome e domínio | Pedido de teste chega; Search Console aceita o sitemap |
| 2. Conteúdo central | Home, serviços, três modalidades, Sobre, design novo | Fotos, fatos e referência visual | Páginas indexadas e começando a aparecer nos termos |
| 3. Regiões | Página principal e cinco zonas | Trabalhos e logística por zona | Cada zona recebe buscas próprias |
| 4. Autoridade | Perfil no Google, avaliações, preços e guias | Fases 1 e 2 | Mais avaliações, ligações e pedidos |

Se, cerca de três meses após a indexação, as zonas não tiverem impressões no Search Console, o certo é reforçar ou unir essas páginas, e não criar mais.

Não existe garantia de posição no Google.

## 7. Informações necessárias

**Bloqueiam o início**
1. Nome da marca e domínio.
2. Pode usar suas fotos reais? De quais categorias?
3. O endereço atual recebe clientes, só produtos, ou nenhum dos dois?
4. Quais afirmações são verdadeiras: 2013, 500 campanhas, câmeras, seguro, gerador?

**Melhoram muito o resultado**
5. Quais serviços dão mais lucro e quais você quer vender mais?
6. Valor mínimo, por foto ou diária. Pode ser publicado?
7. Há taxa de deslocamento? Muda por zona?
8. Com quais estúdios de locação você trabalha, e em que bairros?
9. Retira e devolve produtos? Quem paga o frete?
10. Atende ABC, Guarulhos, Osasco e Alphaville?
11. Clientes que podem ser citados, depoimentos e trabalhos por zona.
12. Já existe Perfil da Empresa no Google?
13. Acesso ou exportação do Search Console (o site já tem o código de verificação).
14. A referência de design mais viva.

## 8. Como foi feito e limites

- Velocidade: Lighthouse em navegador limpo; home medida três vezes (94, 96 e 97). Uma primeira medição deu 36 por interferência do AdBlock360 instalado no computador e foi descartada.
- São testes de laboratório, não dados de visitantes reais.
- Sem dados de volume de busca, posição atual, indexação ou backlinks: não há Search Console nem ferramenta paga conectada.
- O Google pediu verificação contra robôs na quarta busca, então foram analisadas três páginas de resultado.
- O formulário foi avaliado pelo código; nenhum envio foi feito.

Fontes:
[Políticas de spam do Google](https://developers.google.com/search/docs/essentials/spam-policies) ·
[Áreas de cobertura no Perfil da Empresa](https://support.google.com/business/answer/9157481?hl=pt-BR) ·
[Imagens no Mercado Livre](https://developers.mercadolivre.com.br/pt-br/trabalhar-com-imagens)

Método de auditoria: skill claude-seo (agricidaniel).
