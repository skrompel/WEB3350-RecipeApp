import { useState } from "react";
import Card from "../UI/Card";
import classes from "./RecipeItem.module.css";

const RecipeItem = (props) => {
  const [showDetails, setShowDetails] = useState(false);

  const toggleDetailsHandler = () => {
    setShowDetails((prevState) => !prevState);
  };

  return (
    <li className={classes.recipe}>
      <Card>
        <div className={classes.header}>
          <div className={classes.icon}>🍽️</div>
          <h3>{props.name}</h3>
        </div>

        <button onClick={toggleDetailsHandler} className={classes.button}>
          {showDetails ? "Hide Details" : "View Recipe"}
        </button>

        {showDetails && (
          <div className={classes.details}>
            <div className={classes.section}>
              <h4>Ingredients</h4>
              <p>{props.ingredients}</p>
            </div>
            <div className={classes.section}>
              <h4>Instructions</h4>
              <p>{props.instructions}</p>
            </div>
          </div>
        )}
      </Card>
    </li>
  );
};

export default RecipeItem;
