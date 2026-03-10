import styles from "./price.module.css";

export default function Pricing() {
  return (
    <section className={styles.section}>
      <h2>Pricing Plans</h2>

      <div className={styles.container}>
        
        <div className={styles.box}>
          <h3>Free Plan</h3>
          <p className={styles.price}>$0</p>
          <p>Access to 5 courses</p>
          <p>Basic support</p>
        </div>

        <div className={styles.box}>
          <h3>Pro Plan</h3>
          <p className={styles.price}>$19/month</p>
          <p>Access to all courses</p>
          <p>Email support</p>
        </div>

        <div className={styles.box}>
          <h3>Team Plan</h3>
          <p className={styles.price}>$49/month</p>
          <p>All Pro features</p>
          <p>Team access</p>
        </div>

      </div>
    </section>
  );
}