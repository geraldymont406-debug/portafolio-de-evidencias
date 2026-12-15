// 5. Calcular hipotenusa
const calcularHipotenusa = (a, b) => {
    return alert(`Hipotenusa: ${Math.hypot(a, b)}`);
};
var catA = parseInt(prompt("Ingresa cateto A:"));
var catB = parseInt(prompt("Ingresa cateto B:"));
calcularHipotenusa(catA, catB);
