const productos = [
    {
        codigoProducto: "PR001",
        nombre: "Atari 2600",
        categoria: "Consolas Retro",
        descripcion: "Consola clásica.",
        precio: 149999,
        stock: 12
    },
    {
        codigoProducto: "PR002",
        nombre: "Galaxy Runner",
        categoria: "Videojuegos",
        descripcion: "Juego espacial.",
        precio: 29999,
        stock: 25
    },
    {
        codigoProducto: "PR003",
        nombre: "Pixel Controller",
        categoria: "Accesorios Gamer",
        descripcion: "Joystick retro.",
        precio: 24999,
        stock: 30
    },
    {
        codigoProducto: "PR004",
        nombre: "Space Invader Poster",
        categoria: "Pixel Art",
        descripcion: "Poster arcade.",
        precio: 9999,
        stock: 40
    },
    {
        codigoProducto: "PR005",
        nombre: "Robot ZX",
        categoria: "Coleccionables",
        descripcion: "Figura coleccionable.",
        precio: 39999,
        stock: 15
    },
    {
        codigoProducto: "PR006",
        nombre: "Neon Cartridge",
        categoria: "Videojuegos",
        descripcion: "Cartucho especial.",
        precio: 19999,
        stock: 20
    }
];

const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const contenedor = document.getElementById("carrito");

let total = 0;
let cantidadProductos = carrito.length;

for (const codigo of carrito) {

    const producto = productos.find(
        p => p.codigoProducto === codigo
    );

    if (producto) {

        total += producto.precio;

        contenedor.innerHTML += `
            <div class="tarjeta-producto">
                <h3>${producto.nombre}</h3>
                <p>$${producto.precio}</p>
            </div>
        `;
    }
}

document.getElementById("total").textContent =
    "Productos: " + cantidadProductos +
    " | TOTAL: $" + total;
    
function vaciarCarrito() {

    localStorage.removeItem("carrito");

    location.reload();
}