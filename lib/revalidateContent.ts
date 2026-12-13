import { revalidatePath, revalidateTag } from "next/cache";

// 公開ページ（お知らせ・ブログ）はキャッシュして高速に表示している。
// 管理画面で内容を変えたら、これらを呼んで次のアクセスで作り直させる。

export const BLOG_CACHE_TAG = "blog";

export function revalidateNews() {
  revalidatePath("/news");
  revalidatePath("/news/[id]", "page");
}

export function revalidateBlog() {
  // 一覧はアクセスごとに描画し、データだけキャッシュしているのでタグで即時に破棄する
  revalidateTag(BLOG_CACHE_TAG, { expire: 0 });
  revalidatePath("/blog/[slug]", "page");
}
