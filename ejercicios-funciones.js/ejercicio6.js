// 6. Número par o impar
function esPar(valor) {
    if (valor % 2 === 0) {
        alert("El número es PAR");
    } else {
        alert("El número es IMPAR");
    }
}
let valor = parseInt(prompt("Ingresa un número entero:"));
esPar(valor);
