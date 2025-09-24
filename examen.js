// 1. Repite 15 veces el nombre de tu colegio, uno debajo del otro (usa <br>).
const colegio = "Colegio Peruano Chino Juan XXIII";
let resultado1 = "";
for (let i = 0; i < 15; i++) {
  resultado1 += colegio + "<br>";
}
document.write(resultado1); // Para mostrar en la página

// 2. Repite el color de tu promoción 10 veces separado con espacios.
const colorPromocion = "Rojo"; // Cambia por el color que uses
let resultado2 = "";
for (let i = 0; i < 10; i++) {
  resultado2 += colorPromocion + " ";
}
document.write("<br><br>" + resultado2.trim()); // Agrego un salto para separar

// 3. Muestra los 20 primeros números impares separados por una coma.
let resultado3 = "";
for (let i = 0, num = 1; i < 20; i++, num += 2) {
  resultado3 += num;
  if (i < 19) resultado3 += ",";
}
document.write("<br><br>" + resultado3);

// 4. Muestra los múltiplos de 11 hasta el 121, separados por guiones:
let resultado4 = "";
for (let num = 11; num <= 121; num += 11) {
  resultado4 += num + "-";
}
document.write("<br><br>" + resultado4);

// 5. Muestra la tabla de multiplicar del 9.
let resultado5 = "";
for (let i = 1; i <= 10; i++) {
  resultado5 += `9 x ${i} = ${9 * i}<br>`;
}
document.write("<br>" + resultado5);

// 6. Has una lista con un límite inferior y un límite superior que se haya pedido ingresar al usuario usando prompt.
const limiteInferior = parseInt(prompt("Ingresa el límite inferior:"));
const limiteSuperior = parseInt(prompt("Ingresa el límite superior:"));
let resultado6 = "";
for (let i = limiteInferior; i <= limiteSuperior; i++) {
  resultado6 += i + "<br>";
}
document.write("<br>" + resultado6);

// 7. Muestra la lista de x números (donde x es un número entero ingresado por el usuario usando prompt) de un múltiplo y (donde y también es un número entero ingresado por el usuario con un prompt)
const x = parseInt(prompt("¿Cuántos números quieres?"));
const y = parseInt(prompt("¿De qué múltiplo?"));
let resultado7 = "";
for (let i = 1; i <= x; i++) {
  resultado7 += (i * y) + " ";
}
document.write("<br>" + resultado7.trim());