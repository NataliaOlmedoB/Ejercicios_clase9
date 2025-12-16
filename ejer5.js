//Escribe un programa que pida al usuario que ingrese tres números y determine  cuál es el mayor de los tres. 

const prompt = require('prompt-sync')();
let num1= parseFloat(prompt("Ingresá el primer número:"));
let num2= parseFloat(prompt("Ingresá el segundo número:"));
let num3= parseFloat(prompt("Ingresá el tercer número:"));

let mayor = num1;

if (num2 > mayor) {
  mayor = num2;
}
if (num3 > mayor) {
  mayor = num3;
}

console.log("El número mayor es:", mayor);
