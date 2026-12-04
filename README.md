# Mar Antik 1961

Site institucional estático da Mar Antik 1961, feito com HTML, CSS e JavaScript, sem dependências externas ou etapa de build.

## Como visualizar e publicar

Para visualizar localmente, abra `index.html` em um navegador. Para publicar, envie a pasta do projeto para uma hospedagem de arquivos estáticos, preservando a estrutura de diretórios.

O JavaScript é necessário para montar a galeria e seus filtros, exibir as fotografias configuradas e controlar o menu e a visualização ampliada.

## Estrutura do projeto

- `index.html`: conteúdo e estrutura das seções do site.
- `css/style.css`: estilos, cores e tipografia.
- `js/conteudo.js`: dados editáveis da galeria, fotografias de destaque e WhatsApp.
- `js/main.js`: comportamento interativo do site.
- `assets/img/`: logotipos, ícones e fotografias.
- `assets/fonts/`: arquivos de fontes carregados localmente.

## Como atualizar o conteúdo

| O que alterar | Onde |
| --- | --- |
| Fotografias, legendas e categorias da galeria | `js/conteudo.js`, propriedades `galeria` e `categorias` |
| Fotografias de destaque do início, história e seção de cuidados | `js/conteudo.js`, propriedade `fotos` |
| Número/link do WhatsApp | `js/conteudo.js`, propriedade `contato`; atualize também os links escritos diretamente em `index.html` |
| Textos das seções, serviços e telefone visível | `index.html` |
| Cores, fontes e layout | `css/style.css`; as variáveis de cor ficam no bloco `:root` |

O texto da seção “Nossa história” em `index.html` é inicial e deve ser substituído pela história real do negócio.

## Como adicionar uma fotografia

1. Salve a imagem em `assets/img/` ou, para fotos da galeria, em `assets/img/galeria/`.
2. Prefira WebP, com aproximadamente 1200 px no lado maior e arquivo de até 200 KB.
3. Em `js/conteudo.js`, informe o caminho em `src`, as dimensões reais em `largura` e `altura` e uma descrição adequada em `alt`.
4. Para itens da galeria, informe também a categoria e a legenda.

Enquanto `src` estiver vazio, o site mostra um espaço reservado, não uma fotografia de demonstração. Para um comparativo “Antes e depois”, cadastre duas imagens separadas na categoria `antes-depois`, com as legendas “Antes” e “Depois”.

## Observações antes de publicar

- Depois de definir a URL pública na Vercel, inclua em `index.html` o link `rel="canonical"` e a tag `og:url` com o endereço completo da página. Defina também `og:image` com a URL completa de `assets/img/logo.png`. Use `https://` nesses três endereços.
