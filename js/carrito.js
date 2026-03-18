let  carritoArray =[];

export const  agregarAlCarrito = (producto)=>{
   const productoExistente = carritoArray.find(item => item.id === producto.id);

   if(productoExistente){
    productoExistente.quantity += 1;
   }else{
    carritoArray.push({...producto, quantity: 1})
   }
   renderCarrito()
}

export const eliminarDelCarrito = (id)=>{
    carritoArray = carritoArray.filter(item => item.id !== id)
    renderCarrito()
}

export const disminuirCantidad = (id)=>{
    const item = carritoArray.find(p => p.id === id);  
    if(!item) return;
    
    item.quantity -= 1;

    if(item.quantity <= 0){
        carrito = carrito.filter(p => p.id !== id);
    }
    renderCarrito()
}
const calcularTotal=()=>{
   return carritoArray.reduce((total,item)=>{
    return total +(item.price * item.quantity)
   },0) 
}

export const renderCarrito = ()=>{
    const contenedor = document.getElementById("carrito-items");
    const totalEl = document.getElementById("carrito-total")

    contenedor.innerHTML="";

    carritoArray.forEach(item=>{
        const div = document.createElement("div");
        div.classList.add("carrito-item")

        const img = document.createElement('img');
        img.src = item.image;
        img.alt = item.title;
        img.width = 50;
  
        const info = document.createElement('div');
        info.classList.add('carrito-info');
  
        const title = document.createElement('p');
        title.classList.add('carrito-title');
        title.textContent = item.title;
  
        const unitPrice = document.createElement('p');
        unitPrice.classList.add('carrito-unit-price');
        unitPrice.textContent = `$${item.price.toFixed(2)}`;
  
        info.append(title, unitPrice);

        const controls = document.createElement('div');
        controls.classList.add('carrito-controls');

        const btnMinus = document.createElement('button');
        btnMinus.type = 'button';
        btnMinus.classList.add('carrito-btn', 'carrito-btn--minus');
        btnMinus.textContent = '−';
        btnMinus.addEventListener('click', () => disminuirCantidad(item.id));

        const qty = document.createElement('span');
        qty.classList.add('carrito-qty');
        qty.textContent = `${item.quantity}`;

        const btnPlus = document.createElement('button');
        btnPlus.type = 'button';
        btnPlus.classList.add('carrito-btn', 'carrito-btn--plus');
        btnPlus.textContent = '+';
        btnPlus.addEventListener('click', () => agregarAlCarrito(item));

        controls.append(btnMinus, qty, btnPlus);

        const subtotal = document.createElement('p');
        subtotal.classList.add('carrito-subtotal');
        subtotal.textContent = `$${(item.price * item.quantity).toFixed(2)}`;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.classList.add('carrito-btn', 'carrito-btn--delete');
        btn.textContent = '🗑️';
        btn.addEventListener('click', () => eliminarDelCarrito(item.id));

        div.append(img, info, controls, subtotal, btn);
        contenedor.appendChild(div);
    })
    totalEl.textContent = `Total $${calcularTotal().toFixed(2)}`;
}