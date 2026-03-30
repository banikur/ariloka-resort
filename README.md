# Bumi Ariloka CMS Landing Page

A JSON-driven CMS landing page for Bumi Ariloka Glamping Resort.

## 🚀 Quick Start

1. **Open the page:**
   ```
   Open cms-index.html in your browser
   ```

2. **Edit content:**
   ```
   Edit data/content.json with your text
   Refresh the browser
   ```

## 📁 Structure

```
├── cms-index.html          # Main HTML (CMS-driven)
├── bumiariloka-redesign.html  # Original design (reference)
├── data/
│   └── content.json        # ✏️ EDIT THIS for content
├── styles/
│   └── main.css            # Styles
├── js/
│   ├── cms-renderer.js     # JSON → HTML renderer
│   ├── cursor.js           # Custom cursor
│   ├── loader.js           # Loader animation
│   ├── three-scenes.js     # Three.js backgrounds
│   ├── animations.js       # GSAP scroll animations
│   └── map-canvas.js       # Map canvas
├── CATALOG.md              # Antigravity skills catalog
└── CMS-GUIDE.md            # Detailed admin guide
```

## ✨ Features

- **JSON-based CMS** - All content in one file
- **No build process** - Works directly in browser
- **3D Animations** - Three.js particle effects
- **Scroll Animations** - GSAP-powered
- **Responsive** - Mobile-friendly design
- **Custom Cursor** - Elegant hover effects
- **WhatsApp Integration** - Direct booking link

## 🎨 Design System

### Colors
| Name | Hex | Usage |
|------|-----|-------|
| Cream | `#f5f0e8` | Text |
| Forest | `#2a3d2e` | Backgrounds |
| Gold | `#c9a84c` | Accents |
| Dark | `#1a1f1a` | Main background |

### Fonts
- **Headings:** Cormorant Garamond
- **Body:** Josefin Sans

## 📝 Content Sections

| Section | JSON Key | Description |
|---------|----------|-------------|
| Navigation | `navigation` | Logo and menu links |
| Hero | `hero` | Main banner with 3D particles |
| Marquee | `marquee` | Scrolling text bar |
| Intro | `intro` | About section with image |
| Features | `features` | 4-card grid |
| Gallery | `gallery` | Horizontal scroll gallery |
| Experience | `experience` | Activities list |
| Location | `location` | Map and contact info |
| Booking | `booking` | WhatsApp CTA |
| Footer | `footer` | Links and copyright |

## 🛠️ Editing Content

### Basic Edit
```json
{
  "hero": {
    "badge": "Your New Badge",
    "title": {
      "line1": "New Title Line 1"
    }
  }
}
```

### Add Gallery Image
```json
{
  "gallery": {
    "items": [
      {
        "image": "https://example.com/new-image.jpg",
        "label": "New Caption"
      }
    ]
  }
}
```

### Update WhatsApp Number
```json
{
  "booking": {
    "whatsappNumber": "6281299928998",
    "whatsappMessage": "Your custom message"
  }
}
```

## 🎯 Technical Details

### Dependencies (CDN)
- GSAP 3.12.5 (animations)
- Three.js r128 (3D graphics)
- Google Fonts (Cormorant Garamond, Josefin Sans)

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Performance
- Lazy-loaded animations
- Optimized Three.js scenes
- Minimal CSS/JS footprint

## 📖 Documentation

- **CMS-GUIDE.md** - Complete admin guide
- **CATALOG.md** - Antigravity skills index

## 🔧 Customization

### Change Colors
Edit `styles/main.css`:
```css
:root {
  --gold: #your-color;
  --forest: #your-color;
}
```

### Change Fonts
Edit `cms-index.html` head:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont" rel="stylesheet">
```

### Add New Section
1. Add HTML structure in `cms-index.html`
2. Add styles in `styles/main.css`
3. Add content structure in `data/content.json`
4. Add render function in `js/cms-renderer.js`

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Content not loading | Check browser console (F12) |
| Images broken | Verify URLs are complete (https://) |
| Animations not working | Check GSAP CDN loading |
| JSON errors | Validate at jsonlint.com |

## 📞 Support

For content updates, edit `data/content.json` directly.
For technical issues, check `CMS-GUIDE.md`.

---

**Built with:** JSON + Vanilla JS + GSAP + Three.js  
**License:** Proprietary - Bumi Ariloka
