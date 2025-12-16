
//Declara dos variables booleanas condicion1 y condicion2. 
// Pide al usuario que ingrese dos valores booleanos (true o false) y muestra el resultado de diversas combinaciones lógicas. 

const prompt = require('prompt-sync')();

let condicion1 = prompt("Ingresá true o false para la primera condición:") === "true";
let condicion2 = prompt("Ingresá true o false para la segunda condición:") === "true";

console.log("condicion1 AND condicion2:", condicion1 && condicion2);
console.log("condicion1 OR condicion2:", condicion1 || condicion2);
console.log("NOT condicion1:", !condicion1);
console.log("NOT condicion2:", !condicion2);
