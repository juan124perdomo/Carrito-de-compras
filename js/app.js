import { cargarProductos, categoriaProductos, buscarProducto } from "./api.js";
import { mostrarProductos } from "./ui.js";

const productosList = document.querySelector(".productosList");
const inputSearch = document.querySelector(".inputSearch");
const btnCategorias = document.getElementById("masCategorias")
const categorias =  document.querySelector(".categorias")
const checkboxes = document.querySelectorAll(".checkCategoria")



const iniciar = async () => {
    productosList.innerHTML = "<p>Cargando...</p>";
    const productos = await cargarProductos();
    productosList.innerHTML = "";
    productos.forEach(p => mostrarProductos(p,productosList));
}

btnCategorias.addEventListener("click", () => {
    if(categorias.style.display === "none"){
        categorias.style.display = "flex";
    } else{
        categorias.style.display = "none";
    }
        


});

// Buscar productos
inputSearch.addEventListener("input", (e) => {
    const texto = e.target.value;
    productosList.innerHTML = "";
    const resultados = buscarProducto(texto);
    resultados.forEach(p => mostrarProductos(p,productosList));
});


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