const socket=io()

const BotonEliminar=document.querySelectorAll(".BotonEliminar")
const BotonCrear= document.getElementById("BotonCrear")
const formularioProducto=document.getElementById("formularioProducto")
const BotonSubmit=document.getElementById("submit")

BotonEliminar.forEach(boton => {
    boton.addEventListener('click', () => {
        const id=boton.value
    socket.emit('ObjetoAEliminar', id);
})});

socket.on('productDeleted', id => {
    const div = document.getElementById(id);
    if (div) div.remove();
});

BotonCrear.addEventListener("click", ()=>{
    let form=document.createElement("form")
    form.innerHTML=`    
        <label>Title:</label>
        <br>
        <input type="text" id="title">
        <br>
        <br>
        <label>Description:</label>
        <br>
        <input type="text" id="description">
        <br>
        <br>
        <label>Price:</label>
        <br>
        <input type="number" step="any" id="price">
        <br>
        <br>
        <label>Code:</label>
        <br>
        <input type="text" id="code">
        <br>
        <br>
        <label>Stock:</label>
        <br>
        <input type="number" step="any" id="stock">
        <br>
        <br>
        <label>Category:</label>
        <br>
        <input type="text" id="category">
        <br>
        <br>
        <button type="submit" id="submit">Enviar</button>`
    formularioProducto.appendChild(form)

form.addEventListener("submit",(e)=>{
    e.preventDefault()

    let productoNuevo={
      title: form.querySelector("#title").value,
      description: form.querySelector("#description").value,
      price: form.querySelector("#price").value,
      code: form.querySelector("#code").value,
      stock: form.querySelector("#stock").value,
      status: true,
      category: form.querySelector("#category").value
    }
    socket.emit("ProductoNuevo", productoNuevo)
    formularioProducto.innerHTML=' '
})
})

socket.on("MostrarProducto", producto =>{
  const contenedor = document.getElementById("listaProductos")
  const nuevoDiv = document.createElement("div")
  nuevoDiv.id = producto.id

  nuevoDiv.innerHTML = `
    <ul>
            <li><span class="nombres">Title: </span>${producto.title}</li>
            <li><span class="nombres">Description:</span> ${producto.description}</li>
            <li><span class="nombres">Code:</span> ${producto.code}</li>
            <li><span class="nombres">Price:</span> $${producto.price} </li>
            <li><span class="nombres">Stock:</span> ${producto.stock}</li>
            <li><span class="nombres">Category:</span> ${producto.category}</li>
    </ul>
    <button value="${producto.id}" class="BotonEliminar">Eliminar</button>
    <br>
  `

  contenedor.appendChild(nuevoDiv);
  
  const boton = nuevoDiv.querySelector(".BotonEliminar");
  boton.addEventListener("click", (e) => {
    const id = e.target.value;
    socket.emit("ObjetoAEliminar", id);
  });
});

