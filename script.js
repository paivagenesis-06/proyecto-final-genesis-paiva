// Variables globales
let listaProductos = [];
let carrito = JSON.parse(localStorage.getItem("carritoNativa")) || [];

// Seleccionamos elementos del HTML (DOM)
const contenedorProductos = document.getElementById("contenedor-productos");
const listaCarrito = document.getElementById("lista-carrito");
const contadorCarrito = document.getElementById("contador-carrito");
const totalCarrito = document.getElementById("total-carrito");
const btnVaciar = document.getElementById("btn-vaciar");
const btnComprar = document.getElementById("btn-comprar");
const formulario = document.getElementById("formulario-contacto");
const mensajeError = document.getElementById("mensaje-error");

// 1. Cargar productos usando Fetch API
fetch("productos.json")
.then(respuesta => respuesta.json())
.then(datos => {
listaProductos = datos;
mostrarProductos();
})
.catch(error => {
console.error("Error al cargar los productos:", error);
});

// 2. Mostrar productos en tarjetas (cards)
function mostrarProductos() {
contenedorProductos.innerHTML = "";

listaProductos.forEach(producto => {
const tarjeta = document.createElement("article");
tarjeta.classList.add("tarjeta-producto");

tarjeta.innerHTML = `
<img src="${producto.imagen}" alt="${producto.nombre}">
<h3>${producto.nombre}</h3>
<p>${producto.descripcion}</p>
<p class="precio">$${producto.precio}</p>
<button type="button" onclick="agregarAlCarrito(${producto.id})">Agregar al carrito</button>
`;

contenedorProductos.appendChild(tarjeta);
});
}

// 3. Agregar producto al carrito
function agregarAlCarrito(idProducto) {
const productoEncontrado = listaProductos.find(item => item.id === idProducto);
const itemEnCarrito = carrito.find(item => item.id === idProducto);

if (itemEnCarrito) {
itemEnCarrito.cantidad += 1;
} else {
carrito.push({
id: productoEncontrado.id,
nombre: productoEncontrado.nombre,
precio: productoEncontrado.precio,
cantidad: 1
});
}

guardarYActualizar();
alert("¡Producto agregado al carrito!");
}

// 4. Cambiar cantidad (+ o -)
function cambiarCantidad(idProducto, cambio) {
const item = carrito.find(prod => prod.id === idProducto);

if (item) {
item.cantidad += cambio;
if (item.cantidad <= 0) {
eliminarProducto(idProducto);
return;
}
}

guardarYActualizar();
}

// 5. Eliminar un producto del carrito
function eliminarProducto(idProducto) {
carrito = carrito.filter(prod => prod.id !== idProducto);
guardarYActualizar();
}

// 6. Dibujar el carrito en pantalla y calcular totales
function actualizarCarrito() {
listaCarrito.innerHTML = "";

if (carrito.length === 0) {
listaCarrito.innerHTML = "<p>Tu carrito está vacío.</p>";
contadorCarrito.textContent = "0";
totalCarrito.textContent = "0";
return;
}

let totalUnidades = 0;
let totalPrecio = 0;

carrito.forEach(item => {
totalUnidades += item.cantidad;
totalPrecio += item.precio * item.cantidad;

const fila = document.createElement("div");
fila.classList.add("item-carrito");

fila.innerHTML = `
<span><strong>${item.nombre}</strong> ($${item.precio} c/u)</span>
<div class="controles-cantidad">
<button type="button" onclick="cambiarCantidad(${item.id}, -1)">-</button>
<span>${item.cantidad}</span>
<button type="button" onclick="cambiarCantidad(${item.id}, 1)">+</button>
<button type="button" onclick="eliminarProducto(${item.id})">Eliminar</button>
</div>
`;

listaCarrito.appendChild(fila);
});

contadorCarrito.textContent = totalUnidades;
totalCarrito.textContent = totalPrecio;
}

// 7. Guardar en localStorage y refrescar pantalla
function guardarYActualizar() {
localStorage.setItem("carritoNativa", JSON.stringify(carrito));
actualizarCarrito();
}

// Botones de vaciar y finalizar compra
btnVaciar.addEventListener("click", () => {
carrito = [];
guardarYActualizar();
});

btnComprar.addEventListener("click", () => {
if (carrito.length === 0) {
alert("Agrega al menos un producto antes de comprar.");
} else {
alert("¡Gracias por tu compra en Nativa Rizada! Nos pondremos en contacto contigo.");
carrito = [];
guardarYActualizar();
}
});

// 8. Validación del formulario de contacto
formulario.addEventListener("submit", function(evento) {
const nombre = document.getElementById("nombre").value.trim();
const email = document.getElementById("email").value.trim();
const mensaje = document.getElementById("mensaje").value.trim();

if (nombre === "" || email === "" || mensaje === "") {
evento.preventDefault();
mensajeError.textContent = "Por favor, completa todos los campos.";
return;
}

if (!email.includes("@") || !email.includes(".")) {
evento.preventDefault();
mensajeError.textContent = "Por favor, ingresa un correo electrónico válido.";
return;
}

mensajeError.textContent = "";
});

// Al cargar la página, mostramos lo que estaba guardado en localStorage
actualizarCarrito();