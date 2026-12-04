/* Mar Antik 1961 — comportamento do site.
   O conteúdo (fotos, legendas, contato) vem de js/conteudo.js. */
(() => {
  "use strict";
  const dados = window.MAR_ANTIK;
  const raiz = document.documentElement;
  raiz.classList.add("js");
 
  const el = (tag, classe, texto) => {
    const n = document.createElement(tag);
    if (classe) n.className = classe;
    if (texto) n.textContent = texto;
    return n;
  };
 
  /* ---------- Contato: links do WhatsApp vindos do conteúdo ---------- */
  if (dados && /^https:\/\/wa\.me\/[1-9]\d{7,14}$/.test(dados.contato.whatsappLink)) {
    document.querySelectorAll("[data-whatsapp]").forEach(a => { a.href = dados.contato.whatsappLink; });
  }
 
  /* ---------- Foto ou espaço reservado ---------- */
  function criarMidia(foto, { lazy = true } = {}) {
    const caixa = el("span", "foto");
    caixa.style.setProperty("--prop", `${foto.largura} / ${foto.altura}`);
    if (foto.src) {
      const img = new Image();
      img.src = foto.src;
      img.alt = foto.alt || "";
      img.width = foto.largura;
      img.height = foto.altura;
      img.decoding = "async";
      if (lazy) img.loading = "lazy";
      caixa.appendChild(img);
    } else {
      caixa.classList.add("foto--vazia");
      caixa.setAttribute("role", "img");
      caixa.setAttribute("aria-label", `Espaço reservado: ${foto.alt || foto.rotulo || "fotografia"}`);
      const t = el("span");
      const s = el("strong", null, "Espaço reservado");
      t.append(s, document.createTextNode(foto.rotulo || foto.legenda || "Substitua por uma fotografia real"));
      caixa.appendChild(t);
    }
    return caixa;
  }
 
  /* ---------- Fotos de destaque (hero, história, cuidado) ---------- */
  document.querySelectorAll("[data-foto]").forEach(fig => {
    const foto = dados && dados.fotos[fig.dataset.foto];
    if (!foto) return;
    const eHero = fig.dataset.foto === "hero";
    const midia = criarMidia(foto, { lazy: !eHero });
    fig.style.setProperty("--prop", `${foto.largura} / ${foto.altura}`);
    fig.replaceChildren(...midia.childNodes);
    if (!foto.src) {
      fig.classList.add("foto--vazia");
      fig.setAttribute("role", "img");
      fig.setAttribute("aria-label", midia.getAttribute("aria-label"));
    } else if (eHero) {
      const img = fig.querySelector("img");
      img.fetchPriority = "high";
    }
  });
 
  /* ---------- Menu mobile ---------- */
  const botaoMenu = document.querySelector(".topo__toggle");
  const menu = document.getElementById("menu");
  const alternarMenu = (abrir) => {
    botaoMenu.setAttribute("aria-expanded", String(abrir));
    menu.classList.toggle("menu--aberto", abrir);
  };
  botaoMenu.addEventListener("click", () => alternarMenu(botaoMenu.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", e => { if (e.target.closest("a")) alternarMenu(false); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && botaoMenu.getAttribute("aria-expanded") === "true") { alternarMenu(false); botaoMenu.focus(); }
  });
 
  /* ---------- Galeria ---------- */
  const galeria = document.querySelector("[data-galeria]");
  const filtros = document.querySelector("[data-filtros]");
  const resultado = document.querySelector("[data-resultado]");
  const lightbox = document.querySelector("[data-lightbox]");
  let visiveis = [];
  let atual = -1;
  let ultimoBotao = null;

  function desenharGaleria(categoria) {
    visiveis = dados.galeria.filter(item => categoria === "todos" || item.categoria === categoria);
    const itens = visiveis.map((item, indice) => {
      const li = el("li");
      const botao = el("button", "galeria__botao");
      const titulo = item.legenda || item.alt || "Fotografia";
      const rotulo = el("span", "galeria__rotulo", titulo);
      const ampliar = el("span", "galeria__ampliar", "+");

      botao.type = "button";
      botao.setAttribute("aria-label", `Ampliar ${titulo}`);
      botao.setAttribute("aria-haspopup", "dialog");
      ampliar.setAttribute("aria-hidden", "true");
      rotulo.appendChild(ampliar);
      botao.append(criarMidia(item), rotulo);
      botao.addEventListener("click", () => abrir(indice, botao));
      li.appendChild(botao);
      return li;
    });

    galeria.replaceChildren(...itens);
    const quantidade = visiveis.length;
    resultado.textContent = quantidade === 1 ? "1 foto" : `${quantidade} fotos`;
  }

  if (galeria && dados) {
    const lista = [{ id: "todos", nome: "Todos" }, ...dados.categorias];
    lista.forEach((categoria, indice) => {
      const botao = el("button", "filtro", categoria.nome);
      botao.type = "button";
      botao.setAttribute("aria-controls", galeria.id);
      botao.setAttribute("aria-pressed", String(indice === 0));
      botao.addEventListener("click", () => {
        if (botao.getAttribute("aria-pressed") === "true") return;
        filtros.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
        botao.setAttribute("aria-pressed", "true");
        desenharGaleria(categoria.id);
      });
      filtros.appendChild(botao);
    });
    filtros.parentElement.hidden = false;
  }

  /* ---------- Visualização ampliada (<dialog>) ---------- */
  function mostrar(i) {
    atual = (i + visiveis.length) % visiveis.length;
    const item = visiveis[atual];
    const midia = criarMidia(item, { lazy: false });
    lightbox.querySelector("[data-midia]").replaceChildren(midia);
    lightbox.querySelector("[data-legenda]").textContent = item.legenda || item.alt || "";
    lightbox.querySelector("[data-posicao]").textContent = `${atual + 1} de ${visiveis.length}`;
    const unico = visiveis.length < 2;
    lightbox.querySelectorAll("[data-ant],[data-prox]").forEach(b => { b.hidden = unico; });
  }
  function abrir(i, botao) {
    ultimoBotao = botao;
    mostrar(i);
    if (!lightbox.open) lightbox.showModal();
    raiz.style.overflow = "hidden";
  }
  function fechar() { if (lightbox.open) lightbox.close(); }
 
  if (lightbox) {
    lightbox.querySelector("[data-fechar]").addEventListener("click", fechar);
    lightbox.querySelector("[data-ant]").addEventListener("click", () => mostrar(atual - 1));
    lightbox.querySelector("[data-prox]").addEventListener("click", () => mostrar(atual + 1));
    // clicar fora da imagem (no fundo) fecha
    lightbox.addEventListener("click", e => { if (e.target === lightbox) fechar(); });
    lightbox.addEventListener("close", () => {
      raiz.style.overflow = "";
      if (ultimoBotao && document.contains(ultimoBotao)) ultimoBotao.focus();
    });
    lightbox.addEventListener("keydown", e => {
      if (visiveis.length < 2 || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
      e.preventDefault();
      mostrar(atual + (e.key === "ArrowLeft" ? -1 : 1));
    });
  }
 
  /* ---------- Aparição suave durante a rolagem ---------- */
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const io = ("IntersectionObserver" in window && !reduzido)
    ? new IntersectionObserver((entradas) => {
        entradas.forEach(en => { if (en.isIntersecting) { en.target.classList.add("visivel"); io.unobserve(en.target); } });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 })
    : null;
  function observar(n) { io ? io.observe(n) : n.classList.add("visivel"); }
 
  document.querySelectorAll(".historia__grade > *, .secao__cabeca, .servico, .cuidado__grade > *, .contato__miolo > *")
    .forEach(n => { n.classList.add("revela"); observar(n); });
 
  /* ---------- Galeria inicial e ano do rodapé ---------- */
  if (galeria && dados) desenharGaleria("todos");
  const ano = document.querySelector("[data-ano]");
  if (ano) ano.textContent = new Date().getFullYear();
})();