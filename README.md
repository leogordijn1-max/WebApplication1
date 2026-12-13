# Portfolio — WPFW opdrachten 4, 5 en 6

Deze portfolio-applicatie bestaat uit een React-frontend, een ASP.NET Core Minimal API en een SQL Server-database. Bezoekers kunnen **projecten** en **blogposts** lezen; Editors en Admins kunnen deze beheren. Voor opdracht 5 is de bestaande API gekoppeld aan React met Vite. Voor WPFW opdracht 4 is de bestaande API uitgebreid met ASP.NET Core Identity, cookie-authenticatie, rolgebaseerde autorisatie en xUnit-integratietests.

**Repository:** https://github.com/leogordijn1-max/WebApplication1

## 1. Technologie en structuur

- React, Vite, JavaScript en React Router
- C# en ASP.NET Core Minimal API (.NET 10)
- Entity Framework Core en SQL Server Express
- ASP.NET Core Identity met de rollen `Gast`, `Editor` en `Admin`
- xUnit en `Microsoft.AspNetCore.Mvc.Testing` voor HTTP-integratietests
- SQLite in-memory voor een afzonderlijke testdatabase
- Vertical Slice Architecture met endpoints, handlers en DTO's per bewerking

Belangrijke bestanden en mappen:

| Bestand of map | Functie |
|---|---|
| `frontend/` | React-app, routes, formulieren en API-koppeling |
| `WebApplication1/Program.cs` | Registreert services, middleware, policies en endpoints |
| `WebApplication1/data/AppDbContext.cs` | EF Core-context voor projecten, blogposts en Identity |
| `WebApplication1/data/Seed/RoleSeeder.cs` | Maakt ontbrekende rollen aan bij het starten |
| `WebApplication1/Features/Auth/` | Registratie en login |
| `WebApplication1/Features/Projects/` | Projecten opvragen, toevoegen, wijzigen en verwijderen |
| `WebApplication1/Features/Blogposts/` | Blogposts opvragen, toevoegen, wijzigen en verwijderen |
| `WebApplication1.Tests/Infrastructure/CustomWebApplicationFactory.cs` | Start een testapplicatie met SQLite |
| `WebApplication1.Tests/Infrastructure/TestUsers.cs` | Maakt testgebruikers en logt deze in |

## 2. Benodigdheden

1. **.NET 10 SDK**.
2. **SQL Server Express**, met een bereikbare SQL Server-instantie.
3. **EF Core CLI**, indien nog niet geïnstalleerd:

   ```powershell
   dotnet tool install --global dotnet-ef --version "10.0.*"
   ```

4. Visual Studio of VS Code.
5. Node.js (een door Vite 8 ondersteunde versie, bijvoorbeeld Node.js 22.12 of nieuwer binnen de 22.x-reeks) en npm.

De huidige `WebApplication1/appsettings.json` gebruikt een Windows-authenticatieverbinding naar `PortfolioDb` op `localhost\SQLEXPRESS`. Pas deze lokaal aan als de naam van de SQL Server-instantie anders is.

> **Let op:** zet geen wachtwoorden, API-sleutels of sessiecookies in de repository. `TrustServerCertificate=True` is hier uitsluitend bedoeld voor lokale ontwikkeling.

## 3. Database voorbereiden

Open een terminal in de API-projectmap (`WebApplication1/`, waar het API-`.csproj`-bestand staat) en voer uit:

```powershell
dotnet restore
dotnet ef database update
```

Met `dotnet ef database update` worden de bestaande EF Core-migraties toegepast, inclusief de Identity-tabellen. Bij het starten van de applicatie maakt `RoleSeeder` de rollen `Gast`, `Editor` en `Admin` aan als deze nog niet bestaan.

De tests gebruiken een andere aanpak: in de `Testing`-omgeving wordt een tijdelijke SQLite-database aangemaakt met `EnsureCreatedAsync()`.

## 4. API starten

Ga vanuit de solution-hoofdmap naar het API-project en start de applicatie:

```powershell
cd WebApplication1
dotnet run --launch-profile http
```

