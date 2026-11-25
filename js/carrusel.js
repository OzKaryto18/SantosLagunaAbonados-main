/* =====================================================================
   CARRUSEL / SLIDER con jQuery  (index.php, sección #galeria)
   - Avance automático cada 4 s con efecto fade
   - Botones anterior / siguiente, puntos indicadores y teclado (← →)
   - Se pausa al pasar el mouse por encima
   ===================================================================== */
$(function () {
    var $carrusel = $("#carrusel");
    if ($carrusel.length === 0) { return; }          // solo existe en index.php

    var $slides = $carrusel.find(".slide");
    var $puntos = $carrusel.find(".carrusel-puntos");
    var actual = 0;
    var temporizador = null;
    var INTERVALO = 4000;

    // Un punto indicador por cada slide
    $slides.each(function (i) {
        $("<button>", { type: "button", "class": "punto", "aria-label": "Ir a la imagen " + (i + 1) })
            .data("indice", i)
            .appendTo($puntos);
    });
    var $botonesPunto = $puntos.find(".punto");

    function mostrar(nuevo) {
        if (nuevo === actual) { return; }
        if (nuevo < 0) { nuevo = $slides.length - 1; }
        if (nuevo >= $slides.length) { nuevo = 0; }

        $slides.eq(actual).stop(true, true).fadeOut(500).removeClass("activo");
        $slides.eq(nuevo).stop(true, true).fadeIn(500).addClass("activo");
        $botonesPunto.removeClass("activo").eq(nuevo).addClass("activo");
        actual = nuevo;
    }

    function iniciar() { detener(); temporizador = setInterval(function () { mostrar(actual + 1); }, INTERVALO); }
    function detener() { if (temporizador) { clearInterval(temporizador); temporizador = null; } }

    // Estado inicial
    $slides.hide().eq(0).show().addClass("activo");
    $botonesPunto.eq(0).addClass("activo");

    // Eventos
    $carrusel.on("click", ".siguiente", function () { mostrar(actual + 1); iniciar(); });
    $carrusel.on("click", ".anterior",  function () { mostrar(actual - 1); iniciar(); });
    $carrusel.on("click", ".punto",     function () { mostrar($(this).data("indice")); iniciar(); });
    $carrusel.on("mouseenter", detener).on("mouseleave", iniciar);

    $(document).on("keydown", function (e) {
        if (e.key === "ArrowRight") { mostrar(actual + 1); iniciar(); }
        if (e.key === "ArrowLeft")  { mostrar(actual - 1); iniciar(); }
    });

    iniciar();
});
