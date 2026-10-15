# Wallify: architecture and technical feasibility

This document covers the "analyse before implementing" step: what the product asks for, what Apple's APIs can actually do, where the limits are, and how the code is organised.

## 1. Feasibility: what's real and what's the closest honest alternative

| Requirement | Implementation | Limitation / honest alternative |
|---|---|---|
| Photograph the wall | `AVFoundation` camera with framing guides and a `CoreMotion` level (roll and pitch) | None |
| "Use a photo instead" | `PhotosPicker`, so no library permission is needed | None |
| Detect the wall and its perspective | `VNDetectRectanglesRequest` finds strong rectangular outlines, `VNDetectHorizonRequest` measures tilt, and the user confirms or adjusts four corners (`QuadEditor` with a loupe) | Vision has no general "wall detector". A painted wall with no visible edges won't be found. The corner step is always shown, so the result is never a hidden guess. |
| Wall size from the photo | **Not possible from a single photo** (no scale reference). The user types the size, or measures it in AR (`ARMeasureView`: two raycast points) | AR measuring works on every ARKit device. LiDAR (`sceneReconstruction = .mesh`) improves accuracy but is not required. |
| "Analyzing your wall…" stages | Each stage maps to real work: edges (Vision rectangles), angle (horizon), light (`CIAreaAverage` over the wall, left vs right), canvas | No fake progress. The stages are the actual computations. |
| Realistic preview (perspective, light, shadow, frame depth) | The wall is a flat canvas in cm. A 4-point homography (WallifyKit `Homography`) maps it onto the wall quad through SwiftUI `projectionEffect`. Frames get material gradients, bevels, mat, inner shadow, glass sheen, and a drop shadow whose strength and direction come from the measured light. | This is a 2D perspective composite, not a physically based render. Strong side light or curved walls won't be simulated. |
| Artwork auto-crop | Vision rectangle detection plus `CIPerspectiveCorrection`. The original is stored untouched and the crop quad is saved, so the crop can be adjusted any time. | Artwork without a clear rectangular border falls back to the whole photo. Physical size can't be read from a photo, so proportions are matched to a standard size and the user confirms. |
| "Remove unnecessary background" | Covered by the perspective crop, which removes wall and table around the print. | Subject-lifting (`VNGenerateForegroundInstanceMaskRequest`) is deliberately **not** used: artwork is rectangular, and lifting would cut shapes out of the art. |
| AI layout generator | Deterministic, rule-based `LayoutEngine` (WallifyKit) with five arrangement strategies, spacing fitting and furniture awareness. Unit-tested. | It's an algorithmic design system, not a neural network. That's why it's testable, instant and offline. The copy says "Wallify designs", not "AI". |
| AI design assistant | `DesignAssistant` protocol. `RuleBasedDesignAssistant` (on device, always available) finds top-heavy, too high or low, off-centre, furniture gap, spacing and overlap issues, with one-tap fixes. `OnDeviceLanguageAssistant` rephrases them with Apple's Foundation Models (iOS 26+, Apple Intelligence devices). | The language model only **rewrites** rule output and must keep every number. It can't invent advice. No third-party AI provider is involved. A cloud implementation can be added behind the protocol later. |
| Placement around windows, doors, TV… | The user marks obstacles on the wall photo (`ObstacleEditor`: drag to move, corner handle to resize, exact fields). The engine keeps a clearance around each one: it first moves the arrangement to the nearest free spot, then tries other grid shapes, then splits the pieces into two groups flanking the obstacle. If nothing fits it chooses the spot that covers obstacles least and warns. Unit-tested (`ObstacleTests`). | Obstacles are marked by hand. Automatic detection needs a LiDAR room scan (RoomPlan), which is possible later on Pro iPhones. |
| Smart alignment and snapping | `SnapEngine` (WallifyKit): snaps to wall centre, other frames' edges and centres, and existing or preferred gaps. It shows guides, gap labels and "Equal spacing". Unit-tested. | None |
| AR preview | ARKit vertical-plane detection plus RealityKit. Each frame is rendered to a texture and placed at true scale around the aimed point. Scale can be tweaked ±20% and screenshots saved. | Needs an ARKit device (every iPhone that runs iOS 17 has one). Falls back to the photo preview with a clear message. |
| Shopping list | `ShoppingList.build` groups frames by finish, profile and size (portrait-normalised), adds mats, hooks by weight class, bumpers and tools, and leaves out frames the user owns. It also has a hanging guide (position of each frame's top edge from the wall's left and the floor). | Hook height depends on each frame's hanger, and the app says so. |
| Retailers / affiliate | `ProductProvider` protocol plus a JSON-configured `SearchURLProvider` (`ProductProviders.json`). **No retailer is hard-coded.** | No prices or stock are shown, because the retailer's site shows them. Affiliate links are flagged and disclosed. |
| Subscriptions | StoreKit 2: `Product.products`, `purchase`, `Transaction.updates` and `currentEntitlements`, restore, manage sheet, and eligibility for free-trial intro offers | Prices come only from StoreKit. The "Start free trial" text appears only when a free-trial offer is actually available. |
| Export (image, before/after, video) | `ImageRenderer` for the designed wall. Core Graphics for the before/after composite. `AVAssetWriter` for a 5-second MP4 wipe. The share sheet covers Instagram, Messages, WhatsApp, AirDrop and Photos. | A direct Instagram Stories deep link is not built in (it needs a Meta app ID). The standard share sheet covers it. |
| Local storage, no account | SwiftData with an iCloud/CloudKit-ready schema (all defaults, optional relationships, `externalStorage` images) | iCloud sync is off in v1. See `WallifyApp.swift` for the one-line switch. |
| Privacy | Everything runs on device. `PrivacyInfo.xcprivacy` declares no tracking and no collected data. Settings explains how images are handled. Delete per wall or delete all. | — |
| Localisation | `Localizable.xcstrings` (English and Swedish, 403 strings) generated from `Tools/localization/strings.py`. The build script fails on missing keys or placeholder mismatches. | — |
| Accessibility | Dynamic Type through text styles. VoiceOver labels on frames, corners and controls. Adjustable actions (corners, fields, slider). The inspector's nudge, rotate and remove buttons are a non-gesture alternative to drag, pinch and rotate. Reduce Motion is respected. High-contrast palette variants. Touch targets of 44 pt or more. | — |

