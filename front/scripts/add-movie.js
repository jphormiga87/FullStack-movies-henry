const getMovieData = require("./getMovieData");
const validateForm = require("./validateForm");
const btn_submit = document.getElementById("btn-submit");
const btn_reset = document.getElementById("btn-reset");
const form = document.getElementById("form-add-movie");

btn_submit.addEventListener("click", (e) => {
  e.preventDefault();
  validateForm(getMovieData());
});
btn_reset.addEventListener("click", () => {
  form.reset();
});
