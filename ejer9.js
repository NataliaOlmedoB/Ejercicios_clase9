//Define una constante PI con el valor de pi (3.14159). 
// Pide al usuario que ingrese el radio de un círculo y calcula su área y perímetro utilizando la constante PI. 

const prompt = require('prompt-sync')();

const PI = 3.14159;

// Pedir el radio al usuario
let radio = parseFloat(prompt("Ingresá el radio del círculo:"));

// Calcular área y perímetro
let area = PI * radio * radio;
let perimetro = 2 * PI * radio;

// Mostrar resultados
console.log("El área del círculo es: " + area);
console.log("El perímetro del círculo es: " + perimetro);
