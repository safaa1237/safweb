import styles from "../styles/herosection.module.scss";
import heroImage from "../assets/laptops.png";

const HeroSection = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <h1 className={styles.intro}>Hello. I am Safaa.</h1>
        <p className={styles.description}>
          I'm a <span className={styles.highlight}>software engineer</span>
          living in Munich, Germany. Currently I work at
          <span className={styles.highlight}>CHECK24</span>Full Stack Software
          Engineer with 4+ years of experience designing and building scalable,
          high-performance systems across frontend, backend, and cloud
          infrastructure. Skilled in delivering reliable, well-tested software
          in agile teams, with a strong interest in automation, architecture,
          and developer experience.
        </p>
      </div>
      <div className={styles.heroImage}>
        <img src={heroImage} alt="Software engineer illustration" />
      </div>
    </section>
  );
};

export default HeroSection;
