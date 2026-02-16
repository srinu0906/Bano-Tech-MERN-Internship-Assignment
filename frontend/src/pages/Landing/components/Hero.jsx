import styles from "./Hero.module.css";
import Button from "../../../components/Button/Button";

function Hero() {
  return (
    <section className={styles.hero}>

      <h1 className={styles.title}>
        Beautiful Landing Page
        <br />
        Design for You
      </h1>

      <p className={styles.subtitle}>
        A good design is not only aesthetically pleasing,
        but also functional. It should solve the problem.
      </p>

      <Button variant="primary">
        Download Template
      </Button>

    </section>
  );
}

export default Hero;
