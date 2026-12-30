import "./App.css";
import portraet from "./portraet.jpg";
import Projekter from "./Projekter";
import {
  person,
  profil,
  kompetencer,
  erfaring,
  uddannelse,
  sprog,
} from "./cvData";

function App() {
  return (
    <>
      <header className="top">
        <div className="top-indhold">
          <div>
            <h1>{person.navn}</h1>
            <p className="titel">{person.titel}</p>
            <p className="soeger">{person.soeger}</p>
            <ul className="links">
              <li>
                <a href={`mailto:${person.email}`}>{person.email}</a>
              </li>
            </ul>
          </div>
          <img
            src={portraet}
            alt="Portræt af Ali Raza Hussain"
            width="531"
            height="668"
          />
        </div>
      </header>

      <main>
        <section aria-labelledby="profil">
          <h2 id="profil">Profil</h2>
          <p className="profil">{profil}</p>
        </section>

        <Projekter />

        <section aria-labelledby="kompetencer">
          <h2 id="kompetencer">It-kompetencer</h2>
          <dl className="raekker">
            {kompetencer.map((k) => (
              <div key={k.gruppe}>
                <dt>{k.gruppe}</dt>
                <dd>{k.indhold}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="erfaring">
          <h2 id="erfaring">Erhvervserfaring</h2>
          {erfaring.map((job) => (
            <article key={job.sted} className="post">
              <p className="periode">{job.periode}</p>
              <div>
                <h3>{job.titel}</h3>
                <p>{job.sted}</p>
                <ul>
                  {job.punkter.map((punkt) => (
                    <li key={punkt}>{punkt}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section aria-labelledby="uddannelse">
          <h2 id="uddannelse">Uddannelse</h2>
          {uddannelse.map((u) => (
            <article key={u.titel} className="post">
              <p className="periode">{u.periode}</p>
              <div>
                <h3>{u.titel}</h3>
                <p>{u.sted}</p>
              </div>
            </article>
          ))}
        </section>

        <section aria-labelledby="sprog">
          <h2 id="sprog">Sprog</h2>
          <dl className="raekker">
            {sprog.map((s) => (
              <div key={s.navn}>
                <dt>{s.navn}</dt>
                <dd>{s.niveau}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
    </>
  );
}

export default App;