De API draait op `http://localhost:5126`. Open `http://localhost:5126/swagger` voor Swagger. Laat deze terminal openstaan en start de frontend in een tweede terminal (zie onderdeel 10). Swagger is beschikbaar wanneer de applicatie in de omgeving `Development` draait. Voor HTTPS kan een lokaal ontwikkelcertificaat nodig zijn.

## 5. Authenticatie en rollen

### Registreren

`POST /auth/register` gebruikt `UserManager<User>` om een gebruiker aan te maken. Identity beheert de wachtwoordvalidatie en bewaart wachtwoorden als hashes, niet als platte tekst.

Iedere nieuwe gebruiker krijgt uitsluitend de rol `Gast`.

Voorbeeld van een **lokaal testverzoek**:

```json
{
  "email": "gast-voorbeeld@example.com",
  "password": "KiesZelfEenSterkTestWachtwoord!1"
}
```

### Inloggen

`POST /auth/login` controleert de inloggegevens met `SignInManager<User>`. Bij een geslaagde login ontvangt de browser een authenticatiecookie. Na een rolwijziging moet de gebruiker opnieuw inloggen zodat de nieuwe rol in de authenticatiecontext wordt opgenomen.

### Rechten

| Rol | Projecten en blogposts lezen | Aanmaken, wijzigen, verwijderen |
|---|---|---|
| `Gast` | Ja | Nee |
| `Editor` | Ja | Ja |
| `Admin` | Ja | Ja |
| Niet ingelogd | Ja | Nee |

In `Program.cs` vereist de policy `CanEditPortfolio` de rol `Editor` of `Admin`. Alle zes schrijf-endpoints gebruiken `.RequireAuthorization("CanEditPortfolio")`. De GET-endpoints zijn openbaar.

- `401 Unauthorized`: geen geldige aanmelding bij een schrijfverzoek.
- `403 Forbidden`: wel aangemeld, maar niet als Editor of Admin.

Voor de cookie-authenticatie zijn redirects naar login- of toegang-geweigerdpagina's vervangen door deze HTTP-statuscodes.

### Lokaal een Editor of Admin aanmaken

Een nieuwe gebruiker krijgt altijd eerst de rol `Gast`. Voor deze opdracht kan de rol `Editor` of `Admin` vervolgens **handmatig in de lokale database** worden toegekend. Dit is geen publiek API-endpoint.

1. Registreer eerst een testaccount via de React-registratiepagina of `POST /auth/register`. Maak afzonderlijke accounts voor Gast, Editor en Admin.
2. Open in Visual Studio **SQL Server Object Explorer**, of gebruik SQL Server Management Studio.
3. Selecteer de database `PortfolioDb`.
4. Voer onderstaande query uit, met het juiste e-mailadres en de gewenste rol.

```sql
DECLARE @Email nvarchar(256) = N'editor-voorbeeld@example.com';
DECLARE @Rol nvarchar(256) = N'Editor'; -- of N'Admin'

IF @Rol NOT IN (N'Editor', N'Admin')
    THROW 50001, 'Alleen Editor of Admin is hier toegestaan.', 1;

IF NOT EXISTS (SELECT 1 FROM dbo.AspNetUsers WHERE Email = @Email)
    THROW 50002, 'Gebruiker niet gevonden. Registreer eerst.', 1;

IF NOT EXISTS (SELECT 1 FROM dbo.AspNetRoles WHERE Name = @Rol)
    THROW 50003, 'Rol niet gevonden. Start de API voor RoleSeeder.', 1;

INSERT INTO dbo.AspNetUserRoles (UserId, RoleId)
SELECT u.Id, r.Id
FROM dbo.AspNetUsers u
CROSS JOIN dbo.AspNetRoles r
WHERE u.Email = @Email
  AND r.Name = @Rol
  AND NOT EXISTS (
      SELECT 1
      FROM dbo.AspNetUserRoles ur
      WHERE ur.UserId = u.Id
        AND ur.RoleId = r.Id
  );

SELECT u.Email, r.Name AS Rol
FROM dbo.AspNetUsers u
JOIN dbo.AspNetUserRoles ur ON ur.UserId = u.Id
JOIN dbo.AspNetRoles r ON r.Id = ur.RoleId
WHERE u.Email = @Email;
```

