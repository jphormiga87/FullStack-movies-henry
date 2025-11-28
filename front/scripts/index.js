const renderCards = require("./renderCards");
const URL = "https://students-api.up.railway.app/movies";
$.get(URL, (data) => {
  renderCards(data);
});
