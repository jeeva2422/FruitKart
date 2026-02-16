# Setup Guide - Fruitkha React Vite

## Quick Start (5 Minutes)

### Step 1: Copy Assets
You need to copy the images and assets from the original template to the React project.

```bash
# From the fruitkha-1.0.0 folder, copy:
cp -r assets/img/* ../fruitkha-react-vite/public/
cp assets/img/favicon.png ../fruitkha-react-vite/public/
```

Or manually:
1. Copy all contents of `fruitkha-1.0.0/assets/img/` 
2. Paste into `fruitkha-react-vite/public/`

### Step 2: Install Dependencies
```bash
cd fruitkha-react-vite
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```

Visit http://localhost:3000 in your browser.

## Asset Checklist

Make sure these files are in the `public/` folder:

### Essential Images:
- ✅ logo.png
- ✅ favicon.png
- ✅ hero-bg.jpg
- ✅ a.jpg (deal banner)
- ✅ abt.jpg (about section)

### Product Images:
- ✅ product-img-1.jpg
- ✅ product-img-2.jpg
- ✅ product-img-3.jpg

### News Images:
- ✅ news-bg-1.jpg
- ✅ news-bg-2.jpg
- ✅ news-bg-3.jpg

### Avatar Images:
- ✅ avatar1.png
- ✅ avatar2.png
- ✅ avatar3.png

### Company Logos:
- ✅ 1.png
- ✅ 2.png
- ✅ 3.png
- ✅ 4.png
- ✅ 5.png

## Troubleshooting

### Images not showing?
1. Check that files are in `public/` folder
2. Verify file names match exactly (case-sensitive)
3. Restart the dev server

### Styles look broken?
1. Make sure Tailwind is configured: `tailwind.config.js` exists
2. Check that `index.css` has Tailwind directives
3. Restart dev server after config changes

### Module not found errors?
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Project Structure After Setup

```
fruitkha-react-vite/
├── public/                  # ← All images go here
│   ├── logo.png
│   ├── hero-bg.jpg
│   ├── product-img-1.jpg
│   └── ... (other images)
├── src/
│   ├── components/
│   ├── pages/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── ... (config files)
```

## Next Steps

1. ✅ Copy assets to public/ folder
2. ✅ Run `npm install`
3. ✅ Run `npm run dev`
4. 🎯 Start building!

### Add More Pages

To add About, Shop, Contact pages:

1. Create page component:
```jsx
// src/pages/About.jsx
import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-6">About Us</h1>
        {/* Your content */}
      </div>
    </div>
  );
};

export default About;
```

2. Add route in App.jsx:
```jsx
import About from './pages/About';

// In Routes:
<Route path="/about" element={<About />} />
```

## Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

The optimized files will be in the `dist/` folder.

## Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
1. Push to GitHub
2. Connect repository in Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`

### Manual Deployment
Upload contents of `dist/` folder to your web server.

## Tips

- Keep original HTML files as reference
- Test on multiple browsers
- Mobile-first responsive design
- Optimize images before adding
- Use lazy loading for heavy content

## Support

For issues with:
- React/Vite: Check official docs
- Tailwind: tailwindcss.com/docs
- Original template: Contact original author

Happy coding! 🚀