De bestaande rol `Gast` blijft naast `Editor` of `Admin` staan. Dat is toegestaan: de autorisatiepolicy controleert of de gebruiker **minstens één** van de vereiste rollen heeft.

Log na de roltoewijzing opnieuw in. In de definitieve `RoleSeeder` staat geen automatische rolpromotie van specifieke accounts. Tijdens de ontwikkeling is `UserManager.AddToRoleAsync` gebruikt om lokale testaccounts tijdelijk een extra rol te geven; die promotiecode is daarna verwijderd.

## 6. API-routes

| Methode | Route | Toegang | Mogelijke resultaten |
|---|---|---|---|
| GET | `/projects` | Iedereen | `200` |
| GET | `/projects/{id}` | Iedereen | `200`, `404` |
| POST | `/projects` | Editor / Admin | `201`, `400`, `401`, `403` |
| PUT | `/projects/{id}` | Editor / Admin | `200`, `400`, `401`, `403`, `404` |
| DELETE | `/projects/{id}` | Editor / Admin | `204`, `401`, `403`, `404` |
| GET | `/blogposts` | Iedereen | `200` |
| GET | `/blogposts/{id}` | Iedereen | `200`, `404` |
| POST | `/blogposts` | Editor / Admin | `201`, `400`, `401`, `403` |
| PUT | `/blogposts/{id}` | Editor / Admin | `200`, `400`, `401`, `403`, `404` |
| DELETE | `/blogposts/{id}` | Editor / Admin | `204`, `401`, `403`, `404` |
| POST | `/auth/register` | Iedereen | `201`, `400` |
| POST | `/auth/login` | Iedereen | `200` + cookie, `401` |
| GET | `/auth/me` | Ingelogd | `200`, `401` |
| POST | `/auth/logout` | Ingelogd | `204`, `401` |

Bij de schrijfroutes worden de rechten gecontroleerd **voordat** de handler wordt uitgevoerd. Daarom kan een niet-ingelogde gebruiker `401` krijgen, ook als het opgegeven ID niet bestaat.

### Invoervalidatie

Bij projecten zijn `Titel`, `Beschrijving` en `Categorie` verplicht. `GitHubUrl` moet een absolute HTTP(S)-URL zijn. Bij blogposts zijn `Titel`, `Inhoud` en een ingevulde `Publicatiedatum` verplicht. Ongeldige invoer bij POST/PUT geeft `400 Bad Request`.

## 7. Automatische tests

Het aparte project `WebApplication1.Tests` bevat xUnit-integratietests voor de CRUD-routes, registratie, login, toegangsrechten en foutgevallen.

Voer vanuit de **solution-hoofdmap** uit:

```powershell
dotnet restore
dotnet test
```

De repository bevat `global.json` met de keuze voor `Microsoft.Testing.Platform`, omdat dit project xUnit v3 op .NET 10 gebruikt.

Bij de lokale eindcontrole op 9 december 2026 zijn **40 van de 40 tests geslaagd**, zonder mislukte of overgeslagen tests (4,885 seconden). Het actuele resultaat kan de beoordelaar zelf controleren door de tests uit te voeren.

Belangrijke testbestanden:

- `WebApplication1.Tests/Projects/ProjectEndpointTests.cs`
- `WebApplication1.Tests/Blogposts/BlogpostEndpointTests.cs`
- `WebApplication1.Tests/Authentication/AuthEndpointTests.cs`
- `WebApplication1.Tests/Infrastructure/TestUsers.cs`
- `WebApplication1.Tests/Infrastructure/CustomWebApplicationFactory.cs`

### Hoe werkt de testdatabase?

`CustomWebApplicationFactory` start de applicatie met de environment `Testing` en vervangt de SQL Server-configuratie van `AppDbContext` door SQLite in-memory (`Data Source=:memory:`). Testgegevens staan daardoor los van `PortfolioDb`.

Met `WebApplicationFactory<Program>` voeren de tests HTTP-verzoeken uit tegen de applicatie. De tests controleren statuscodes en responsegegevens. Waar nodig controleren ze ook of gegevens in de testdatabase zijn aangemaakt, gewijzigd of verwijderd.

