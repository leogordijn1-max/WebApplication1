import { Link } from 'react-router-dom'
export default function WhoAmI() {
  return (
    <main>
      <div className="container">
        <header className="page-header">
          <h1>Leo Gordijn</h1>
          <p>Webdeveloper in opleiding</p>
        </header>

        <section className="about card">
          <h2>Over mij</h2>

          <p>
            Ik ben Leo Gordijn, 20 jaar oud en student HBO-ICT aan De Haagse
            Hogeschool. Binnen mijn opleiding ben ik bezig met webdevelopment en
            leer ik onder andere werken met HTML, CSS, JavaScript, C# en
            databases.
          </p>

          <p>
            Wat ik leuk vind aan programmeren is dat je vanuit een idee stap
            voor stap iets werkends kunt maken. Ik ben nog volop bezig met het
            leren van verschillende technieken en probeer tijdens opdrachten
            steeds beter te begrijpen waarom bepaalde oplossingen worden
            gebruikt in plaats van alleen code werkend te krijgen.
          </p>
        </section>

        <section className="skills card">
          <h2>Wat ik leer</h2>

          <p>
            Tijdens mijn opleiding werk ik met verschillende programmeertalen en
            technieken.
          </p>

          <div className="skill-list">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>C#</span>
            <span>Databases</span>
            <span>Git & GitHub</span>
          </div>
        </section>

        <section className="card">
          <h2>Werk</h2>

          <p>
            Naast mijn opleiding werk ik bij Hilgersom Horeca. Ik ben begonnen
            bij Puurr aan de Vliet en werk inmiddels op verschillende locaties,
            waaronder Puurr aan de Vliet, Puurr aan de Binck, Puurr aan de
            Dobbe, Puurr aan de Rijn en Restaurant Leeuwenbergh.
          </p>

          <p>
            Doordat ik op verschillende locaties werk, werk ik ook met
            verschillende collega's en in verschillende omgevingen. Hierdoor heb
            ik geleerd om mij snel aan te passen en goed samen te werken binnen
            verschillende teams.
          </p>

          <a href="https://www.hilgersomhoreca.nl/" target="_blank" rel="noreferrer">
            Bekijk Hilgersom Horeca
          </a>
        </section>

        <section className="card">
          <h2>Voetbal</h2>

          <p>
            Voetbal is een groot onderdeel van mijn vrije tijd. Ik speel zelf
            bij SV Nootdorp en daarnaast ben ik supporter van ADO Den Haag en
            Liverpool.
          </p>

          <div className="club">
            <div>
              <h3>SV Nootdorp</h3>
              <p>
                Ik voetbal al bij SV Nootdorp sinds de mini's. Ik ben hier dus
                eigenlijk opgegroeid met voetbal en speel er tot op de dag van
                vandaag nog steeds. Ik heb het hier altijd naar mijn zin gehad
                en ben voorlopig ook zeker niet van plan om te stoppen.
              </p>
            </div>

            <img src="/afbeeldingen/nootdorp.png" alt="Logo van SV Nootdorp" />
          </div>

          <div className="club">
            <div>
              <h3>ADO Den Haag</h3>
              <p>
                Ik woon al mijn hele leven op loopafstand van het stadion van
                ADO Den Haag. Mijn vader is ook altijd al supporter geweest. Hij
                woont zijn hele leven al in Den Haag en is zelf opgegroeid
                dichtbij het Zuiderpark. Door hem en doordat de club zo dichtbij
                is, ben ik zelf ook met ADO opgegroeid en supporter geworden.
              </p>
            </div>

            <img
              src="/afbeeldingen/ADO_Den_Haag_logo.webp"
              alt="Logo van ADO Den Haag" />
          </div>

          <div className="club">
            <div>
              <h3>Liverpool</h3>
              <p>
                Liverpool ben ik later gaan volgen. Omdat ik zelf verdediger
                ben, keek ik altijd erg op naar Virgil van Dijk. Daardoor ben ik
                steeds meer wedstrijden van Liverpool gaan kijken en ben ik
                uiteindelijk ook van de club zelf gaan houden. Inmiddels ben ik
                groot fan van het team.
              </p>
            </div>

            <img
              src="/afbeeldingen/Liverpool_logo.png"
              alt="Logo van Liverpool F.C." />
          </div>
        </section>

        <section className="card contact">
          <h2>Contact</h2>

          <p>
            Wil je contact met mij opnemen? Bekijk dan mijn contactpagina. Hier
            vind je mijn e-mailadres.
          </p>

          <Link className="button-primary" to="/contact"> Naar contact </Link>
        </section>
      </div>
    </main>
  )
}
