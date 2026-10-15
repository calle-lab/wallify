# Betalningar i Wallify

Appen använder StoreKit 2. Det finns tre produkter, och priserna hämtas alltid från Apple:

| Produkt | Produkt-id | Typ | Förslag på pris |
|---|---|---|---|
| Pro månadsvis | `com.carljohansson.wallify.pro.monthly` | Automatiskt förnyad prenumeration | 4,99 € / 59 kr |
| Pro årsvis | `com.carljohansson.wallify.pro.yearly` | Automatiskt förnyad prenumeration, 1 veckas gratis provperiod | 29,99 € / 349 kr |
| Pro livstid | `com.carljohansson.wallify.pro.lifetime` | Engångsköp (non-consumable) | 59,99 € / 699 kr |

## 1. Testa nu (gratis, inga riktiga pengar)
Testköp fungerar direkt när du kör appen från Xcode, i simulatorn eller på din iPhone.

1. Kör appen med ▶︎.
2. Öppna betalväggen, till exempel via **Inställningar → Uppgradera till Wallify Pro** eller genom att trycka på en låst stil.
3. Välj ett abonnemang och tryck **Starta gratis provperiod** eller **Prenumerera**. Ett testköpfönster visas. Inga pengar dras.
4. Pro låses upp direkt: alla stilar, AR, video-export och så vidare.

Användbart i Xcode, via menyn **Debug → StoreKit → Manage Transactions…**:
- Se alla testköp, återbetala dem eller radera dem för att börja om som gratisanvändare.
- Öppna `Wallify.storekit` i Xcode. Under **Editor**-menyn kan du välja en snabbare förnyelsetakt, där en månad går på några sekunder. Då kan du testa förnyelse och uppsägning.

Utan köp: **Inställningar → Utvecklare → Simulera Pro** (finns bara i debug-byggen).

## 2. Riktiga betalningar (kräver Apples utvecklarprogram)
Riktiga köp går bara via App Store. De kan inte "slås på" i koden.

1. **Gå med i Apple Developer Program**: developer.apple.com/programs, 99 USD per år.
2. **App Store Connect → Business**: signera avtalet *Paid Apps* och fyll i bank- och skatteuppgifter. Utan det laddas inga produkter.
3. **Skapa appen**: App Store Connect → Appar → + → bundle-id `com.carljohansson.wallify`.
4. **Skapa produkterna** med exakt samma id som i tabellen ovan:
   - *Prenumerationer* → ny prenumerationsgrupp "Wallify Pro" → lägg till månad och år.
     - Årsvis: lägg till ett *introduktionserbjudande* av typen gratis provperiod, 1 vecka.
   - *Köp i appen* → Non-Consumable → livstid.
   - Varje produkt behöver visningsnamn och beskrivning (svenska och engelska), pris och en granskningsskärmdump av betalväggen.
5. **Testa med sandlåda**: App Store Connect → Användare och åtkomst → *Sandbox* → skapa ett testkonto. Logga in med det på iPhonen under **Inställningar → App Store → Sandlådekonto**. Kör appen från Xcode *utan* StoreKit-filen: Edit Scheme → Run → Options → StoreKit Configuration: **None**.
6. **TestFlight** → låt vänner testa → skicka in för granskning. Produkterna skickas in tillsammans med första versionen.

## Vad koden redan hanterar
- Hämtar produkter och visar priset i användarens valuta (`Product.displayPrice`).
- Visar "Starta gratis provperiod" bara när användaren faktiskt har rätt till en provperiod.
- Köp, avbrutet köp, väntande köp (till exempel köp som kräver förälders godkännande).
- Lyssnar på transaktioner som sker utanför appen, som förnyelser, återbetalningar och köp på en annan enhet.
- **Återställ köp**, och **Hantera prenumeration** i Inställningar.
- Tydliga villkor under köpknappen, länkar till användarvillkor och integritetspolicy, och "Fortsätt gratis".

## Att göra före lansering
- [ ] Publicera en integritetspolicy och lägg in länken i `AppConfig.privacyURL`.
- [ ] Välj slutgiltiga priser i App Store Connect.
- [ ] Bestäm namnet (se `NAME_RESEARCH.md`). Produkt-id går inte att ändra efter att de har skapats.
