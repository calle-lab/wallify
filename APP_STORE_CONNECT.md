# App Store Connect: allt som ska fyllas i

Här står exakt vad du fyller i under **Appar → Wallify**. Texterna är färdiga att klistra in, och teckengränserna är kontrollerade.

> **Ordning:** 1) Publicera webbsidan och fyll i adresserna. 2) Bygg och ladda upp **build 2**, eftersom build 1 har gamla länkar. 3) Fyll i allt nedan. 4) Skicka in appen för granskning.

---

## 1–2. Webbsidan: integritetspolicy, villkor och support

Sidorna ligger i mappen `site/`. De fungerar på mobil, har ljust och mörkt läge och är skrivna på både engelska och svenska.

### A. Fyll i dina uppgifter (en gång, på datorn)
```bash
cd ~/Downloads/wallify
sh Tools/site/configure.sh DITT-GITHUB-NAMN din-supportadress@gmail.com APPLE-ID
```
- **DITT-GITHUB-NAMN**: användarnamnet på GitHub. Skapa ett konto på github.com om du inte har något.
- **Supportadress**: adressen syns publikt. Skapa gärna en separat adress, till exempel `wallify.app@gmail.com`.
- **APPLE-ID**: siffrorna under **Appinformation → Apple ID** i App Store Connect, till exempel `6741234567`.

Skriptet fyller i uppgifterna både på webbsidan och i appen (`AppConfig.swift`).

### B. Publicera på GitHub Pages (gratis)
1. Gå till github.com och klicka på **New repository**. Döp det till **`wallify`** och välj **Public**.
   - Bara webbsidan ska ligga där, inte appens kod.
2. Klicka på **uploading an existing file**.
3. Dra in **innehållet** i mappen `site/` (alla filer, inte själva mappen) och klicka på **Commit changes**.
   - Filen `.nojekyll` är dold i Finder. Visa dolda filer med **Cmd+Shift+.** och ta med den.
4. Gå till **Settings → Pages**. Välj **Deploy from a branch**, sedan branch **main** och mappen **/(root)**, och klicka på **Save**.
5. Efter 1–2 minuter ligger sidan på `https://DITT-GITHUB-NAMN.github.io/wallify/`.

Samma adress används som länk i Instagram-bion.

### C. Bygg om appen (build 2)
1. Kör `xcodegen generate` i appmappen och öppna projektet.
2. Gå till **Wallify → General** och sätt **Build** till **2**.
3. Välj **Any iOS Device**, sedan **Product → Archive**, **Distribute App** och **Upload**.

I build 2:
- Länkarna i paywallen och i Inställningar går till dina sidor.
- Inställningar har en ny rad, **Hjälp & support**.
- Butiken är dold tills katalogen är publicerad, eftersom Apple avvisar appar med "Kommer snart". I utvecklingsversionen syns demobutiken som förut.

---

## 3. Skärmbilder

Appen är bara för iPhone, så det räcker med **6,9-tumsbilder** (1320 × 2868). Apple skalar ner dem till mindre skärmar.

**Ta skärmdumparna** på din egen iPhone med sidoknappen och volym upp. Riktiga bilder på din vägg och dina tavlor ser bäst ut. Använd Pro-versionen från sandlådan, så att vattenstämpeln inte syns.

| # | Skärm i appen | Rubrik (SV) | Rubrik (EN) |
|---|---|---|---|
| 1 | Förhandsvisningen på väggen (den valda layouten) | Din vägg. Perfekt arrangerad. | Your wall. Perfectly arranged. |
| 2 | Layoutförslagen (bläddra så att två syns) | Fem layouter på sekunder. | Five layouts in seconds. |
| 3 | Väggen med fönster, tv eller soffa markerade | Tar hänsyn till fönster, tv och soffa. | Works around windows, TVs and sofas. |
| 4 | Redigeraren, mitt i en flytt, så att hjälplinjerna syns | Flytta, skala, finjustera. | Move, resize, perfect. |
| 5 | "Förbättra min vägg" med förslag | Förslag som gör väggen bättre. | Ideas that make your wall better. |
| 6 | Inköpslistan | Vet exakt vad du ska köpa. | Know exactly what to buy. |
| 7 | Dela, med före/efter | Dela före och efter. | Share the before and after. |

**Rama in bilderna:**
1. Öppna `Tools/screenshots/index.html` i Safari eller Chrome.
2. Dra skärmdumparna till rutorna, välj språk och klicka på **Ladda ner alla**.
3. Gör likadant för det andra språket.

Du får färdiga bilder i 1320 × 2868 med rubrik. Alla iPhone-skärmdumpar fungerar som underlag, och verktyget skalar dem.

**Ladda upp:**
1. Gå till **App Store → iOS-app 1.0 → iPhone 6,9"** och dra in de engelska bilderna.
2. Byt språk uppe till höger till **svenska** och dra in de svenska.

---

## 4. Texter

