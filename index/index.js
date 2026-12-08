const ligne = 3;

const TENDANCES = [
    "Dune: Part Three", "Oppenheimer", "Avengers: doomsday", "Spider-man: brand new day", "Top Gun: Maverick", "Interstellar", "cars 3"];

window.addEventListener("load", () => {
    const main = document.querySelector("main");
    const list = document.querySelector("#movie-list");
    const button = document.createElement("button");
    let start = 0;


    button.textContent = "Charger plus de films";
    main.appendChild(button);

    function creerFilm(movie) {
        const film = document.createElement("li");
        film.classList.add("film");

        const img = document.createElement("img");
        img.setAttribute("src", movie.Poster);
        img.setAttribute("alt", "Affiche de " + movie.Title);

        const title = document.createElement("h3");
        title.textContent = movie.Title;

        const description = document.createElement("p");
        description.textContent = movie.Plot.slice(0,75) + "...";


        const link = document.createElement("a");
        link.setAttribute("href", "../movie/movie.html");
        link.textContent = "En savoir plus";
        link.addEventListener("click", () => {
            localStorage.setItem("idFilm", movie.imdbID);
        });

        film.appendChild(img);
        film.appendChild(title);
        film.appendChild(description);
        film.appendChild(link);
        return film;
    }

    async function chargerFilms() {
        const row = document.createElement("ul");
        row.classList.add("row");
        list.appendChild(row);

        for (let i = start; i < start + ligne && i < TENDANCES.length; i++) {
            const response = await fetch(`https://www.omdbapi.com/?apikey=23da35ea&t=${TENDANCES[i]}`);
            const movie = await response.json();

            if (movie.Response === "True") {
                row.appendChild(creerFilm(movie));
            }
        }

        start = start + ligne;
        if (start >= TENDANCES.length) {
            button.style.display = "none";
        }
    }

    button.addEventListener("click", chargerFilms);
    chargerFilms();
});
