//variables simples
var nombre = "Milena";
let edad = 17;
console.log("Nombre:", nombre, "Edad:", edad);




let numero = 10;
console.log(numero, typeof numero); //numero

let texto = "Hola";
console.log(texto, typeof texto); //string

let activo = true;
console.log(activo, typeof activo); //booleano

let nada = null;
console.log(nada, typeof nada); //objeto

let indefinido;
console.log(indefinido, typeof indefinido);




let raro = "Hola" * 3;
console.log(raro); // Not a Number




let numeros = [10, 20, 30, 40];

//agrega un elemento
numeros.push(50);

//elimina el último
numeros.pop(); // elimina el 50

console.log("Cantidad:", numeros.length);

//recorre
numeros.forEach(num => console.log("Número:", num));

let buscadoNum = numeros.find(n => n === 20);
console.log("Número encontrado:", buscadoNum);



//con palabras
let palabras = ["cielo", "luz", "nube"];

palabras.push("estrella");

palabras.pop(); //saca ultimo "estrella"

//unir en string
console.log("Unidas:", palabras.join(", "));

//recorre
palabras.forEach(p => console.log("Palabra:", p));

let buscadaPalabra = palabras.find(p => p === "luz");
console.log("Palabra encontrada:", buscadaPalabra);




//objetos
let perfil = {
  nombre: "Milena",
  edad: 17,
  curso: "Programación"
};

console.log(perfil.nombre);
console.log(perfil.edad);
console.log(perfil.curso);

//añade
perfil.ciudad = "San Luis";

console.log(perfil);  // muestra todo el objeto

//cambia
perfil.edad = 18;

console.log("Edad actualizada:", perfil.edad);




let producto = {
  nombre: "Auriculares",
  precio: 15000,

  mostrarInfo: function() {
    console.log("Producto:", this.nombre, "- Precio:", this.precio);
  }
};

// Ejecutar el método
producto.mostrarInfo();
