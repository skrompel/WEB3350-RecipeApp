import classes from "./Header.module.css";
import HeaderAddButton from "./HeaderAddButton";

const Header = (props) => {
  return (
    <>
      <header className={classes.header}>
        <div className={classes.logo}>
          <span className={classes.icon}>🍳</span>
          <h1>Recipe App</h1>
        </div>
        <HeaderAddButton onClick={props.onShowForm} />
      </header>
    </>
  );
};

export default Header;
