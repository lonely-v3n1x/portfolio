import { TICKER_ITEMS } from "@/data/portfolio";

export default function Ticker({ paused = false }: { paused?: boolean }) {
  return (
    <div className="ticker">
      <span className="sr-only">{TICKER_ITEMS.join(", ")}</span>
      <div className={`ticker__track${paused ? " is-paused" : ""}`} aria-hidden="true">
        {[0, 1].map((copy) =>
          TICKER_ITEMS.map((item) => (
            <span className="ticker__item" key={`${copy}-${item}`}>
              {item}
              <span className="ticker__star">✳</span>
            </span>
          )),
        )}
      </div>
    </div>
  );
}
