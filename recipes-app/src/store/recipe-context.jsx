import React from "react";

const RecipeContext = React.createContext({
  recipes: [],
  isLoading: false,
  error: null,
  addRecipe: (recipe) => {},
  fetchRecipes: () => {},
});

export default RecipeContext;
