const API = "https://fakestoreapi.com/products";
const productos = [];

export const cargarProductos = async()=>{
    if(productos.length > 0) return productos;

    try {
        
        const res = await fetch(API);
        const data = await res.json();
        productos.push(...data);
        return productos;

    } catch (error) {
        console.log("Error al cargar los productos", error)
    }
}

export const categoriaProductos = (categoria = "verTodos")=>{
    if(categoria === "verTodos"){
        return productos;
    }else{
        return productos.filter(p => p.category === categoria);
    }
}

export const buscarProducto = (texto = "")=>{
    const valor = texto.toLowerCase();
    return productos.filter(p =>
        p.title.toLowerCase().includes(valor)
    );
}