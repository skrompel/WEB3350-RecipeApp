import classes from "./Header.module.css";

const HeaderAddButton = (props) => {
  return (
    <button className={classes.button} onClick={props.onClick}>
      <span className={classes["button-icon"]}>+</span>
      <span>Add Recipe</span>
    </button>
  );
};

export default HeaderAddButton;
