const CarritoCompra = require("../index");

// aplicarDescuento(porcentaje): Aplica un descuento al total de la compra según el porcentaje especificado.
// Escribir pruebas unitarias utilizando Jest para asegurarte de que la clase CarritoCompra funciona correctamente en diferentes escenarios.

describe("la clase CarritoCompra", () => {
  let carrito;
  const producto = {
    nombre: "zanahoria",
    precio: 5,
  };

  const agregarProductos = (cantidad) => {
    for (let i = 0; i < cantidad; i++) {
      carrito.agregarProducto(producto);
    }
  };

  beforeEach(() => {
    carrito = new CarritoCompra();
  });

  it("Es una función", () => {
    expect(typeof CarritoCompra).toBe("function");
  });

  it("Se inicializa como un array vacío", () => {
    expect(carrito.carritoDeCompras).toEqual([]);
  });

  it("Tiene una función llamada agregarProducto", () => {
    expect(carrito.agregarProducto).toBeDefined();
  });

  it("La función agregarProducto recibe un objeto representando un producto y lo agrega al carrito", () => {
    agregarProductos(1);
    expect(carrito.carritoDeCompras).toEqual([producto]);
  });

  it("Tiene una función llamada calcularTotal", () => {
    expect(carrito.calcularTotal).toBeDefined();
  });

  it("la función calcularTotal calcula el total de la compra sumando los precios de todos los productos en el carrito", () => {
    agregarProductos(2);
    expect(carrito.calcularTotal()).toBe(producto.precio * 2);
  });

  it("Tiene una función llamada aplicarDescuento", () => {
    expect(carrito.aplicarDescuento).toBeDefined();
  });
  it("la función aplicarDescuento verifica el valor de entrada", () => {
    expect(() => carrito.aplicarDescuento(-10)).toThrow(
      "el porcentaje debe ser un valor entero positivo mayor que 0"
    );
    expect(() => carrito.aplicarDescuento("hola")).toThrow(
      "el porcentaje debe ser un valor entero positivo mayor que 0"
    );
    expect(() => carrito.aplicarDescuento(undefined)).toThrow(
      "el porcentaje debe ser un valor entero positivo mayor que 0"
    );
    expect(() => carrito.aplicarDescuento(null)).toThrow(
      "el porcentaje debe ser un valor entero positivo mayor que 0"
    );
    expect(() => carrito.aplicarDescuento(1.5)).toThrow(
      "el porcentaje debe ser un valor entero positivo mayor que 0"
    );
    expect(() => carrito.aplicarDescuento(-10.5)).toThrow(
      "el porcentaje debe ser un valor entero positivo mayor que 0"
    );
    expect(() => carrito.aplicarDescuento(0)).toThrow(
      "el porcentaje debe ser un valor entero positivo mayor que 0"
    );
  });

  it("la función aplicarDescuento Aplica un descuento al total de la compra según el porcentaje especificado", () => {
    agregarProductos(2);
    expect(carrito.aplicarDescuento(10)).toBe(producto.precio * 2 * 0.9);
  });
});