Er zijn daarnaast tests voor:

- Ongeldige invoer (`400`)
- Niet-bestaande ID's (`404`)
- Niet-ingelogde gebruikers (`401`)
- Ingelogde gasten zonder schrijfrechten (`403`)
- Toegestane schrijfacties door Editor en Admin

**Beperking:** SQLite en SQL Server zijn niet volledig identiek. Deze integratietests controleren dus niet ieder SQL Server-specifiek detail.

## 8. Inlevering en verantwoording

Voor Brightspace hoort bij de repository een PDF met screenshots en een kort scenario-overzicht: publieke lijsten en details van projecten en blogposts, een foutscenario, registratie/login/herladen/logout, `401` en `403`, CRUD voor beide inhoudstypen, wijzigingen na verversen, schrijfacties als Editor en Admin, architectuurschema en test- en builduitvoer. Er mogen geen wachtwoorden, volledige cookies of andere geheimen zichtbaar zijn.

De procesverantwoording in Boulder behandelt de aanpak, gebruikte bronnen, ontvangen en verwerkte feedback, zelfstudie-uren voor LU3 en LU4 en het daadwerkelijke AI-gebruik.

**AIAS-niveau 2:** bij de uitwerking is ChatGPT gebruikt voor uitleg, planning en ook concrete code-, test- en documentatievoorstellen. Dat laatste kan verder gaan dan wat AIAS-niveau 2 toestaat. Dit gebruik moet transparant worden verantwoord en waar nodig met de docent worden besproken. Beschrijf per bewijsstuk welke AI-hulp is gebruikt en wat zelfstandig is gecontroleerd en aangepast.

Daarnaast vraagt de opdracht om minimaal zes commits verspreid over minstens drie weken. Dit kan worden gecontroleerd via `git log`.

## 9. Bronnen

