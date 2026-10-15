# Namnutredning: "Wallify" (arbetsnamn)

**Slutsats: använd inte "Wallify" som lanseringsnamn utan vidare utredning.** Namnet är redan hårt belastat i App Store och Google Play. Ingen av apparna är en tavelväggsapp, men flera ligger i närliggande kategorier (bakgrundsbilder och widgets). Det ger både förväxlingsrisk och sämre sökbarhet.

## Sökning (september 2026)

App Store, iOS (alla bakgrundsbilds- eller tema-appar):
- Wallify Lock Screen Wallpapers (Niels van Straaten)
- Wallify: Live Wallpapers & HD
- Wallify: 4K Live Wallpapers
- Wallify: Photo, Emoji & More
- Wallify: AI Wallpapers Hub
- Wallify: 4K Wallpapers HD
- Wallify – Themes & Widgets
- Wallify App

Google Play: minst fem appar till heter "Wallify" (HD/4K-bakgrunder).

Direkta konkurrenter inom tavelväggar: *Room Planner – GalleryWall*, *WallPlan: Gallery Wall Planner*, *WALLARY: Test Pictures with AR*, *GalleryPlanner* (webb) och *GalleryWall* (gallerywall.app).

Källor: App Store- och Google Play-sökresultat via webbsökning, 2026-09-22.

## Det här är INTE gjort (måste göras före lansering)
- [ ] Varumärkessökning hos **PRV** (Sverige), **EUIPO** (EU) och **WIPO Global Brand Database**, klass 9 (programvara) och 42 (SaaS).
- [ ] USPTO om USA är aktuellt.
- [ ] Domän: .com, .se, .app.
- [ ] Reservera appnamnet i App Store Connect (namnet måste vara unikt).
- [ ] Sociala medier (@-namn på Instagram och TikTok).
- [ ] Juridisk bedömning av förväxlingsrisk.

## Namnförslag att utreda (osäkra, inte kontrollerade)
Namn som bär den skandinaviska premiumkänslan och beskriver *arrangemang*, inte bakgrundsbilder:
- **Salong**: syftar på salongshängning, klassiskt galleri-uttryck. Fungerar på svenska och engelska.
- **Hängd**: kort och svenskt ("hung").
- **Tavelvägg / Tavla**: tydligt för svenska användare men generiskt, alltså svårt att registrera.
- **Arrangé**
- **Hangwell**
- **Framewise**

Tekniskt byte: ändra `AppConfig.brandName`, `CFBundleDisplayName` i `project.yml`, bundle-id och strängarna som nämner "Wallify" i `Tools/localization/strings.py`. Kör sedan `python3 Tools/localization/build.py`.
