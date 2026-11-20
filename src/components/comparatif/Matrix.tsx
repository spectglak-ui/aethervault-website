import { useState } from "react";
import {
  GROUPS,
  P_BY_ID,
  PRODUCTS,
  TOTAL_CRITERIA,
  type Cell,
  type ProductId,
  type Row,
} from "../../data/comparatif";
import { Icon } from "./Icon";
import { fmt1, vars } from "./utils";

/** Les cellules commencent à l'index 2 d'une ligne : [critère, sous-titre, AetherVault, Plex, …]. */
const cellOf = (row: Row, id: ProductId): Cell => row[2 + PRODUCTS.findIndex((p) => p.id === id)] as Cell;
const textOf = (c: Cell): string => (c.v === "txt" ? c.t : c.n);
const signature = (row: Row, ids: ProductId[]) =>
  ids.map((id) => {
    const c = cellOf(row, id);
    return `${c.v}|${c.v === "txt" ? c.t : ""}`;
  });

function CellView({ c }: { c: Cell }) {
  if (c.v === "txt")
    return (
      <div className="cv">
        <span className="tx">{c.t}</span>
      </div>
    );
  return (
    <div className={`cv ${c.v}`}>
      <span className="ci">
        <Icon n={c.v === "yes" ? "check" : c.v === "part" ? "half" : "x"} />
      </span>
      {c.n && <small>{c.n}</small>}
    </div>
  );
}