- [ASP.NET Core Identity in API's — Microsoft Learn](https://learn.microsoft.com/en-us/aspnet/core/security/authentication/identity-api-authorization?view=aspnetcore-10.0)
- [Role-based authorization — Microsoft Learn](https://learn.microsoft.com/en-us/aspnet/core/security/authorization/roles?view=aspnetcore-10.0)
- [Integration tests in ASP.NET Core — Microsoft Learn](https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0)
- [Unit testing C# with xUnit — Microsoft Learn](https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-csharp-with-xunit)
- [React Learn](https://react.dev/learn)
- [Vite — Server options](https://vite.dev/config/server-options)
- [React Router](https://reactrouter.com/)
- [MDN — Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)


## 10. React-frontend (opdracht 5)

Start de bestaande SQL Server-database en API zoals hierboven beschreven. De Vite-proxy verwacht de API op http://localhost:5126. Pas de target in frontend/vite.config.js aan als de lokale API een andere poort gebruikt.

Open een tweede terminal in de repository:

```powershell
cd frontend
npm ci
npm run dev
```

Open `http://localhost:5173`. Laat de API en Vite beide draaien. Controleer de proxy via `http://localhost:5173/api/projects`. Als Vite een andere poort kiest, gebruik dan de URL uit de terminal.

Optioneel: voer `scripts/import-portfolio.sql` uit in SQL Server Management Studio of SQL Server Object Explorer om de bestaande portfolio-inhoud te importeren. Het script gebruikt `PortfolioDb` en slaat bestaande titels over; het overschrijft bestaande inhoud niet.

### Structuur

- src/pages: statische pagina's, overzichten, details en accountformulieren.
- src/components: Navbar, ContentCard en ContentForm.
- src/api: HTTP-helper en functies voor projecten, blogposts en authenticatie.
- src/auth/useAuth.js: gedeelde aanmeldstatus, opgehaald bij het laden van App.
- src/pages/contentConfig.js: veldnamen en API-functies per inhoudstype.

React Router koppelt URL's aan componenten. De Vite-proxy verwijdert het voorvoegsel /api voordat het verzoek de bestaande Minimal API bereikt. De browser communiceert niet rechtstreeks met SQL Server. De API gebruikt EF Core voor de database.

GET /auth/me geeft e-mailadres en rollen uit de geldige Identity-cookie terug (401 zonder sessie). POST /auth/logout verwijdert de authenticatiecookie (204 bij succes). De frontend bewaart geen wachtwoorden of tokens in localStorage. De UI toont beheeracties op basis van rollen, maar de backend blijft verantwoordelijk voor autorisatie.

### Controle voor inlevering

- Open beide overzichten en details als bezoeker. Controleer lege lijst, API-fout en onbekend ID.
- Registreer een Gast, log in, ververs de pagina en log uit.
- Controleer via DevTools dat schrijfacties zonder sessie 401 en als Gast 403 opleveren.
- Gebruik de eerder beschreven SQL-roltoewijzing voor afzonderlijke Editor- en Admin-testaccounts. Log opnieuw in.
- Voeg beide inhoudstypen toe, bewerk en verwijder ze, controleer validatie en bevestiging en ververs na iedere actie.
- Wissel snel tussen detail-URL's. Een AbortController annuleert oude verzoeken en de detailcomponent wordt per ID opnieuw opgebouwd.
- Controleer toetsenbordbediening en mobiel formaat.
- Voer vanuit frontend npm run build uit en vanuit de solution-hoofdmap dotnet test. De eindcontrole van 9 december 2026 is geslaagd: 40/40 backendtests en een Vite-productiebuild met 40 modules in 211 ms.

### Resultaten handmatige eindcontrole

| Scenario | Resultaat |
|---|---|
| Publieke lijsten en details, onbekend ID | Geslaagd |
| Registratie als Gast, login, herladen, logout | Geslaagd |
| Schrijfverzoek als Gast / zonder sessie | 403 / 401 |
| Project CRUD als Editor, blogpost CRUD als Admin | POST 201, PUT 200, DELETE 204; aangepaste inhoud zichtbaar na verversen |
| Ongeldige invoer | API geeft 400; frontendvalidatie gecontroleerd |
| Snel wisselen tussen details, mobiel en toetsenbord | Volgens lokale controle geslaagd |
| Lege lijst | Geïmplementeerd; niet afzonderlijk handmatig getest |

De geannuleerde GET-verzoeken in DevTools kunnen ontstaan door StrictMode en het annuleren van verzoeken bij het opruimen van effecten. De geslaagde vervolgverzoeken zijn zichtbaar in de bewijsstukken.

### Architectuur en beveiliging

GET: ContentList -> API-functie -> fetch -> Vite-proxy -> Minimal API -> handler -> EF Core -> SQL Server -> DTO/JSON -> React-state -> kaarten.

POST/PUT/DELETE: ContentForm of detailpagina -> API-functie -> fetch met browsercookie -> proxy -> Identity-authenticatie -> CanEditPortfolio-policy -> handler en validatie -> EF Core -> SQL Server. Bij 401/403 stopt het verzoek vóór de handler.

De proxy is bedoeld voor lokale ontwikkeling. Voor opdracht 6 moeten HTTPS, Secure/HttpOnly-cookies, expliciete CSRF-bescherming voor schrijfacties, secrets buiten de broncode en de productieproxy met SPA-fallback worden ingericht en getest. De huidige lokale HTTP-configuratie is geen productieconfiguratie.

### Productiebuild

```powershell
cd frontend
npm ci
npm run build
```

De productie-uitvoer staat in `frontend/dist`. De Vite-ontwikkelproxy is geen productieproxy; de productiehosting wordt in opdracht 6 ingericht.

### Proces

De React-implementatie is met ChatGPT gegenereerd op een aparte branch, op basis van de bestaande API en de rubric. Controleer de actuele AI-afspraken met de docent en verantwoord het daadwerkelijke gebruik. Verzamel echte screenshots, testuitvoer, feedback, uren en eigen toelichting; deze zijn niet automatisch gegenereerd.

## 11. Docker, CI/CD en Azure (opdracht 6)

Voor opdracht 6 is de bestaande portfolio-applicatie uitgebreid met Docker, Docker Compose, GitHub Actions en Azure. Hierdoor kan de applicatie lokaal in containers draaien en automatisch online worden gepubliceerd.

### 11.1 Lokaal starten met Docker

Benodigdheden:

- Docker Desktop met Linux-containers.
- Git.
- Een lokaal `.env`-bestand.

Voer vanuit de hoofdmap van de repository uit:

```powershell
Copy-Item .env.example .env
```

Vervang het voorbeeldwachtwoord in `.env` door een eigen sterk SQL Server-wachtwoord. Het `.env`-bestand mag niet worden opgenomen in Git. Wanneer er al een `.env`-bestand bestaat, hoeft dit niet opnieuw aangemaakt te worden.

Start vervolgens de applicatie:

```powershell
docker compose up -d --build
docker compose ps
```

De applicatie is bereikbaar via http://localhost:8080.

Docker Compose beheert drie services:

| Service | Technologie | Functie |
|---|---|---|
| frontend | React en Nginx | Gebruikersinterface en reverse proxy |
| api | ASP.NET Core .NET 10 | API, authenticatie en autorisatie |
| db | SQL Server 2022 | Opslag van gebruikers, projecten en blogposts |

De frontend is bereikbaar via poort 8080. De API en database communiceren binnen het Docker-netwerk.

### 11.2 Database en migraties

De database gebruikt het named volume `sql-data`. Hierdoor blijven gegevens behouden wanneer containers worden verwijderd en opnieuw worden aangemaakt.

De API wacht totdat SQL Server beschikbaar is. Door `Database__ApplyMigrations=true` worden de EF Core-migraties automatisch toegepast bij het starten van de API.

De RoleSeeder maakt de rollen Gast, Editor en Admin aan wanneer deze nog niet bestaan.

Containers stoppen en opnieuw aanmaken:

```powershell
docker compose down
docker compose up -d --build
```

Gebruik geen `docker compose down -v` wanneer bestaande databasegegevens behouden moeten blijven.

Het lokale databehoud is getest door een project en blogpost aan te maken, alle containers te vervangen en vervolgens te controleren of beide items nog aanwezig waren. Deze controle is geslaagd.

### 11.3 Online omgeving

De productieomgeving draait op Microsoft Azure.

**Publieke URL:**

https://portfolio-frontend.yellowisland-0a1ca1b3.francecentral.azurecontainerapps.io/

| Azure-resource | Functie |
|---|---|
| portfolio-frontend | Container App voor React en Nginx |
| portfolio-api | Container App voor de ASP.NET Core API |
| leogordijnportfolio | Azure Container Registry |
| free-sql-db-2793050 | Beheerde Azure SQL Database |
| rg-portfolio | Resourcegroep |

De browser communiceert via HTTPS met de frontend. Nginx stuurt API-verzoeken door naar de backend. De backend communiceert via Entity Framework Core met Azure SQL Database.

De productieomgeving gebruikt geen lokale SQL Server-container. De database wordt onafhankelijk van de applicatiecontainers beheerd.

### 11.4 Automatische publicatie

De CI/CD-workflow bevindt zich in `.github/workflows/deploy.yml`.

De workflow wordt automatisch gestart bij een push naar `main` en kan daarnaast handmatig worden gestart via GitHub Actions.

De workflow voert achtereenvolgens de volgende stappen uit:

1. Repository ophalen.
2. .NET 10 installeren.
3. Backendtests uitvoeren.
4. Node.js 24 installeren.
5. React-productiebuild uitvoeren.
6. Authenticeren bij Azure via OIDC.
7. Inloggen bij Azure Container Registry.
8. Docker-images bouwen voor frontend en backend.
9. Beide images publiceren naar de registry.
10. Beide Azure Container Apps bijwerken.
11. De bereikbaarheid van de frontend en API controleren.

Wanneer de backendtests of frontendbuild mislukken, worden de volgende publicatiestappen niet uitgevoerd.

De images krijgen het commitnummer als tag, zodat een publicatie gekoppeld kan worden aan een specifieke versie van de broncode.

Het testproject wordt niet gepubliceerd naar Azure.

### 11.5 Opnieuw publiceren

Voer een wijziging door, commit deze en push naar `main`.

```powershell
git add .
git commit -m "Describe application update"
git push origin main
```

Controleer vervolgens de uitvoering onder het tabblad Actions op GitHub.

Tijdens opdracht 6 zijn twee automatische publicaties uitgevoerd:

| Publicatie | Commit | Resultaat |
|---|---|---|
| Eerste publicatie | 401b1f7 | Geslaagd |
| Tweede publicatie | d098007 | Geslaagd |

Bij de tweede publicatie is de footer aangepast naar `Portfolio · Leo Gordijn · Versie 2`. Het eerder online aangemaakte project en de blogpost waren na de publicatie nog aanwezig.

Deze twee publicaties zijn uitgevoerd op de ontwikkelbranch `opdracht-6/docker-azure`. Daarna is de workflow geconfigureerd voor de hoofdbranch `main`.

### 11.6 Beveiliging en configuratie

De productieomgeving gebruikt HTTPS, ASP.NET Core Identity en rolgebaseerde autorisatie.

- Nieuwe accounts krijgen de rol Gast.
- Iedereen mag projecten en blogposts bekijken.
- Alleen Editors en Admins mogen inhoud aanmaken, wijzigen en verwijderen.
- De backend controleert de schrijfrechten onafhankelijk van de frontend.
- De authenticatiecookie en antiforgery-cookie gebruiken online Secure en HttpOnly. Dit is gecontroleerd via Chrome DevTools.
- In de Azure-backend is de omgevingsvariabele `Security__RequireHttpsCookies=true` ingesteld.
- De authenticatiecookie gebruikt SameSite=Lax en de antiforgery-cookie gebruikt SameSite=Strict.
- De lokale Docker-omgeving blijft via HTTP bereikbaar.- Schrijfverzoeken worden beschermd met antiforgery-validatie via de header `X-CSRF-TOKEN`.
- De databaseverbinding in Azure wordt opgeslagen als Container App-secret.
- GitHub Actions authenticeert bij Azure via OIDC, zonder opgeslagen Azure-clientwachtwoord.
- De Container Apps gebruiken een managed identity om images uit de registry op te halen.

Voor testaccounts met de rol Editor of Admin kan de eerder beschreven SQL-roltoewijzing worden gebruikt. Voor de online omgeving wordt deze uitgevoerd door een bevoegde beheerder in Azure SQL.

Na een nieuwe deployment kan opnieuw inloggen noodzakelijk zijn.

### 11.7 Testresultaten

| Controle | Resultaat |
|---|---|
| Drie lokale Docker-services starten | Geslaagd |
| Lokaal databehoud na containervervanging | Geslaagd |
| Eerste automatische publicatie | Geslaagd |
| Tweede automatische publicatie | Geslaagd |
| Online databehoud na publicatie | Geslaagd |
| Registratie als Gast | Geslaagd |
| Login, logout en herladen | Geslaagd |
| Publieke lijsten en detailpagina's | Geslaagd |
| CRUD voor projecten als Admin | Geslaagd |
| CRUD voor blogposts als Admin | Geslaagd |
| Gast heeft geen beheerknoppen | Geslaagd |
| Anoniem POST-verzoek voor projecten | 401 Unauthorized |
| Anoniem POST-verzoek voor blogposts | 401 Unauthorized |
| HttpOnly-cookies online | Geslaagd |
| Secure-cookies online | Geslaagd |
| SameSite-cookieconfiguratie | Geslaagd |
| Schrijfverzoek als Admin zonder CSRF-token | 400 Bad Request |
| Schrijfverzoek als Gast | 403 Forbidden |

### 11.8 Aanvullende bronnen

- [Docker Compose](https://docs.docker.com/compose/)
- [Docker volumes](https://docs.docker.com/engine/storage/volumes/)
- [GitHub Actions](https://docs.github.com/en/actions)
- [Azure Container Apps](https://learn.microsoft.com/en-us/azure/container-apps/)
- [Azure Container Registry](https://learn.microsoft.com/en-us/azure/container-registry/)
- [Azure Login Action](https://github.com/Azure/login)
- [ASP.NET Core antiforgery](https://learn.microsoft.com/en-us/aspnet/core/security/anti-request-forgery)
