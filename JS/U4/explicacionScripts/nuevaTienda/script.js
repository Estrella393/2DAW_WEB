let product_id = 0;
let array_productos = [];
const form_manual = document.querySelector('#formulario_productos');
const form_import_json = document.querySelector('#form_importar');

class Product {
    constructor(nombre, precio, ruta_imagen="static/img/products/no_image.jpg") {
        this.id = ++product_id;
        this.nombre = nombre;
        this.precio = precio.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });
        this.ruta_imagen = ruta_imagen;
    }
}

function crear_tarjeta(producto) {
	//crear columna tarjeta
	const card_col = document.createElement('div');
	card_col.classList.add("col-12", "col-md-6", "col-lg-4");

	//crear tarjeta
	const card = document.createElement('div');
	card.classList.add("card");

	//crear imagen
	const imagen = document.createElement('img');
	imagen.classList.add("card-img-top");
	imagen.src = producto.ruta_imagen;

	//crear body card
	const card_body = document.createElement('div');
	card_body.classList.add("card-body");

	//crear h5
	const name_card = document.createElement('h5');
    name_card.classList.add("card-title");
	name_card.textContent = producto.nombre;

	//crear precio
	const precio = document.createElement('p');
	precio.classList.add("card-text");
	precio.textContent = producto.precio;

	//crear boton
	const boton = document.createElement('a');
	boton.classList.add("btn", "btn-primary");
	boton.textContent = "Comprar";
    boton.href = "#";

	card_body.append(name_card, precio, boton);
	card.append(imagen, card_body);
	card_col.append(card)

	return(card_col);
}

const product1 = new Product("Camiseta", 50)
const product2 = new Product("Pantalón baggie", 55)
const product3 = new Product("Zapatillas para correr mucho", 150)
const product4 = new Product("Bolso", 30, "static/img/products/redimensionada.avif")
const product5 = new Product("Bufanda", 30, "static/img/products/redimensionada.avif")
const product6 = new Product("Pantalón", 30, "static/img/products/redimensionada.avif")
const product7 = new Product("Plumas", 30, "static/img/products/plumas.avif")
const product8 = new Product("Polar", 30, "static/img/products/polar.avif")
const product9 = new Product("Sudadera", 30, "static/img/products/sudadera.avif")
const product10 = new Product("Guantes", 50)
const product11 = new Product("Pulsera", 50)
const product12 = new Product("Zapatillas", 50)
const product13 = new Product("Abrigo de piel marron", 50)
const product14 = new Product("Bolso grande rojo", 50)
const product15 = new Product("ivuyo ", 50)

//cada foto tarda unos 100-150ms
//se considera bueno  < 2,5 s 
/*Después de redimensionar y convertir, Compresor de Imágenes para reducir aún más los bytes. 
La calidad 80 es el punto óptimo para fotos: la pérdida es invisible en tamaños de visualización.
https://imagic-ai.com/es/blog/optimize-images-for-web-speed */
array_productos = [product1, product2, product3, product4, product5, product6, product7, product8, product9, product10
  , product11, product12, product13, product14, product15
]
const row_products = document.querySelector("#lista_productos .row");

for (product of array_productos) {
    const new_card = crear_tarjeta(product);
    row_products.append(new_card);
}

function anadir_producto(nombre, precio, imagen) {
	let product;
	//si la imagen esta vacia, llamo al constructor sin ella
	if (imagen === "") {
		product = new Product(nombre, precio);
	}
	else {
		product = new Product(nombre, precio, imagen);
	}

	//añado producto al array (obviable)
	array_productos.push(product);

	//creo el HTML de la tarjeta
	const new_tarjeta = crear_tarjeta(product);
	//obtengo el row de cols de tarjetas
	const row_products = document.querySelector("#row_productos");
	//añado el HTML de la tarjeta que he creado al row de tarjetas
	row_products.append(new_tarjeta);
}

form_manual.addEventListener('submit', (event) => {
	event.preventDefault(); // evitar refrescar la web

	//oobtengo los valores del form 
	const nombre = form_manual.querySelector('#input_nombre').value.trim();
	const precio = Number(form_manual.querySelector('#input_precio').value.trim());
	const imagen = form_manual.querySelector('#input_imagen').value.trim();
	
	anadir_producto(nombre, precio, imagen);
	form_manual.reset();
})

form_import_json.addEventListener('submit', async (event) => {
	event.preventDefault(); // evitar refrescar la web
	const input_file = form_import_json.querySelector('#input_importar').files[0];
	const content = await input_file.text(); //el contenido en string del json
	const content_json = JSON.parse(content)
	console.log(content_json);
	content_json.forEach(producto => { //aqui se han perdido
		anadir_producto(producto.nombre, producto.precio, producto.imagen);
	})
	form_import_json.reset();
})