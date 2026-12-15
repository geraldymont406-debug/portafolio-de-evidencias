const peliculas = [
    {
        titulo: "Alicia en el país de las maravillas",
        genero: "Fantasía",
        anio: 2010,
        director: "Tim Burton",
        calificacion: 5,
        imagen: "img/alicia.webp"
    },
    {
        titulo: "Avatar",
        genero: "Ciencia ficción",
        anio: 2009,
        director: "James Cameron",
        calificacion: 0,
        imagen: "img/avatar.webp"
    },
    {
        titulo: "The Avengers: Los Vengadores",
        genero: "Acción",
        anio: 2012,
        director: "Joss Whedon",
        calificacion: 2,
        imagen: "img/avengers.webp"
    },
    {
        titulo: "Jurassic World",
        genero: "Ciencia ficción",
        anio: 2015,
        director: "Colin Trevorrow",
        calificacion: 5,
        imagen: "img/jurassic-world.jpg"
    },
    {
        titulo: "Maléfica",
        genero: "Fantasía",
        anio: 2014,
        director: "Robert Stromberg",
        calificacion: 4,
        imagen: "img/malefica.webp"
    },
    {
        titulo: "La escuela del bien y del mal",
        genero: "Fantasía",
        anio: 2022,
        director: "Paul Feig",
        calificacion: 3,
        imagen: "img/escuela.webp"
    },
    {
        titulo: "Jurassic World: El reino caído",
        genero: "Ciencia ficción",
        anio: 2018,
        director: "J. A. Bayona",
        calificacion: 5,
        imagen: "img/jurassic-world-el-reino-caido.jpg"
    },
    {
        titulo: "Intensamente 2",
        genero: "Animación",
        anio: 2024,
        director: "Kelsey Mann",
        calificacion: 5,
        imagen: "img/intensamente.jpg"
    }
];


const cartelera = document.getElementById("cartelera");


const tarjetas = peliculas.map(pelicula => {


    return `
        <article class="pelicula">
            <img src="${pelicula.imagen}" alt="${pelicula.titulo}">


            <h2>${pelicula.titulo}</h2>


            <p>Género: ${pelicula.genero}</p>


            <p>Año: ${pelicula.anio}</p>


            <p>Director: ${pelicula.director}</p>


            <p>Calificación: ${"★".repeat(pelicula.calificacion)}${"☆".repeat(5 - pelicula.calificacion)}</p>
            <p>Calificación: <span class="estrellas">${"★".repeat(pelicula.calificacion)}${"☆".repeat(5 - pelicula.calificacion)}</span></p>



        </article>
    `;
});


cartelera.innerHTML = tarjetas.join("");

