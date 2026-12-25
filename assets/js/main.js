(function(){
  "use strict";
  var WA = "5586999846614";

  /* tema: escuro padrão, preferência salva */
  var themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function(){
      var next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("portfolio-theme", next); } catch(e){}
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", next === "light" ? "#f4efe4" : "#16110b");
    });
  }

  /* menu mobile */
  var burger = document.getElementById("burger"), menu = document.getElementById("menu");
  if (burger && menu) {
    burger.addEventListener("click", function(){
      var open = menu.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.addEventListener("click", function(e){
      if (e.target.tagName === "A") {
        menu.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }

  function esc(s){
    return String(s).replace(/[&<>"']/g, function(c){
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
    });
  }
  window.esc = esc;

  /* typewriter do hero */
  var tw = document.getElementById("typewriter");
  if (tw) {
    var frases = ["Desenvolvedor Front-End","React Specialist","UI/UX Minimalista","High-CRO","Next.js & Performance"];
    var fi = 0, ci = 0, apagando = false;
    var reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduzido) {
      tw.textContent = frases[0];
    } else {
      (function tick(){
        var frase = frases[fi];
        ci += apagando ? -1 : 1;
        tw.textContent = frase.slice(0, ci);
        var espera = apagando ? 38 : 72;
        if (!apagando && ci === frase.length) { espera = 1700; apagando = true; }
        else if (apagando && ci === 0) { apagando = false; fi = (fi + 1) % frases.length; espera = 350; }
        setTimeout(tick, espera);
      })();
    }
  }

  /* skills */
  var skillsGrid = document.getElementById("skillsGrid");
  if (skillsGrid) {
    var skills = [
      ["H5","HTML5"],["C3","CSS3"],["JS","JavaScript"],["TS","TypeScript"],
      ["Re","React"],["N","Next.js"],["Vu","Vue.js"],["No","Node.js"],
      ["TW","Tailwind"],["SB","Supabase"],["PG","PostgreSQL"],["Git","Git"]
    ];
    skillsGrid.innerHTML = skills.map(function(s){
      return '<div class="skill"><div class="mono">' + esc(s[0]) + '</div><b>' + esc(s[1]) + "</b></div>";
    }).join("");
  }

  /* projetos + filtros */
  var grid = document.getElementById("projGrid");
  if (grid && window.PROJETOS) {
    var star = '<span class="proj-star"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>Destaque</span>';
    var ghIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.9 10.9c.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 1.3.4.4.8 1.1.8 2.2v3.3c0 .4.2.7.8.6A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z"/></svg>';
    grid.innerHTML = window.PROJETOS.map(function(p){
      var chips = p.tags.map(function(t){ return '<span class="chip">' + esc(t) + "</span>"; }).join("");
      var gh = p.github
        ? '<a class="btn btn-ghost" href="' + esc(p.github) + '" target="_blank" rel="noopener" aria-label="Código de ' + esc(p.nome) + ' no GitHub">' + ghIcon + "GitHub</a>"
        : "";
      var live = p.live
        ? '<a class="btn btn-primary" href="' + esc(p.live) + '" target="_blank" rel="noopener">Visualizar ao Vivo</a>'
        : "";
      return '<article class="proj" data-cat="' + esc(p.cat) + '">' +
        '<div class="proj-img"><img src="assets/img/projects/proj_' + esc(p.id) + '.png" alt="Tela do projeto ' + esc(p.nome) + '" loading="lazy">' + (p.destaque ? star : "") + "</div>" +
        '<div class="proj-body"><div class="chips">' + chips + "</div>" +
        "<h3>" + esc(p.nome) + "</h3><p>" + esc(p.desc) + "</p>" +
        '<div class="proj-actions">' +
          live +
          '<a class="btn btn-ghost" href="projeto.html?id=' + encodeURIComponent(p.id) + '">Detalhes</a>' + gh +
        "</div></div></article>";
    }).join("");

    document.querySelectorAll(".filter-btn").forEach(function(btn){
      btn.addEventListener("click", function(){
        document.querySelectorAll(".filter-btn").forEach(function(b){ b.classList.remove("sel"); });
        btn.classList.add("sel");
        var f = btn.dataset.filter;
        grid.querySelectorAll(".proj").forEach(function(card){
          card.hidden = !(f === "todos" || card.dataset.cat === f);
        });
      });
    });
  }

  /* formulário de contato -> WhatsApp pessoal */
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var nome = document.getElementById("fNome").value.trim();
      var email = document.getElementById("fEmail").value.trim();
      var msg = document.getElementById("fMsg").value.trim();
      var texto = "Olá Stanley! Vim pelo seu portfólio.";
      if (nome) texto += "\nMeu nome é " + nome + ".";
      if (email) texto += "\nMeu e-mail: " + email;
      if (msg) texto += "\n\n" + msg;
      window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(texto), "_blank", "noopener");
    });
  }

  /* reveal on scroll */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, {threshold: .1});
    document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function(el){ el.classList.add("in"); });
  }
})();
