import styles from "./Input.module.css";

function Input({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
}) {
  return (
    <div className={styles.group}>
      {label && (
        <label className={styles.label}>
          {label}
        </label>
      )}

      <input
        className={styles.input}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </div>
  );
}

export default Input;