### Engelska (primärspråk)
| Fält | Text |
|---|---|
| **Namn** (30) | `Wallify: Gallery Wall Designer` |
| **Underrubrik** (30) | `Plan & preview your art wall` |
| **Kampanjtext** (170) | `Photograph your wall, add your art and see beautiful layouts on your actual wall – before you drill a single hole.` |
| **Nyckelord** (100) | `picture,frame,layout,poster,hanging,decor,interior,photo,print,arrange,home,room,ar,salon,canvas` |
| **Support-URL** | `https://DITT-GITHUB-NAMN.github.io/wallify/support.html` |
| **Marknadsförings-URL** | `https://DITT-GITHUB-NAMN.github.io/wallify/` |
| **Copyright** | `2026 Carl Johansson` |

**Beskrivning:**
```
Plan a gallery wall you'll love – on your actual wall, before you drill a single hole.

Take a photo of your wall, add the art you own (or plan to buy) and Wallify designs beautiful arrangements that fit your wall, your furniture and your style. See the result in perspective on your own photo, fine-tune it, and get an exact hanging guide.

PHOTOGRAPH YOUR WALL
• Guided capture with a level and perspective correction
• Enter the size, and Wallify works in real centimetres

LAYOUTS THAT FIT
• Several layout concepts in seconds: grid, salon, symmetric, editorial and more
• Works around windows, doors, TVs, shelves and sofas
• Follows gallery-wall guidelines for eye level, spacing and balance

EDIT WITH EASE
• Drag, pinch and rotate
• Smart snapping and equal-spacing guides
• Try different frames, colours and mats

IMPROVE MY WALL
• Suggestions that make your layout calmer, more balanced or better sized for the wall

SEE IT FOR REAL
• Realistic preview on your photo
• True-scale AR preview (Pro)

KNOW WHAT TO BUY
• Shopping list with frames, hooks and measurements
• Hanging guide with distances from the floor and edges

SHARE
• Export images and before/after videos for friends or Instagram

PRIVATE BY DESIGN
No account. No ads. No tracking. Your photos and designs stay on your iPhone.

WALLIFY PRO
Unlimited walls, all styles, AR preview, unlimited suggestions, high-resolution export without watermark, and video export. Available as a monthly or yearly subscription, or as a one-time lifetime purchase.

Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current period. Payment is charged to your Apple ID. Manage or cancel in Settings → [your name] → Subscriptions.

Terms of Use: https://DITT-GITHUB-NAMN.github.io/wallify/terms.html
Privacy Policy: https://DITT-GITHUB-NAMN.github.io/wallify/privacy.html
```

### Svenska (lägg till språket via **+** uppe till höger på versionssidan)
| Fält | Text |
|---|---|
| **Namn** (30) | `Wallify – Planera tavelvägg` |
| **Underrubrik** (30) | `Se tavlorna på din egen vägg` |
| **Kampanjtext** | `Fotografera väggen, lägg till dina tavlor och se snygga layouter på din egen vägg – innan du borrar ett enda hål.` |
| **Nyckelord** (100) | `tavlor,ramar,poster,inredning,hänga,upphängning,bildvägg,konst,layout,hem,rum,ar,dekor,fotoram,print` |
| **Support-URL** | `https://DITT-GITHUB-NAMN.github.io/wallify/support.html#sv` |
| **Marknadsförings-URL** | `https://DITT-GITHUB-NAMN.github.io/wallify/#sv` |

**Beskrivning:**
```
Planera en tavelvägg du älskar – på din egen vägg, innan du borrar ett enda hål.

Fotografera väggen, lägg till tavlorna du har (eller vill köpa) och Wallify skapar snygga arrangemang som passar din vägg, dina möbler och din stil. Se resultatet i perspektiv på ditt eget foto, finjustera och få en exakt upphängningsguide.

FOTOGRAFERA VÄGGEN
• Guidad fotografering med vattenpass och perspektivkorrigering
• Fyll i måtten, så räknar Wallify i riktiga centimeter

LAYOUTER SOM PASSAR
• Flera layoutförslag på sekunder: rutnät, salong, symmetri, editorial med mera
• Tar hänsyn till fönster, dörrar, tv, hyllor och soffor
• Följer tumregler för ögonhöjd, avstånd och balans

ENKELT ATT REDIGERA
• Dra, nyp och rotera
• Smart fästning och hjälplinjer för jämna avstånd
• Prova olika ramar, färger och passepartouter

FÖRBÄTTRA MIN VÄGG
• Förslag som gör layouten lugnare, mer balanserad eller bättre anpassad till väggen

SE DET PÅ RIKTIGT
• Realistisk förhandsvisning på ditt foto
• AR-förhandsvisning i verklig storlek (Pro)

VET VAD DU SKA KÖPA
• Inköpslista med ramar, krokar och mått
• Upphängningsguide med avstånd från golv och kanter

DELA
• Exportera bilder och före/efter-videor till vänner eller Instagram

INTEGRITET FRÅN START
Inget konto. Ingen reklam. Ingen spårning. Dina bilder och designer stannar i din iPhone.

WALLIFY PRO
Obegränsat antal väggar, alla stilar, AR-förhandsvisning, obegränsade förslag, export i hög upplösning utan vattenstämpel och videoexport. Finns som månads- eller årsprenumeration, eller som engångsköp för alltid.

Prenumerationen förnyas automatiskt om du inte säger upp den senast 24 timmar före periodens slut. Betalningen dras från ditt Apple-ID. Hantera eller säg upp i Inställningar → [ditt namn] → Prenumerationer.

Användarvillkor: https://DITT-GITHUB-NAMN.github.io/wallify/terms.html#sv
Integritetspolicy: https://DITT-GITHUB-NAMN.github.io/wallify/privacy.html#sv
```

