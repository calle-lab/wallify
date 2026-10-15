# App Store positioning

> Final copy, character-checked, and every App Store Connect answer: see `APP_STORE_CONNECT.md`.

> The name is a working name. See `NAME_RESEARCH.md` before reserving anything.

## Listing

| | English | Svenska |
|---|---|---|
| Title (30) | Wallify: Gallery Wall Designer | Wallify: Tavelvägg & Design |
| Subtitle (30) | Design & Preview Your Wall | Planera & se din tavelvägg |
| Promo text | Photograph your wall, add your art, and see beautiful arrangements on your actual wall — before you drill a single hole. | Fotografera väggen, lägg till dina tavlor och se vackra arrangemang på din egen vägg – innan du borrar ett enda hål. |

**Keywords (EN, 100 chars):** `gallery wall,wall planner,frame layout,picture,poster,decor,interior,hang,art,AR,home design,room`

**Keywords (SV):** `tavelvägg,tavlor,ramar,poster,inredning,hänga tavlor,vägg,planera,AR,hem,dekor,konst`

**Category:** Lifestyle (primary), Graphics & Design (secondary).

### Claims we can support
- "See it on your actual wall": perspective preview on the user's own photo.
- "True-scale AR preview": uses ARKit, on devices that support it.
- "Suggestions based on gallery-wall guidelines": rule-based, on device.
- "Photos stay on your device": no upload path exists.

### Claims to avoid
- "AI measures your wall from a photo". It doesn't; the user enters or AR-measures the size.
- "Photorealistic". It's a realistic composite, not a physical render.
- Any retailer names or prices until partnerships exist.

## App Privacy ("nutrition label")
- Data used to track you: **None**
- Data linked to you: **None**
- Data not linked to you: **None** while analytics are local-only. If a privacy-friendly analytics backend is added, declare "Usage Data → Product Interaction (not linked, not used for tracking)".

## Screenshots (6.9" and 6.5", portrait)

Visual system: warm off-white (#F7F4EF) background, charcoal type in SF Pro Display Semibold, one device frame per shot, lots of air. Use real photos of Scandinavian interiors with owned or licensed art.

| # | Headline EN / SV | Shows |
|---|---|---|
| 1 | **Your wall. Reimagined.** / Din vägg. På nytt. | Before/after split with the divider at 50%, a living-room wall above a sofa |
| 2 | **Photograph your wall.** / Fotografera väggen. | Camera screen: corner brackets, green "Level" indicator |
| 3 | **Let Wallify design the layout.** / Låt Wallify skapa layouten. | The layout carousel with five concepts on the same wall |
| 4 | **Find your style.** / Hitta din stil. | Three phones or crops: Scandinavian (oak), Minimal (white and mats), Editorial (black) |
| 5 | **Move. Resize. Perfect.** / Flytta. Ändra. Perfekt. | Editor mid-drag with alignment guides and a green "6 cm · Equal spacing" tag |
| 6 | **See it before you drill.** / Se den innan du borrar. | AR view of the gallery at true scale, phone held at an angle |
| 7 | **Know exactly what you need.** / Vet exakt vad du behöver. | Shopping list: frames grouped by size, hooks, hanging guide |
| 8 | **Create walls you’ll love.** / Skapa väggar du älskar. | Home screen with three beautiful room cards and the Pro badge |

## Viral loop
Free exports carry a small "Designed with Wallify" pill (bottom right, 28% black, never over the art's centre). The before/after video is the most shareable asset: a 5-second wipe sized for Stories and Reels. Pro removes the tag.

## Revenue
1. **Wallify Pro**: monthly, yearly (with a 1-week free trial in the test config) and lifetime, all configured in App Store Connect. Suggested launch pricing: €4.99 / €29.99 / €59.99.
2. **Affiliate**: "Find" on each frame line opens configured retailer searches. Links are disclosed in-app. Add partners in `ProductProviders.json` or a remote config.
3. Later: poster and frame marketplace, designer and stager accounts.
