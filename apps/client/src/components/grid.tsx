import styles from "../styles/grid.module.scss";

interface Skill {
  title: string;
  desc: string;
}

interface GridProps {
  skill: Skill;
}

const Grid: React.FC<GridProps> = ({ skill: { title, desc } }) => {
  return (
    <div className={styles.skillCard}>
      <h3 className={styles.skillTitle}>{title}</h3>
      <p className={styles.skillDesc}>{desc}</p>
    </div>
  );
};

export default Grid;
