import styles from "../styles/imageTextGrid.module.scss";

interface ImageText {
  heading: string;
  text: string;
  imageSource: string;
}

interface ImageTextGridProps {
  imageText: ImageText;
}

const TextImnageGrid: React.FC<ImageTextGridProps> = ({
  imageText: { heading, text, imageSource },
}) => {
  return (
    <div className={styles.gridContainer}>
      <div className={styles.imageBlock}>
        <img src={imageSource} alt="pears" />
      </div>
      <div className={styles.textBlock}>
        <h2>{heading}</h2>
        <p>{text}</p>
      </div>
    </div>
  );
};

export default TextImnageGrid;
