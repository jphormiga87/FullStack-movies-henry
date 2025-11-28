const container = document.getElementById("movies-container");
const renderCards = (data) => {
  data.forEach((movie) => {
    const { title, year, director, duration, genre, rate, poster } = movie;
    let card = document.createElement("li");
    card.classList.add("card", "w-25", "text-center");
    card.innerHTML = `<img class="card-img-top"  src="${poster}" alt="${title}">  
        <ul class="list-group list-group-flush">
          <li class="list-group-item"><h3 class="card-title">${title}</h3> </li>
          <li class="list-group-item">${director}</li> 
          <li class="list-group-item">${year}</li>
          <li class="list-group-item">${duration}</li>
          <li class="list-group-item">${genre}</li>
          <li class="list-group-item">${rate}</li>
        </ul>`;
    container.appendChild(card);
  });
};
module.exports = renderCards;
