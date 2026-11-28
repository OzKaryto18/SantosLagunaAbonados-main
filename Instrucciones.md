Club Santos Laguna – Abonados

Proyecto en PHP para registrar abonados, comprar abonos y sacar el recibo en PDF.
Entrega de Programación web – Unidad 3 (lado del cliente).

Qué hace cada archivo
SantosLagunaAbonados/
├── index.php            Página principal (galería, historia, estadio y registro)
├── login.php            Inicio de sesión
├── registro.php         Guarda el registro en la base de datos
├── catalogo.php         Catálogo de abonos
├── comprar.php          Pago con PayPal
├── confirmarPago.php    Guarda la compra
├── recibo.php           Recibo en PDF
├── panel.php            Panel del administrador
├── logout.php           Cierra sesión
├── conexion.php         Conexión a la base de datos
├── css/estilo.css       Todos los estilos (colores y diseño)
├── js/
│   ├── carrusel.js      Carrusel de fotos
│   ├── validacion.js    Revisa los formularios y usa el DOM
│   └── libre.js         Botón para subir al inicio
├── imagenes/            Fotos del sitio
├── lib/fpdf/            Librería que hace el PDF
└── sql/santos.sql       Base de datos
Lo que agregué

1. Carrusel con jQuery (carrusel.js)
Fotos que cambian solas en la página principal. También se cambian con las flechas o los puntitos.

2. Validación de formularios (validacion.js)
Revisa registro y login antes de enviarlos. Si un campo está vacío o mal escrito, sale un mensaje en rojo y no se envía. Usa expresiones regulares para nombre, celular, correo y contraseña.

3. Tres usos del DOM (validacion.js)

Mensajes de error que JavaScript crea y borra.
Contador de letras en el cuadro de motivo.
Botón "Ver / Ocultar" contraseña.

4. JS libre (libre.js)
Botón verde con una flecha que te regresa al inicio de la página.

Publicación

GitHub: sube el proyecto con git init, git add ., git commit, git remote add origin ... y git push.

Servidor: sube los archivos al hosting, importa sql/santos.sql y cambia los datos de conexion.php por los del hosting.