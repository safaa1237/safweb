import styles from "../styles/profileskills.module.css";
import TechStackMarquee from "./TechStackMarquee";

const ProfileSkills = () => {
  const skills = [
    {
      title: "Amplify Insights",
      desc: "Unlock data-driven decisions with comprehensive analytics, revealing key opportunities for strategic regional growth.",
    },
    {
      title: "Control Your Global Presence",
      desc: "Manage and track satellite offices, ensuring consistent performance and streamlined operations everywhere.",
    },
    {
      title: "Remove Language Barriers",
      desc: "Adapt to diverse markets with built-in localization for clear communication and enhanced user experience.",
    },
    {
      title: "Visualize Growth",
      desc: "Generate precise, visually compelling reports that illustrate your growth trajectories across all regions.",
    },
  ];

  return (
    <section className={styles.profileSkills}>
      <div className={styles.profileSection}>
        <h2 className={styles.sectionTitle}>Profile:</h2>
        <p className={styles.profileText}>
          Full Stack Software Engineer with 4+ years of experience designing and
          building scalable, high-performance systems across frontend, backend,
          and cloud infrastructure. Skilled in delivering reliable, well-tested
          software in agile teams, with a strong interest in automation,
          architecture, and developer experience.
        </p>
      </div>

      <div className={styles.skillsSection}>
        <h2 className={styles.sectionTitle}>Skills:</h2>
        <div className={styles.techStackWrapper}>
          <TechStackMarquee />
        </div>
        <div className={styles.skillsGrid}>
          {skills.map((skill, i) => (
            <div key={i} className={styles.skillCard}>
              <h3 className={styles.skillTitle}>{skill.title}</h3>
              <p className={styles.skillDesc}>{skill.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProfileSkills;
