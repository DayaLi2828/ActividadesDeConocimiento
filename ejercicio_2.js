//EJERCICIO 2
//PEDIMOS AL USUARIO QUE INGRESE EL NUMERO DE HORAS TRABAJADAS Y EL VALOR POR HORA
let numHoras = prompt("Ingrese el numero de horas trabajadas:");
let valorHora = parseFloat(prompt("Ingrese el valor por hora:"));
//SE CALCULA EL TOTAL A PAGAR
let total = numHoras * valorHora;
//SE MUESTRA UN MENSAJE DEL TOTAL DEL SALARIO SEMANAL
alert("El salario semanal es: " + total);