Byt `DITT-GITHUB-NAMN` mot ditt användarnamn i små bokstäver.

---

## 5. Appintegritet (App Privacy)

Gå till **Appintegritet → Kom igång**:
1. *Samlar du eller dina tredjepartspartners in data från den här appen?* Svara **Nej, vi samlar inte in data från den här appen**.
2. Klicka på **Spara** och sedan **Publicera**.
3. Fyll i **Integritetspolicy-URL**: `https://DITT-GITHUB-NAMN.github.io/wallify/privacy.html`

Etiketten blir **"Inga data insamlade"**, och det stämmer:
- Appen har inga analysverktyg och ingen server som tar emot data.
- Bilderna stannar i telefonen.
- Köpen hanteras av Apple.

Om vi senare lägger till statistik (till exempel TelemetryDeck) måste etiketten ändras *innan* den versionen skickas in.

---

## 6. Åldersgräns, kategori och övrigt

### Åldersgräns (Appinformation → Åldersgräns → Redigera)
Svara **Nej/Ingen** på allt:
- våld, sex, svordomar, droger, skräck, medicin och spel om pengar,
- **Obegränsad webbåtkomst: Nej.** Länkar öppnas i Safari, inte i appen.
- **Användargenererat innehåll eller chatt: Nej.**
- **Reklam: Nej.**
- **Tävlingar: Nej.**
- **Föräldrakontroller / åldersverifiering: Nej.**

Resultatet blir **4+**.

### Kategori (Appinformation)
- **Primär:** Livsstil
- **Sekundär:** Grafik och design

### Innehållsrättigheter (Appinformation)
Svara **Nej, den innehåller, visar eller har åtkomst till inget innehåll från tredje part.** Butiken är avstängd i version 1.0. När butiken lanseras ändras svaret till *Ja*, eftersom butikernas produktbilder då används under affiliateavtalen.

### Pris och tillgänglighet
- **Pris:** Gratis
- **Tillgänglighet:** alla länder (appen är på engelska och svenska)

### Köp i appen: viktigt!
1. Scrolla ner på versionssidan till **Köp i appen och prenumerationer** och klicka på **Välj**.
2. Kryssa i **Pro Monthly, Pro Yearly och Lifetime**. Första gången *måste* de skickas in tillsammans med appen.
3. Varje produkt behöver en **skärmdump för granskning**. Använd paywallen, 1320 × 2868 räcker.
4. Varje produkt behöver också en **lokalisering** (visningsnamn och beskrivning) på engelska och svenska. Status ska vara **Redo att skickas**.

### Bygge
Välj **build 2** under **Bygge**.

### Information för granskning (App Review Information)
- **Inloggning krävs:** Nej. Avmarkera "Sign-in required".
- **Kontaktuppgifter:** ditt namn, telefonnummer och mejl.
- **Anteckningar** (klistra in):
```
Wallify needs no account. To try it: tap "Create wall", photograph any wall (or pick a photo), enter the wall size, add artwork photos or blank frames, and choose a layout.

Free tier: 1 wall, basic styles, 1 suggestion, watermarked export. Wallify Pro (monthly, yearly, lifetime) unlocks the rest, including the AR preview, which needs a physical wall and an ARKit-capable device.

All processing happens on device. The app collects no data. Links in the paywall: Terms of Use and Privacy Policy.
```

### Versionsutgivning
Välj **Släpp den här versionen manuellt**. Då bestämmer du lanseringsdagen själv, till exempel samtidigt som Instagram-lanseringen.

---

## Checklista innan du klickar "Lägg till för granskning"
- [ ] Webbsidan är publicerad och alla tre länkarna fungerar.
- [ ] Build 2 är uppladdad och vald.
- [ ] Skärmbilderna är uppladdade på engelska och svenska.
- [ ] Texterna är ifyllda på engelska och svenska.
- [ ] Appintegriteten är publicerad och integritetspolicyns URL är ifylld.
- [ ] Åldersgräns, kategori, innehållsrättigheter och pris är ifyllda.
- [ ] Alla tre köpen är valda och har status **Redo att skickas**.
- [ ] Informationen för granskning är ifylld.

Granskningen tar oftast 1–2 dygn. Blir appen avvisad kommer ett meddelande i App Store Connect. Skicka det till mig så åtgärdar vi det.