## 2. Architecture

```
Wallify/
├── project.yml                 XcodeGen spec (app target + local package + StoreKit config)
├── WallifyKit/                 Swift package — pure Foundation, no UIKit (tests run on macOS/Linux)
│   ├── Models/                 Geometry (cm space), Wall, Artwork, Frame, Style, WallLayout
│   ├── Layout/                 LayoutEngine, Arrangers, SnapEngine, Homography
│   ├── Assistant/              DesignAssistant protocol + RuleBasedDesignAssistant
│   ├── Shopping/               ShoppingList, HangingPoint, ProductProvider, ProviderRegistry
│   └── Tests/                  Engine, snapping, homography, assistant, shopping tests
├── WallifyApp/
│   ├── App/                    @main, AppServices (DI container), AppConfig
│   ├── Core/
│   │   ├── DesignSystem/       Palette, Spacing, Radius, Typo, frame-finish appearance
│   │   ├── Components/         Buttons, Card, EmptyState, ErrorState, Chip, FlowLayout, BeforeAfterSlider, RoomScene
│   │   ├── Rendering/          FrameView, WallCanvas, PerspectiveWallView (homography projection)
│   │   └── Localization/       tr() + number/size formatting
│   ├── Models/                 SwiftData: Project, ArtworkAsset
│   ├── Services/               Camera + level, WallAnalyzer, ArtworkProcessor, Subscriptions,
│   │                           Analytics, FeatureGate, DesignAssistantFactory, Export, SampleArt, DemoData
│   ├── Features/               Home, Onboarding, CreateWall, WallCapture, WallAnalysis,
│   │                           Artwork, Layouts, Editor, ARPreview, Shopping, Subscription, Share, Settings
│   └── Resources/              String catalogs, assets, privacy manifest, StoreKit config, providers JSON
├── Tools/localization/         strings.py (EN/SV source of truth) + build.py (generator and checker)
└── Docs/
```

**Pattern.** Feature views with `@Observable` models where state is non-trivial (`EditorModel`, `WallDraft`, `SubscriptionManager`, camera and AR models). Domain logic lives in WallifyKit value types, so it's deterministic and testable without a simulator.

