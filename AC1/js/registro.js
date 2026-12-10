// registro.js - Clase Registro (ESQUELETO DE APOYO)

// Reglas de negocio
const PRECIO_EXTRA = 2000; // Lavado de la bicicleta
const CANTIDAD_DESCUENTO = 4; // desde 4 unidades hay descuento
const PORCENTAJE_DESCUENTO = 10; // 10 %

class Registro {
  // Crea la orden; si no llega fecha, usa la actual
  constructor(cliente, item, cantidad, extra, fecha) {
    this.cliente = cliente;
    this.item = item;
    this.cantidad = Number(cantidad);
    this.extra = extra;
    this.fecha = fecha || new Date().toISOString();
  }

  // Precio por cantidad
  subtotal() {
    return this.item.precio * this.cantidad;
  }

  // 10 % del subtotal si la cantidad llega al mínimo; si no, 0
  descuento() {
    if (this.cantidad >= CANTIDAD_DESCUENTO) {
      return Math.round(this.subtotal() * PORCENTAJE_DESCUENTO / 100);
    }
    return 0;
  }

  // Subtotal menos descuento, más el lavado si se marcó
  total() {
    let total = this.subtotal() - this.descuento();
    if (this.extra) {
      total += PRECIO_EXTRA;
    }
    return total;
  }

  // Texto para el historial: cliente · cantidad × nombre · ₡total · fecha
  resumen() {
    const total = this.total().toLocaleString("es-CR");
    const fecha = new Date(this.fecha).toLocaleDateString("es-CR");
    return `${this.cliente} · ${this.cantidad} × ${this.item.nombre} · ₡${total} · ${fecha}`;
  }
}