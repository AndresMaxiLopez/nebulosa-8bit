const productos = [
    {
        codigoProducto: "PR001",
        nombre: "Atari 2600",
        categoria: "Consolas Retro",
        descripcion: "Consola clásica lanzada en 1977, considerada una de las más influyentes en la historia de los videojuegos.",
        precio: 149999,
        stock: 12,
        imagen: "atari2600.png"
    },
    {
        codigoProducto: "PR002",
        nombre: "Galaxy Runner",
        categoria: "Videojuegos",
        descripcion: "Juego de aventuras espaciales ambientado en RetroVerse.",
        precio: 29999,
        stock: 25,
        imagen: "galaxyrunner.png"
    },
    {
        codigoProducto: "PR003",
        nombre: "Pixel Controller",
        categoria: "Accesorios Gamer",
        descripcion: "Joystick retro compatible con la RetroBox 8.",
        precio: 24999,
        stock: 30,
        imagen: "pixelcontroller.png"
    },
    {
        codigoProducto: "PR004",
        nombre: "Space Invader Poster",
        categoria: "Pixel Art",
        descripcion: "Póster decorativo inspirado en los arcades clásicos.",
        precio: 9999,
        stock: 40,
        imagen: "posterinvader.png"
    },
    {
        codigoProducto: "PR005",
        nombre: "Robot ZX",
        categoria: "Coleccionables",
        descripcion: "Figura coleccionable de edición limitada.",
        precio: 39999,
        stock: 15,
        imagen: "robotzx.png"
    },
    {
        codigoProducto: "PR006",
        nombre: "Neon Cartridge",
        categoria: "Videojuegos",
        descripcion: "Cartucho edición especial con diseño neón.",
        precio: 19999,
        stock: 20,
        imagen: "neoncartridge.png"
    }
];

const contenedor = document.getElementById("contenedor-productos");

for (const producto of productos) {

    contenedor.innerHTML += `
        <div class="tarjeta-producto">

            <h3>${producto.nombre}</h3>

            <p><strong>Categoría:</strong> ${producto.categoria}</p>

            <p><strong>Precio:</strong> $${producto.precio}</p>

            <p><strong>Stock:</strong> ${producto.stock}</p>

            <button onclick="agregarAlCarrito('${producto.codigoProducto}')">
                 Agregar al carrito
            </button>

        </div>
    `;
} 
function agregarAlCarrito(codigoProducto) {

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    carrito.push(codigoProducto);

    localStorage.setItem("carrito", JSON.stringify(carrito));

    const mensaje = document.getElementById("mensaje");

    mensaje.textContent = "✓ Producto agregado al carrito";

    setTimeout(() => {
        mensaje.textContent = "";
    }, 2000);
}