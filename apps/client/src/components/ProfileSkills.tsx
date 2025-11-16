import styles from "../styles/profileskills.module.css";
import Grid from "./grid";
import TechStackMarquee from "./TechStackMarquee";

const ProfileSkills = () => {
  const skills = [
    {
      title: "Languages",
      desc: "Java, JavaScript, TypeScript",
    },
    {
      title: "Backend/Databases",
      desc: "Spring Boot, Java EE, NestJS, telemetry, MySQL, Oracle, MongoDB, Redis",
    },
    {
      title: "Frontend",
      desc: "ReactJS, Vue.js, Next.js, Tailwind",
    },
    {
      title: "Cloud & DevOps",
      desc: " Kubernetes, AWS, Docker, Helm, Kustomize, Prometheus, Grafana, Jenkins,Git",
    },
  ];

  return (
    <section className={styles.profileSkills}>
      <div className={styles.profileSection}>
        <h2 className={styles.sectionTitle}>Profile:</h2>
        <p className={styles.profileText}>

        Full Stack Software
          Engineer with 4+ years of experience building scalable, real-time, and
          data-intensive systems across backend, frontend, and cloud
          infrastructure. Strong expertise in Java, Node.js, and TypeScript with
          hands-on experience designing microservices, event-driven
          architectures, and low-latency data pipelines. Skilled in building
          production systems running on Kubernetes with high availability,
          robust monitoring, and automated CI/CD workflows.

   
        </p>
      </div>

      <div className={styles.skillsSection}>
        <h2 className={styles.sectionTitle}>Skills:</h2>
        <div className={styles.techStackWrapper}>
          <TechStackMarquee />
        </div>
        <div className={styles.skillsGrid}>
          {skills.map((skill, i) => (
            <Grid skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProfileSkills;
