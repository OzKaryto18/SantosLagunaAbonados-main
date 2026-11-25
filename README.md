# Club Santos Laguna – Abonados

Proyecto web en **PHP + MySQL** para registrar abonados, vender abonos con **PayPal (sandbox)** y generar recibos en **PDF (FPDF)**.
Materia: Programación web – **Unidad 3: Programación del lado del cliente**.

## Estructura del proyecto

```
SantosLagunaAbonados/
├── index.php            Página principal (galería, historia, leyendas, estadio, registro)
├── login.php            Inicio de sesión
├── registro.php         Procesa el registro (servidor)
├── catalogo.php         Catálogo de abonos (requiere sesión)
├── comprar.php          Pago con PayPal
├── confirmarPago.php    Guarda la venta y descuenta stock
├── recibo.php           Recibo en PDF
├── panel.php            Panel de administrador
├── logout.php           Cierra sesión
├── conexion.php         Conexión a MySQL
├── css/estilo.css       Hoja de estilos única
├── js/
│   ├── carrusel.js      Slider / carrusel con jQuery
│   ├── validacion.js    Validación cliente + 3 usos del DOM
│   └── libre.js         JS libre: botón "subir"
├── imagenes/            Imágenes del sitio
├── lib/fpdf/            Librería FPDF
└── sql/santos.sql       Base de datos (importar en MySQL)
```

## Instalación local (XAMPP)

1. Copiar la carpeta en `htdocs/`.
2. Importar `sql/santos.sql` en phpMyAdmin (crea la base `santos`).
3. Revisar usuario/contraseña en `conexion.php`.
4. Abrir `http://localhost/SantosLagunaAbonados/`.

---

# Explicación de la Unidad 3 (cliente)

## 1. Carrusel / slider con jQuery  → `js/carrusel.js`  (25 pts)

- **Dónde está:** sección "Galería Guerrera" en `index.php` (`#carrusel`).
- **Librería:** jQuery 3.7.1 cargada desde cdnjs.
- **Qué hace:** 6 imágenes con efecto *fade* (`fadeIn`/`fadeOut`), avance automático cada 4 s,
  botones anterior/siguiente, puntos indicadores (creados con jQuery), flechas ← → del teclado
  y pausa al pasar el mouse.
- **Cómo funciona:** el HTML solo tiene una lista `<ul>` de `<li class="slide">`. jQuery oculta todas
  menos la primera y cambia la clase `activo` entre ellas; `setInterval` dispara el avance automático.

## 2. Validación del lado del cliente  → `js/validacion.js`  (25 pts)

Se validan **todos los formularios del proyecto**: registro (`#formRegistro`, en `index.php`) y
inicio de sesión (`#formLogin`, en `login.php`). (`comprar.php` no tiene formulario: el pago lo maneja PayPal.)

Cada campo se revisa en dos pasos: **1) que no esté vacío** y **2) que cumpla su expresión regular**.
Los formularios llevan `novalidate` para que el navegador no muestre sus mensajes y se vean los propios.

| Campo | Expresión regular | Acepta |
|---|---|---|
| Nombre | `^[letras]+(?: [letras]+){1,4}$` | Nombre y apellido, solo letras y acentos (2 a 5 palabras) |
| Celular | `^(?:\d{10}\|\d{3}[ -]\d{3}[ -]\d{4})$` | `8711234567`, `871 123 4567`, `871-123-4567` |
| Correo | `^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$` | `nombre@correo.com` |
| Contraseña (registro) | `^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)\S{8,30}$` | 8–30 caracteres, mayúscula + minúscula + número, sin espacios |
| Contraseña (login) | `^\S{1,72}$` | Sin espacios (no se exige fuerza para no bloquear cuentas existentes) |
| Motivo | `^(?=[\s\S]*[letras]{3})[\s\S]{10,300}$` | 10–300 caracteres con texto real |

Se valida al salir de cada campo (`blur`), se corrige en vivo mientras se escribe (`input`) y al enviar (`submit`);
si algo falla se hace `preventDefault()` y el cursor va al primer error.
La validación del cliente mejora la experiencia, pero **PHP sigue validando en el servidor** (consultas preparadas, `password_hash`).

## 3. Tres usos del DOM  → `js/validacion.js`  (25 pts)

| # | Uso | Métodos del DOM |
|---|---|---|
| 1 | Mensajes de error creados y eliminados dinámicamente junto a cada campo | `createElement`, `appendChild`, `setAttribute`, `classList.add/remove`, `remove()` |
| 2 | Contador de caracteres en vivo del textarea (`0 / 300`) que se pone rojo al acercarse al límite | `getElementById`, `addEventListener`, `textContent`, `classList.toggle` |
| 3 | Botón "Ver / Ocultar" contraseña creado por JS que cambia el `type` del input | `querySelectorAll`, `createElement`, `insertBefore`, `getAttribute`/`setAttribute` |

(Los puntos del carrusel y el botón "subir" también manipulan el DOM, como extra.)

## 4. JS libre  → `js/libre.js`

Botón flotante **"subir"** creado enteramente con JavaScript: aparece al bajar 300 px y regresa suavemente al inicio (`scrollTo` con `behavior: "smooth"`). Está en todas las páginas.

## 5. Publicación (servidor + GitHub)  (25 pts)

**GitHub**
```bash
git init
git add .
git commit -m "Unidad 3: carrusel jQuery, validación cliente, DOM y JS libre"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/SantosLagunaAbonados.git
git push -u origin main
```

**Servidor** (hosting con PHP + MySQL, p. ej. InfinityFree / 000webhost / hosting de la escuela)
1. Subir los archivos por FTP o por el administrador de archivos (a `htdocs/` o `public_html/`).
2. Crear la base de datos en el panel y **importar `sql/santos.sql`**.
3. Cambiar los datos de `conexion.php` (host, usuario, clave y base que da el hosting).
4. Probar: registro, login, catálogo y recibo PDF.

> **Importante:** `conexion.php` trae `root` y clave vacía (válido solo en local). En el servidor usa los datos del hosting; si el repositorio es público, no subas la clave real.

## Cambios de orden/limpieza realizados

- CSS unido en un solo `css/estilo.css` (`estilos.css`, con los estilos del catálogo, no estaba enlazado en ninguna página) y rutas `url()` ajustadas.
- FPDF movido a `lib/fpdf/`, SQL a `sql/`, JavaScript en `js/`.
- Eliminado `prueba.php` (archivo de prueba de conexión) y el comentario de `index.php` con credenciales de prueba de PayPal.
- Saltos de línea unificados y enlaces a CSS/JS actualizados en todas las páginas.
