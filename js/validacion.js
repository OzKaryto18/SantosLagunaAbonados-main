/* =====================================================================
   VALIDACIÓN DEL LADO DEL CLIENTE  (formularios: registro e inicio de sesión)
   Para cada campo se revisa:
     1) que NO esté vacío
     2) que cumpla su EXPRESIÓN REGULAR
   Si algo falla se muestra el mensaje junto al campo y NO se envía el form.
   Esto complementa (no reemplaza) lo que ya hace PHP en el servidor.

   Usos del DOM (requisito de la rúbrica) marcados como  >>> USO DE DOM #n <<<
   ===================================================================== */
$(function () {

    // ---------- Expresiones regulares ----------
    var LETRAS = "A-Za-zÁÉÍÓÚÜÑáéíóúüñ";
    var RE = {
        // 2 a 5 palabras, solo letras (nombre y apellido)
        nombre:   new RegExp("^[" + LETRAS + "]+(?: [" + LETRAS + "]+){1,4}$"),
        // 10 dígitos: 8711234567 | 871 123 4567 | 871-123-4567
        celular:  /^(?:\d{10}|\d{3}[ -]\d{3}[ -]\d{4})$/,
        correo:   /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/,
        // 8 a 30 caracteres, sin espacios, con minúscula, mayúscula y número
        passwordNueva:  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)\S{8,30}$/,
        // login: cualquier contraseña sin espacios (las cuentas viejas pueden ser más simples)
        passwordLogin:  /^\S{1,72}$/,
        // 10 a 300 caracteres y al menos 3 letras seguidas
        motivo:   new RegExp("^(?=[\\s\\S]*[" + LETRAS + "]{3})[\\s\\S]{10,300}$")
    };

    // ---------- Reglas por formulario ----------
    var REGLAS = {
        formRegistro: {
            nombre:   { re: RE.nombre,        vacio: "Escribe tu nombre completo.",
                        formato: "Escribe nombre y apellido, solo letras (ej. Juan Pérez)." },
            celular:  { re: RE.celular,       vacio: "Escribe tu número de celular.",
                        formato: "Debe tener 10 dígitos (ej. 871 123 4567)." },
            correo:   { re: RE.correo,        vacio: "Escribe tu correo electrónico.",
                        formato: "Correo no válido (ej. nombre@correo.com)." },
            password: { re: RE.passwordNueva, vacio: "Crea una contraseña.",
                        formato: "De 8 a 30 caracteres, sin espacios, con mayúscula, minúscula y número." },
            motivo:   { re: RE.motivo,        vacio: "Cuéntanos tu experiencia en el estadio.",
                        formato: "Escribe entre 10 y 300 caracteres." }
        },
        formLogin: {
            correo:   { re: RE.correo,        vacio: "Escribe tu correo electrónico.",
                        formato: "Correo no válido (ej. nombre@correo.com)." },
            password: { re: RE.passwordLogin, vacio: "Escribe tu contraseña.",
                        formato: "La contraseña no puede contener espacios." }
        }
    };

    // ---------- >>> USO DE DOM #1 <<<  crear / eliminar nodos de error ----------
    // createElement + appendChild + classList + setAttribute + remove
    function mostrarError(campo, mensaje) {
        quitarError(campo);
        var aviso = document.createElement("span");          // crea el nodo
        aviso.className = "error-campo";
        aviso.id = "error-" + campo.id;
        aviso.setAttribute("role", "alert");
        aviso.textContent = mensaje;
        campo.parentNode.appendChild(aviso);                  // lo inserta en el DOM
        campo.classList.add("invalido");
        campo.classList.remove("valido");
        campo.setAttribute("aria-invalid", "true");
    }

    function quitarError(campo) {
        var previo = document.getElementById("error-" + campo.id);
        if (previo) { previo.remove(); }                      // lo elimina del DOM
        campo.classList.remove("invalido");
        campo.removeAttribute("aria-invalid");
    }

    function validarCampo(campo, regla) {
        var valor = campo.value.trim();
        if (valor === "") {                                   // 1) vacío
            mostrarError(campo, regla.vacio);
            return false;
        }
        if (!regla.re.test(valor)) {                          // 2) expresión regular
            mostrarError(campo, regla.formato);
            return false;
        }
        quitarError(campo);
        campo.classList.add("valido");
        return true;
    }

    // ---------- Enlazar cada formulario ----------
    $("form.form-validar").each(function () {
        var forma = this;
        var reglas = REGLAS[forma.id];
        if (!reglas) { return; }

        // Validar al salir de cada campo y limpiar mientras se escribe
        $.each(reglas, function (nombre, regla) {
            var campo = forma.elements[nombre];
            $(campo).on("blur", function () { validarCampo(campo, regla); });
            $(campo).on("input", function () {
                if (campo.classList.contains("invalido")) { validarCampo(campo, regla); }
            });
        });

        // Al enviar: validar todo y bloquear el envío si algo falla
        $(forma).on("submit", function (evento) {
            var todoBien = true;
            var primerError = null;
            $.each(reglas, function (nombre, regla) {
                var campo = forma.elements[nombre];
                if (!validarCampo(campo, regla)) {
                    todoBien = false;
                    if (!primerError) { primerError = campo; }
                }
            });
            if (!todoBien) {
                evento.preventDefault();
                primerError.focus();
            }
        });
    });

    // ---------- >>> USO DE DOM #2 <<<  contador de caracteres en vivo ----------
    // getElementById + addEventListener + textContent + classList
    var motivo = document.getElementById("motivo");
    var contador = document.getElementById("contador-motivo");
    if (motivo && contador) {
        var actualizarContador = function () {
            var restantes = 300 - motivo.value.length;
            contador.textContent = motivo.value.length + " / 300 caracteres";
            contador.classList.toggle("contador-limite", restantes < 20);
        };
        motivo.addEventListener("input", actualizarContador);
        actualizarContador();
    }

    // ---------- >>> USO DE DOM #3 <<<  botón "ver / ocultar contraseña" ----------
    // querySelectorAll + createElement + insertBefore/appendChild + setAttribute("type")
    var camposPassword = document.querySelectorAll('input[type="password"]');
    camposPassword.forEach(function (input) {
        var envoltura = document.createElement("div");        // envuelve el input
        envoltura.className = "campo-password";
        input.parentNode.insertBefore(envoltura, input);
        envoltura.appendChild(input);

        var boton = document.createElement("button");         // botón creado por JS
        boton.type = "button";
        boton.className = "btn-ojo";
        boton.textContent = "Ver";
        boton.setAttribute("aria-label", "Mostrar u ocultar contraseña");
        envoltura.appendChild(boton);

        boton.addEventListener("click", function () {
            var oculto = input.getAttribute("type") === "password";
            input.setAttribute("type", oculto ? "text" : "password");   // cambia atributo
            boton.textContent = oculto ? "Ocultar" : "Ver";             // cambia texto
        });
    });
});
