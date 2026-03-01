import React from "react";
import styles from "./Card.module.css";

const Card = ({ title, content, hasDot }) => {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.content}>{content}</p>
      {hasDot && <div className={styles.dot} />}
    </div>
  );
};

export default Card;
