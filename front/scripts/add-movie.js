const input_title = document.getElementById("title");
const input_year = document.getElementById("year");
const input_director = document.getElementById("director");
const input_duration = document.getElementById("duration");
const input_rate = document.getElementById("rating");
const input_poster = document.getElementById("poster");

const btn_submit = document.getElementById("btn-submit");
const btn_reset = document.getElementById("btn-reset");
const form = document.getElementById("form-add-movie");

const getMovieData = () => {
  const input_genre = [
    ...document.querySelectorAll('input[name="genre"]:checked'),
  ].map((i) => i.value);
  const newMovie = {
    title: input_title.value,
    year: input_year.value,
    director: input_director.value,
    duration: input_duration.value,
    genre: input_genre,
    rate: input_rate.value,
    poster: input_poster.value,
  };
  return newMovie;
};

const isValidUrl = (value) => {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
};

const validateForm = (newMovie) => {
  const { title, year, director, duration, genre, rate, poster } = newMovie;

  if (
    title === "" ||
    year.toString() === "" ||
    director === "" ||
    duration === "" ||
    rate.toString() === "" ||
    poster === ""
  ) {
    alert("All fields are required");
  } else if (isNaN(year) || year < 1800 || year > new Date().getFullYear()) {
    alert("Please enter a valid year");
  } else if (!/^\d+h \d+min$/.test(duration)) {
    alert("Please enter a valid duration in the format 'Xh Ymin'");
  } else if (isNaN(rate) || rate < 0 || rate > 10) {
    alert("Please enter a valid rating between 0 and 10");
  } else if (!/^\d+(.\d)?$/.test(rate.toString())) {
    alert("please use only one decimal place");
  } else if (genre.length === 0) {
    alert("Please select at least one genre");
  } else if (!isValidUrl(poster)) {
    alert("Please enter a valid URL for the poster");
  } else {
    alert("Movie added successfully!");
  }
};

btn_submit.addEventListener("click", (e) => {
  e.preventDefault();
  validateForm(getMovieData());
});
btn_reset.addEventListener("click", () => {
  form.reset();
});
