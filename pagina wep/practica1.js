//pracrica1.js - Código JavaScript en archivo independiente
alert("esto es JavaScript");

//practica2.js - Escritura directa y formatos de salto de línea
document.write("Cabecera del documento");
document.write("<br>")
alert("Esto va en la 1ª línea, \n y esto en la 2ª línea");

//practica3.js - Declaración de variables y tipos de datos
var edad = 17;
var saludo = "Tengo 17 años";
var esEstudiante = true; 
document.write(saludo);
document.write("<br>")

//practica4.js - Operaciones aritmétricas y concatenación de cadenas
var precioProducto = 15
var cantidadComprada = 3
var costeTotal = precioProducto * cantidadComprada;
var resumen = "El coste total de su compra es:" + costeTotal + "euros.";
document.write(resumen);
document.write("<br>")

//practica5.js - Captura de datos del usuario mediante promt
var nombreUsuario = prompt("Por favor, introduce tu nombre:");
var mensajeBienvenida = "Bienvenido/a a nuestra web, " + nombreUsuario;
document.write(mensajeBienvenida);
document.write("<br>")

//practica6.js - Generación de números aleatorios enteros entre 0 y 10
var numeroAleatorio = Math.round(Math.random() * 10);
var resultadoTextual = "El número aleatorio generado es: " + numeroAleatorio;
document.write(resultadoTextual);
document.write("<br>")

//practica7.js - Estructura condicional if / else
var edadUsuario = parseInt(prompt("Dime tu edad:"));
if (edadUsuario >= 18) {
    document.write("Acceso concedido: Eres mayor de edad.");
} else {
    document.write("Acceso restringido: Eres menor de edad.");
}
document.write("<br>")

//practica8.js - Generación de listas dinámicas con bucle while 
var contador = 1;
while (contador <= 10) {
    document.write("Elemento número " + contador + "<br>");
    contador = contador + 1; //Incremento de la variable contador
}

//practica9.js - Definición de función ejecutada por evento onclick
function ejecutarMensaje() {
    document.write("¡Estupendo! El botón ha ejecutado la función correctamente.");
}
document.write("<br>")

//practica10.js - Lectura de campos de texto de formularios HTML
function escribe() {
    var textoIngresado = document.getElementsByName('cuadro1')[0].value;
    document.write("Has indicado que tu asignatura favorita es: " + textoIngresado);
}