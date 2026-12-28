import { cx } from "../lib/cx";
/* A real screen from the app, from public/img/app/<name>-<width>.webp. */

interface Props {
  name: string;
  alt: string;
  width: number;
  height: number;
  /** "window": a browser frame. "phone": a phone outline. */
  frame?: "window" | "phone";
  sizes: string;
  widths?: number[];
  /** The first screen on the page: load it at once. */
  eager?: boolean;
}

export default function Shot({ name, alt, width, height, frame = "window", sizes, eager = false, widths: given }: Props) {
  const widths = given ?? (frame === "phone" ? [390, 780] : [800, 1600]);
  const file = (w: number) => `/img/app/${name}-${w}.webp`;
  return (
    <div className={cx("shot", `shot-${frame}`)}>
      {frame === "window" && (
        <div className="shot-bar" aria-hidden="true">
          <i></i>
          <i></i>
          <i></i>
        </div>
      )}
      <div className="shot-view">
        <img
          src={file(widths[widths.length - 1])}
          srcSet={widths.map((w) => `${file(w)} ${w}w`).join(", ")}
          sizes={sizes}
          alt={alt}
          width={width}
          height={height}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          decoding="async"
        />
      </div>
    </div>
  );
}
