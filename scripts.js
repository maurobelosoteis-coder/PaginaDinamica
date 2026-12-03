// ============================================================
// DATOS DE PARTIDA
// No los modifiques: son los datos de partida.
// ============================================================
const productos = [
  {
    id: 1,
    nombre: "auriculares inalámbricos pro",
    precio: 79.99,
    descuento: 15, // porcentaje
    fechaFinOferta: "2026-08-25",
    descripcion: "Auriculares con cancelación de ruido activa, autonomía de 30 horas y estuche de carga rápida compatible con USB-C."
  },
  {
    id: 2,
    nombre: "teclado mecánico compacto",
    precio: 54.50,
    descuento: 0,
    fechaFinOferta: null,
    descripcion: "Teclado mecánico de formato 75%, switches intercambiables en caliente y retroiluminación RGB personalizable."
  },
  {
    id: 3,
    nombre: "monitor 27 pulgadas 4K",
    precio: 329.00,
    descuento: 10,
    fechaFinOferta: "2026-08-18",
    descripcion: "Monitor 4K de 27 pulgadas con panel IPS, 99% sRGB y soporte ajustable en altura e inclinación."
  },
  {
    id: 4,
    nombre: "cargador rápido 65w",
    precio: 24.99,
    descuento: 0,
    fechaFinOferta: null,
    descripcion: "Cargador USB-C de 65W con GaN, compatible con portátiles, tablets y móviles."
  },
  {
    id: 5,
    nombre: "webcam full hd",
    precio: 39.95,
    descuento: 20,
    fechaFinOferta: "2026-08-30",
    descripcion: "Webcam 1080p con enfoque automático, micrófono integrado con reducción de ruido y clip universal."
  }
];

// A continuación se detallan los ejercicios a impleentar
// Recuerda que la documentación es un punto importante

// ============================================================
// EJERCICIO 1 — Catálogo (Math, String + DOM)
// Pinta en #contenedorProductos una tarjeta por producto.
// Requisitos:
//   - Nombre con la primera letra en mayúscula (el resto tal cual).
//   - Precio final redondeado a 2 decimales si el producto tiene
//     descuento (precio - precio*descuento/100), si no, precio normal.
//   - Descripción truncada a 60 caracteres + "..." si la supera.
//   - Si tiene descuento, mostrar una etiqueta "-X% dto".
// (El estado de la oferta, caducada o vigente, se añade en el
// ejercicio 5 sobre esta misma función.)
// ============================================================


function pintarCatalogo(listaProductos) {

    // Obtenemos el contenedor donde mostraremos los productos
    const contenedor = document.getElementById("contenedorProductos");

    // Limpiamos el contenido anterior
    contenedor.innerHTML = "";

    // Obtenemos la fecha actual
    let fechaActual = new Date();

    // Eliminamos las horas para comparar solamente las fechas
    fechaActual.setHours(0, 0, 0, 0);

    // Recorremos todos los productos
    listaProductos.forEach(function(producto) {

        // 1. Convertimos el nombre: primera letra mayúscula y resto minúsculas
        let nombre = producto.nombre.charAt(0).toUpperCase() +
                     producto.nombre.slice(1).toLowerCase();

        // 2. Comprobamos si la oferta ha caducado
        let ofertaCaducada = false;
        let diasRestantes = 0;

        if (producto.fechaFinOferta !== null) {

            // Convertimos la fecha de fin de oferta en un objeto Date
            let fechaFin = new Date(producto.fechaFinOferta + "T00:00:00");

            // Comprobamos si la fecha actual es posterior a la fecha de fin
            if (fechaActual > fechaFin) {

                ofertaCaducada = true;

            } else {

                // Calculamos los milisegundos que quedan hasta que termine la oferta
                let diferencia = fechaFin - fechaActual;

                // Convertimos los milisegundos a días
                diasRestantes = Math.ceil(diferencia / (1000 * 60 * 60 * 24));
            }
        }

        // 3. Calculamos el precio final
        let precioFinal = producto.precio;

        // Solo aplicamos el descuento si la oferta no ha caducado
        if (producto.descuento > 0 && !ofertaCaducada) {

            precioFinal = producto.precio -
                          (producto.precio * producto.descuento / 100);
        }

        // Redondeamos el precio a dos decimales
        precioFinal = Math.round(precioFinal * 100) / 100;

        // 4. Recortamos la descripción si supera los 60 caracteres
        let descripcion = producto.descripcion;

        if (descripcion.length > 60) {
            descripcion = descripcion.slice(0, 60) + "...";
        }

        // 5. Creamos las etiquetas de descuento y caducidad
        let etiquetaDescuento = "";
        let etiquetaCaducidad = "";

        if (ofertaCaducada) {

            etiquetaCaducidad = `
                <p class="oferta-caducada">Oferta finalizada</p>
            `;

        } else if (producto.descuento > 0) {

            etiquetaDescuento = `
                <span class="descuento">
                    -${producto.descuento}% dto
                </span>
                <p class="descuento">
                    Quedan ${diasRestantes} día(s) de oferta
                </p>
            `;
        }

        // 6. Creamos la tarjeta del producto
        contenedor.innerHTML += `
            <div class="tarjeta-producto">
                <h3>${nombre}</h3>
                <p>${descripcion}</p>
                <p class="precio">${precioFinal.toFixed(2)} €</p>
                ${etiquetaDescuento}
                ${etiquetaCaducidad}
                <button onclick="anadirAlCarrito(${producto.id})">
                    Añadir al carrito
                </button>
            </div>
        `;

    });
}



