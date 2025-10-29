import { forwardRef } from "react";
import classes from "./Input.module.css";

const Input = forwardRef((props, ref) => {
  return (
    <div className={classes.input}>
      <label htmlFor={props.input.id}>{props.label}</label>
      {props.textarea ? (
        <textarea
          ref={ref}
          {...props.input}
          className={props.error ? classes.invalid : ""}
        />
      ) : (
        <input
          ref={ref}
          {...props.input}
          className={props.error ? classes.invalid : ""}
        />
      )}
      {props.error && <p className={classes.error}>{props.error}</p>}
    </div>
  );
});

export default Input;
