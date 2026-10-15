# Konstnärer i Wallify

Målet är att lokala konstnärer föreslås i "Förbättra min vägg" och i butiken, och att köparen provar verket på sin egen vägg innan köpet. Du får provision på försäljningen.

**Det här finns redan:**
- Webbsida för konstnärer: `site/artists.html` (https://calle-lab.github.io/wallify/artists.html), med ansökan via mejl.
- Mall för konstnärernas verk: `Tools/catalog/artists/artists.csv`
- Inställningar för katalogverktyget: `Tools/catalog/artists/config.json`
- Automatisk färganalys av varje verk. Verktyget läser av färgerna från bilden, så appen kan matcha dem mot rummets färger.
- Appen visar butiken så snart `catalog.json` finns på webbsidan. Ingen appuppdatering behövs.

---

## 1. Värva de första 5–10 konstnärerna

Leta på Instagram efter konstnärer i Sverige med 1–20 tusen följare som säljer original eller tryck. Sök till exempel på #svenskkonst, #konstnär, #abstraktkonst och #konsttillsalu, eller lokala taggar som #göteborgskonst. Följ dem och kommentera ett verk först. Skicka sedan ett direktmeddelande:

**Svenska:**
> Hej! Jag har byggt Wallify, en app där man fotar sin vägg och ser tavlor på den i rätt storlek innan man köper. Jag vill att appen ska föreslå riktig konst från fristående konstnärer i stället för massproducerade posters, och jag tycker dina verk skulle passa perfekt.
>
> Det är gratis för dig. Du sätter priset, säljer som vanligt via din egen kanal, och jag tar en liten provision bara när en försäljning kommer via appen. Vill du vara med bland de första? Mer info: calle-lab.github.io/wallify/artists.html

**English:**
> Hi! I've built Wallify, an app that lets people photograph their wall and see art on it at true size before they buy. I want it to suggest real art from independent artists instead of mass-produced posters, and I think your work would be a great fit.
>
> It's free for you. You set the price, sell through your own channel as usual, and I take a small commission only when a sale comes through the app. Would you like to be one of the first? More: calle-lab.github.io/wallify/artists.html

**Lockbete:** gör en bild av ett av deras verk på en vägg med Wallify och skicka den med meddelandet. Det övertygar mer än text.

---

## 2. Avtal (enkelt, skicka som mejl och få ett "ja" tillbaka)

> **Samarbete Wallify × [Konstnärens namn]**
> 1. Konstnären låter Wallify visa bilder och uppgifter om valda verk i appen Wallify, på wallifys webbplats och i Wallifys marknadsföring.
> 2. Konstnären sätter priser och säljer själv, via egen webbutik, Instagram eller mejl, och ansvarar för leverans, kvitto och kundens ångerrätt.
> 3. För försäljning som kommer via Wallify betalar konstnären **15 %** av försäljningspriset exklusive frakt. Det gäller köp via Wallify-länken eller där köparen anger rabattkoden **WALLIFY**.
> 4. Konstnären rapporterar sådan försäljning senast den 5:e varje månad. Wallify fakturerar provisionen.
> 5. Samarbetet är inte exklusivt och kan avslutas av båda parter när som helst. Verken tas då bort ur appen inom 7 dagar.
> 6. Konstnären intygar att hen har rätt till verken och bilderna.

Ta 10–15 % i början. Det är långt under gallerier (30–50 %), och därför lätt att säga ja till.

**Spåra försäljningen** på något av de här sätten:
- **Länk:** använd konstnärens butikslänk med `?ref=wallify` i kolumnen `url`. De flesta webbutiker (Shopify, Squarespace, Etsy) visar varifrån köpen kommer.
- **Rabattkod:** `WALLIFY` ger köparen till exempel 5 % rabatt, och konstnären ser koden på ordern.
- **Instagram eller mejl:** köparen skriver "via Wallify" i meddelandet.

---

## 3. Lägga in verken

1. **Bilder:** konstnären skickar ett rakt foto eller en skanning av verket, utan ram och vägg, gärna 1500–2500 px. Spara bilden i `site/art/<konstnär>/<verk>.jpg`.
2. **Kalkylarket:** fyll i en rad per storlek i `Tools/catalog/artists/artists.csv`. Ta bort exempelraderna.

| Kolumn | Exempel | Obs |
|---|---|---|
| `id` | `ANNA-001-50` | Unikt per rad |
| `title` | `Morning Field` | Samma titel = samma verk i flera storlekar |
| `artist` | `Anna Berg` | |
| `size` | `50x70` | Bredd × höjd i cm |
| `price` | `2400` | |
| `currency` | `SEK` | |
| `url` | `https://annaberg.se/shop/morning-field?ref=wallify` | Dit köparen skickas |
| `image` | `art/anna-berg/morning-field.jpg` | Sökväg i `site/` |
| `styles` | `scandinavian,warm` | Ett eller flera av: minimal, scandinavian, balanced, editorial, eclectic, luxury, warm, modern, classic |
| `description` | `Akryl på duk. Original.` | |

3. **Bygg katalogen** i Terminal (från appmappen):
   ```bash
   pip3 install pillow
   python3 Tools/catalog/build_catalog.py Tools/catalog/artists/config.json -o site/catalog.json
   ```

## 4. Publicera

1. Ladda upp **`site/catalog.json`** och mappen **`site/art/`** till GitHub-repot `wallify`, så att de ligger bredvid `index.html`. Använd **Add file → Upload files**.
2. Vänta 1–2 minuter. Öppna sedan https://calle-lab.github.io/wallify/catalog.json, där ska katalogen synas.
3. Starta om Wallify på telefonen. Butiken och avsnittet "Komplettera med ny konst" visas för användare i Sverige, Norge, Danmark och Finland.

Kör samma två steg igen när du lägger till nya verk eller konstnärer.

---

## 5. Senare
- **"Visa min tavla i rum":** konstnärer laddar upp ett verk och får bilder av det i olika rum. Det är bra för att värva konstnärer, och de kan använda bilderna i sin egen marknadsföring.
- **Betalning i appen** med Stripe Connect (90/10-delning), när det finns volym.
- **Mäklare och homestylister:** stylingförslag med riktig konst till bostadsannonser.