function mostrarTodosLosProductos() {
  pintarCatalogo(productos);
}

// ============================================================
// EJERCICIO 2 — Buscador y código promocional (RegExp)
// ============================================================

// Filtra "productos" por el texto de #inputBusqueda usando una
// expresión regular insensible a mayúsculas/minúsculas, y vuelve
// a pintar el catálogo solo con los resultados.
// Debe guardar también la búsqueda válida (ver ejercicio 4).
function buscarProductos() {
    //Obtenemos el texto introducido en el buscador
    let textoBuscado = document.getElementById("inputBusqueda").value.trim();

    //Creamos una expresión regular que no distingue mayúsculas de minúsculas
    let expresion = new RegExp(textoBuscado, "i");

    //Filtramos los productos cuyo nombre contiene el texto buscado
    let productosFiltrados = productos.filter(function(producto) {
        return expresion.test(producto.nombre);
    });

    //Mostramos los productos encontrados
    pintarCatalogo(productosFiltrados);

    //Guardamos la búsqueda en el historial
    guardarBusquedaEnHistorial(textoBuscado);

}

// Valida el contenido de #inputPromo contra el patrón:
// 3 letras mayúsculas seguidas de 4 dígitos (ej. ABC1234).
// Muestra el resultado en #mensajePromo.
function validarCodigoPromocional() {

    //Obtenemos el código introducido y eliminamos espacios
    let codigo = document.getElementById("inputPromo").value.trim();

    //Creamos la expresión regular del código promocional
    let patron = /^[A-Z]{3}\d{4}$/;

    //Obtenemos el elemento donde mostraremos el mensaje
    let mensaje = document.getElementById("mensajePromo");

    //Comprobamos si el código cumple el formato
    if (patron.test(codigo)) {
        mensaje.textContent = "Código válido. Descuento aplicado en el siguiente paso de compra.";
        mensaje.style.color = "green";

    } else {
        mensaje.textContent = "Código no válido. Formato esperado: 3 letras mayúsculas + 4 dígitos (ej. ABC1234).";
        mensaje.style.color = "red";

    }
}

// ============================================================
// EJERCICIO 3 — Carrito de compra (localStorage)
// El carrito es un array de objetos { id, nombre, precio, cantidad }
// guardado bajo la clave "carritoTienda".
// ============================================================

function anadirAlCarrito(idProducto) {
  // TODO: leer carrito de localStorage (o [] si no existe),
  // añadir el producto o incrementar cantidad si ya estaba,
  // guardar de nuevo y repintar la tabla del carrito.
    // Recuperamos el carrito del localStorage
    let carrito = JSON.parse(localStorage.getItem("carritoTienda")) || [];

    // Buscamos el producto en el array de productos
    let producto = productos.find(function(p) {
        return p.id === idProducto;
    });

    // Comprobamos si el producto ya está en el carrito
    let productoCarrito = carrito.find(function(p) {
        return p.id === idProducto;
    });

    if (productoCarrito) {

        // Si ya existe, incrementamos su cantidad
        productoCarrito.cantidad++;

    } else {

        // Si no existe, lo añadimos al carrito
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: 1
        });
    }

    // Guardamos el carrito actualizado
    localStorage.setItem("carritoTienda", JSON.stringify(carrito));

    // Actualizamos la tabla del carrito
    pintarCarrito();
}

function eliminarDelCarrito(idProducto) {
  // TODO
    // Recuperamos el carrito del localStorage
    let carrito = JSON.parse(localStorage.getItem("carritoTienda")) || [];

    // Creamos un nuevo array sin el producto que queremos eliminar
    carrito = carrito.filter(function(producto) {
        return producto.id !== idProducto;
    });

    // Guardamos el carrito actualizado
    localStorage.setItem("carritoTienda", JSON.stringify(carrito));

    // Actualizamos la tabla
    pintarCarrito();

}

