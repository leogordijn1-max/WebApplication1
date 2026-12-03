export default function Home() {
  return (
    <main className="container">
      <section className="home">
        <div className="home-text">
          <p className="home-label">HBO-ICT student</p>

          <h1>Hoi, ik ben <span>Leo Gordijn</span></h1>

          <h2>Webdeveloper in opleiding</h2>

          <p className="home-description">
            Welkom op mijn portfolio. Hier laat ik zien wie ik ben, welke
            projecten ik tijdens mijn opleiding heb gemaakt en wat ik leer op
            het gebied van webdevelopment.
          </p>

          <div className="home-buttons">
            <a className="button-primary" href="/projects">
              Bekijk mijn projecten
            </a>

            <a className="button-secondary" href="/whoami"> Meer over mij </a>
          </div>
        </div>

        <div>
          <img src="/afbeeldingen/ikke.jpg" alt="Profielfoto van Leo Gordijn" />
        </div>
      </section>

      <section className="tech-bar" aria-label="Technieken die ik gebruik">
        <div className="tech-track">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>GitHub</span>
          <span>Figma</span>
          <span>Java</span>

          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>GitHub</span>
          <span>Figma</span>
          <span>Java</span>

          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>GitHub</span>
          <span>Figma</span>
          <span>Java</span>

          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>GitHub</span>
          <span>Figma</span>
          <span>Java</span>
        </div>
      </section>

      <div className="home-info">
        <article className="card">
          <h2>Over mij</h2>
          <p>
            Leer meer over mij, mijn opleiding, interesses en de technieken waar
            ik mee bezig ben.
          </p>
          <a href="/whoami">Bekijk Whoami →</a>
        </article>

        <article className="card">
          <h2>Projecten</h2>
          <p>
            Bekijk projecten die ik tijdens mijn opleiding heb gemaakt en wat
            mijn bijdrage hieraan is geweest.
          </p>
          <a href="/projects"> Bekijk projecten → </a>
        </article>

        <article className="card">
          <h2>Blog</h2>
          <p>
            Lees over mijn opdrachten, leerproces en de keuzes die ik tijdens
            het ontwikkelen gemaakt heb.
          </p>
          <a href="/blogposts">Bekijk mijn blog →</a>
        </article>
      </div>
    </main>
  )
}
