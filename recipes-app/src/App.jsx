import { useState } from "react";
import Header from "./components/Layout/Header";
import RecipeForm from "./components/Recipe/Recipe";
import AvailableRecipes from "./components/Recipe/AvailableRecipes";
import RecipeProvider from "./store/RecipeProvider";

function App() {
  const [formIsShown, setFormIsShown] = useState(false);

  const showFormHandler = () => {
    setFormIsShown(true);
  };

  const hideFormHandler = () => {
    setFormIsShown(false);
  };

  return (
    <RecipeProvider>
      {formIsShown && <RecipeForm onClose={hideFormHandler} />}
      <Header onShowForm={showFormHandler} />
      <main>
        <AvailableRecipes />
      </main>
    </RecipeProvider>
  );
}

export default App;
