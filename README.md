# Fruitkha - React + Vite + Tailwind CSS

Modern conversion of the Fruitkha HTML template to React with Vite and Tailwind CSS.

## 🚀 Features

- ⚡️ **Vite** - Lightning fast dev server and build tool
- ⚛️ **React 18** - Latest React with hooks
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🧭 **React Router** - Client-side routing
- 📱 **Responsive** - Mobile-first design
- 🎭 **Font Awesome** - Icon library
- 🔄 **Swiper** - Modern touch slider

## 📦 Project Structure

```
fruitkha-react-vite/
├── public/              # Static assets (images, fonts, etc.)
├── src/
│   ├── components/      # Reusable React components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── Loader.jsx
│   ├── pages/          # Page components
│   │   └── Home.jsx
│   ├── assets/         # Project assets
│   ├── App.jsx         # Main App component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles with Tailwind
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🛠️ Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Copy assets from original template:**
   - Copy all images from `fruitkha-1.0.0/assets/img/` to `public/`
   - Copy fonts and other assets as needed

3. **Start development server:**
```bash
npm run dev
```

4. **Build for production:**
```bash
npm run build
```

5. **Preview production build:**
```bash
npm run preview
```

## 🎨 Styling Approach

### Tailwind CSS
This project uses Tailwind CSS for styling with custom configurations:

**Custom Colors:**
- `primary`: #F28123 (Orange)
- `secondary`: #051922 (Dark Blue)
- `orange`: #F28123

**Custom Fonts:**
- `poppins`: For headings
- `opensans`: For body text

### Custom CSS Classes
Some custom utility classes are defined in `src/index.css`:
- `.boxed-btn` - Primary button style
- `.bordered-btn` - Outlined button style
- `.cart-btn` - Cart button style
- `.section-title` - Section heading styles
- And more...

## 🧩 Components

### Header.jsx
- Sticky navigation on scroll
- Mobile responsive menu
- Dropdown menus
- Search overlay
- Shopping cart icon

### Footer.jsx
- Four column layout
- Social media links
- Newsletter subscription
- Copyright information

### Loader.jsx
- Page loading animation
- Auto-hides after 1 second

### Home.jsx
- Hero section with background image
- Features section
- Products grid
- Deal of the month banner
- Testimonials
- About section
- Shop banner
- Latest news
- Logo carousel

## 📱 Responsive Breakpoints

Tailwind's default breakpoints are used:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## 🎯 Adding New Pages

1. Create a new component in `src/pages/`:
```jsx
// src/pages/About.jsx
import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Your content */}
    </div>
  );
};

export default About;
```

2. Add route in `src/App.jsx`:
```jsx
import About from './pages/About';

// In Routes:
<Route path="/about" element={<About />} />
```

## 🖼️ Adding Images

Place images in the `public/` folder and reference them like:
```jsx
<img src="/your-image.jpg" alt="Description" />
```

## 🔧 Customization

### Colors
Edit `tailwind.config.js`:
```js
theme: {
  extend: {
    colors: {
      primary: '#YourColor',
      // ...
    }
  }
}
```

### Fonts
Edit `src/index.css` and `tailwind.config.js`

### Layout
Components are in `src/components/` - modify as needed

## 📝 Converting More Pages

To convert additional HTML pages:

1. Create a new file in `src/pages/`
2. Convert HTML to JSX:
   - `class` → `className`
   - `for` → `htmlFor`
   - Close self-closing tags: `<img />`, `<input />`
   - Convert inline styles to objects
3. Replace Bootstrap classes with Tailwind
4. Add React state and effects as needed
5. Import and add route in App.jsx

## 🚨 Common Issues

### Images not loading
- Ensure images are in `public/` folder
- Use `/image.jpg` not `./image.jpg`

### Styles not applying
- Check Tailwind config includes all file paths
- Verify PostCSS is configured
- Restart dev server after config changes

### Build errors
- Check for syntax errors in JSX
- Ensure all imports are correct
- Verify all dependencies are installed

## 📚 Technologies Used

- [React](https://react.dev/) - UI library
- [Vite](https://vitejs.dev/) - Build tool
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [React Router](https://reactrouter.com/) - Routing
- [Font Awesome](https://fontawesome.com/) - Icons
- [Swiper](https://swiperjs.com/) - Slider

## 🤝 Original Template

Based on the Fruitkha HTML template by [Imran Hossain](https://imransdesign.com/)

## 📄 License

This project maintains the original template's license. Please refer to the original template documentation.

## 🎉 Happy Coding!

For questions or issues, please create an issue in the repository.
