const contenedor = document.getElementById("contenedor-productos");
const formulario = document.getElementById("formulario");

let productos = JSON.parse(localStorage.getItem("productos")) || [
{
nombre: "Pearl Export",
precio: "$1200",
imagen: "https://th.bing.com/th/id/OIP.1L8U2cXn1y-8M4G4dX4f1QHaHa"
},
{
nombre: "Tama Imperialstar",
precio: "$950",
imagen: "https://th.bing.com/th/id/OIP.t0CZwTe74MkRUYw35vj0XgHaHa"
},
{
nombre: "Mapex Mars",
precio: "$1100",
imagen: "https://th.bing.com/th/id/OIP.MYH1H0TADaBrZEcD3xKhsQHaHa"
}
];

function guardarLocal(){
localStorage.setItem("productos", JSON.stringify(productos));
}

function mostrarProductos(){

contenedor.innerHTML="";

productos.forEach(producto => {

const card = document.createElement("div");

card.classList.add("card");

card.innerHTML = `
<img src="${producto.imagen}">
<h3>${producto.nombre}</h3>
<p>${producto.precio}</p>
`;

contenedor.appendChild(card);

});

}

formulario.addEventListener("submit", e =>{

e.preventDefault();

const nombre = document.getElementById("nombre").value;
const precio = document.getElementById("precio").value;
const imagen = document.getElementById("imagen").value;

const nuevoProducto = {
nombre,
precio,
imagen
};

productos.push(nuevoProducto);

guardarLocal();

mostrarProductos();

formulario.reset();

});

mostrarProductos();