import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { ArrowUpRight, RotateCcw } from "lucide-react";

import { catalogue, estimate, selectionFromRequest } from "@/lib/estimate";
import { Container, Eyebrow, btnPrimary } from "./ui";

const groups = [
  ["website", "Website", "Fără site nou"],
  ["social", "Promovare pe rețele sociale", "Fără promovare socială"],
] as const;
const extras = catalogue.filter((pkg) => pkg.category === "extra");
const lei = (amount: number) => amount.toLocaleString("ro-RO") + " lei";

export function Budget() {
  const { pachet } = useSearch({ from: "/preturi" });
  const navigate = useNavigate({ from: "/preturi" });
  const selected = selectionFromRequest(pachet);
  function setSelected(next: string[] | ((current: string[]) => string[])) {
    const names = typeof next === "function" ? next(selected) : next;
    const search = names.length ? { pachet: estimate(names).request } : {};
    void navigate({
      to: "/preturi",
      search,
      hash: "calculator",
      replace: true,
      resetScroll: false,
      hashScrollIntoView: false,
    });
  }
  const summary = estimate(selected);
  return (
    <section id="calculator" className="df-section df-budget">
      <Container className="df-split-inner">
        <div>
          <Eyebrow>Calculator de buget</Eyebrow>
          <h2>
            Combină serviciile<span className="df-dot">.</span>
          </h2>
          <p>Alege ce îți trebuie. Vezi separat costul inițial și ce vei plăti lunar.</p>
          <div className="df-fields">
            {groups.map(([group, title, placeholder]) => {
              const options = catalogue.filter((pkg) => pkg.category === group);
              return (
                <label key={group}>
                  {title}
                  <select
                    value={options.find((p) => selected.includes(p.name))?.name ?? ""}
                    onChange={(e) => {
                      const next = e.currentTarget.value;
                      setSelected((current) =>
                        current
                          .filter((item) => !options.some((p) => p.name === item))
                          .concat(next ? [next] : []),
                      );
                    }}
                  >
                    <option value="">{placeholder}</option>
                    {options.map((p) => (
                      <option key={p.name} value={p.name}>
                        {p.name} · {p.price} {p.unit}
                      </option>
                    ))}
                  </select>
                </label>
              );
            })}
            {extras.map((pkg) => (
              <label key={pkg.name} className="df-check">
                <input
                  type="checkbox"
                  checked={selected.includes(pkg.name)}
                  onChange={() =>
                    setSelected((current) =>
                      current.includes(pkg.name)
                        ? current.filter((n) => n !== pkg.name)
                        : [...current, pkg.name],
                    )
                  }
                />
                <span>
                  {pkg.name === "CARE"
                    ? "Mentenanță CARE"
                    : pkg.name === "GOOGLE BOOST"
                      ? "Google Boost"
                      : "Google Business Profile"}
                </span>
                <small>
                  {pkg.price} lei{pkg.monthly ? " / lună" : ""}
                </small>
              </label>
            ))}
          </div>
        </div>
        <aside className="df-panel">
          <div className="df-between">
            <h3>Estimarea ta</h3>
            <button type="button" onClick={() => setSelected([])} disabled={!selected.length}>
              <RotateCcw size={14} aria-hidden />
              Resetează
            </button>
          </div>
          <dl aria-live="polite" aria-atomic="true">
            <div>
              <dt>O singură dată</dt>
              <dd>{lei(summary.once)}</dd>
            </div>
            <div>
              <dt>Servicii lunare</dt>
              <dd>{lei(summary.monthly)}</dd>
            </div>
            <div>
              <dt>Prima lună</dt>
              <dd>{lei(summary.firstMonth)}</dd>
            </div>
          </dl>
          <p className="df-small">
            Estimare orientativă. Domeniul, găzduirea și bugetul pentru reclame se discută separat.
          </p>
          {selected.length ? (
            <Link to="/contact" search={{ pachet: summary.request }} className={btnPrimary}>
              Cere oferta pentru selecție <ArrowUpRight size={17} aria-hidden />
            </Link>
          ) : (
            <p className="df-small">Selectează cel puțin un serviciu pentru a cere oferta.</p>
          )}
        </aside>
      </Container>
    </section>
  );
}
