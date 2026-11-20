import { useRef, useState } from "react";
import { GENERIC, PRODUCTS, QUIZ, type ProductId, type QuizOption } from "../../data/comparatif";
import { Icon } from "./Icon";
import { pad2, vars } from "./utils";

type Answers = (number | null)[];

/** Poids maximal qu'un logiciel peut gagner sur chaque question : sert d'échelle commune aux pourcentages. */
const MAX_WEIGHT = QUIZ.map((q) =>
  Math.max(...q.opts.flatMap((o) => Object.values(o.w).filter((n): n is number => typeof n === "number"))),
);

function compute(answers: Answers) {
  const totals = Object.fromEntries(PRODUCTS.map((p) => [p.id, 0])) as Record<ProductId, number>;
  const picked: QuizOption[] = [];
  let answered = 0;
  let maxPossible = 0;
  QUIZ.forEach((q, qi) => {
    const ai = answers[qi];
    if (ai === null) return;
    answered++;
    maxPossible += MAX_WEIGHT[qi];
    const o = q.opts[ai];
    picked.push(o);
    for (const [pid, w] of Object.entries(o.w)) totals[pid as ProductId] += w ?? 0;
  });
  const sorted = [...PRODUCTS].sort((a, b) => totals[b.id] - totals[a.id]);
  const winner = sorted[0];
  const reasons: string[] = [];
  for (const o of picked) {
    const why = o.why[winner.id];
    if ((o.w[winner.id] ?? 0) >= 2 && why) reasons.push(why);
  }
  const uniq = Array.from(new Set(reasons));
  for (const g of GENERIC[winner.id]) if (uniq.length < 3 && !uniq.includes(g)) uniq.push(g);
  const pct = (id: ProductId) =>
    maxPossible ? Math.min(100, Math.round((totals[id] / maxPossible) * 100)) : 0;
  return { answered, sorted, winner, reasons: uniq.slice(0, 3), pct };
}

export function Quiz() {
  const [answers, setAnswers] = useState<Answers>(() => QUIZ.map(() => null));
  const cardRef = useRef<HTMLElement>(null);
  const { answered, sorted, winner, reasons, pct } = compute(answers);
  const started = answered > 0;
  const provisional = answered > 0 && answered < QUIZ.length;

  const pulse = () => {
    const el = cardRef.current;
    if (!el) return;
    el.classList.remove("pulse");
    void el.offsetWidth; // relance l'animation CSS
    el.classList.add("pulse");
  };
  const answer = (qi: number, oi: number) => {
    setAnswers((cur) => cur.map((a, i) => (i === qi ? oi : a)));
    pulse();
  };

  return (
    <section className="sec" id="quiz">
      <div className="container">
        <div className="sec-head reveal">
          <div className="knum">07 — Trouvez votre camp</div>
          <h2>{QUIZ.length} questions, votre match en direct.</h2>
          <p className="cm-lead">
            Pas de formulaire, pas d'e-mail, pas de piège : chaque réponse recalcule le classement
            instantanément, dans votre navigateur. Si AetherVault perd, on l'affiche quand même.
          </p>
        </div>
        <div className="q-grid">
          <div className="reveal">
            {QUIZ.map((q, qi) => (
              <div className="q-block" key={q.q}>
                <div className="qn">
                  QUESTION {pad2(qi + 1)} / {pad2(QUIZ.length)}
                </div>
                <h4>{q.q}</h4>
                <div className="q-opts" role="radiogroup" aria-label={q.q}>
                  {q.opts.map((o, oi) => (
                    <button
                      key={o.t}
                      type="button"
                      role="radio"
                      aria-checked={answers[qi] === oi}
                      className={`q-opt${answers[qi] === oi ? " sel" : ""}`}
                      onClick={() => answer(qi, oi)}
                    >
                      <span className="rd" />
                      {o.t}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <aside
            className="q-result reveal d1"
            ref={cardRef}
            aria-live="polite"
            style={started ? vars({ "--wc": winner.color }) : undefined}
          >
            <div className="qr-head">
              <h3>Votre match</h3>
              <span className="qr-prog">
                {answered} / {QUIZ.length} réponses{provisional ? " · provisoire" : ""}
              </span>
            </div>
            <div className="qr-track">
              <i style={{ width: `${(answered / QUIZ.length) * 100}%` }} />
            </div>
            <div className="qr-winner">
              {started ? (
                <>
                  <div className="qr-name">{winner.name}</div>
                  <div className="qr-pct">
                    <b>{pct(winner.id)} %</b>
                    <span>d’affinité{provisional ? " · provisoire" : ""}</span>
                  </div>
                  <ul className="qr-reasons">
                    {reasons.map((r) => (
                      <li key={r}>
                        <Icon n="check" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <div className="qr-placeholder">
                  <Icon n="wand" />
                  Répondez aux questions pour révéler votre camp.
                  <br />
                  Chaque clic recalcule tout, en direct.
                </div>
              )}
            </div>
            <div className="qr-rank">
              {(started ? sorted : PRODUCTS).map((p) => (
                <div className="qr-row" key={p.id} style={vars({ "--pc": p.color })}>
                  <span className="nm">{p.name}</span>
                  <span className="tr">
                    <span
                      className="fl"
                      style={started ? { width: `${pct(p.id)}%` } : { width: "6%", opacity: 0.3 }}
                    />
                  </span>
                  <span className="pv">{started ? `${pct(p.id)} %` : "—"}</span>
                </div>
              ))}
            </div>
            <div className="qr-foot">
              <button
                type="button"
                className="cm-btn btn-g btn-sm"
                onClick={() => setAnswers(QUIZ.map(() => null))}
              >
                Réinitialiser
              </button>
              <small>Calcul 100 % local · rien n'est envoyé</small>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
