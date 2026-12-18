// Dibuja el índice, la barra de atajos y las tarjetas a partir de data.js
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
  var plural = function (n) { return n + (n === 1 ? " regalo" : " regalos"); };

  function tarjeta(p) {
    var foto = p.img
      ? '<img src="' + esc(p.img) + '" alt="' + esc(p.titulo) + '" loading="lazy">'
      : '<svg viewBox="0 0 100 100" style="color:' + esc(p.color) + '" role="img" aria-label="' + esc(p.titulo) + '"><use href="#' + esc(p.icono) + '"/></svg>';
    var boton = p.url
      ? '<a class="btn" href="' + esc(p.url) + '" target="_blank" rel="noopener">Aquí</a>'
      : '<span class="soon">Enlace pendiente</span>';
    return '<article class="card"><div class="pic"><span class="tag">#' + p.n + '</span>' + foto + '</div>' +
           '<div class="info"><h3>' + esc(p.titulo) + '</h3><p>' + esc(p.desc) + '</p>' + boton + '</div></article>';
  }

  $("indice-lista").innerHTML = CATEGORIAS.map(function (c) {
    return '<li><a href="#' + c.key + '" style="--c:' + c.color + '"><span class="em">' + c.emoji + '</span><b>' + esc(c.nombre) + '</b><small>' + plural(c.items.length) + '</small></a></li>';
  }).join("");
  $("barra").innerHTML = CATEGORIAS.map(function (c) {
    return '<a href="#' + c.key + '">' + c.emoji + " " + esc(c.nombre) + "</a>";
  }).join("");
  $("lista").innerHTML = CATEGORIAS.map(function (c) {
    return '<section class="grupo" id="' + c.key + '" style="--c:' + c.color + '"><h2><span>' + c.emoji + "</span>" + esc(c.nombre) + '</h2><div class="grid">' + c.items.map(tarjeta).join("") + "</div></section>";
  }).join("");

  // Cuenta atrás hasta Navidad
  var n = new Date(), y = n.getFullYear();
  var d = Math.round((new Date(y, 11, 25) - new Date(y, n.getMonth(), n.getDate())) / 864e5);
  $("cuenta").textContent = d > 0 ? "🎄 Faltan " + d + (d === 1 ? " día" : " días") + " para Navidad" : d === 0 ? "🎅 ¡Hoy es Navidad!" : "🎁 ¡Feliz Navidad!";
})();
