const API_KEY = "b10b253a429541f689d0662b75c13463";

async function searchRecipes() {
  const query = document.getElementById("query").value;
  const resultsDiv = document.getElementById("results");

  if (!query) {
    resultsDiv.innerHTML = "<p>Escribe algo para buscar 🍳</p>";
    return;
  }

  resultsDiv.innerHTML = "<p>Buscando recetas...</p>";

  try {
    const response = await fetch(
      `https://api.spoonacular.com/recipes/complexSearch?query=${query}&number=12&apiKey=${API_KEY}`
    );

    const data = await response.json();

    resultsDiv.innerHTML = "";

    data.results.forEach(recipe => {
      resultsDiv.innerHTML += `
        <div class="card">
          <img src="${recipe.image}" alt="${recipe.title}">
          <h3>${recipe.title}</h3>
          <a href="https://spoonacular.com/recipes/${recipe.title}-${recipe.id}" target="_blank">
            Ver receta
          </a>
        </div>
      `;
    });

  } catch (error) {
    resultsDiv.innerHTML = "<p>Error al cargar recetas 😢</p>";
    console.error(error);
  }
}