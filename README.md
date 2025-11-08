# Clar Development - Strategy and Communication

Eindopdracht van de cursus Web Development 4 aan de Arteveldehogeschool. Remake van de Clar website.

## 📋 Project Beschrijving

Een moderne, interactieve website voor Clar, een strategie en communicatiebureau. De website bevat geavanceerde scroll-animaties, interactieve elementen en een dynamische gebruikerservaring.

## 🚀 Features

- **Horizontal Scroll Testimonials**: Horizontaal scrollende testimonials met dynamische kleurveranderingen
- **Top-to-Bottom Animation**: Verticale animatie van de CLAR display tijdens scrollen
- **Profile Hover Images**: Hover effecten op teamleden met foto's die de muis volgen
- **Text Animations**: Geanimeerde tekst elementen bij scrollen
- **Circle Animations**: SVG circle animaties
- **Lottie Animations**: DotLottie bestandsondersteuning
- **Custom Mouse Cursor**: Aangepaste muiscursor met blend mode
- **Loader Animation**: Preloader animatie bij het laden van de pagina

## 🛠️ Tech Stack

- **HTML5**
- **CSS3** (PostCSS)
- **JavaScript (ES6+)**
- **GSAP** (GreenSock Animation Platform) - voor animaties
- **ScrollTrigger** - voor scroll-gebaseerde animaties
- **Laravel Mix** - build tool
- **Browser Sync** - development server
- **DotLottie Web** - voor Lottie animaties
- **Split Text JS** - voor tekst animaties

## 📦 Installatie

1. Clone de repository:
```bash
git clone <repository-url>
cd clar-development
```

2. Installeer dependencies:
```bash
npm install
```

## 🏃 Development

Start de development server met hot reload:
```bash
npm run watch
```

Dit start BrowserSync op `http://localhost:3000` (of een andere beschikbare poort).

## 🏗️ Build

Build voor productie:
```bash
npm run build
```

Dit genereert geoptimaliseerde bestanden in de `build/` directory.

## 📁 Project Structuur

```
clar-development/
├── assets/
│   ├── fonts/          # Web fonts
│   ├── images/         # Afbeeldingen (inclusief team foto's)
│   └── lotties/        # Lottie animatie bestanden
├── build/              # Gecompileerde bestanden (gegenereerd)
├── src/
│   ├── scripts/
│   │   ├── animations/  # Alle animatie modules
│   │   │   ├── circles.js
│   │   │   ├── loader.js
│   │   │   ├── mouse.js
│   │   │   ├── profile-hover.js
│   │   │   ├── testimonials-scroll.js
│   │   │   ├── text.js
│   │   │   └── top-to-bottom.js
│   │   ├── lottie.js
│   │   └── main.js     # Hoofd entry point
│   └── styles/
│       ├── abstracts/  # CSS variabelen
│       ├── base/       # Reset, fonts, typography
│       ├── components/ # Herbruikbare componenten
│       └── layouts/    # Layout specifieke styles
├── index.html
├── package.json
└── webpack.mix.js
```

## 🎨 Animaties

### Horizontal Scroll Testimonials
- Horizontaal scrollende quote sectie
- Dynamische achtergrondkleur veranderingen gebaseerd op `onEnter` events
- Kleuren worden gedefinieerd via `data-bg-color` en `data-text-color` attributen
- Automatisch terugkeren naar originele kleuren bij terugscrollen

### Profile Hover
- Hover over team namen toont foto's die de muis volgen
- Foto's worden gedefinieerd via `data-profile-image` attributen
- Smooth GSAP animaties voor fade in/out

### Top-to-Bottom Animation
- CLAR display element animates verticaal tijdens scrollen
- Stopt 1rem voor het einde van de sectie

## 📝 Data Attributen

De website gebruikt data-attributen voor animatie configuratie:

- `data-animation="..."` - Hoofd animatie trigger
- `data-animation-child="..."` - Child element voor animaties
- `data-animation-trigger="..."` - Specifieke trigger elementen
- `data-bg-color="..."` - Achtergrondkleur voor testimonials
- `data-text-color="..."` - Tekstkleur voor testimonials
- `data-profile-image="..."` - Profiel foto pad

## 👤 Auteur

Zeger Schaeverbeke

## 📄 Licentie

MIT
