import styles from "../../../(site)/lesson-info/lesson-info.module.css";

// Shown immediately after tapping, while the page loads
export default function Loading() {
  return (
    <main>
      <div className={`inner ${styles.page}`}>
        <p className={styles.empty}>Loading…</p>
      </div>
    </main>
  );
}
