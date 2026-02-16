import styles from "./Landing.module.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function Landing() {
  return (
    <main className={styles.container}>
      <Navbar />
      <Hero />
    </main>
  );
}

export default Landing;
