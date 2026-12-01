export const actualizarContador = (carrito) => {
  const contador = document.getElementById("contador-carrito");
  if (contador) {
    contador.textContent = carrito.length || "";
  }
};

export const mostrarMensaje = (texto) => {
  alert(texto);
};

// Formatea el precio al estilo argentino: 25000 -> $25.000
export const formatearPrecio = (precio) => {
  return `$${precio.toLocaleString("es-AR")}`;
};
