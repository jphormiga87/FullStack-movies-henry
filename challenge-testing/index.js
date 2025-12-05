class CarritoCompra {
  constructor() {
    this.carritoDeCompras = [];
  }

  agregarProducto(producto) {
    this.carritoDeCompras.push(producto);
  }

  calcularTotal() {
    let total = 0;
    for (let i = 0; i < this.carritoDeCompras.length; i++)
      total += this.carritoDeCompras[i].precio;
    return total;
  }

  aplicarDescuento(porcentaje) {
    //verificar que el valor ingresado sea un entero positivo
    if (
      typeof porcentaje !== "number" ||
      !Number.isInteger(porcentaje) ||
      porcentaje <= 0
    ) {
      throw Error(
        "el porcentaje debe ser un valor entero positivo mayor que 0"
      );
    }

    return this.calcularTotal() * ((100 - porcentaje) / 100);
  }
}

module.exports = CarritoCompra;