export function Matrix({ onGo }: { onGo: (id: string) => void }) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");
  const [diffOnly, setDiffOnly] = useState(false);
  const [cols, setCols] = useState<ProductId[]>(PRODUCTS.map((p) => p.id));

  const ids = PRODUCTS.filter((p) => cols.includes(p.id)).map((p) => p.id);
  const q = query.trim().toLowerCase();

  const view = GROUPS.filter((g) => group === "all" || g.id === group)
    .map((g) => ({
      g,
      rows: g.rows.filter((r) => {
        if (q) {
          const hay = [r[0], r[1], ...ids.map((id) => textOf(cellOf(r, id)))].join(" ").toLowerCase();
          if (!hay.includes(q)) return false;
        }
        if (diffOnly) {
          const s = signature(r, ids);
          if (s.every((x) => x === s[0])) return false;
        }
        return true;
      }),
    }))
    .filter((x) => x.rows.length > 0);
  const shown = view.reduce((n, x) => n + x.rows.length, 0);

  const reset = () => {
    setQuery("");
    setGroup("all");
    setDiffOnly(false);
  };
  const toggleCol = (id: ProductId) =>
    setCols((cur) => (cur.includes(id) ? cur.filter((c) => c !== id) : [...cur, id]));

  return (
    <section className="sec" id="comparatif">
      <div className="container">
        <div className="sec-head reveal">
          <div className="knum">02 — Le grand comparatif</div>
          <h2>{TOTAL_CRITERIA} critères, zéro case cochée au hasard.</h2>
          <p className="cm-lead">
            Chaque « oui » d'AetherVault est vérifiable dans le README, le CHANGELOG ou le code. Chaque « non
            » aussi — c'est le contrat. Filtrez, cherchez, retirez des colonnes, ou n'affichez que les
            différences.
          </p>
        </div>

        <div className="m-tools reveal">
          <div className="m-row">
            <div className="m-search">
              <Icon n="search" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Chercher un critère… (ex. coffre, transcodage, manga)"
                aria-label="Rechercher un critère"
              />
            </div>
            <button
              type="button"
              className="switch"
              role="switch"
              aria-checked={diffOnly}
              onClick={() => setDiffOnly((v) => !v)}
            >
              <span className="tr" />
              Uniquement les différences
            </button>
            <div className="m-legend">
              <span>
                <Icon n="check" style={{ color: "var(--ok)" }} />
                Oui
              </span>
              <span>
                <Icon n="half" style={{ color: "var(--warn)" }} />
                Partiel
              </span>
              <span>
                <Icon n="x" style={{ color: "#584e7d" }} />
                Non
              </span>
            </div>
          </div>
          <div className="m-row">
            <div className="gchips" role="group" aria-label="Filtrer par famille de critères">
              <button
                type="button"
                className={`gchip${group === "all" ? " on" : ""}`}
                aria-pressed={group === "all"}
                onClick={() => setGroup("all")}
              >
                Toutes <em>{TOTAL_CRITERIA}</em>
              </button>
              {GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  className={`gchip${group === g.id ? " on" : ""}`}
                  aria-pressed={group === g.id}
                  onClick={() => setGroup(g.id)}
                >
                  {g.name.split(" & ")[0]} <em>{g.rows.length}</em>
                </button>
              ))}
            </div>
          </div>
          <div className="m-row">
            <div className="colpills">
              <span>Colonnes</span>
              {PRODUCTS.map((p) => {
                const locked = p.id === "av";
                const on = cols.includes(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    className={`cpill${on ? " on" : ""}${locked ? " lock" : ""}`}
                    style={vars({ "--pc": p.color })}
                    {...(locked
                      ? { "aria-disabled": true, title: "Toujours affiché — c’est le champion" }
                      : { "aria-pressed": on, onClick: () => toggleCol(p.id) })}
                  >
                    <i />
                    {p.name}
                    {locked && <Icon n="lock" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div
          className="m-scroll reveal d1"
          tabIndex={0}
          aria-label="Tableau comparatif, défilement horizontal et vertical"
        >
          <table className="mx" style={{ minWidth: 236 + ids.length * 158 }}>
            <thead>
              <tr>
                <th className="fcol">
                  <span
                    className="mono"
                    style={{ fontSize: 10, letterSpacing: "1.6px", color: "var(--dim)" }}
                  >
                    CRITÈRE
                  </span>
                </th>
                {ids.map((id) => {
                  const p = P_BY_ID[id];
                  return (
                    <th
                      key={id}
                      className={`pcol${id === "av" ? " avcol" : ""}`}
                      style={vars({ "--pc": p.color })}
                    >
                      <div className="ph">
                        {id === "av" && <span className="tag">★ Le challenger</span>}
                        <span className="nm">
                          <i />
                          {p.name}
                        </span>
                        <span className="sc">
                          {fmt1(p.score)} / 10 · {p.type}
                        </span>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {shown === 0 ? (
                <tr className="mx-empty">
                  <td colSpan={ids.length + 1}>
                    <Icon n="search" />
                    <p>Aucun critère ne correspond à ces filtres.</p>
                    <button type="button" className="cm-btn btn-g btn-sm" onClick={reset}>
                      Réinitialiser les filtres
                    </button>
                  </td>
                </tr>
              ) : (
                view.flatMap(({ g, rows }) => [
                  <tr key={g.id} className="grow">
                    <td colSpan={ids.length + 1}>
                      <span className="glabel" style={vars({ "--gc": g.hue })}>
                        <Icon n={g.icon} />
                        {g.name}
                      </span>
                    </td>
                  </tr>,
                  ...rows.map((r) => (
                    <tr key={`${g.id}-${r[0]}`}>
                      <td className="fcol">
                        <div className="fl">
                          {r[0]}
                          {r[1] && <small>{r[1]}</small>}
                        </div>
                      </td>
                      {ids.map((id) => (
                        <td key={id} className={`pcol${id === "av" ? " avcol" : ""}`}>
                          <CellView c={cellOf(r, id)} />
                        </td>
                      ))}
                    </tr>
                  )),
                ])
              )}
            </tbody>
          </table>
        </div>

        <div className="m-foot reveal d2">
          <span className="cnt">
            {shown} critère{shown > 1 ? "s" : ""} affiché{shown > 1 ? "s" : ""} / {TOTAL_CRITERIA} ·{" "}
            {ids.length} logiciels
          </span>
          <span>·</span>
          <span>
            Le challenger est jugé par son propre camp —{" "}
            <button type="button" className="lnk" onClick={() => onGo("bilan")}>
              ses 6 limites sont listées ici, sans filtre
            </button>
            .
          </span>
        </div>
      </div>
    </section>
  );
}
