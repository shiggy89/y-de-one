import styles from "./lesson-info.module.css";

// タップ直後にすぐ表示される読み込み中の画面
export default function Loading() {
  return (
    <main>
      <div className={`inner ${styles.page}`}>
        <p className={styles.empty}>読み込み中…</p>
      </div>
    </main>
  );
}
