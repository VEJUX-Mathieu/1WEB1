window.addEventListener("load", async () => {
    const container = document.querySelector("#container");
    const id = localStorage.getItem("idFilm"); 
    const response = await fetch(`https://www.omdbapi.com/?apikey=f9f36599&plot=full&i=${id}`);
    const film = await response.json();

    document.querySelector("#title").textContent = film.Title;
    document.querySelector("#poster").setAttribute("src", film.Poster);
    document.querySelector("#description").textContent = film.Plot;
    document.querySelector("#genre").textContent = "Genre : " + film.Genre;
    document.querySelector("#acteur").textContent = "Acteurs : " + film.Actors;
});
