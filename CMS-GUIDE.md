# Bumi Ariloka CMS - Admin Guide

## Overview

This is a JSON-based CMS (Content Management System) for the Bumi Ariloka landing page. All content is stored in a single JSON file, making it easy to update without touching code.

---

## File Structure

```
ariloka-resort/
├── cms-index.html          # Main CMS page (open this)
├── data/
│   └── content.json        # ALL content lives here - EDIT THIS FILE
├── styles/
│   └── main.css            # Styles (don't edit unless design changes)
├── js/
│   ├── cms-renderer.js     # Renders JSON to HTML
│   ├── cursor.js           # Custom cursor
│   ├── loader.js           # Loading animation
│   ├── three-scenes.js     # 3D backgrounds
│   ├── animations.js       # Scroll animations
│   └── map-canvas.js       # Map visualization
└── CMS-GUIDE.md            # This file
```

---

## How to Update Content

### 1. Open the JSON File

Open `data/content.json` in any text editor:
- **Recommended**: VS Code, Sublime Text, Notepad++
- **Simple**: Notepad, TextEdit

### 2. Edit the Content

Find the section you want to change and update the text between quotes.

**Example - Change Hero Title:**
```json
"hero": {
  "badge": "Your New Badge Text",
  "title": {
    "line1": "New First Line",
    "line2": "New Second Line",
    "line3": "New Third Line"
  }
}
```

### 3. Save and Refresh

1. Save the `content.json` file
2. Open/refresh `cms-index.html` in your browser
3. Changes appear immediately!

---

## Content Sections Reference

### Site Metadata
```json
"site": {
  "title": "Page title (browser tab)",
  "language": "id",
  "baseUrl": "https://bumiariloka.id"
}
```

### Navigation
```json
"navigation": {
  "logo": "Bumi Ariloka",
  "links": [
    { "label": "Menu Text", "href": "#anchor" }
  ]
}
```

### Hero Section
```json
"hero": {
  "badge": "Top small text",
  "title": {
    "line1": "First line",
    "line2": "Second line",
    "line3": "Third line"
  },
  "subtitle": "Description text below title",
  "ctaText": "Button text"
}
```

### Marquee (Scrolling Text)
```json
"marquee": {
  "items": [
    "Item 1",
    "Item 2",
    "Item 3"
  ]
}
```

### Intro Section
```json
"intro": {
  "label": "Small label (Tentang Kami)",
  "title": "Main title",
  "titleItalic": "Word to italicize",
  "image": "https://URL-to-image.jpg",
  "body": [
    "Paragraph 1",
    "Paragraph 2"
  ],
  "stats": [
    { "number": 1, "label": "Stat label" }
  ]
}
```

### Features
```json
"features": {
  "label": "Small label",
  "title": "Main title",
  "titleItalic": "Word to italicize",
  "ctaText": "Link text",
  "items": [
    {
      "number": "01",
      "title": "Feature title",
      "description": "Feature description",
      "icon": "tent|sun|water|mountain"
    }
  ]
}
```

### Gallery
```json
"gallery": {
  "label": "Small label",
  "title": "Main title",
  "titleItalic": "Word to italicize",
  "items": [
    {
      "image": "https://image-url.jpg",
      "label": "Image caption"
    }
  ]
}
```

### Experience (Activities)
```json
"experience": {
  "label": "Small label",
  "title": "Main title",
  "titleItalic": "Word to italicize",
  "description": "Section description",
  "activities": [
    { "number": "01", "name": "Activity name" }
  ]
}
```

### Location
```json
"location": {
  "label": "Small label",
  "title": "Main title",
  "titleItalic": "Word to italicize",
  "description": "Description text",
  "address": "Full address",
  "phone": "Phone number",
  "instagram": "Instagram handles"
}
```

### Booking
```json
"booking": {
  "label": "Small label",
  "title": "Main title",
  "titleItalic": "Word to italicize",
  "buttonText": "Button text",
  "whatsappNumber": "6281299928998",
  "whatsappMessage": "Message pre-filled in WhatsApp"
}
```

### Footer
```json
"footer": {
  "brandName": "Bumi Ariloka",
  "brandDescription": "Description",
  "navigation": {
    "title": "Navigasi",
    "links": [
      { "label": "Link", "href": "#url" }
    ]
  },
  "services": {
    "title": "Layanan",
    "links": [...]
  },
  "contact": {
    "title": "Kontak",
    "links": [...]
  },
  "copyright": "© 2025 Company",
  "tagline": "Tagline text"
}
```

---

## Tips

### ✅ DO:
- Keep JSON structure intact (brackets, commas, quotes)
- Use double quotes `"` not single quotes `'`
- Escape quotes in text with `\"`
- Test changes in browser after saving

### ❌ DON'T:
- Remove commas between items
- Delete closing brackets `}` or `]`
- Change key names (e.g., don't change `"title"` to `"heading"`)
- Edit CSS unless you know what you're doing

---

## Adding New Items

### Add Gallery Image
```json
"gallery": {
  "items": [
    {
      "image": "https://existing-image.jpg",
      "label": "Existing label"
    },
    {
      "image": "https://new-image.jpg",
      "label": "New label"
    }
  ]
}
```

### Add Feature
```json
"features": {
  "items": [
    {
      "number": "01",
      "title": "Feature 1",
      "description": "Description 1",
      "icon": "tent"
    },
    {
      "number": "05",
      "title": "New Feature",
      "description": "New description",
      "icon": "sun"
    }
  ]
}
```

### Add Activity
```json
"experience": {
  "activities": [
    { "number": "01", "name": "Activity 1" },
    { "number": "05", "name": "New Activity" }
  ]
}
```

---

## Image URLs

Use full URLs for images:
- ✅ `"https://bumiariloka.id/wp-content/uploads/image.jpg"`
- ❌ `"image.jpg"` (relative paths won't work)

You can use:
- Images from your website
- Cloud storage (Google Drive, Dropbox - direct links)
- Image hosting (Imgur, Cloudinary)

---

## WhatsApp Integration

The booking button opens WhatsApp with a pre-filled message:

```json
"booking": {
  "whatsappNumber": "6281299928998",
  "whatsappMessage": "I'm inquiring from website"
}
```

Format: Country code without `+` (62 for Indonesia)

---

## Color Theme

Colors are defined in CSS variables (`styles/main.css`):

```css
:root {
  --cream: #f5f0e8;
  --forest: #2a3d2e;
  --moss: #4a6741;
  --gold: #c9a84c;
  --earth: #7a5c3a;
  --dark: #1a1f1a;
}
```

To change theme colors, edit these values.

---

## Troubleshooting

### Page not loading content
1. Check browser console (F12) for errors
2. Verify `content.json` is valid JSON
3. Ensure file paths are correct

### Changes not appearing
1. Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
2. Clear browser cache
3. Check you edited the correct file

### JSON syntax error
Use a JSON validator:
- https://jsonlint.com/
- VS Code highlights JSON errors

---

## Quick Content Checklist

Before publishing changes:

- [ ] All quotes are closed `"`
- [ ] Commas between items
- [ ] No trailing comma after last item
- [ ] Image URLs are complete (https://...)
- [ ] Phone numbers in correct format
- [ ] Tested in browser

---

## Support

For technical issues or questions about the CMS structure, contact the development team.

---

**Last Updated:** March 30, 2026  
**Version:** 1.0
