import classNames from "classnames";
import styles from "./custom-button.module.scss";

const CustomButton = ({
  styleType,
  title,
  type,
  onClick,
  disabled,
  iconPos,
  icon,
  size,
}) => {
  return (
    <button
      onClick={onClick}
      className={classNames(styles["button"], {
        [styles.primary]: styleType === "primary",
        [styles.secondary]: styleType === "secondary",
        [styles.dark]: styleType === "dark",
        [styles.back]: styleType === "back",
        [styles.grad]: styleType === "grad",
        [styles.delete]: styleType === "delete",
        [styles.left]: iconPos === "left",
        [styles.sm]: size === "sm",
        [styles.xsm]: size === "xsm",
        [styles.disabled]: disabled,
      })}
      disabled={disabled}
      type={type}
    >
      {iconPos === "left" && icon} <span>{title}</span>  {iconPos === "right" && icon}
    </button>
  );
};

export { CustomButton };
