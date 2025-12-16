const renderCards = require("./renderCards");
const axios = require("axios");
const URL = "http://localhost:3000/movies";

// $.get(URL, (data) => {
//   renderCards(data);
// });

//https://students-api.up.railway.app/movies

(async () => {
  try {
    const data = await axios(URL);
    renderCards(data.data);
  } catch (err) {
    console.error("Error loading cards", err);
    alert("We couldn't load the cards. Please try again.");
    return [];
  }
})();
