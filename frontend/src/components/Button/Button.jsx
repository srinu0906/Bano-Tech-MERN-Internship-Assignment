import styles from "./Button.module.css";

function Button({
  children,
  variant = "primary",
  type = "button",
  onClick,
  fullWidth = false,
}) {
  const className = `
    ${styles.button}
    ${styles[variant]}
    ${fullWidth ? styles.fullWidth : ""}
  `;

  return (
    <button
      type={type}
      className={className}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
