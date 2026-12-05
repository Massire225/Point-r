/* Point R : script de la section contact (boutons, liste à préparer, copie du courriel). */
(function(){
  // Pour changer le courriel de contact, modifie l'adresse entre guillemets.
  var EMAIL = "pointr.mtl@gmail.com";
  var data = {
    gen: ["Vous avez des matières à écouler", ["Le type de matière et son état", "Les dimensions et le volume approximatif", "À quelle fréquence la matière est disponible", "Le secteur où elle se trouve", "Quelques photos, si possible", "Vos contraintes de retrait (horaires, conditionnement)"]],
    rep: ["Vous cherchez des matières", ["Les types de matière que vous pouvez accepter", "Les quantités minimales et maximales", "Vos conditions d'acceptation", "Vos jours et heures de réception", "Votre capacité de stockage"]]
  };
  var bg = document.getElementById("b-gen"), br = document.getElementById("b-rep");
  var title = document.getElementById("prep-title"), list = document.getElementById("prep-list");
  function show(k){
    bg.setAttribute("aria-pressed", k === "gen");
    br.setAttribute("aria-pressed", k === "rep");
    title.textContent = data[k][0];
    list.innerHTML = "";
    data[k][1].forEach(function(t){ var li = document.createElement("li"); li.textContent = t; list.appendChild(li); });
  }
  bg.addEventListener("click", function(){ show("gen"); });
  br.addEventListener("click", function(){ show("rep"); });
  document.querySelectorAll("[data-pick]").forEach(function(a){
    a.addEventListener("click", function(){ show(a.getAttribute("data-pick")); });
  });
  var m = document.getElementById("mail"), c = document.getElementById("copy");
  m.textContent = EMAIL; m.href = "mailto:" + EMAIL;
  function sel(){ var r = document.createRange(); r.selectNodeContents(m); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); }
  c.addEventListener("click", function(){
    try { navigator.clipboard.writeText(EMAIL).then(function(){ c.textContent = "Copié"; setTimeout(function(){ c.textContent = "Copier"; }, 1800); }, sel); } catch (e) { sel(); }
  });
  show("gen");
})();
