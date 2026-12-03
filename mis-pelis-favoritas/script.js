let movies = [
"Jurassic World El reino caido",
"Jurassic World",
"Alicia en el pais de las maravillas",
"Intensamente 2",
"Mr. Peabody y Sherman",
];

console.log(movies);
console.log(movies[0]);
console.log(movies[2]);
console.log(movies.length);

let movieImages =[
    "img/jurassic-world-el-reino-caido.jpg",
    "img/jurassic-world.jpg",
    "img/alicia.webp",
    "img/intensamente2.jpg",
    "img/mr-peabody.jpg"
];

/* Recorremos el arreglo */
for (let i = 0; i < movies.length; i++) {
    console.log("Movies " + [i+1] + ": " + movies[i]);
}

/* 1. Obtener el contenedor */
const movieList = document.getElementById("movieList");

/* Obtener el elemento */
const movieCount = document.getElementById("movieCount");

/* 2. Crear la función */ 
function displayMovies() {
    movieList.innerHTML = "";
    for (let i = 0; i < movies.length; i++) {
        const card = document.createElement("div");
        card.className = "movie-card";
        const img = document.createElement("img");
        img.src = movieImages[i];
        img.alt = movies[i];
        const title = document.createElement("h3");
        title.textContent = movies[i];
        card.appendChild(img);
        card.appendChild(title);
        movieList.appendChild(card);
    }
    movieCount.textContent = "Movies: " + movies.length;
}
/* Invocar la función */
displayMovies();


/* Agregar peliculas con push desde la interfaz
Paso 1 */
const btnAdd = document.getElementById("btnAdd");

/* Programar el botón de agregar 
Paso 2*/
btnAdd.addEventListener("click", function() {
    const newMovie = prompt("Enter a movie title:");
    if (newMovie !== null && newMovie.trim() !== "") {
        const newImage = prompt("Enter the image path:");
        if (newImage !== null && newImage.trim() !== "") {
            movies.push(newMovie.trim());
            movieImages.push(newImage.trim());
            displayMovies();
        }
    }
});

/* Eliminar películas con pop() 
Paso 1: Obtener el botón */
const btnRemove = document.getElementById("btnRemove");

/* Paso 2: Programar el botón */
btnRemove.addEventListener("click", function() {
    if (movies.length > 0) {
        movies.pop();
        movieImages.pop();
        displayMovies();
    }
});