function vaciarCarrito() {
  // TODO
    // Eliminamos el contenido del carrito
    localStorage.setItem("carritoTienda", JSON.stringify([]));

    // Actualizamos la tabla
    pintarCarrito();
}

function pintarCarrito() {
  // TODO: leer el carrito de localStorage y generar las filas
  // de #cuerpoCarrito, calculando el total con Math y mostrándolo
  // en #totalCarrito.
    // Recuperamos el carrito del localStorage
    let carrito = JSON.parse(localStorage.getItem("carritoTienda")) || [];

    // Obtenemos el cuerpo de la tabla
    const cuerpoCarrito = document.getElementById("cuerpoCarrito");

    // Obtenemos el elemento donde mostraremos el total
    const totalCarrito = document.getElementById("totalCarrito");

    // Limpiamos la tabla antes de volver a pintarla
    cuerpoCarrito.innerHTML = "";

    // Variable para acumular el importe total
    let total = 0;

    // Recorremos los productos del carrito
    carrito.forEach(function(producto) {

        // Calculamos el subtotal de cada producto
        let subtotal = producto.precio * producto.cantidad;

        // Sumamos el subtotal al total
        total += subtotal;

        // Creamos una fila con los datos del producto
        cuerpoCarrito.innerHTML += `
            <tr>
                <td>${producto.nombre}</td>
                <td>${producto.precio.toFixed(2)} €</td>
                <td>${producto.cantidad}</td>
                <td>${subtotal.toFixed(2)} €</td>
                <td>
                    <button onclick="eliminarDelCarrito(${producto.id})">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    });

    // Redondeamos el importe total a dos decimales
    total = Math.round(total * 100) / 100;

    // Mostramos el importe total
    totalCarrito.textContent = `Total: ${total.toFixed(2)} €`;
}

// ============================================================
// EJERCICIO 4 — Historial de búsquedas (sessionStorage)
// El historial es un array de strings guardado bajo la clave
// "historialBusquedas", máximo 5 elementos, el más reciente primero.
// ============================================================

function guardarBusquedaEnHistorial(textoBuscado) {
  // TODO
      // Recuperamos el historial del sessionStorage
    let historial = JSON.parse(
        sessionStorage.getItem("historialBusquedas")
    ) || [];

    // Comprobamos si la búsqueda ya existe en el historial
    if (!historial.includes(textoBuscado)) {

        // Añadimos la nueva búsqueda al principio del array
        historial.unshift(textoBuscado);
    }

    // Conservamos solamente las 5 últimas búsquedas
    historial = historial.slice(0, 5);

    // Guardamos el historial actualizado
    sessionStorage.setItem(
        "historialBusquedas",
        JSON.stringify(historial)
    );

    // Actualizamos lo que se muestra en pantalla
    pintarHistorial();
}

function pintarHistorial() {

    // Recuperamos el historial del sessionStorage
    let historial = JSON.parse(
        sessionStorage.getItem("historialBusquedas")
    ) || [];

    // Obtenemos la lista donde mostraremos las búsquedas
    const listaHistorial = document.getElementById("listaHistorial");

    // Limpiamos la lista
    listaHistorial.innerHTML = "";

    // Comprobamos si hay búsquedas guardadas
    if (historial.length === 0) {

        listaHistorial.innerHTML = `
            <li>Todavía no se ha buscado nada en esta sesión.</li>
        `;

    } else {

        // Recorremos el historial y añadimos cada búsqueda
        historial.forEach(function(busqueda) {

            listaHistorial.innerHTML += `
                <li>${busqueda}</li>
            `;
        });
    }
}
// ============================================================
// EJERCICIO 5 — Fechas de oferta (Date)
// Para cada producto con descuento y fechaFinOferta:
//   - Si la fecha ya ha pasado respecto a hoy: mostrar en su
//     tarjeta "Oferta finalizada" y NO aplicar el descuento al
//     precio mostrado (usar el precio normal).
//   - Si no ha pasado: mostrar "Quedan X días de oferta"
//     (diferencia en milisegundos entre fechaFinOferta y hoy,
//     convertida a días con Math.ceil).
// Esta lógica se integra dentro de pintarCatalogo() del ejercicio 1,
// no es una función aparte.
// ============================================================

// ============================================================
// Carga inicial de la página
// ============================================================
document.addEventListener("DOMContentLoaded", function () {
  mostrarTodosLosProductos();
  pintarCarrito();
  pintarHistorial();
});
