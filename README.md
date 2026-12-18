# Incredible India — Interactive 3D Heritage Folio

A multi-page **pure HTML, CSS, and vanilla JavaScript** showcase of India's landmarks, culture, regional cuisine, and travel circuits—built without React or build bundlers, featuring an editorial field-folio design system, a **18-strip CSS 3D Sketchbook**, and an infinite-looping **3D Filmstrip Carousel**.

---

## Pages & Features

| Page | File | Highlights |
| --- | --- | --- |
| **Home** | `Index.html` | Atmospheric hero with interactive **3D Mini-Sketchbook** preview, **Six Pillars of Indian Heritage** 3D Filmstrip, **Discover India by Region** explorer, Monument & Culture bento spreads, Historical Timeline, Atlas plates (`India-Map1.jpg`, `India-Map2.jpg`), **Curated Heritage Circuits** pop-up cards, and **Seasonal Almanac**. |
| **Culture** | `Culture.html` | Filterable cultural plates (*Festivals*, *Dance & Music*, *Textiles*) with detail pop-up modals and a **Major Languages & Scripts** ledger. |
| **Landmarks** | `Landmarks.html` | Era/region filters (*Mughal Era*, *Sultanate & Royal*, *Waters & Heritage*), architectural pop-up cards (Taj Mahal, Red Fort, Qutub Minar, Dal Lake, Hawa Mahal, Charminar & Hampi), and a **States & Capitals** ledger. |
| **Cuisine** | `Cuisine.html` | Regional culinary filters (*North & Royal*, *South Indian*, *Sweets & Mithai*), interactive recipe & spice pop-up cards, ambient audio player (`Titanium.mp3`), and an **Essential Indian Spices & Aromatics** ledger. |
| **3D Sketchbook** | `Sketchbook.html` | Interactive **8-leaf / 9-spread CSS 3D book** built with an 18-strip nested page-curl leaf, direct pointer drag & tap turns, Index plate jumps, keyboard controls, desktop cursor tilt, zoom (`75%–175%`), and a draggable **2.15× optical magnifying loupe**. |
| **Heritage Filmstrip** | `Carousel.html` | Full-viewport infinite-looping **3D Filmstrip** (`Carousel.js`) with pointer spotlight, drag scrubbing with momentum, wheel & keyboard navigation, click-to-center detail bar, and live **Tune** controls (`Speed`, `Scale`, `Opacity`, `Hue`, `Saturation`, `Brightness`). |
| **Contact Desk** | `Contact Us.html` | Travel & heritage inquiry form paired with a **Live 3D Travel Postcard** (updates in real time and opens full postcard & helpdesk details in a pop-up modal) plus an interactive 5-star feedback form. |

---

## Project Structure

```text
01. WD Project/
├── Index.html          # Home page (Hero, Six Pillars Filmstrip, Regional Explorer, Circuits)
├── Index.css           # Home-specific layout, hero, timeline, seasonal strip & Six Pillars Filmstrip
├── Culture.html        # Arts, festivals, handloom textiles & languages ledger
├── Landmarks.html      # Monuments, structural pop-ups & states ledger
├── Cuisine.html        # Regional dishes, spice notes & audio companion
├── Contact Us.html     # Travel inquiry form, live 3D postcard & rating form
├── Sketchbook.html     # 3D Sketchbook stage, toolbar & spread controls
├── Sketchbook.css      # 3D book geometry, 18-strip curl faces & optical loupe styles
├── Sketchbook.js       # SketchbookController (18-strip leaf engine, drag, zoom, loupe)
├── Carousel.html       # Full-screen Heritage Filmstrip stage & Tune drawer
├── Carousel.css        # Filmstrip paper grid, spotlight, grain & card styles
├── Carousel.js         # FilmstripCarouselController (infinite 3D loop & visual grading)
├── folio-theme.css     # Shared editorial palette, typography, 3D tilt/cards & pop-up modal
├── folio-3d.js         # Shared 3D tilt, pop-up modal, filters, mini-book, region tabs & Six Pillars
├── README.md           # Project documentation
└── WD_PRO_IMG_VID/     # Local media assets (16 images + 1 audio track)
```

---

## Controls & Shortcuts

### 3D Sketchbook (`Sketchbook.html`)
- **Turn pages:** Drag or click page edges, use **Prev / Next** buttons, click progress dots, or click entries in the **Index** plate.
- **Keyboard:** `ArrowLeft` / `ArrowRight`, `PageUp` / `PageDown`, `Home` / `End`.
- **Zoom:** `+` / `-` / `0` keys, toolbar zoom buttons, or `Ctrl` + scroll wheel.
- **Magnifying Loupe:** Press `L` or click **Loupe**, then drag the lens across the spread.

### Heritage Filmstrip (`Carousel.html`)
- **Browse:** Drag horizontally, scroll with mouse wheel/trackpad, click any card to center it, or use `ArrowLeft` / `ArrowRight` / `Home` / `End`.
- **Tune Drawer:** Click **Tune** to adjust `Speed`, `Scale`, `Opacity`, `Hue`, `Saturation`, and `Brightness` in real time.

### Flip Cards (`Index.html`, `Landmarks.html`, `Cuisine.html`, `Culture.html`, `Contact Us.html`)
- Click any plate (or press `Enter` / `Space` when focused) to open the **medium archival pop-up modal** with full notes, `Prev` / `Next` browsing, and `Esc` to close.

---

## Running Locally

No build step or package installation is required:

1. Open `Index.html` directly in any modern browser, **or**
2. Serve locally from the project root for clean local navigation & prefetching:
   ```powershell
   python -m http.server 8080
   ```
   Then visit `http://localhost:8080/Index.html`.

---

## External CDNs Used

- **Bootstrap 5.3.0-alpha1** (grid, navbar collapse, form utilities)
- **Font Awesome 6.0.0** (UI icons)
- **Google Fonts:** `Instrument Serif`, `Newsreader`, and `JetBrains Mono`
