//Pide al usuario que ingrese su peso en kilogramos y conviértelo a libras. Muestra 
//el resultado con un mensaje. (Averigua como pasar de kg a libras, Pista: 2.20462)
const prompt = require('prompt-sync')();

// Pide el peso en kilogramos
let pesoKg = parseFloat(prompt("Ingresá tu peso en kilogramos"));

// Conversión a libras
let pesoLibras = pesoKg * 2.20462;

// Muestra el resultado
console.log("Tu peso en libras es: " + pesoLibras.toFixed(2));
