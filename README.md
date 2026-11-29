# NewToYouBoutique

*TRIED ONCE – WILL BE LOVED AGAIN FOREVER*

## Inhoudsopgave

1. [Inleiding](#1-inleiding)
2. [Screenshots](#2-screenshots)
3. [Benodigdheden](#3-benodigdheden)
4. [De applicatie draaien](#4-de-applicatie-draaien)
5. [Routing](#5-routing)
6. [Overige commando's](#6-overige-commandos)
7. [Testgebruikers](#7-testgebruikers)

## 1. Inleiding

NewToYouBoutique is een online fashionplatform dat zich richt op het verminderen van retourzendingen binnen de fashionindustrie. Op het platform worden fashionitems aangeboden waarvan wordt verwacht dat deze retour komen bij aangesloten webshops.

In plaats van dat een fashionitem eerst wordt teruggestuurd naar het magazijn van een webshop, is het uitgangspunt van NewToYouBoutique dat het item rechtstreeks naar een nieuwe klant wordt verzonden. Hiermee kunnen onnodige transportbewegingen, logistieke kosten en verspilling worden verminderd.

Klanten kunnen zich vooraf inschrijven op fashionitems waarin zij geïnteresseerd zijn. Wanneer een item beschikbaar komt, is het de bedoeling dat de inschrijving wordt omgezet naar een bestelling.

De applicatie is ontwikkeld als eindopdracht voor de frontendleerlijn van de opleiding Full Stack Development aan NOVI Hogeschool.

Binnen deze eindopdracht ligt de focus op de volgende vier kernfunctionaliteiten:

1. **Registreren en inloggen:** bezoekers kunnen een account aanmaken en inloggen om toegang te krijgen tot hun persoonlijke klantomgeving.
2. **Bekijken en filteren van fashionitems:** bezoekers kunnen door het assortiment navigeren en producten filteren op onder andere merk, kleur en maat.
3. **Inschrijven op fashionitems:** klanten kunnen één of meerdere producten toevoegen aan hun winkelwagen en zich hierop inschrijven.
4. **Beheren van inschrijvingen en bekijken van bestellingen:** klanten kunnen binnen hun persoonlijke klantomgeving hun inschrijvingen beheren en hun bestellingen bekijken.

Daarnaast kunnen klanten hun persoonlijke gegevens en adressen beheren en gebruikmaken van de berichtenfunctionaliteit.

Binnen de huidige versie van de applicatie ligt de focus volledig op de klantomgeving. Het partnerportaal is visueel opgezet, maar bevat nog geen werkende functionaliteiten en valt buiten de scope van deze eindopdracht.

## 2. Screenshots

### 2.1 Homepage

![Homepage NewToYouBoutique](./screenshots/homepage.png)

De homepage vormt het startpunt van de applicatie. Op deze pagina wordt het concept van NewToYouBoutique uitgelegd en kunnen bezoekers navigeren naar het assortiment of een account aanmaken.

### 2.2 Navigatiemenu

![Navigatiemenu NewToYouBoutique](./screenshots/navigatiemenu.png)

Via het navigatiemenu kunnen bezoekers navigeren tussen de verschillende doelgroepen, productgroepen en productcategorieën.

### 2.3 Productoverzicht

![Productoverzicht NewToYouBoutique](./screenshots/productpagina.png)

Op de productpagina worden producten dynamisch opgehaald uit de NOVI API. Bezoekers kunnen het assortiment filteren op merk, kleur en maat en de details van een product bekijken.

### 2.4 Winkelwagen

![Winkelwagen NewToYouBoutique](./screenshots/winkelwagen.png)

In de winkelwagen worden de geselecteerde producten, originele prijzen, kortingen en totaalprijzen weergegeven. Vanuit de winkelwagen kan de klant het inschrijfproces voortzetten.

### 2.5 Inloggen

![Inlogpagina NewToYouBoutique](./screenshots/login.png)

Via de inlogpagina kunnen bestaande klanten inloggen en toegang krijgen tot hun persoonlijke klantomgeving. Nieuwe klanten kunnen vanuit deze pagina navigeren naar de registratiepagina.

### 2.6 Klantomgeving

![Klantomgeving NewToYouBoutique](./screenshots/klantomgeving.png)

Binnen de klantomgeving krijgt de klant een persoonlijk overzicht van actieve inschrijvingen en bestellingen. Daarnaast kan de klant persoonlijke gegevens en adressen beheren en gebruikmaken van de berichtenfunctionaliteit.

## 3. Benodigdheden

Om de applicatie lokaal te kunnen installeren en draaien, zijn de volgende onderdelen nodig:

- Node.js (versie 20.19+ binnen de 20.x-reeks of een ondersteunde nieuwere versie zoals 22.12+).
- npm.
- Git.
- Een moderne webbrowser, bijvoorbeeld Google Chrome.
- Een ontwikkelomgeving, bijvoorbeeld WebStorm of Visual Studio Code.
- Een internetverbinding voor het ophalen en versturen van gegevens via de NOVI API.

### 3.1 Gebruikte technieken en libraries

| Techniek | Toepassing |
|---|---|
| HTML | Structuur van de applicatie |
| CSS | Vormgeving en responsive layouts |
| JavaScript | Logica en functionaliteiten |
| React | Opbouwen van de gebruikersinterface met componenten |
| Vite | Ontwikkelserver en productiebuild |
| React Router DOM | Navigatie tussen verschillende pagina's |
| React Context | Centraal beheren van gebruikersgegevens en de winkelwagen |
| Axios | Versturen van API-verzoeken |
| React Hook Form | Beheren en valideren van formulieren |
| JWT Decode | Uitlezen van JWT-tokens |
| Lucide React | Iconen binnen de applicatie |
| NOVI Dynamic API | Opslaan en ophalen van gegevens |
| ESLint | Controleren van de broncode |
| Git en GitHub | Versiebeheer van de broncode |

## 4. De applicatie draaien

### Stap 1 – Repository clonen

Open de terminal en voer het onderstaande commando uit om de repository lokaal te downloaden.

```bash
git clone https://github.com/CarlosLambertsnovi/NewtoYouBoutique.com.git
```

### Stap 2 – Project openen

Navigeer via de terminal naar de hoofdmap van het project.

```bash
cd NewtoYouBoutique.com
```

Open deze map vervolgens in een ontwikkelomgeving naar keuze.

Tijdens de ontwikkeling van deze applicatie is gebruikgemaakt van WebStorm.

### Stap 3 – Dependencies installeren

Voer het onderstaande commando uit om alle benodigde dependencies te installeren.

```bash
npm install
```

De benodigde dependencies zijn vastgelegd in het bestand `package.json`. Tijdens de installatie wordt de map `node_modules` automatisch aangemaakt.

### Stap 4 – API-configuratie

De applicatie maakt gebruik van de NOVI Dynamic API voor het ophalen, aanmaken, wijzigen en verwijderen van gegevens.

Het project-ID van de NOVI API is opgenomen in de API-verzoeken binnen de volgende map:

```text
src/connections/
```

Het project-ID wordt bij de meeste API-verzoeken meegestuurd in de header onder de naam `novi-education-project-id`.

Om de applicatie met het bestaande NOVI-project te gebruiken, hoeft geen nieuw project-ID te worden aangemaakt.

Het bijbehorende configuratiebestand van de NOVI API bevindt zich in de hoofdmap van het project:

```text
ConfiguratiebestandNovi.json
```

Dit configuratiebestand bevat de databasestructuur, gebruikersaccounts en voorbeeldgegevens die bij de applicatie horen.

De NOVI API bevat de volgende collecties:

| Collectie | Omschrijving |
|---|---|
| `products` | Productgegevens |
| `customers` | Klantgegevens |
| `addresses` | Verzend- en factuuradressen |
| `giftCards` | Cadeaubonnen |
| `partners` | Gegevens van aangesloten partners |
| `subscriptions` | Inschrijvingen van klanten |
| `subscriptionItems` | Producten binnen een inschrijving |
| `orders` | Bestellingen |
| `orderItems` | Producten binnen een bestelling |
| `conversations` | Gesprekken |
| `messages` | Berichten binnen gesprekken |

Voor het uitvoeren van API-verzoeken waarvoor authenticatie vereist is, wordt gebruikgemaakt van een JWT-token. Dit token wordt automatisch verkregen wanneer een gebruiker succesvol inlogt.

Het token en de gebruikersgegevens worden beheerd binnen de UserContext en opgeslagen in de localStorage van de browser.

### Stap 5 – Applicatie starten

Start de ontwikkelserver met het onderstaande commando.

```bash
npm run dev
```

Na het uitvoeren van dit commando wordt in de terminal een lokale URL weergegeven. Standaard is dit:

```text
http://localhost:5173
```

Wanneer deze poort al in gebruik is, zal Vite automatisch een andere beschikbare poort gebruiken.

Open de weergegeven URL in de browser. De applicatie kan nu worden bekeken en getest.

## 5. Routing

Binnen de applicatie wordt gebruikgemaakt van React Router DOM om te navigeren tussen de verschillende pagina's en onderdelen van de klantomgeving.

De routes zijn centraal vastgelegd in het volgende bestand:

```text
src/App.jsx
```

### 5.1 Algemene routes

| Route | Pagina |
|---|---|
| `/` | Doorverwijzing naar de homepage |
| `/home` | Homepage |
| `/login` | Inlogpagina |
| `/register` | Registratiepagina |
| `/products` | Productoverzicht |
| `/products/:gender/:group/:category` | Dynamische productpagina |
| `/winkelwagen` | Winkelwagen |
| `/afrekenen` | Afronden van een inschrijving |
| `/besteloverzicht` | Bevestiging van een inschrijving |

### 5.2 Routes binnen de klantomgeving

| Route | Pagina |
|---|---|
| `/account` | Persoonlijk accountoverzicht |
| `/account/registrations` | Inschrijvingen |
| `/account/orders` | Bestellingen |
| `/account/messages` | Berichten |
| `/account/returns` | Retouren |
| `/account/personal-details` | Persoonlijke gegevens |
| `/account/addresses` | Adressen |
| `/account/gift-cards` | Cadeaubonnen |
| `/account/newsletters` | Nieuwsbrieven |

Bovenstaande tabel bevat alle beschikbare routes binnen de klantomgeving. Niet alle onderdelen zijn binnen de huidige versie volledig functioneel.

### 5.3 Dynamische routing

Voor het weergeven van de verschillende productcategorieën wordt gebruikgemaakt van dynamische routing.

De dynamische route is als volgt opgebouwd:

```text
/products/:gender/:group/:category
```

Hierbij worden drie parameters gebruikt:

- `gender`: de doelgroep, bijvoorbeeld heren, dames of kids.
- `group`: de productgroep, bijvoorbeeld kleding of schoenen.
- `category`: de productcategorie, bijvoorbeeld jeans, jurken of sneakers.

Voorbeelden van dynamische routes zijn:

```text
/products/heren/kleding/jeans
/products/dames/kleding/jurken
/products/heren/schoenen/sneakers
```

Door gebruik te maken van dynamische routing hoeft er niet voor iedere productcategorie een afzonderlijke pagina ontwikkeld te worden.

Dezelfde productpagina wordt hergebruikt, waarbij de inhoud wordt bepaald aan de hand van de parameters in de URL.

### 5.4 Nested routing

Binnen de klantomgeving wordt gebruikgemaakt van nested routing. Hierdoor blijft de algemene indeling van de klantomgeving behouden wanneer de klant tussen de verschillende onderdelen van het account navigeert.

De bijbehorende componenten worden weergegeven binnen de `Outlet` van het klantportaal.

Hierdoor hoeft de algemene structuur van de klantomgeving niet voor iedere afzonderlijke pagina opnieuw opgebouwd te worden.

### 5.5 Authenticatie en toegang

Voor het afronden van een inschrijving moet de gebruiker ingelogd zijn als klant.

Wanneer een bezoeker niet ingelogd is en het inschrijfproces probeert af te ronden, wordt de bezoeker doorgestuurd naar de inlogpagina.

Binnen de applicatie wordt gebruikgemaakt van React Context om de authenticatiestatus en gebruikersgegevens centraal beschikbaar te stellen.

### 5.6 Onbekende routes

Wanneer een bezoeker een URL invoert die niet bestaat binnen de applicatie, wordt de bezoeker automatisch teruggestuurd naar de homepage.

Ook wanneer de bezoeker de applicatie opent zonder een specifieke route, wordt deze doorgestuurd naar `/home`.

## 6. Overige commando's

### 6.1 Productiebuild maken

```bash
npm run build
```

Met dit commando wordt een productieversie van de applicatie aangemaakt. De bestanden van deze productieversie worden opgeslagen in de map `dist`.

### 6.2 Productiebuild bekijken

```bash
npm run preview
```

Met dit commando kan de aangemaakte productieversie lokaal worden bekeken. Hiervoor moet eerst het commando `npm run build` worden uitgevoerd.

### 6.3 Code controleren

```bash
npm run lint
```

Met dit commando wordt de broncode gecontroleerd door ESLint. Hiermee kunnen onder andere ongebruikte variabelen en afwijkingen van de ingestelde coderegels worden opgespoord.

### 6.4 Ontwikkelserver stoppen

De ontwikkelserver kan worden gestopt door in de terminal de volgende toetsencombinatie te gebruiken:

```text
Ctrl + C
```

## 7. Testgebruikers

Om de functionaliteiten binnen de klantomgeving te kunnen testen, kan gebruik worden gemaakt van het onderstaande testaccount.

### 7.1 Klantaccount

| Gegeven | Waarde |
|---|---|
| Rol | Customer |
| E-mailadres | customer@newtoyou.nl |
| Wachtwoord | Customer123! |

De inlogpagina is bereikbaar via:

```text
http://localhost:5173/login
```

### 7.2 Te testen functionaliteiten

Met dit testaccount kunnen onder andere de volgende functionaliteiten worden getest:

- Inloggen en uitloggen.
- Bekijken en filteren van producten.
- Bekijken van productdetails.
- Toevoegen en verwijderen van producten in de winkelwagen.
- Aanmaken van een inschrijving.
- Bekijken en beheren van inschrijvingen.
- Bekijken van bestellingen.
- Wijzigen van persoonlijke gegevens.
- Toevoegen, wijzigen en verwijderen van adressen.
- Gebruikmaken van de berichtenfunctionaliteit.

### 7.3 Registratie testen

Om het registratieproces te testen, kan een nieuw klantaccount worden aangemaakt via de registratiepagina.

```text
http://localhost:5173/register
```

Na het aanmaken van een account kan de gebruiker inloggen en gebruikmaken van de beschikbare functionaliteiten binnen de klantomgeving.