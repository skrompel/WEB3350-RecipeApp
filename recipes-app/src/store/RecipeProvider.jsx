import { useState, useEffect } from "react";
import RecipeContext from "./recipe-context";

const FIREBASE_URL =
  "https://recipes-a2fd7-default-rtdb.firebaseio.com/recipes.json";

const RecipeProvider = (props) => {
  const [recipes, setRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchRecipesHandler = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(FIREBASE_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch recipes");
      }

      const data = await response.json();

      const loadedRecipes = [];
      for (const key in data) {
        loadedRecipes.push({
          id: key,
          name: data[key].name,
          ingredients: data[key].ingredients,
          instructions: data[key].instructions,
        });
      }

      setRecipes(loadedRecipes);
    } catch (err) {
      setError(err.message);
    }

    setIsLoading(false);
  };

  const addRecipeHandler = async (recipe) => {
    try {
      const response = await fetch(FIREBASE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(recipe),
      });

      if (!response.ok) {
        throw new Error("Failed to add recipe");
      }

      await fetchRecipesHandler();
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  useEffect(() => {
    fetchRecipesHandler();
  }, []);

  const recipeContext = {
    recipes: recipes,
    isLoading: isLoading,
    error: error,
    addRecipe: addRecipeHandler,
    fetchRecipes: fetchRecipesHandler,
  };

  return (
    <RecipeContext.Provider value={recipeContext}>
      {props.children}
    </RecipeContext.Provider>
  );
};

export default RecipeProvider;
