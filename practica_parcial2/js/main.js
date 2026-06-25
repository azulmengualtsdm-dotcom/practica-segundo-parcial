//pedir datos
const pedirProductos= async()=> { //pide productos
    const response= await fetch('https://fakestoreapi.com/products');// se espera a que se carge la pagina para tomar los datos
    const data= await response.json(); //espera la respuesta de response, la respuesta del servidro que esta tomando los datos
    return data;

}
//pedirProductos()
//muestra


//arreglo de productos
let productos=''
///mostrar los productos
const mostrarDatos=async (datos) =>{//no es asincrono porque no depende de un proceso externo, requiere un parametros( lo que esta adentro de (datos))
let productos=''
    datos.forEach(producto=> {
    productos+=`<div class="col-12 col-md-13 col-lg-4">
<div class="card" style="width: 18rem;">
  <img src="datps.image" class="card-img-top" alt="${producto.title}">
  <div class="card-body">
    <h5 class="card-title">${producto.title}</h5>
    <p class="card-text">${producto.description}</p>
    <p class="card-text">${producto.price}</p>
    <p class="card-text">${producto.category}</p>
    <a href="#" data-id-${producto.id} class="btn btn-primary">Añadir al carrito</a>
  </div >
</div>
</div>`
})
document.querySelector("#product-list").innerHTML=productos;
    

    //mostrar los productos en el dom

}
document.addEventListener('DOMContentLoaded', async() => {
    //pedir productos a la api
const productos=await pedirProductos();
mostrarDatos(productos);
})


//category, descripcion,id,image, price, title
