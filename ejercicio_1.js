//EJERCICIO 1
//PEDIMOS AL USUARIO QUE INGRESE EL NOMBRE DEL PRODUCTO
let nombre = prompt("Ingrese el nombre de un producto:");
//PEDIMOS AL USUARIO QUE INGRESE EL PRECIO DEL PRODUCTO
let precio = parseFloat(prompt("Ingrese el precio del produto:"));
//PEDIMOS AL USUARIO QUE INGRESE LA CANTIDAD COMPRADA
let cantidad = prompt("Ingrese la cantidad comprada:")
//SE CALCULA EL TOTAL
let total = precio * cantidad;
//SE MUESTRA UN MENSAJE DEL TOTAL A PAGAR
alert("El total a pagar es de: " + nombre +   " es: " + total)