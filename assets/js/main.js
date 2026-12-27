(function () {
  "use strict";

  // An curent în footer
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Meniu mobil
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Animații la scroll
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  // Formular ofertă -> WhatsApp cu mesaj precompletat
  var form = document.getElementById("oferta-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var nume = (data.get("nume") || "").toString().trim();
      var interes = (data.get("interes") || "").toString().trim();
      var localitate = (data.get("localitate") || "").toString().trim();
      var mesaj = (data.get("mesaj") || "").toString().trim();

      var linii = ["Bună ziua! Vreau o ofertă personalizată."];
      if (nume) linii.push("Nume: " + nume);
      if (interes) linii.push("Mă interesează: " + interes);
      if (localitate) linii.push("Localitate: " + localitate);
      if (mesaj) linii.push("Detalii: " + mesaj);

      var url = "https://wa.me/40775602083?text=" + encodeURIComponent(linii.join("\n"));
      window.open(url, "_blank", "noopener");
    });
  }
})();
