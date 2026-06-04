# Portfolio Color Palette - White Modern Theme

## Primary Colors

### Whites & Backgrounds
```
Pure White:        #ffffff  (Primary background)
Blue 50:           #eff6ff  (Soft blue gradient backgrounds)
Blue 100:          #dbeafe  (Light blue accents, badges)
Indigo 50:         #eef2ff  (Soft indigo backgrounds)
```

### Blues (Primary Action Colors)
```
Blue 300:          #93c5fd  (Hover states, borders)
Blue 400:          #60a5fa  (Active states)
Blue 500:          #3b82f6  (Accent color)
Blue 600:          #2563eb  (Primary buttons, text links)
Blue 700:          #1d4ed8  (Hover states)
```

### Indigo (Secondary Colors)
```
Indigo 500:        #6366f1  (Gradients, secondary accents)
Indigo 600:        #4f46e5  (Text highlights)
Indigo 700:        #4338ca  (Hover states)
```

### Grays (Text & Borders)
```
Gray 600:          #4b5563  (Secondary text)
Gray 700:          #374151  (Medium text)
Gray 800:          #1f2937  (Primary text)
Gray 900:          #111827  (Dark text, headings)
```

---

## Status & Semantic Colors

### Success
```
Green 100:         #dcfce7  (Light background)
Green 700:         #15803d  (Text)
Green 500:         #22c55e  (Pulse effect)
```

### Error
```
Red 100:           #fee2e2  (Light background)
Red 700:           #b91c1c  (Text)
Red 500:           #ef4444  (Alert)
```

### Warning
```
Yellow 100:        #fef3c7  (Light background)
Yellow 600:        #d97706  (Text)
```

### Info
```
Blue 100:          #dbeafe  (Light background)
Blue 600:          #2563eb  (Text)
```

---

## Accent Colors (Non-Primary)

### Emerald (For variety)
```
Emerald 100:       #d1fae5
Emerald 600:       #059669
Emerald 500:       #10b981
```

### Cyan (For tech badges)
```
Cyan 100:          #cffafe
Cyan 600:          #0891b2
Cyan 500:          #06b6d4
```

### Purple (For gradients)
```
Purple 500:        #a855f7
Purple 600:        #9333ea
```

### Orange (For highlights)
```
Orange 500:        #f97316
Orange 600:        #ea580c
```

---

## Usage Guide

### Section Backgrounds
- **Base**: Pure white `#ffffff`
- **Gradient**: `from-white via-blue-50 to-white` OR `from-white via-indigo-50 to-white`
- **Emphasis**: Soft blue/indigo gradients at `bg-blue-200/30` opacity

### Cards & Components
- **Background**: White `#ffffff`
- **Border**: Blue 300 `border-blue-300`
- **Border Hover**: Blue 400 `border-blue-400`
- **Shadow Hover**: Blue 500/25 `shadow-blue-500/25`

### Buttons
- **Primary Button**:
  - Background: Blue 600 `bg-blue-600`
  - Hover: Blue 700 `hover:bg-blue-700`
  - Text: White `text-white`

- **Secondary Button**:
  - Background: White `bg-white`
  - Border: Blue 300 `border border-blue-300`
  - Text: Gray 700 `text-gray-700`
  - Hover: Blue 50 `hover:bg-blue-50`

### Forms
- **Input Background**: White `bg-white`
- **Input Border**: Blue 200 `border border-blue-200`
- **Focus Ring**: Blue 500 `focus:ring-2 focus:ring-blue-500`
- **Focus Border**: Transparent `focus:border-transparent`

### Text
- **Headings**: Gray 900 `text-gray-900`
- **Body**: Gray 700/800 `text-gray-700`
- **Secondary**: Gray 600 `text-gray-600`
- **Tertiary**: Gray 500 `text-gray-500`
- **Links**: Blue 600 `text-blue-600`
- **Highlights**: Blue 700 `text-blue-700`

### Badges & Tags
- **Background**: Blue 100 `bg-blue-100`
- **Border**: Blue 300 `border-blue-300`
- **Text**: Gray 700 `text-gray-700`
- **Hover Border**: Blue 400 `hover:border-blue-400`

### Status Badges
- **Current/Active**:
  - Background: Green 100 `bg-green-100`
  - Border: Green 300 `border-green-300`
  - Text: Green 700 `text-green-700`

- **International**:
  - Background: Indigo 100 `bg-indigo-100`
  - Border: Indigo 300 `border-indigo-300`
  - Text: Indigo 700 `text-indigo-700`

### Icon Backgrounds
- **Blue Gradient**: `from-blue-600 to-cyan-600`
- **Green Gradient**: `from-green-600 to-emerald-600`
- **Purple Gradient**: `from-purple-600 to-pink-600`
- **Orange Gradient**: `from-orange-600 to-amber-600`
- **Indigo Gradient**: `from-indigo-600 to-purple-600`

---

## Tailwind CSS Classes Used

### Background Utilities
```css
bg-white
bg-blue-50
bg-blue-100
bg-blue-200
bg-indigo-50
bg-indigo-100
bg-green-100
bg-green-50
bg-red-100
```

### Text Utilities
```css
text-gray-900
text-gray-800
text-gray-700
text-gray-600
text-gray-500
text-blue-600
text-blue-700
text-green-700
text-red-700
```

### Border Utilities
```css
border-blue-200
border-blue-300
border-blue-400
border-green-300
border-red-300
```

### Shadow Utilities
```css
shadow-sm
shadow-lg
shadow-blue-500/25
shadow-blue-600/30
```

### Gradient Utilities
```css
bg-gradient-to-br
bg-gradient-to-r
from-blue-600 to-indigo-600
from-green-600 to-emerald-600
from-purple-600 to-pink-600
```

---

## Dark Mode (Disabled)

✅ All `dark:` Tailwind prefixes have been removed
✅ Portfolio is now **light-only theme**
✅ No dark mode switcher needed
✅ Cleaner code and smaller bundle

---

**Theme**: Modern White & Blue
**Created**: June 3, 2026
**Status**: Production Ready ✨
