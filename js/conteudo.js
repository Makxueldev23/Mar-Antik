/* ==========================================================================
   MAR ANTIK 1961 — CONTEÚDO EDITÁVEL
   Todas as fotografias, legendas e dados de contato ficam neste arquivo.
   ========================================================================== */
window.MAR_ANTIK = {
 
  /* ---------- CONTATO ---------- */
  contato: {
    telefoneExibido: "+55 21 99641-1027",
    whatsappLink: "https://wa.me/5521996411027",
  },
 
  /* ---------- FOTOS DE DESTAQUE ----------
     Coloque os arquivos em assets/img/ e informe o caminho em "src".
     Enquanto "src" estiver vazio (""), o site mostra um espaço reservado.
     Informe sempre largura e altura reais (evita saltos de layout) e um
     texto alternativo que descreva a foto. */
  fotos: {
    hero: {
      src: "assets/img/galeria/anuncio-vintage-mar-antik.webp",
      largura: 1024, altura: 1536,
      alt: "Anúncio da Mar Antik 1961 com um artesão restaurando uma moldura e um retrato emoldurado",
      rotulo: "Anúncio Vintage de Molduras e Restauração",
    },
    historia: {
      src: "assets/img/02-quadro-classico.webp",
      largura: 1321, altura: 1536,
      alt: "Quadro clássico de grandes dimensões sendo transportado",
      rotulo: "Preservação de uma obra clássica",
    },
    cuidado: {
      src: "assets/img/03-restauracao-moldura-dourada.webp",
      largura: 1442, altura: 1536,
      alt: "Artesão restaurando os detalhes de uma moldura dourada",
      rotulo: "Restauração artesanal de moldura dourada",
    },
  },
 
  /* ---------- GALERIA ----------
     categorias: id (usado nos itens) + nome exibido nos filtros.
     itens: um objeto por fotografia.
       - categoria: um dos ids acima
       - src: caminho da imagem (vazio = espaço reservado)
       - largura/altura: dimensões reais do arquivo
       - alt: descrição da imagem (acessibilidade)
       - legenda: texto curto exibido na visualização ampliada
       A galeria encaixa a foto inteira na miniatura, preservando a proporção.
     Para o "Antes e depois", cadastre as duas fotos como itens
     separados na categoria "antes-depois". */
  categorias: [
    { id: "molduras",     nome: "Molduras personalizadas" },
    { id: "restaurados",  nome: "Quadros restaurados" },
    { id: "detalhes",     nome: "Detalhes e acabamentos" },
    { id: "antes-depois", nome: "Antes e depois" },
  ],
 
  galeria: [
    { categoria: "antes-depois", src: "assets/img/01-moldura-antes-depois.webp", largura: 1536, altura: 1156,
      alt: "Moldura octogonal antes e depois da restauração", legenda: "Moldura octogonal — antes e depois" },
    { categoria: "restaurados",  src: "assets/img/04-processo-moldura.webp", largura: 1280, altura: 1536,
      alt: "Registro do reparo de uma moldura dourada", legenda: "Processo de restauração de moldura" },
    { categoria: "antes-depois", src: "assets/img/08-bau-antes-frente.webp", largura: 1536, altura: 1152,
      alt: "Baú antigo antes da restauração, visto de frente", legenda: "Baú antes da restauração — vista frontal" },
    { categoria: "antes-depois", src: "assets/img/07-bau-antes-detalhe.webp", largura: 1536, altura: 1152,
      alt: "Detalhe do revestimento danificado do baú antes da restauração", legenda: "Baú antes da restauração — detalhe" },
    { categoria: "antes-depois", src: "assets/img/06-bau-restaurado-frente.webp", largura: 1536, altura: 1152,
      alt: "Baú restaurado, visto de frente", legenda: "Baú restaurado — vista frontal" },
    { categoria: "antes-depois", src: "assets/img/05-bau-restaurado-lateral.webp", largura: 1536, altura: 1152,
      alt: "Baú restaurado, visto de lado", legenda: "Baú restaurado — vista lateral" },
    { categoria: "detalhes",     src: "assets/img/10-escultura-branca-detalhe-1.webp", largura: 864, altura: 1536,
      alt: "Detalhe do acabamento de uma escultura branca", legenda: "Escultura branca — detalhe do acabamento" },
    { categoria: "detalhes",     src: "assets/img/11-escultura-branca-detalhe-2.webp", largura: 864, altura: 1536,
      alt: "Segundo detalhe da superfície da escultura branca", legenda: "Escultura branca — detalhe da superfície" },
    { categoria: "detalhes",     src: "assets/img/12-escultura-branca-dano-1.webp", largura: 864, altura: 1536,
      alt: "Trinca na escultura branca antes do reparo", legenda: "Escultura branca — trinca antes do reparo" },
    { categoria: "detalhes",     src: "assets/img/13-escultura-branca-dano-2.webp", largura: 864, altura: 1536,
      alt: "Pequena área danificada na escultura branca", legenda: "Escultura branca — área danificada" },
    { categoria: "restaurados",  src: "assets/img/14-escultura-madeira-final.webp", largura: 923, altura: 1536,
      alt: "Escultura de madeira após o trabalho de restauração", legenda: "Escultura de madeira restaurada" },
    { categoria: "restaurados",  src: "assets/img/15-escultura-madeira-processo-1.webp", largura: 864, altura: 1536,
      alt: "Artesão trabalhando na restauração de uma escultura de madeira", legenda: "Restauração da escultura de madeira — etapa 1" },
    { categoria: "restaurados",  src: "assets/img/16-escultura-madeira-processo-2.webp", largura: 864, altura: 1536,
      alt: "Detalhe do trabalho de restauração da escultura de madeira", legenda: "Restauração da escultura de madeira — etapa 2" },
    { categoria: "molduras",     src: "assets/img/17-painel-botanico-final.webp", largura: 1536, altura: 864,
      alt: "Painel botânico concluído e instalado", legenda: "Painel botânico concluído" },
    { categoria: "molduras",     src: "assets/img/18-painel-botanico-montagem-1.webp", largura: 1536, altura: 639,
      alt: "Montagem do painel botânico na oficina", legenda: "Montagem do painel botânico — etapa 1" },
    { categoria: "molduras",     src: "assets/img/19-painel-botanico-montagem-2.webp", largura: 1536, altura: 864,
      alt: "Detalhe da montagem do painel botânico", legenda: "Montagem do painel botânico — etapa 2" },
    { categoria: "restaurados",  src: "assets/img/20-quadro-abstrato-final.webp", largura: 1152, altura: 1536,
      alt: "Quadro abstrato emoldurado em um ambiente interno", legenda: "Quadro abstrato concluído" },
    { categoria: "detalhes",     src: "assets/img/21-quadro-abstrato-verso.webp", largura: 1152, altura: 1536,
      alt: "Verso e estrutura de sustentação do quadro abstrato", legenda: "Quadro abstrato — verso e estrutura" },
    { categoria: "restaurados",  src: "assets/img/22-quadro-abstrato-processo.webp", largura: 1152, altura: 1536,
      alt: "Etapa de trabalho no quadro abstrato", legenda: "Quadro abstrato — processo de restauração" },
    { categoria: "restaurados",  src: "assets/img/24-espelho-classico-restauracao-1.webp", largura: 1536, altura: 1536,
      alt: "Peças ornamentais do espelho clássico durante a restauração", legenda: "Espelho clássico — restauração das peças ornamentais" },
    { categoria: "restaurados",  src: "assets/img/25-espelho-classico-final.webp", largura: 1536, altura: 978,
      alt: "Espelho clássico restaurado com moldura entalhada", legenda: "Espelho clássico restaurado" },
    { categoria: "restaurados",  src: "assets/img/26-espelho-classico-restauracao-2.webp", largura: 1536, altura: 1471,
      alt: "Detalhe das peças da moldura do espelho durante o restauro", legenda: "Espelho clássico — etapa de restauração 2" },
    { categoria: "restaurados",  src: "assets/img/27-espelho-classico-restauracao-3.webp", largura: 1536, altura: 1536,
      alt: "Peças decorativas do espelho clássico em processo de reparo", legenda: "Espelho clássico — etapa de restauração 3" },
  ],
};