/* =====================================================================
   JS LIBRE  (todas las páginas)
   Botón flotante "subir" que aparece al bajar la página y regresa
   suavemente al inicio.  Se crea por completo con JavaScript.
   ===================================================================== */
(function () {
    var boton = document.createElement("button");
    boton.type = "button";
    boton.id = "btn-subir";
    boton.setAttribute("aria-label", "Volver arriba");
    boton.innerHTML = "&#8679;";
    document.body.appendChild(boton);

    window.addEventListener("scroll", function () {
        boton.classList.toggle("visible", window.scrollY > 300);
    });

    boton.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
})();
