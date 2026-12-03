const canvas = document.getElementById("miCanvas");
const contexto = canvas.getContext("2d");

// Dibujar un rectángulo
contexto.fillStyle = "green";
contexto.fillRect(50, 50, 120, 70);
// Dibujar un círculo
contexto.beginPath();
contexto.arc(250, 85, 35, 0, Math.PI * 2);
contexto.fillStyle = "orange";
contexto.fill();
// Dibujar una línea
contexto.beginPath();
contexto.moveTo(350, 50);
contexto.lineTo(450, 120);
contexto.strokeStyle = "brown";
contexto.lineWidth = 4;
contexto.stroke();


contexto.fillStyle = "darkgreen";
contexto.font = "24px Playfair Display";
contexto.fillText("Vivero Blanquita", 50, 200);


contexto.fillStyle = "blue";
contexto.fillRect(50, 50, 120, 70);

contexto.fillStyle = "green";
contexto.font = "24px Lora";
contexto.fillText("Dayani Geraldy Chávez Montañez", 50, 250);

// 1. Obtener el Canvas y preparar el contexto
const canvasPlanta = document.getElementById("canvasPlanta");
const ctx = canvasPlanta.getContext("2d");
// 2. Función para dibujar la planta
function dibujarPlanta(tiempo) {
// Limpiar el dibujo anterior
ctx.clearRect(0, 0, 600, 300);
// Dibujar el sol
let radioSol = 50 + Math.sin(tiempo / 500) * 5;
ctx.beginPath();
ctx.arc(580, 25, radioSol, 0, Math.PI * 2);
ctx.fillStyle = "yellow";
ctx.fill();
// Dibujar la maceta
ctx.fillStyle = "#50360a";
ctx.fillRect(240, 210, 120, 60);
// Dibujar el borde de la maceta
ctx.fillStyle = "#3a2307";
ctx.fillRect(230, 205, 140, 12);
// Dibujar el tallo
ctx.beginPath();
ctx.moveTo(300, 210);
ctx.lineTo(300, 105);
ctx.strokeStyle = "green";
ctx.lineWidth = 7;
ctx.stroke();

// Dibujar una hoja izquierda de abajo
ctx.beginPath();
ctx.ellipse(275, 155, 25, 12, 0.5, 0.4, Math.PI * 2);
ctx.fillStyle = "#4caf50";
ctx.fill();
// Dibujar una hoja derecha de abajo
ctx.beginPath();
ctx.ellipse(325, 180, 25, 12, 2.7, 0.4, Math.PI * 2);
ctx.fillStyle = "#4caf50";
ctx.fill();
// Dibujar un petalo izquierdo
ctx.beginPath();
ctx.ellipse(300, 110, 33, 15, -0.5, -0.4, Math.PI * 2);
ctx.fillStyle = "#ffffff";
ctx.fill();
// Dibujar un petalo derecho
ctx.beginPath();
ctx.ellipse(300, 110, 33, 15, 0.5, -0.4, Math.PI * 2);
ctx.fillStyle = "#ffffff";
ctx.fill();
// Dibujar petalo de en medio
ctx.beginPath();
ctx.ellipse(300, 110, 32, 15, 1.5, -0.4, Math.PI * 2);
ctx.fillStyle = "#ffffff";
ctx.fill();
// Dibujar un círculo
ctx.beginPath();
ctx.arc(300, 110, 12, 0.4, Math.PI * 2);
ctx.fillStyle = "yellow";
ctx.fill();


// Dibujar el texto
ctx.fillStyle = "black";
ctx.font = "22px cinzel";
ctx.fillText("Vivero Blanquita", 30, 42);
ctx.font = "19px Apple Chancery";
ctx.fillText("Cada planta cuenta una historia; llévate una para empezar la tuya", 30, 70);
// Solicitar el siguiente cuadro de animación
requestAnimationFrame(dibujarPlanta);
}
// 3. Iniciar la animación
requestAnimationFrame(dibujarPlanta);


