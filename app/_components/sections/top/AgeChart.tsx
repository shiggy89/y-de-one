"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import HeroCtaButton from "../common/HeroCtaButton";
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

export default function AgeChart({ lang = "ja", className }: { lang?: Lang; className?: string }) {
  const t = makeT(lang);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button type="button" className={`${styles.openBtn} ${className ?? ""}`} onClick={() => setOpen(true)}>
        <i className="fa-solid fa-chart-simple"></i>
        {t(<>50代・60代が半分以上</>, <>Over half are in their 50s–60s</>)}
        <i className="fa-solid fa-chevron-right"></i>
      </button>

      {open && createPortal(
        <div className={styles.overlay} onClick={() => setOpen(false)}>
          <div
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="age-chart-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.closeBtn}
              onClick={() => setOpen(false)}
              aria-label={t("閉じる", "Close") as string}
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
            <p className={styles.title} id="age-chart-title">{t("生徒さんの年齢構成", "Our students' ages")}</p>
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
            <HeroCtaButton className={styles.cta} showLineText={false} lang={lang} />
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
