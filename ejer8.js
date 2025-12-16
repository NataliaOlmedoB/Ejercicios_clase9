//Pide al usuario que ingrese las longitudes de los tres lados de un triángulo. 
//Determina y muestra si el triángulo es equilátero, isósceles o escaleno. 
// Pedimos los lados del triángulo
const prompt = require('prompt-sync')();

let lado1 = parseFloat(prompt("Ingresá el primer lado del triángulo:"));
let lado2 = parseFloat(prompt("Ingresá el segundo lado del triángulo:"));
let lado3 = parseFloat(prompt("Ingresá el tercer lado del triángulo:"));

// Verificamos el tipo de triángulo
if (lado1 === lado2 && lado2 === lado3) {
  console.log("El triángulo es equilátero");
} else if (lado1 === lado2 || lado1 === lado3 || lado2 === lado3) {
  console.log("El triángulo es isósceles");
} else {
  console.log("El triángulo es escaleno");
}
