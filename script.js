let input = document.querySelector("#search");
let movieInfo = document.querySelector(".movie-info");
let img = document.getElementById("search-img");
let main = document.querySelector("#main");
let movieContainer = document.querySelector(".movie-container");

async function searchMovie(movieName) {
  const apiKey = "5419b685";
  let url = `https://www.omdbapi.com/?apikey=${apiKey}&t=${movieName}`;
  let rawData = await fetch(url);
  let jsonData = await rawData.json();
  // console.log(jsonData);
  showData(jsonData);
}

// console.log(input.value);

function showData(jsonData) {
  console.log(jsonData);
  let movieInfo = document.createElement("div");
  movieInfo.classList.add("movie-info");
  movieContainer.appendChild(movieInfo);

  let poster = document.createElement("div");
  poster.classList.add("poster");
  movieInfo.appendChild(poster);

  let h3 = document.createElement("h3");
  movieInfo.appendChild(h3);

  let h4 = document.createElement("h4");
  movieInfo.appendChild(h4);

  let p = document.createElement("p");
  movieInfo.appendChild(p);

  poster.style.backgroundImage = `url(${jsonData.Poster})`;
  h3.textContent = `Movie Name: ${jsonData.Title}`;
  h4.textContent = `Actors: ${jsonData.Actors}`;
  p.textContent = `Year: ${jsonData.Year}`;
}

function getValue() {
  let movieName = input.value;
  searchMovie(movieName);
}
img.addEventListener("click", getValue);
// searchMovie("Phir Hera Pheri");
