import { cargarProductos, categoriaProductos, buscarProducto } from "./api.js";
import { mostrarProductos } from "./ui.js";
import {renderCarrito} from "./carrito.js"

const productosList = document.querySelector(".productosList");
const inputSearch = document.querySelector(".inputSearch");
const btnCategorias = document.getElementById("masCategorias")
const categorias =  document.querySelector(".categorias")
const checkboxes = document.querySelectorAll(".checkCategoria")
const carrito = document.getElementById("carrito");
const btnCarrito = document.getElementById("btnCarrito")



const iniciar = async () => {
    productosList.innerHTML = "<p>Cargando...</p>";
    const productos = await cargarProductos();
    productosList.innerHTML = "";
    productos.forEach(p => mostrarProductos(p,productosList));
    renderCarrito()
}
btnCarrito.addEventListener("click",()=>{
    carrito?.classList.toggle("is-open");
    const panel = carrito?.querySelector(".carritoPanel");
    if(panel){
        panel.setAttribute("aria-hidden", String(!carrito.classList.contains("is-open")));
    }
})



btnCategorias.addEventListener("click", () => {
    if(categorias.style.display === "none"){
        categorias.style.display = "flex";
    } else{
        categorias.style.display = "none";
    }
});

// * Buscar productos a traves de un input comparando el valor ingresado con el guardado   en el api.js  solo se busca por nombre
inputSearch.addEventListener("input", (e) => {
    const texto = e.target.value;
    productosList.innerHTML = "";
    const resultados = buscarProducto(texto);
    resultados.forEach(p => mostrarProductos(p,productosList));
});

// * Filtro de la tienda con checkbox
checkboxes.forEach(checkbox=>{
    checkbox.addEventListener("change", async ()=>{
        productosList.innerHTML = "";


        const categoriaSeleccionadas =  Array.from(checkboxes)
        .filter(ck => ck.checked)
        .map(ck => ck.value);

        if(categoriaSeleccionadas.length === 0){
            const todos =  await cargarProductos("verTodos");
            todos.forEach(p => mostrarProductos(p,productosList));
        }else{
            categoriaSeleccionadas.forEach(cat=>{
            const resultados = categoriaProductos(cat)
                resultados.forEach(p => mostrarProductos(p,productosList));
            })
        }
    });
});

iniciar();