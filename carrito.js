// Carrito de compras de la página de hoodies

const contenedorItems = document.querySelector(".contenedor-items");
const carrito = document.querySelector(".carrito");
const carritoItems = document.querySelector(".carrito-items");
const carritoTotal = document.querySelector(".carrito-precio-total");
const botonPagar = document.querySelector(".btn-pagar");

const formatoCLP = (valor) => "$" + valor.toLocaleString("es-CL");
const leerPrecio = (texto) => Number(texto.replace(/\D/g, ""));

function mostrarCarrito() {
  carrito.style.marginRight = "0";
  carrito.style.opacity = "1";
  contenedorItems.style.width = "60%";
}

function ocultarCarritoSiVacio() {
  if (carritoItems.children.length > 0) return;
  carrito.style.marginRight = "-100%";
  carrito.style.opacity = "0";
  contenedorItems.style.width = "100%";
}

function actualizarTotal() {
  let total = 0;
  carritoItems.querySelectorAll(".carrito-item").forEach((item) => {
    const precio = leerPrecio(item.querySelector(".carrito-item-precio").textContent);
    const cantidad = Number(item.querySelector(".carrito-item-cantidad").value);
    total += precio * cantidad;
  });
  carritoTotal.textContent = formatoCLP(total);
}

function cambiarCantidad(item, cambio) {
  const input = item.querySelector(".carrito-item-cantidad");
  const nuevaCantidad = Number(input.value) + cambio;
  if (nuevaCantidad < 1) return;
  input.value = nuevaCantidad;
  actualizarTotal();
}

function agregarAlCarrito(titulo, precio, imagen) {
  // Si el producto ya está en el carrito, solo aumentamos la cantidad
  const existente = [...carritoItems.querySelectorAll(".carrito-item")].find(
    (item) => item.dataset.titulo === titulo
  );
  if (existente) {
    cambiarCantidad(existente, 1);
    return;
  }

  const item = document.createElement("div");
  item.className = "carrito-item";
  item.dataset.titulo = titulo;
  item.innerHTML = `
    <img src="${imagen}" width="80" alt="">
    <div class="carrito-item-detalles">
      <span class="carrito-item-titulo"></span>
      <div class="selector-cantidad">
        <i class="fa-solid fa-minus restar-cantidad"></i>
        <input type="text" value="1" class="carrito-item-cantidad" disabled>
        <i class="fa-solid fa-plus sumar-cantidad"></i>
      </div>
      <span class="carrito-item-precio">${precio}</span>
    </div>
    <button class="btn-eliminar" aria-label="Eliminar del carrito">
      <i class="fa-solid fa-trash"></i>
    </button>
  `;
  item.querySelector(".carrito-item-titulo").textContent = titulo;

  item.querySelector(".sumar-cantidad").addEventListener("click", () => cambiarCantidad(item, 1));
  item.querySelector(".restar-cantidad").addEventListener("click", () => cambiarCantidad(item, -1));
  item.querySelector(".btn-eliminar").addEventListener("click", () => {
    item.remove();
    actualizarTotal();
    ocultarCarritoSiVacio();
  });

  carritoItems.append(item);
  actualizarTotal();
}

document.querySelectorAll(".boton-item").forEach((boton) => {
  boton.addEventListener("click", () => {
    const producto = boton.closest(".item");
    agregarAlCarrito(
      producto.querySelector(".titulo-item").textContent,
      producto.querySelector(".precio-item").textContent,
      producto.querySelector(".img-item").src
    );
    mostrarCarrito();
  });
});

botonPagar.addEventListener("click", () => {
  if (carritoItems.children.length === 0) return;
  alert("¡Gracias por tu compra!");
  carritoItems.innerHTML = "";
  actualizarTotal();
  ocultarCarritoSiVacio();
});
