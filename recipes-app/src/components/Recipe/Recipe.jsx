import { useContext, useRef, useState } from "react";
import Card from "../UI/Card";
import Input from "../UI/Input";
import Modal from "../UI/Modal";
import RecipeContext from "../../store/recipe-context";
import classes from "./Recipe.module.css";

// Custom Hook for Form Validation
const useInput = (validateValue) => {
  const [enteredValue, setEnteredValue] = useState("");
  const [isTouched, setIsTouched] = useState(false);

  const valueIsValid = validateValue(enteredValue);
  const hasError = !valueIsValid && isTouched;

  const valueChangeHandler = (event) => {
    setEnteredValue(event.target.value);
  };

  const inputBlurHandler = () => {
    setIsTouched(true);
  };

  const reset = () => {
    setEnteredValue("");
    setIsTouched(false);
  };

  return {
    value: enteredValue,
    isValid: valueIsValid,
    hasError,
    valueChangeHandler,
    inputBlurHandler,
    reset,
  };
};

const RecipeForm = (props) => {
  const recipeCtx = useContext(RecipeContext);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    value: nameValue,
    isValid: nameIsValid,
    hasError: nameHasError,
    valueChangeHandler: nameChangeHandler,
    inputBlurHandler: nameBlurHandler,
    reset: resetName,
  } = useInput((value) => value.trim() !== "");

  const {
    value: ingredientsValue,
    isValid: ingredientsIsValid,
    hasError: ingredientsHasError,
    valueChangeHandler: ingredientsChangeHandler,
    inputBlurHandler: ingredientsBlurHandler,
    reset: resetIngredients,
  } = useInput((value) => value.trim() !== "");

  const {
    value: instructionsValue,
    isValid: instructionsIsValid,
    hasError: instructionsHasError,
    valueChangeHandler: instructionsChangeHandler,
    inputBlurHandler: instructionsBlurHandler,
    reset: resetInstructions,
  } = useInput((value) => value.trim() !== "");

  const formIsValid = nameIsValid && ingredientsIsValid && instructionsIsValid;

  const submitHandler = async (event) => {
    event.preventDefault();

    if (!formIsValid) {
      return;
    }

    setIsSubmitting(true);

    try {
      await recipeCtx.addRecipe({
        name: nameValue,
        ingredients: ingredientsValue,
        instructions: instructionsValue,
      });

      resetName();
      resetIngredients();
      resetInstructions();
      props.onClose();
    } catch (error) {
      alert("Failed to add recipe. Please try again.");
    }

    setIsSubmitting(false);
  };

  return (
    <Modal onClose={props.onClose}>
      <div className={classes.form}>
        <h2>Add New Recipe</h2>
        <form onSubmit={submitHandler}>
          <Input
            label="Recipe Name"
            input={{
              id: "name",
              type: "text",
              value: nameValue,
              onChange: nameChangeHandler,
              onBlur: nameBlurHandler,
            }}
            error={nameHasError ? "Please enter a recipe name." : null}
          />

          <Input
            label="Ingredients"
            textarea={true}
            input={{
              id: "ingredients",
              rows: "5",
              value: ingredientsValue,
              onChange: ingredientsChangeHandler,
              onBlur: ingredientsBlurHandler,
            }}
            error={ingredientsHasError ? "Please enter ingredients." : null}
          />

          <Input
            label="Instructions"
            textarea={true}
            input={{
              id: "instructions",
              rows: "6",
              value: instructionsValue,
              onChange: instructionsChangeHandler,
              onBlur: instructionsBlurHandler,
            }}
            error={instructionsHasError ? "Please enter instructions." : null}
          />

          <div className={classes.actions}>
            <button
              type="button"
              onClick={props.onClose}
              className={classes["button--alt"]}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!formIsValid || isSubmitting}
              className={classes.button}
            >
              {isSubmitting ? "Adding..." : "Add Recipe"}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

export default RecipeForm;
