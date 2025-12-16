//Declara una variable nombre y pide al usuario que ingrese su nombre.
//  Verifica si el nombre ingresado es igual a tu nombre. 
const prompt = require('prompt-sync')();

let nombre = prompt("Ingresá tu nombre: ");

if (nombre === "Natalia") {
  console.log("El nombre coincide con el mío 😄");
} else {
  console.log("El nombre no coincide");
}