window.addEventListener("load", () => {
    const input = document.querySelector("input#recherche");
    const results = document.querySelector("#search-results");
    const message = document.createElement("p");
    const list = document.createElement("ul");
    const button = document.createElement("button");
    let page = 1;

    list.classList.add("row");
    button.textContent = "Charger plus de résultats";
    button.style.display = "none";
    results.appendChild(message);
    results.appendChild(list);
    results.appendChild(button);

    function creerFilm(movie) {
        const film = document.createElement("li");
        film.classList.add("film");

        const img = document.createElement("img");
        img.setAttribute("src", movie.Poster);
        img.setAttribute("alt", "Affiche de " + movie.Title);

        const title = document.createElement("h3");
        title.textContent = movie.Title;

        const link = document.createElement("a");
        link.setAttribute("href", "../movie/movie.html");
        link.textContent = "En savoir plus";
        link.addEventListener("click", () => {
            localStorage.setItem("idFilm", movie.imdbID);
        });

        film.appendChild(img);
        film.appendChild(title);
        film.appendChild(link);
        return film;
    }

    async function rechercher() {
        const text = input.value;
        const response = await fetch(`https://www.omdbapi.com/?apikey=23da35ea&type=movie&s=${text}&page=${page}`);
        const data = await response.json();

        if (text !== input.value) {
            return;
        }

        if (page === 1) {
            list.textContent = "";
        }

        if (data.Response === "False") {
            message.textContent = "Aucun résultat";
            button.style.display = "none";
            return;
        }

        data.Search.forEach((movie) => {
            list.appendChild(creerFilm(movie));
        });

        const total = list.querySelectorAll(".film").length;
        message.textContent = total + " résultats sur " + data.totalResults;

        if (total < data.totalResults) {
            button.style.display = "block";
        } else {
            button.style.display = "none";
        }
    }

    input.addEventListener("keyup", () => {
        page = 1;

        if (input.value.length < 2) {
            list.textContent = "";
            button.style.display = "none";
            message.textContent = "Tapez au moins 2 caractères";
        } else {
            rechercher();
        }
    });

    button.addEventListener("click", () => {
        page++;
        rechercher();
    });
});