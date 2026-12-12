"use client";

import Heading2 from "../common/Heading2";
import styles from "./AgeChart.module.css";
import { makeT, type Lang } from "@/lib/i18n";

// 人数は載せない（先生の指示）。割合のみ
const AGE_GROUPS = [
  { ja: "10代", en: "10s", pct: 3 },
  { ja: "20代", en: "20s", pct: 13 },
  { ja: "30代", en: "30s", pct: 13 },
  { ja: "40代", en: "40s", pct: 6 },
  { ja: "50代", en: "50s", pct: 28, highlight: true },
  { ja: "60代", en: "60s", pct: 25, highlight: true },
  { ja: "70代", en: "70s", pct: 9 },
  { ja: "80代", en: "80s", pct: 3 },
];

const MAX_PCT = Math.max(...AGE_GROUPS.map((g) => g.pct));

export default function AgeChart({ lang = "ja" }: { lang?: Lang }) {
  const t = makeT(lang);
  return (
    <section>
      <div className="inner">
        <Heading2
          title={t("生徒さんの年齢構成", "Our students' ages")}
          leftSrc="family-icon.png"
          leftAlt={t("家族のアイコン", "Family icon") as string}
          rightSrc="ballet-woman2-icon.png"
          rightAlt={t("バレリーナ女性のアイコン", "Ballerina icon") as string}
        />
        <div className={styles.card}>
          <p className={styles.headline}>
            {t(<>
              <span className={styles.accent}>50代・60代</span>が
              <br className={styles.mobileOnlyBreak} />
              全体の<span className={styles.accent}>半分以上</span>
            </>, <>
              Over <span className={styles.accent}>half</span> of our students are in their{" "}
              <span className={styles.accent}>50s and 60s</span>
            </>)}
          </p>
          <ul className={styles.chart}>
            {AGE_GROUPS.map((g) => (
              <li key={g.ja} className={`${styles.row} ${g.highlight ? styles.highlight : ""}`}>
                <span className={styles.label}>{t(g.ja, g.en)}</span>
                <span className={styles.track}>
                  <span className={styles.bar} style={{ width: `${(g.pct / MAX_PCT) * 100}%` }} />
                </span>
                <span className={styles.value}>{g.pct}%</span>
              </li>
            ))}
          </ul>
          <p className={styles.note}>{t("2026年12月現在", "As of December 2026")}</p>
        </div>
      </div>
    </section>
  );
}
