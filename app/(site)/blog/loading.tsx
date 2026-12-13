// タップ直後にすぐ表示される読み込み中の画面
export default function Loading() {
  return (
    <main>
      <div className="inner" style={{ padding: "48px 0 80px", textAlign: "center", color: "#aaa", fontSize: 15 }}>
        読み込み中…
      </div>
    </main>
  );
}
