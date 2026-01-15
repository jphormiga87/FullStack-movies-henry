const getMovieData = () => {
  const movieData = {
    title: document.getElementById("title").value,
    year: document.getElementById("year").value,
    director: document.getElementById("director").value,
    duration: document.getElementById("duration").value,
    genre: [...document.querySelectorAll('input[name="genre"]:checked')].map(
      (i) => i.value
    ),
    rate: document.getElementById("rating").value,
    poster: document.getElementById("poster").value,
  };
  return movieData;
};
module.exports = getMovieData;
