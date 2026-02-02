const API_URL = 'https://www.omdbapi.com/?apikey=YOUR_API_KEY&s=';

const main = document.getElementById('main');
const form = document.getElementById('form');
const search = document.getElementById('search');
getMovies('avengers');
async function getMovies(searchTerm) {
    try {
        const res = await fetch(API_URL + searchTerm);
        const data = await res.json();
        showMovies(data.Search);
    } catch (err) {
        console.error(err);
    }
}
function showMovies(movies) {
    main.innerHTML = '';

    if (!movies) {
        main.innerHTML = '<h1>No movies found</h1>';
        return;
    }

    movies.forEach(movie => {
        const { Poster, Title, Year, imdbID } = movie;

        const movieEl = document.createElement('div');
        movieEl.classList.add('movie');

        movieEl.innerHTML = `
            <img src="${Poster !== 'N/A' ? Poster : 'https://via.placeholder.com/400'}" alt="${Title}">
            <div class="movie-info">
                <h3>${Title}</h3>
                <span class="${getClassByRate(imdbID)}">${Year}</span>
            </div>
            <div class="overview">
                <h3>Overview</h3>
                <p>Click on the movie to see more details on IMDB</p>
            </div>
        `;

        movieEl.addEventListener('click', () => {
            window.open(`https://www.imdb.com/title/${imdbID}`, '_blank');
        });

        main.appendChild(movieEl);
    });
}

function getClassByRate() {
    return 'green'; 
}

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const searchTerm = search.value;

    if (searchTerm && searchTerm.trim() !== '') {
        getMovies(searchTerm);
        search.value = '';
    }
});