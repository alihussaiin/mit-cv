import { useState } from "react";
import { projekter } from "./cvData";

// Alle teknologier fra projekterne, uden gentagelser
const teknologier = [...new Set(projekter.flatMap((p) => p.teknologier))];

function Projekter() {
  const [valgt, setValgt] = useState(null);

  const antal = projekter.filter((p) => p.teknologier.includes(valgt)).length;

  return (
    <section aria-labelledby="projekter">
      <h2 id="projekter">Projekter</h2>
      <p className="filter-hjaelp" aria-live="polite">
        {valgt
          ? `${valgt} er brugt i ${antal} ${antal === 1 ? "projekt" : "projekter"}.`
          : "Vælg en teknologi og se, hvor jeg har brugt den."}
      </p>

      <div className="filter" role="group" aria-label="Vælg teknologi">
        {teknologier.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={valgt === t}
            onClick={() => setValgt(valgt === t ? null : t)}
          >
            {t}
          </button>
        ))}
      </div>

      <ul className="projekter">
        {projekter.map((p) => {
          const nedtonet = valgt && !p.teknologier.includes(valgt);
          return (
            <li key={p.navn} className={nedtonet ? "projekt nedtonet" : "projekt"}>
              <h3>{p.navn}</h3>
              <div>
                <p>{p.tekst}</p>
                <p className="teknologier">
                  {p.teknologier.map((t, i) => (
                    <span key={t}>
                      {t === valgt ? <mark>{t}</mark> : t}
                      {i < p.teknologier.length - 1 && ", "}
                    </span>
                  ))}
                </p>
              </div>
              <p className="studie">{p.studie}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default Projekter;
