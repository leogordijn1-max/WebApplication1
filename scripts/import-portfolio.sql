-- Import van het oorspronkelijke portfolio. Voer uit in SQL Server.
-- Bron: https://github.com/leogordijn1-max/leogordijn1-max.io
-- Bestaande titels worden niet overschreven; geen gegevens worden verwijderd.
-- De originele publicatiedatums ontbreken: de importdatum wordt gebruikt.
-- Hotel Simulation: de bron bevat geen eigen repo-URL; de oude projectpagina
-- in GitHub is tijdelijk de verwijzing. Vervang die later door de echte repo.
USE [PortfolioDb];
GO
SET XACT_ABORT ON;
BEGIN TRANSACTION;
DECLARE @ImportDatum date = CONVERT(date, GETDATE());

IF NOT EXISTS (SELECT 1 FROM dbo.Projects WHERE Titel = N'Hotel Simulation')
    INSERT INTO dbo.Projects (Titel, Beschrijving, Categorie, GitHubUrl, Datum)
    VALUES (N'Hotel Simulation', N'Taal: Java

Over het project
Hotel Simulation is een groepsproject dat ik tijdens mijn opleiding heb gemaakt. Het doel van het project was om met Java een simulatie van een hotel te ontwikkelen. In de simulatie bewegen gasten door het hotel en maken ze gebruik van verschillende faciliteiten, zoals hotelkamers, het restaurant, de fitness en de bioscoop.

De simulatie
In de simulatie kunnen gasten inchecken, door het hotel bewegen, verschillende faciliteiten bezoeken en weer uitchecken. De simulatie kan gestart, gepauzeerd en gestopt worden. Ook kan de snelheid van de simulatie worden aangepast en kunnen verschillende scenario''s worden gestart. Daarnaast bevat de simulatie schoonmakers die taken krijgen wanneer hotelkamers schoongemaakt moeten worden.

Mijn bijdrage
Mijn belangrijkste bijdrage aan het project was het maken van de classes voor de schoonmakers. De schoonmakers kunnen schoonmaaktaken krijgen, naar de juiste kamer bewegen en de schoonmaaktaak uitvoeren. Daarnaast heb ik meegewerkt aan het UML-diagram van het project. Hiermee brachten we de verschillende classes en hun onderlinge relaties in kaart.

Wat heb ik geleerd?
Tijdens dit project heb ik meer geleerd over programmeren met Java en het werken met verschillende classes binnen één applicatie. Ook heb ik ervaring opgedaan met samenwerken aan een groter programmeerproject en met het gebruiken van UML om de structuur van een programma weer te geven.', N'School',
        N'https://github.com/leogordijn1-max/leogordijn1-max.io/blob/main/script.js', @ImportDatum);

