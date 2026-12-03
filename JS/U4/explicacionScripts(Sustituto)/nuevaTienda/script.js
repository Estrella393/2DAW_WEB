
let producto_id=0;
let array_productos=[];

class Product{
    constructor(nombre, precio, ruta_imagen="./img/no_imagen.jpg"){
        this.id= ++producto_id;
        this.nombre=nombre;
        this.precio=precio;
        this.ruta_imagen=ruta_imagen;
    }
}



function crear_tarjeta(producto){
    const card_col= document.createElement('div');
    card_col.classList= "col-12 col-md-6 col-lg-4";

    const card= document.createElement('div');
    card_col.classList= "card";

    const imagen= document.createElement('img');
    imagen.classList= "card-img-top";
    imagen.src=producto.ruta_imagen;


    const card_body= document.createElement('div');
    card_body.classList= "card-body";


    const name_card= document.createElement('h5');
    name_card.classList.add("card-title");
    name_card.textContent= producto.nombre;

    const precio= document.createElement('p');
    precio.textContent= producto.precio;

    const boton= document.createElement('a');
    boton.classList.add("btn", "btn-primary");
    boton.textContent="Comprar";
    boton.href="#";

    card_body.append(name_card, precio, boton);/*el orden en el que quiero que aparec*/
    card.append(imagen, card_body);
    card_col.append(card);

    return(card_col);

}
const p1= new Product("Camiseta",50);
const p2= new Product("Pantalón",50);
const p3= new Product("Zapatillas para correr mucho",150);

array_productos.push(p1,p2,p3);
const espacio = document.querySelector('#lista_productos .row');

for(pro of array_productos){
    const nueva_carta=crear_tarjeta(pro);
    espacio.append(nueva_carta);
}




function add_product() {
  const id = document.getElementById("id").value;
  const producto = document.getElementById("producto").value;

  const parrafo = document.getElementById("producto-mostrado");
  texto = `<li id="${id}"> ${producto} </li>`;
  //console.log(texto);
  parrafo.innerHTML += texto;
}

window.addEventListener("click", function (event) {
  event.preventDefault();
  if (event.target.id === "boton") {
    add_product();
  }
});

//meter dentro de la funcion anonima ("click", function (event) {event.preventdefault()})
// '<p>' +variable+ '</p>'
