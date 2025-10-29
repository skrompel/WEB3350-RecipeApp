import { useContext } from "react";
import Card from "../UI/Card";
import RecipeItem from "./RecipeItem";
import RecipeContext from "../../store/recipe-context";
import classes from "./AvailableRecipes.module.css";

const AvailableRecipes = () => {
  const recipeCtx = useContext(RecipeContext);

  if (recipeCtx.isLoading) {
    return (
      <section className={classes.loading}>
        <p>Loading recipes...</p>
      </section>
    );
  }

  if (recipeCtx.error) {
    return (
      <section className={classes.error}>
        <p>{recipeCtx.error}</p>
      </section>
    );
  }

  if (recipeCtx.recipes.length === 0) {
    return (
      <section className={classes.empty}>
        <Card>
          <p>No recipes found. Add your first recipe!</p>
        </Card>
      </section>
    );
  }

  const recipesList = recipeCtx.recipes.map((recipe) => (
    <RecipeItem
      key={recipe.id}
      id={recipe.id}
      name={recipe.name}
      ingredients={recipe.ingredients}
      instructions={recipe.instructions}
    />
  ));

  return (
    <section className={classes.recipes}>
      <ul>{recipesList}</ul>
    </section>
  );
};

export default AvailableRecipes;
