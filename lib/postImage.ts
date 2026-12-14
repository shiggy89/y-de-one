// Supabase Storage の画像を、表示サイズに縮小した URL に変換する。
// 元画像は数 MB あるため、そのまま配信すると一覧ページが非常に重くなる。
// /object/public/ を /render/image/public/ に置き換えると Supabase 側でリサイズ・WebP 変換される。
// アイキャッチも本文の画像もない記事のサムネに使う代替画像
export const NO_IMAGE_SRC = "/images/blog/no-image.png";

const OBJECT_PATH = "/storage/v1/object/public/";
const RENDER_PATH = "/storage/v1/render/image/public/";

export function resizedImageUrl(url: string, width: number, quality = 75): string {
  if (!url.includes(OBJECT_PATH)) return url;
  const [base] = url.split("?");
  // resize=contain を付けないと高さが元画像のまま残り、中央が切り抜かれて拡大表示になる
  return `${base.replace(OBJECT_PATH, RENDER_PATH)}?width=${width}&resize=contain&quality=${quality}`;
}

// 記事本文の <img> を縮小版に差し替え、ファーストビュー以外は遅延読み込みにする。
export function optimizeContentImages(html: string, width = 1200): string {
  return html.replace(/<img\b([^>]*)>/gi, (tag, attrs: string) => {
    let next = attrs.replace(/\s*\/\s*$/, "").replace(/\bsrc=(["'])([^"']+)\1/i, (_m, q: string, src: string) => {
      return `src=${q}${resizedImageUrl(src, width)}${q}`;
    });
    if (!/\bloading=/i.test(next)) next += ' loading="lazy"';
    if (!/\bdecoding=/i.test(next)) next += ' decoding="async"';
    return `<img${next}>`;
  });
}