IF NOT EXISTS (SELECT 1 FROM dbo.Blogposts WHERE Titel = N'WPFW Opdracht 1')
    INSERT INTO dbo.Blogposts (Titel, Inhoud, Publicatiedatum)
    VALUES (N'WPFW Opdracht 1', N'Voor deze opdracht heb ik het fundament van mijn persoonlijke portfoliosite gemaakt. In deze blog laat ik stap voor stap zien hoe ik van het leren van de basis van HTML en CSS naar mijn uiteindelijke website ben gegaan.

Technieken: HTML, CSS, Flexbox, CSS Grid, Responsive

01. Begin van de opdracht

Voor deze opdracht moest ik een statische en responsive portfoliosite maken. De website moest minimaal bestaan uit een Whoami-pagina, een projectenoverzicht en een blogoverzicht. Deze pagina''s moesten met een werkende navigatie met elkaar verbonden zijn.

Aan het begin van de opdracht had ik nog weinig ervaring met HTML en CSS. Daarom ben ik eerst begonnen met het leren van de basis voordat ik de website verder ging uitwerken.

02. De basis van HTML en CSS leren

Mijn eerste stap was het leren en oefenen van de basis van HTML en CSS. Dit heb ik gedaan tijdens de lessen en door video''s van Bro Code te bekijken.

Ik heb hierbij onder andere geleerd hoe een HTML-pagina is opgebouwd en hoe ik met CSS de vormgeving van een pagina kan aanpassen. Ook heb ik geleerd over onderwerpen zoals kleuren, het box model en verschillende manieren om elementen op een pagina te plaatsen.

Voor mijn kleuren ben ik HSL gaan gebruiken. Hiermee kan ik de hue, saturation en lightness van een kleur aanpassen. Ik ben vervolgens zelf gaan experimenteren met verschillende donkere kleuren en paarse accenten.

Tijdens het oefenen maakte ik eerst kleine onderdelen om te kijken hoe verschillende HTML-elementen en CSS-regels werkten. Daarna ben ik deze kennis gaan gebruiken voor mijn eigen portfolio.

03. Eerste versie van mijn website

Nadat ik de basis beter begreep, ben ik begonnen met de eerste versie van mijn website. Ik heb eerst de verschillende HTML-pagina''s aangemaakt en een navigatie toegevoegd zodat ik tussen de pagina''s kon wisselen.

In het begin gebruikte ik float om onderdelen van mijn navigatie naast elkaar te plaatsen. Dit werkte, maar ik merkte dat het lastiger werd om de elementen goed uit te lijnen.

Ook liep ik tegen problemen aan toen ik mijn blogpagina in een aparte map plaatste. Mijn CSS en links werkten toen niet meer zoals verwacht. Hierdoor heb ik geleerd hoe relatieve paden werken. Vanuit mijn blogs-map gebruik ik bijvoorbeeld ../ om één map terug te gaan.

04. Een ontwerp maken in Figma

Nadat ik eerst direct in HTML en CSS was begonnen, kreeg ik als feedback dat het handiger was om eerst beter na te denken over het ontwerp. Daarom heb ik mijn website verder uitgewerkt in Figma.

Bij het ontwerpen heb ik gekeken naar mijn gebruikersscenario''s. Een belangrijke gebruiker van mijn portfolio is bijvoorbeeld een recruiter die snel wil kunnen zien wie ik ben, wat ik kan en aan welke projecten ik heb gewerkt. Daarom wilde ik de website overzichtelijk houden en ervoor zorgen dat de belangrijkste onderdelen makkelijk te vinden zijn.

Voor inspiratie voor mijn kleurgebruik heb ik gekeken op Mooiste Websites. Hier kwam ik de website van Audience Republic tegen. Deze website gebruikt voornamelijk donkergrijs, wit en paars en wordt omschreven als modern en minimalistisch. Dit vond ik goed passen bij de uitstraling die ik voor mijn eigen portfolio wilde.

Ik heb dit ontwerp niet overgenomen, maar wel gebruikt als inspiratie. Voor mijn eigen website heb ik daarom gekozen voor een donkere achtergrond, lichte tekst en paarse accenten. Ook gebruik ik afgeronde cards om verschillende onderdelen van de website duidelijk van elkaar te scheiden.

05. Het ontwerp uitwerken

Nadat ik mijn ontwerp verder had uitgewerkt, ben ik dit gaan toepassen in HTML en CSS. Hierbij heb ik geprobeerd mijn HTML logisch op te bouwen met semantische elementen zoals nav, main, header, section en footer.

Voor de layout gebruik ik voornamelijk Flexbox en CSS Grid. Flexbox gebruik ik bijvoorbeeld bij mijn navigatie en intro, omdat ik daar elementen naast elkaar wil plaatsen en makkelijk wil kunnen uitlijnen. Voor onderdelen met meerdere cards gebruik ik CSS Grid, omdat ik daarmee de content overzichtelijk over rijen en kolommen kan verdelen.

In het begin gebruikte ik op sommige plekken float om elementen naast elkaar te zetten. Later heb ik dit vervangen door Flexbox. Via MDN heb ik meer gelezen over Flexbox en Grid en begreep ik beter wanneer ik welke techniek kon gebruiken.

Voor kleinere onderdelen, zoals mijn skill-tags, gebruik ik Flexbox met flex-wrap. Hierdoor kunnen de tags automatisch naar een volgende regel gaan wanneer er niet genoeg ruimte is.

06. De website responsive maken

Ik wilde dat mijn portfolio niet alleen op mijn eigen laptopscherm goed werkt. Een recruiter of andere bezoeker kan de website bijvoorbeeld ook op een tablet of telefoon openen. Daarom heb ik mijn website responsive gemaakt.

Hiervoor gebruik ik Flexbox, CSS Grid en media queries. Op een groot scherm kunnen bijvoorbeeld meerdere cards naast elkaar staan. Wanneer het scherm kleiner wordt, worden dit minder kolommen en op een telefoon staan de cards uiteindelijk onder elkaar.

Voor meer informatie over responsive design en media queries heb ik MDN gebruikt. Tijdens het maken heb ik de website daarnaast op verschillende schermgroottes bekeken om te controleren of de content leesbaar bleef en er geen horizontale scrollbar ontstond.

07. Testen en verbeteren

Nadat de website grotendeels af was, heb ik verschillende controles uitgevoerd om te kijken wat ik nog kon verbeteren. Hiervoor heb ik onder andere de W3C HTML Checker en Google Lighthouse gebruikt.

Met een HTML-validator heb ik mijn HTML gecontroleerd. Hierbij kwam ik er bijvoorbeeld achter dat ik na een h1 direct een h3 gebruikte. Ik heb dit aangepast naar een h2 zodat de headingstructuur logisch blijft.

Met Google Lighthouse heb ik mijn website gecontroleerd op onder andere performance, toegankelijkheid, best practices en SEO. Hierbij heb ik onder andere gekeken naar het kleurcontrast en het gebruik van alt-teksten bij afbeeldingen.

Voor de toegankelijkheid van mijn kleurgebruik heb ik ook naar de WCAG-richtlijnen van W3C gekeken. Mijn website gebruikt lichte tekst op een donkere achtergrond. Ik heb gecontroleerd of er voldoende contrast tussen de tekst en achtergrond zit.

08. Request/response-cyclus

Wanneer een gebruiker mijn website opent, moet de browser eerst weten met welke server verbinding moet worden gemaakt. Hiervoor wordt via DNS de domeinnaam gekoppeld aan het bijbehorende IP-adres.

Met het IP-adres weet de browser waar de server bereikbaar is. Vervolgens kan er een verbinding worden gemaakt. Bij TCP wordt ervoor gezorgd dat de gegevens betrouwbaar tussen de browser en server worden verstuurd.

Browser → DNS → IP-adres → Server

Browser → HTTP Request → Webserver

Browser ← HTTP Response ← Webserver

De browser stuurt daarna een HTTP-request naar de webserver om de HTML-pagina op te vragen. De server stuurt deze terug met een HTTP-response.

Nadat de browser de HTML heeft ontvangen, ziet deze welke andere bestanden nodig zijn. Voor bijvoorbeeld style.css en afbeeldingen worden aparte requests verstuurd. Wanneer alle bestanden zijn ontvangen, kan de browser de pagina weergeven.

09. Feedback en verwerking

Tijdens deze opdracht heb ik meerdere keren feedback gekregen. Een van de eerste feedbackpunten was dat ik te snel direct in HTML en CSS was begonnen. Het advies was om eerst beter na te denken over het ontwerp. Daarom heb ik mijn ontwerp daarna verder uitgewerkt in Figma.

Ook kreeg ik feedback op mijn ontwerpkeuzes. Ik beschreef eerst voornamelijk wat ik had gemaakt, maar nog niet duidelijk welk probleem ik met een ontwerpkeuze wilde oplossen. Daarom ben ik mijn ontwerpkeuzes gaan beschrijven vanuit een probleem en een oplossing. Ook heb ik bronnen gekoppeld aan de keuzes die ik heb gemaakt.

Mijn eerste uitleg van de request/response-cyclus ging voornamelijk over HTTP. Ik kreeg als feedback dat ik hierbij ook onderdelen zoals DNS, IP en TCP moest meenemen. Daarom heb ik mijn uitleg uitgebreid zodat duidelijker wordt wat er gebeurt voordat een pagina in de browser verschijnt.

Daarnaast kreeg ik feedback dat ik mijn testresultaten beter moest aantonen. Daarom heb ik mijn website gecontroleerd met Lighthouse en de W3C HTML Checker en heb ik gekeken naar de verbeterpunten die daaruit kwamen.

10. Wat heb ik geleerd?

Aan het begin van deze opdracht had ik nog weinig ervaring met HTML en CSS. Tijdens het maken van mijn portfolio heb ik vooral geleerd door eerst de basis te leren en deze daarna zelf toe te passen en uit te proberen.

Ik begrijp nu beter wanneer ik verschillende technieken kan gebruiken. Flexbox is handig wanneer ik elementen in één richting wil plaatsen en uitlijnen. CSS Grid gebruik ik wanneer ik een duidelijk raster met rijen en kolommen wil maken. Ook weet ik nu beter wanneer flex-wrap handig is.

Daarnaast heb ik meer geleerd over responsive design, media queries, HSL-kleuren, relatieve paden en semantische HTML. Door mijn website te testen heb ik ook gezien waarom een goede headingstructuur, alt-teksten en voldoende kleurcontrast belangrijk zijn.

Een belangrijk punt dat ik meeneem naar een volgende opdracht is dat ik eerder over het ontwerp wil nadenken. In het begin begon ik vrij snel met programmeren. Door later eerst mijn ontwerp in Figma uit te werken, had ik een duidelijker beeld van waar ik met mijn HTML en CSS naartoe wilde werken.

11. Zelfstudie en AI-hulp

Voor deze opdracht heb ik in totaal ongeveer 10,5 uur aan zelfstudie besteed. Hiervan heb ik ongeveer 3 uur besteed aan het leren en oefenen van HTML en CSS, 4 uur aan het bouwen en vormgeven van mijn website, 1,5 uur aan het responsive maken en testen en 2 uur aan mijn blog en onderbouwing.

Tijdens de opdracht heb ik ook ChatGPT gebruikt. Ik heb dit voornamelijk gebruikt voor uitleg wanneer ik niet begreep hoe bepaalde HTML- of CSS-code werkte, voor het oplossen van problemen in mijn code en voor feedback op onderdelen die ik had gemaakt.

De uitleg heb ik gebruikt om mijn eigen code verder aan te passen. Hierbij heb ik geprobeerd te begrijpen waarom een oplossing werkt, zodat ik de gebruikte technieken en mijn keuzes zelf kan uitleggen.

12. Bronnen

Tijdens deze opdracht heb ik verschillende bronnen en hulpmiddelen gebruikt om HTML en CSS te leren en mijn website verder te ontwikkelen.

• Bro Code: gebruikt voor het leren van de basis van HTML en CSS. Via deze video''s heb ik onder andere meer geleerd over HTML-elementen, CSS en HSL-kleuren.

• Mooiste Websites – Audience Republic: gebruikt als inspiratie voor de uitstraling en het kleurgebruik van mijn website.

• MDN Web Docs: gebruikt om meer te leren over Flexbox, CSS Grid, media queries en responsive design.

• Google Lighthouse: gebruikt om mijn website te testen op performance, toegankelijkheid, best practices en SEO.

• W3C HTML Checker: gebruikt om te controleren of mijn HTML correct was opgebouwd en om fouten in mijn HTML te vinden.

• ChatGPT: gebruikt voor uitleg over HTML en CSS, hulp bij problemen in mijn code en feedback op onderdelen van mijn website.', @ImportDatum);

IF NOT EXISTS (SELECT 1 FROM dbo.Blogposts WHERE Titel = N'WPFW Opdracht 2')
    INSERT INTO dbo.Blogposts (Titel, Inhoud, Publicatiedatum)
    VALUES (N'WPFW Opdracht 2', N'Voor deze opdracht heb ik mijn bestaande portfolio interactief gemaakt met JavaScript. In deze blog laat ik stap voor stap zien welke interactieve onderdelen ik heb toegevoegd en wat ik daarbij heb geleerd.

Technieken: JavaScript, DOM, Events, Form validation, Fetch API

01. Begin van de opdracht

In de vorige opdracht had ik de basis van mijn portfolio gemaakt met HTML en CSS. De website was responsive en de verschillende pagina''s waren met elkaar verbonden, maar er zat nog weinig interactie in de website.

Voor deze opdracht moest ik mijn bestaande website interactiever maken met JavaScript. Hierbij moest ik onder andere interacties toevoegen die de DOM aanpassen, een formulier valideren, content vanuit gestructureerde data weergeven en gegevens ophalen van een externe API.

Ik heb ervoor gekozen om deze onderdelen toe te voegen aan mijn bestaande portfolio in plaats van losse voorbeelden te maken. Hierdoor zijn de JavaScript-onderdelen ook echt onderdeel geworden van de website.

02. JavaScript toevoegen aan mijn portfolio

Voor de interactieve onderdelen heb ik een script.js-bestand gebruikt. Dit bestand koppel ik aan de pagina''s waarop JavaScript nodig is.

Tijdens deze opdracht heb ik geleerd hoe JavaScript kan samenwerken met mijn HTML. Met bijvoorbeeld querySelector en querySelectorAll kan ik HTML-elementen vanuit JavaScript selecteren.

Vervolgens kan ik met addEventListener reageren op acties van een gebruiker, zoals het klikken op een knop of het versturen van een formulier.

Ik heb mijn JavaScript zoveel mogelijk verdeeld over functies met een eigen taak. Hierdoor staat niet alle code door elkaar en kan ik functies makkelijker opnieuw gebruiken of aanpassen.

03. Projecten vanuit JavaScript weergeven

Een van de eisen van de opdracht was om content vanuit gestructureerde data weer te geven. Hiervoor heb ik mijn projecten in een JavaScript-array gezet.

Ieder project is een object met eigenschappen zoals de titel, categorie, programmeertaal, beschrijving, mijn bijdrage en wat ik van het project heb geleerd.

Met de functie renderProjects() loop ik door deze projecten heen. Voor ieder project wordt met JavaScript een nieuw article-element gemaakt. De informatie uit het object wordt daarna in dit element geplaatst.

Hierdoor hoef ik de volledige HTML van ieder project niet handmatig op mijn projectenpagina te schrijven. Wanneer ik later een project wil toevoegen, kan ik een nieuw object aan de array toevoegen.

04. Projecten filteren

Nadat mijn projecten vanuit JavaScript werden weergegeven, heb ik een filter toegevoegd. Boven de projecten staan knoppen voor Alle, School en Persoonlijk.

Met addEventListener controleer ik op welke knop de gebruiker klikt. De waarde van data-filter wordt vervolgens gebruikt om te bepalen welke projecten zichtbaar moeten worden.

In de functie filterProjects() gebruik ik filter() om alleen projecten met de gekozen categorie over te houden. Daarna gebruik ik opnieuw renderProjects() om de juiste projecten op de pagina te tonen.

Op dit moment heb ik alleen een echt schoolproject in mijn portfolio. Om te controleren of het filter voor persoonlijke projecten ook werkte, heb ik tijdens het testen tijdelijk een persoonlijk testproject toegevoegd. Nadat ik had gecontroleerd dat het filter werkte, heb ik dit testproject weer verwijderd.

05. Mijn blog interactief maken

Ook op mijn blogoverzicht wilde ik JavaScript gebruiken. Bij iedere blog staat daarom een knop waarmee een bezoeker extra informatie kan openen en weer sluiten.

De extra informatie staat standaard verborgen met het hidden-attribuut. Wanneer de gebruiker op "Meer informatie" klikt, zoekt JavaScript eerst de juiste blog met closest().

Daarna wordt de extra informatie zichtbaar gemaakt en verandert de tekst van de knop naar "Minder informatie". Wanneer opnieuw op de knop wordt geklikt, wordt de informatie weer verborgen.

Hiervoor heb ik een aparte functie toggleBlog() gemaakt. Dezelfde functie kan daardoor voor meerdere blogs op het blogoverzicht worden gebruikt.

06. Contactformulier valideren

Voor mijn contactpagina heb ik een formulier gemaakt met de velden naam, e-mail en bericht. Met JavaScript controleer ik de invoer voordat het formulier als correct wordt beschouwd.

Hiervoor heb ik aparte functies gemaakt: validateName(), validateEmail() en validateMessage(). Iedere functie heeft één taak en controleert één invoerveld.

Een naam mag niet leeg zijn, het e-mailadres moet een geldig e-mailadres zijn en het bericht moet minimaal tien tekens bevatten. Wanneer een veld niet geldig is, wordt onder dat veld een foutmelding weergegeven.

Bij het versturen gebruik ik event.preventDefault(). Hierdoor wordt het formulier niet direct verstuurd en kan JavaScript eerst alle invoer controleren.

Wanneer alle drie de velden geldig zijn, verschijnt een bevestiging dat het bericht correct is ingevuld en worden de velden geleegd.

07. Toegankelijke feedback

Bij het contactformulier wilde ik niet alleen foutmeldingen laten zien, maar deze ook op een toegankelijke manier aan de invoervelden koppelen.

Hiervoor gebruik ik aria-describedby. Hiermee is bijvoorbeeld het naamveld gekoppeld aan de foutmelding die bij dat veld hoort.

Voor de algemene bevestiging van het formulier gebruik ik aria-live="polite". Hierdoor kan een screenreader een verandering in deze tekst doorgeven zonder dat de gebruiker zelf naar het bericht hoeft te navigeren.

Ik gebruik daarnaast novalidate op het formulier. Hierdoor gebruikt de browser niet zijn eigen standaard foutmeldingen, maar kan ik mijn eigen JavaScript-validatie en foutmeldingen laten zien.

08. Gegevens ophalen met een API

Een ander onderdeel van de opdracht was het ophalen van actuele of externe gegevens met een publieke API. Hiervoor heb ik de Wikipedia API gebruikt op mijn Whoami-pagina.

Op deze pagina vertel ik over SV Nootdorp, ADO Den Haag en Liverpool. Naast mijn eigen verhaal haal ik voor deze clubs aanvullende informatie op van Wikipedia.

In mijn HTML geef ik met een data-wikipedia-attribuut aan welke Wikipedia-pagina moet worden opgehaald. JavaScript leest deze waarde en gebruikt fetch() om de gegevens op te vragen.

Omdat het ophalen van gegevens tijd kan kosten, gebruik ik een async-functie en await. Uit het JSON-resultaat gebruik ik onder andere data.extract om een stukje tekst over de club dynamisch op de pagina te zetten.

Tijdens het laden staat er eerst een laadmelding op de pagina. Het ophalen van externe gegevens kan ook mislukken. Daarom staat de fetch() in een try/catch. Wanneer er een fout ontstaat, krijgt de bezoeker een foutmelding in plaats van een lege plek op de website.

09. Testen en verbeteren

Tijdens het toevoegen van JavaScript heb ik de verschillende onderdelen steeds afzonderlijk getest. Zo heb ik gecontroleerd of de projectfilters de juiste projecten tonen, of de bloginformatie geopend en gesloten kan worden en of het contactformulier ongeldige invoer tegenhoudt.

Bij het contactformulier heb ik bijvoorbeeld getest wat er gebeurt wanneer velden leeg zijn, wanneer een ongeldig e-mailadres wordt ingevuld en wanneer het bericht te kort is. Daarna heb ik ook gecontroleerd of bij geldige invoer de succesmelding verschijnt.

Bij de Wikipedia API heb ik gecontroleerd of de informatie voor alle drie de clubs wordt geladen en of er tijdens het laden een melding zichtbaar is.

Omdat hetzelfde script.js-bestand op meerdere pagina''s wordt gebruikt, moest ik er ook rekening mee houden dat bepaalde HTML-elementen niet op iedere pagina bestaan. Bij het contactformulier controleer ik daarom eerst met if (form) of het formulier op de huidige pagina aanwezig is voordat ik een eventlistener toevoeg.

Hiermee voorkom ik dat JavaScript op andere pagina''s probeert te werken met een element dat daar niet bestaat en daardoor een fout in de console veroorzaakt.

10. Feedback en verwerking

Nadat ik de interactieve onderdelen had toegevoegd, heb ik alle HTML-pagina''s opnieuw gecontroleerd met de W3C HTML Checker. Hierbij kwamen nog enkele fouten en waarschuwingen naar voren. Zo gebruikte ik bij een afbeelding een backslash in het bestandspad en gebruikte ik een section zonder bijbehorende heading. Ik heb het bestandspad aangepast en de section vervangen door een div, omdat deze alleen voor de layout werd gebruikt. Na deze aanpassingen heb ik alle pagina''s opnieuw gecontroleerd. Alle pagina''s worden nu zonder fouten of waarschuwingen goedgekeurd door de W3C HTML Checker.

De ontvangen feedback voor deze opdracht en hoe ik deze heb verwerkt, voeg ik hier toe nadat ik de feedback heb ontvangen.

11. Wat heb ik geleerd?

Tijdens deze opdracht heb ik geleerd hoe ik JavaScript kan gebruiken om een statische website interactief te maken. Ik begrijp nu beter hoe JavaScript elementen uit de DOM kan selecteren en aanpassen.

Ook heb ik geleerd hoe eventlisteners werken en hoe ik functies kan gebruiken om mijn code op te delen. Bij mijn projecten heb ik daarnaast gewerkt met arrays, objecten, forEach() en filter().

Door het contactformulier heb ik meer geleerd over formuliervalidatie en toegankelijkheid. Ik heb gezien dat het niet alleen belangrijk is om ongeldige invoer tegen te houden, maar ook om duidelijk aan de gebruiker te vertellen wat er fout is.

Het werken met de Wikipedia API was voor mij een nieuwe stap. Hierdoor heb ik geleerd hoe ik met fetch() gegevens van buiten mijn eigen website kan ophalen en hoe ik met async, await en try/catch om kan gaan met het laden en mogelijke fouten.

Ik heb ook geleerd dat JavaScript-code niet alleen moet werken, maar dat het belangrijk is om de code overzichtelijk te houden. Door functies een duidelijke eigen taak te geven kan ik de code makkelijker begrijpen, testen en later aanpassen.

12. Zelfstudie en AI-hulp

Voor deze opdracht heb ik in totaal ongeveer ... uur aan zelfstudie besteed. Deze tijd heb ik onder andere gebruikt voor het leren en toepassen van JavaScript, het maken van de interacties, het contactformulier, de API en het testen van mijn website.

Tijdens deze opdracht heb ik ChatGPT gebruikt voor uitleg over JavaScript en voor hulp wanneer onderdelen van mijn code niet werkten zoals verwacht. Ook heb ik ChatGPT gebruikt om mee te kijken naar mijn code en om oplossingen beter te begrijpen.

Bij de gegeven oplossingen heb ik geprobeerd te begrijpen wat de verschillende functies en JavaScript-methodes doen. Ik heb de code daarna toegepast en getest in mijn eigen website, zodat ik de werking ervan zelf kan uitleggen.

13. Bronnen

Tijdens deze opdracht heb ik documentatie en hulpmiddelen gebruikt om meer te leren over JavaScript en de technieken die ik in mijn portfolio heb toegepast.

• MDN Web Docs: gebruikt voor documentatie over JavaScript, DOM-manipulatie, events en verschillende JavaScript-methodes.

• MDN Web Docs: gebruikt voor meer informatie over fetch() en het ophalen en verwerken van externe gegevens.

• Wikipedia API: gebruikt om externe informatie over SV Nootdorp, ADO Den Haag en Liverpool op mijn Whoami-pagina weer te geven.

• ChatGPT: gebruikt voor uitleg over JavaScript, hulp bij problemen in mijn code en feedback op de interactieve onderdelen van mijn portfolio.', @ImportDatum);

COMMIT TRANSACTION;

SELECT Id, Titel, Categorie, Datum FROM dbo.Projects ORDER BY Id;
SELECT Id, Titel, Publicatiedatum FROM dbo.Blogposts ORDER BY Id;
-- Bekijk deze resultaten en verwijder eventuele testrecords via de website.
