import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";

// En contacto solo mantenemos actualizado el contador del carrito del header
document.addEventListener("DOMContentLoaded", () => {
  actualizarContador(obtenerCarrito());
});
