import styles from "./Navbar.module.css";
import Button from "../../../components/Button/Button";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className={styles.header}>

      <div className={styles.logo}>
        Squid
      </div>

      <nav className={styles.nav}>

        <Link to="/">Home</Link>

        <Button variant="primary">
          Download Template
        </Button>

      </nav>

    </header>
  );
}

export default Navbar;