**Coordinate systems.**
- *Wall space*: centimetres, origin at the top left of the marked wall area, y down. `height` is measured from the floor, so `elevation(ofY:)` gives height above the floor for eye-level rules.
- *Canvas*: wall space × `pointsPerCm`.
- *Photo*: the canvas is projected onto the user-confirmed `WallQuad` (normalised image coordinates) with a homography. The inverse maps touches back to centimetres, so dragging works in true wall units even in perspective.

## 3. Data model

- `Artwork`: id, title, size (cm, visible art), source (camera, photos, blank frame, sample), optional `preferredFrame` (= "I already own this frame").
- `FrameSpec`: finish (7), profile (slim, medium, wide), glass (clear, matte), mat width. Outer size = art + 2 × (moulding + mat). The purchase size is art + 2 × mat.
- `PlacedFrame`: artworkID, centre (cm), artworkSize, rotation, frame.
- `WallLayout`: id, style, frames, spacing, warnings, isCustomized.
- `Project` (SwiftData): name, room, wall photo, quad, lighting, dimensions, furniture, artworks, layouts (concepts plus "your version"), selected layout id, history (last 20), timestamps, thumbnail.
- `ArtworkAsset` (SwiftData): original and processed image (external storage), crop quad. Cascade-deleted with its project.

## 4. Layout engine

Input: `LayoutRequest(wall, artworks, furniture, spacingOverride)` plus a `WallStyle`. Output: `WallLayout`.

1. **Items.** Sort by area (the anchor comes first; ties keep the user's order). Assign frames from the style profile (finish cycle, profile, mat rule, glass) unless the user owns a frame.
2. **Available space.** Side, ceiling and floor clearances. With furniture, the space ends 15 cm above it.
3. **Target width.** Furniture width × 0.7, or the natural width of the pieces at a 1.5 aspect ratio.
4. **Arrangement** by style:
   - *Row*: one shared centre line, with the largest piece in the middle. Wraps to a grid when it would be too wide.
   - *Grid*: tries 1…n rows with balanced partitioning. The cost combines overflow, target width, aspect and row imbalance. The heaviest row goes in the middle or lower middle.
   - *Symmetric*: anchor in the centre, size-paired pieces mirrored in column levels, and an odd piece above.
   - *Editorial*: anchor plus top-aligned columns. Columns grow taller when a strip would be too wide.
   - *Salon*: grows candidates on every side of every placed piece (start, centre or end aligned). Scored on compactness, aspect, balance and centre of mass.
   - A **safety net** replaces any arrangement with collisions by the collision-free grid.
5. **Spacing fit.** Try the preferred spacing, then step down 1 cm at a time to the style minimum. If nothing fits, choose the least overflowing option and report `insufficientWidth` / `insufficientHeight`.
6. **Placement.** Centre on the furniture (20 cm above it, 15–30 cm range) or at 148 cm eye level. Clamp inside the space. Round to 0.1 cm.

Verified by 33 XCTest cases (run with Swift 5.10: all pass), covering 2, 5 and 10 artworks, portrait/landscape mixes, narrow wall, wide wall, insufficient space, furniture, determinism, spacing override, preferred frames, symmetry). The algorithms were also cross-checked with a Python mirror and a rendered contact sheet of every style × {3, 6, 9} pieces × {no furniture, sofa}.

## 5. Freemium gating (`FeatureGate`)

| | Free | Pro |
|---|---|---|
| Walls | 1 | Unlimited |
| Styles / layouts | Minimal, Scandinavian, Balanced | All 9 |
| Editor, snapping, undo | ✓ | ✓ |
| Assistant | Top suggestion, rule copy | All suggestions, on-device language model |
| AR preview | — | ✓ |
| Export | 1440 px, "Designed with Wallify" tag | 4096 px, no tag, video |
| Shopping list | ✓ | ✓ + "Find" retailer links |
| Layout history | — | ✓ |

## 6. Future-proofing (not built in v1)

iCloud sync (schema ready), cloud `DesignAssistant`, retailer integrations through `ProductProvider` (IKEA, Desenio, Poster Store, Amazon, local shops), a poster marketplace, paint and wallpaper visualisation (the same homography canvas), and whole-room design with RoomPlan.
