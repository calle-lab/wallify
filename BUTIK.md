# Butiken: posters via affiliate

## Så fungerar det för användaren
1. **Butik** öppnas från hemskärmen ("Upptäck konst"), från editorn (KONST → *Hitta konst i butiker*) eller när man lägger till konst i en ny vägg.
2. Appen visar butiker för användarens land (iPhonens region):
   - **Sverige:** svenska butiker.
   - **Tyskland:** till exempel Amazon.de.
   - **Övriga länder:** en internationell butik, till exempel Amazon.com.
3. **Rekommenderat för den här väggen** rangordnar produkterna efter stil, lämplig storlek (ett stort ankare eller ett mindre komplement), färger som passar det som redan hänger och orienteringsbalans.
4. **Prova på min vägg** lägger postern på väggen i rätt storlek, så att man ser helheten innan man köper.
5. **Lägg i varukorgen.** Varukorgen grupperar per butik:
   - **Amazon:** en knapp lägger *alla* produkter i Amazon-varukorgen på en gång, med din spårningstagg.
   - **Övriga butiker:** varje produkt öppnas via sin spårade länk.
6. Köpet görs i butikens kassa. Du får provision enligt butikens affiliatevillkor.

Inköpslistan visar också "Konst från butiker" med en knapp som lägger all provad konst i varukorgen.

## Vad du behöver göra
### 1. Gå med i affiliateprogram
- **Norden:** affiliatenätverk som **Adtraction** och **Awin**. Sök efter poster- och tavelbutiker och ansök till deras program. Beskriv appen och bifoga skärmdumpar.
- **Internationellt:** **Amazon Associates**, ett konto per marknadsplats (amazon.se, .de, .co.uk, .com …).
  - Amazons priser får inte visas om de är äldre än 24 timmar. Appen visar därför "Se pris i butiken" för Amazon-produkter, och verktyget sparar inga Amazon-priser.
  - För automatisk hämtning av bilder och priser krävs Amazons **Product Advertising API**. Det kräver i sin tur att kontot har gjort godkända försäljningar. Börja med en handplockad lista (se exemplet).
- Läs varje programs villkor. Vissa kräver till exempel godkännande för användning i appar, eller särskilda regler för bilder.

### 2. Skapa katalogen
När du har fått tillgång laddar du ner butikernas **produktflöden** (CSV) från nätverket. Fyll sedan i en konfigurationsfil, se `Tools/catalog/example/config.json`:
- butikens namn och länder,
- vilka kolumner som innehåller titel, bild, länk, pris och storlek.

Kör:
```bash
python3 Tools/catalog/build_catalog.py min-config.json -o catalog.json
```
Verktyget grupperar storlekar till produkter (50×70, 30×40 …), hoppar över sådant som inte är tavlor och sätter stil-taggar utifrån kategorier och nyckelord.

### 3. Publicera katalogen
Lägg `catalog.json` på en webbadress, till exempel GitHub Pages (gratis) eller din egen server. Skriv in adressen i `WallifyApp/App/AppConfig.swift`:
```swift
static let catalogURL: URL? = URL(string: "https://din-sajt.se/wallify/catalog.json")
```
Kör verktyget **dagligen** så att priser och lager stämmer. Det kan automatiseras med ett schemalagt GitHub Actions-jobb.

Tills en katalog är publicerad visar debug-byggen en **demokatalog** med genererad konst ("Demo Poster (SE)" och "Demo Amazon") så att hela flödet kan provas. Release-byggen döljer butiken helt (`AppConfig.isShopEnabled`) tills `catalogURL` är satt, eftersom App Review avvisar "kommer snart"-sektioner.

## App Store
- Att länka till fysiska varor och tjäna provision är tillåtet och kräver inte köp i appen.
- Appen visar tydligt att köpet sker hos butiken och att Wallify kan få provision (`shop.disclosure`).
- Katalogen hämtas utan användardata. Inga foton skickas.
