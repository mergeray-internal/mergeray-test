import styles from "./Card.module.css";

export function Card() {
  return (
    <div className={styles.frame}>
      <div className={styles.content}>Sample card</div>
    </div>
  );
}
