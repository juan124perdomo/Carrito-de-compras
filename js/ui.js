import { agregarAlCarrito } from "./carrito.js";

export const mostrarProductos = (data,contenedor)=>{
    
    
    const producto = document.createElement("div");
    producto.classList.add("producto");
    producto.innerHTML = `
        <img src="${data.image}" class="productImage">
        <div class="productoInfo">
            <h3 class="productTitle">${data.title}</h3>
            <p class="productPrice">${data.price}</p>
            <p class="productCategory">Category: ${data.category}</p>
            <div class="productRating">
                <p class="rate">Rate: <span class="strong">${data.rating.rate}</span></p>
                <p class="count">Count: <span class="strong">${data.rating.count}</span></p>
            </div>
                <button class="btnAddCart" type="button">Agregar al carrito</button>
        </div>
    `;
    const btn = producto.querySelector(".btnAddCart");
    btn.addEventListener("click", () => {
        agregarAlCarrito({
            id: data.id,
            title: data.title,
            price: data.price,
            image: data.image,
        })
    })
    contenedor.appendChild(producto);
}