//EJERCICIO 3
//PEDIMOS AL USUARIO QUE INGRESE LAS 4 EDADES
let edad1 = parseInt(prompt("Ingrese la edad de la primera persona:"));
let edad2 = parseInt(prompt("Ingrese la edad de la segunda persona:"));
let edad3 = parseInt(prompt("Ingrese la edad de la tecera persona:"));
let edad4 = parseInt(prompt("Ingrese la edad de la cuarta persona:"));
//SE CALCULA EL PROMEDIO
let promedio = ((edad1 + edad2 + edad3 + edad4) / 4).toFixed(2);
//SE IMPRIME EL PROMEDIO DE LAS EDADES
alert("El promedio de edad en el grupo es de: " + promedio);