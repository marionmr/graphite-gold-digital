import { useState } from "react";
import { ChevronsLeftRight, Menu, Monitor, Smartphone, Tablet } from "lucide-react";
import { Container, Eyebrow } from "./ui";

const devices = [
  { label: "Desktop", icon: Monitor, width: 830 },
  { label: "Tabletă", icon: Tablet, width: 520 },
  { label: "Mobil", icon: Smartphone, width: 310 },
] as const;

function Concept({ modern }: { modern: boolean }) {
  return (
    <div aria-hidden className={modern ? "df-forma" : "df-forma-old"}>
      <div>
        <strong>FORMA.</strong>
        <span>Proiecte · Studio · Contact</span>
        <Menu size={17} />
      </div>
      <div>
        <div>
          <small>Studio de arhitectură</small>
          <b>{modern ? "Case deschise spre natură." : "Bine ați venit pe site-ul nostru!"}</b>
          {!modern && (
            <p>
              Vă oferim servicii complete de arhitectură pentru proiectul dumneavoastră. Consultați
              secțiunea de contact pentru informații suplimentare.
            </p>
          )}
          <span>{modern ? "Explorează proiectele ↗" : "Mai multe detalii"}</span>
        </div>
        <img alt="" src="/studio/architecture.webp" loading="lazy" width="1000" height="720" />
      </div>
    </div>
  );
}

export function DesignLab() {
  const [device, setDevice] = useState(0);
  const [split, setSplit] = useState(36);
  return (
    <section className="df-section df-lab">
      <Container>
        <Eyebrow>Redesign interactiv</Eyebrow>
        <h2>
          Înainte și după<span className="df-dot">.</span>
        </h2>
        <p>
          Mută linia ca să vezi ce se schimbă la un redesign. Alege un ecran și compară cele două
          variante ale aceluiași site fictiv.
        </p>
        <div className="df-pills" role="group" aria-label="Alege dispozitivul">
          {devices.map(({ label, icon: Icon }, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={device === i}
              onClick={() => setDevice(i)}
            >
              <Icon size={16} aria-hidden />
              {label}
            </button>
          ))}
        </div>
        <div className="df-stage">
          <div
            className="df-compare"
            data-device={device}
            style={{ maxWidth: devices[device]?.width }}
          >
            <Concept modern={false} />
            <div className="df-after" style={{ clipPath: `inset(0 0 0 ${split}%)` }}>
              <Concept modern />
            </div>
            <div className="df-divider" style={{ left: split + "%" }}>
              <ChevronsLeftRight size={39} aria-hidden />
            </div>
            <input
              type="range"
              min="0"
              max="100"
              aria-label="Poziția comparatorului înainte și după"
              aria-valuetext={split + "% înainte, " + (100 - split) + "% după"}
              value={split}
              onChange={(e) => setSplit(Number(e.target.value))}
            />
          </div>
        </div>
        <div className="df-compare-actions">
          <button type="button" aria-pressed={split === 100} onClick={() => setSplit(100)}>
            Înainte
          </button>
          <button type="button" aria-pressed={split === 50} onClick={() => setSplit(50)}>
            Compară
          </button>
          <button type="button" aria-pressed={split === 0} onClick={() => setSplit(0)}>
            După
          </button>
        </div>
      </Container>
    </section>
  );
}
