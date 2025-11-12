import styles from "../styles/techStackMarquee.module.css";

const topRow = [
  "React",
  ".NET",
  "Python",
  "C#",
  "Rails",
  "Node.js",
  "Java",
  "Rust",
];

const bottomRow = [
  "C++",
  "JavaScript",
  "Swift",
  "Angular",
  "PHP",
  "Android",
  "iOS",
  "Golang",
  "Vue.js",
];

const TechStackMarquee = () => {
  return (
    <section className={styles.techSection}>
      <div className={styles.techMarqueeContainer}>
        {/* Top Row */}
        <div className={`${styles.techMarqueeRow} ${styles.techMarqueeRowTop}`}>
          <div className={styles.techMarqueeTrack}>
            {topRow.concat(topRow).map((tech, i) => (
              <span key={`top-${i}`} className={styles.techItem}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Row */}
        <div
          className={`${styles.techMarqueeRow} ${styles.techMarqueeRowBottom}`}
        >
          <div className={styles.techMarqueeTrack}>
            {bottomRow.concat(bottomRow).map((tech, i) => (
              <span key={`bottom-${i}`} className={styles.techItem}>
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStackMarquee;
