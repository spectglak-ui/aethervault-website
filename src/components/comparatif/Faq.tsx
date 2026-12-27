import { useState } from "react";
import { FAQ } from "../../data/comparatif";
import { Icon } from "./Icon";
import { RichText } from "./RichText";

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="sec" id="faq">
      <div className="container">
        <div className="sec-head reveal" style={{ textAlign: "center" }}>
          <div className="knum" style={{ justifyContent: "center" }}>
            08 — Questions franches
          </div>
          <h2>La FAQ qui répond vraiment.</h2>
        </div>
        <div className="faq-wrap reveal">
          {FAQ.map((f, i) => (
            <div key={f.q} className={`fitem${open === i ? " open" : ""}`}>
              <button
                type="button"
                className="fq"
                aria-expanded={open === i}
                aria-controls={`cmp-fa-${i}`}
                onClick={() => setOpen(open === i ? null : i)}
              >
                {f.q}
                <Icon n="chev" />
              </button>
              <div className="fa" id={`cmp-fa-${i}`}>
                <div className="fa-in">
                  <p>
                    <RichText html={f.a} />
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
