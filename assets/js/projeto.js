(function(){
  "use strict";
  var esc = window.esc || function(s){ return String(s); };
  var main = document.getElementById("conteudo");
  var id = new URLSearchParams(location.search).get("id");
  var p = (window.PROJETOS || []).filter(function(x){ return x.id === id; })[0];

  if (!p) {
    document.title = "Projeto não encontrado | Stanley Falcão";
    main.innerHTML =
      '<div class="not-found wrap">' +
        '<span class="eyebrow">Erro 404</span>' +
        "<h1>Projeto não encontrado</h1>" +
        "<p>Esse projeto não existe ou foi movido. Volta pra lista e escolhe outro.</p>" +
        '<a class="btn btn-primary" href="index.html#projetos">Ver todos os projetos</a>' +
      "</div>";
    return;
  }

  document.title = p.nome + " | Stanley Falcão";
  var catNome = {landing:"Landing Page", saas:"SaaS & Sistemas", apps:"Aplicativo & Web App"}[p.cat] || "Projeto";
  var chips = p.tags.map(function(t){ return '<span class="chip">' + esc(t) + "</span>"; }).join("");
  var live = p.live
    ? '<a class="btn btn-primary" href="' + esc(p.live) + '" target="_blank" rel="noopener">Visualizar ao Vivo</a>'
    : "";
  var abrir = p.live
    ? '<a class="btn btn-primary" href="' + esc(p.live) + '" target="_blank" rel="noopener">Abrir ' + esc(p.nome) + "</a>"
    : (p.github ? '<a class="btn btn-primary" href="' + esc(p.github) + '" target="_blank" rel="noopener">Ver código no GitHub</a>' : "");
  var gh = p.github
    ? '<a class="btn btn-ghost" href="' + esc(p.github) + '" target="_blank" rel="noopener">Ver código no GitHub</a>'
    : "";

  main.innerHTML =
    '<div class="proj-hero"><div class="wrap">' +
      '<a class="back-link" href="index.html#projetos">&larr; Voltar aos projetos</a><br>' +
      '<span class="eyebrow">' + esc(catNome) + (p.destaque ? " · Destaque" : "") + "</span>" +
      "<h1>" + esc(p.nome) + "</h1>" +
      '<p class="lead">' + esc(p.longa) + "</p>" +
      '<div class="chips" style="margin-top:24px">' + chips + "</div>" +
      '<div class="hero-ctas">' +
        live + gh +
        '<a class="btn btn-ghost" href="index.html#contato">Quero um projeto assim</a>' +
      "</div>" +
      '<div class="proj-shot"><img src="assets/img/projects/proj_' + esc(p.id) + '.png" alt="Tela do projeto ' + esc(p.nome) + '"></div>' +
    "</div></div>" +
    '<section><div class="wrap">' +
      '<div class="sec-head"><span class="eyebrow">Sobre o projeto</span>' +
      "<h2>O que foi <span class=\"grad-text\">entregue</span></h2></div>" +
      '<p style="color:var(--muted);max-width:720px;font-size:1.05rem">' + esc(p.desc) + " " + esc(p.longa) + "</p>" +
      '<div class="hero-ctas">' + abrir +
      '<a class="btn btn-ghost" href="index.html#projetos">Ver outros projetos</a></div>' +
    "</div></section>";
})();
