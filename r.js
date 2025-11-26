const categorySection = document.querySelector(".category");
const grid = document.createElement("div");
grid.className = "recipe-grid";
categorySection.appendChild(grid);


const searchInput = document.querySelector(".search-btn input");
const searchButton = document.querySelector(".search-btn button");

searchButton.addEventListener("click", () => {
    const query = searchInput.value.trim();
    if(query) fetchRecipesByName(query);
});


async function fetchRecipes(category = "Dessert") {
    try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
        const data = await res.json();
        displayRecipes(data.meals);
    } catch(err) {
        grid.innerHTML = "<p>Failed to load recipes.</p>";
    }
}


async function fetchRecipesByName(name) {
    try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`);
        const data = await res.json();
        if(data.meals) displayRecipes(data.meals);
        else grid.innerHTML = "<p>No recipes found.</p>";
    } catch(err) {
        grid.innerHTML = "<p>Error fetching recipes.</p>";
    }
}

// Display recipes in grid
function displayRecipes(recipes) {
    grid.innerHTML = "";
    recipes.forEach(recipe => {
        const card = document.createElement("div");
        card.className = "recipe-card";
        card.innerHTML = `
            <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}">
            <h3>${recipe.strMeal}</h3>
            <button>View Recipe</button>
        `;
        // View recipe button click
        card.querySelector("button").addEventListener("click", () => {
            showModal(recipe.idMeal);
        });
        grid.appendChild(card);
    });
}

// Fetch full recipe details and show modal
async function showModal(id) {
    try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        const data = await res.json();
        const meal = data.meals[0];

        // Set title and image
        modalTitle.textContent = meal.strMeal;
        modalImg.src = meal.strMealThumb;

        // Ingredients
        const ingredients = [];
        for(let i=1; i<=20; i++){
            const ingredient = meal[`strIngredient${i}`];
            const measure = meal[`strMeasure${i}`];
            if(ingredient && ingredient.trim() !== "") {
                ingredients.push(`${measure} ${ingredient}`);
            }
        }

        // Steps (split instructions by new line or dot)
        const steps = meal.strInstructions.split(/\r?\n|\./).filter(step => step.trim() !== "");

        // Build modal content
        modalInstructions.innerHTML = `<h3>Ingredients:</h3><ul>${ingredients.map(item => `<li>${item}</li>`).join('')}</ul>
        <h3>Steps:</h3><ol>${steps.map(step => `<li>${step.trim()}</li>`).join('')}</ol>`;

        modalBackdrop.style.display = "flex";

    } catch(err) {
        alert("Failed to load recipe details.");
    }
}

// Initial load
fetchRecipes();



// Optional: Add category buttons later to fetch Breakfast, Main, etc.
