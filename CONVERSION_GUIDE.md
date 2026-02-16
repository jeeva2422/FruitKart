# HTML to JSX Conversion Guide

## Key Differences Between HTML and JSX

### 1. Attribute Names

| HTML | JSX |
|------|-----|
| `class="btn"` | `className="btn"` |
| `for="input"` | `htmlFor="input"` |
| `tabindex="1"` | `tabIndex="1"` |
| `onclick="fn()"` | `onClick={fn}` |
| `onchange="fn()"` | `onChange={fn}` |

### 2. Self-Closing Tags
```jsx
// HTML
<img src="image.jpg">
<input type="text">
<br>

// JSX
<img src="image.jpg" />
<input type="text" />
<br />
```

### 3. JavaScript Expressions
```jsx
// HTML
<div>Hello World</div>

// JSX
<div>{variableName}</div>
<div>{2 + 2}</div>
<div>{condition ? 'Yes' : 'No'}</div>
```

### 4. Inline Styles
```jsx
// HTML
<div style="color: red; font-size: 16px"></div>

// JSX
<div style={{ color: 'red', fontSize: '16px' }}></div>
```

### 5. Comments
```jsx
// HTML
<!-- This is a comment -->

// JSX
{/* This is a comment */}
```

### 6. Multiple Elements
```jsx
// Must wrap in a single parent or fragment
// Option 1: Wrapper div
<div>
  <h1>Title</h1>
  <p>Text</p>
</div>

// Option 2: Fragment
<>
  <h1>Title</h1>
  <p>Text</p>
</>
```

## Converting Bootstrap to Tailwind

### Container
```html
<!-- Bootstrap -->
<div class="container">...</div>

<!-- Tailwind -->
<div className="container mx-auto px-4">...</div>
```

### Grid System
```html
<!-- Bootstrap -->
<div class="row">
  <div class="col-md-6">...</div>
  <div class="col-md-6">...</div>
</div>

<!-- Tailwind -->
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  <div>...</div>
  <div>...</div>
</div>
```

### Buttons
```html
<!-- Bootstrap -->
<button class="btn btn-primary">Click</button>

<!-- Tailwind -->
<button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
  Click
</button>
```

### Flexbox
```html
<!-- Bootstrap -->
<div class="d-flex align-items-center justify-content-between">

<!-- Tailwind -->
<div className="flex items-center justify-between">
```

### Spacing
```html
<!-- Bootstrap -->
<div class="mt-3 mb-4 p-5">

<!-- Tailwind -->
<div className="mt-3 mb-4 p-5">
<!-- Same names but different scale! -->
```

### Text Alignment
```html
<!-- Bootstrap -->
<div class="text-center">
<div class="text-right">

<!-- Tailwind -->
<div className="text-center">
<div className="text-right">
```

### Display
```html
<!-- Bootstrap -->
<div class="d-none d-md-block">

<!-- Tailwind -->
<div className="hidden md:block">
```

## Step-by-Step Conversion Process

### Step 1: Set Up Structure
```jsx
import React from 'react';

const ComponentName = () => {
  return (
    <div>
      {/* Your content here */}
    </div>
  );
};

export default ComponentName;
```

### Step 2: Copy HTML Content
- Copy HTML between `<body>` tags
- Paste into return statement

### Step 3: Convert Attributes
1. Replace `class` with `className`
2. Replace `for` with `htmlFor`
3. Close self-closing tags

### Step 4: Handle Links
```jsx
// Replace <a href="page.html">
import { Link } from 'react-router-dom';

<Link to="/page">Link Text</Link>
```

### Step 5: Convert Styles
```jsx
// Replace Bootstrap classes with Tailwind
// Or use custom CSS classes defined in index.css
<div className="bg-orange text-white px-8 py-4 rounded-md">
```

### Step 6: Add Interactivity
```jsx
const [isOpen, setIsOpen] = useState(false);

<button onClick={() => setIsOpen(!isOpen)}>
  Toggle
</button>
```

## Common Patterns

### Mapping Arrays
```jsx
const items = ['Item 1', 'Item 2', 'Item 3'];

{items.map((item, index) => (
  <div key={index}>{item}</div>
))}
```

### Conditional Rendering
```jsx
{condition && <div>Show if true</div>}

{condition ? <div>True</div> : <div>False</div>}
```

### Forms
```jsx
const [value, setValue] = useState('');

<input
  type="text"
  value={value}
  onChange={(e) => setValue(e.target.value)}
  className="border px-4 py-2"
/>
```

### Images
```jsx
// In public folder
<img src="/image.jpg" alt="Description" />

// Import from src
import logo from './assets/logo.png';
<img src={logo} alt="Logo" />
```

## Tailwind Cheat Sheet

### Colors
```
bg-orange  text-white  border-gray-300
```

### Spacing
```
p-4   px-8   py-4   m-4   mx-auto   mt-8   mb-4
```

### Sizing
```
w-full  h-64  max-w-3xl  min-h-screen
```

### Flexbox
```
flex  items-center  justify-center  space-x-4  gap-4
```

### Grid
```
grid  grid-cols-3  gap-4  col-span-2
```

### Typography
```
text-xl  font-bold  text-center  leading-relaxed
```

### Effects
```
hover:bg-blue-600  transition-colors  shadow-lg  rounded-md
```

### Responsive
```
md:flex  lg:grid-cols-4  hidden md:block
```

## Tips for Clean Conversion

1. **One component at a time** - Don't try to convert everything at once
2. **Keep original files** - Reference the HTML when needed
3. **Test frequently** - Check in browser after each component
4. **Use components** - Break large pages into smaller components
5. **State management** - Add React state for interactive features
6. **Semantic HTML** - Use proper HTML5 tags (header, nav, section, footer)
7. **Accessibility** - Add aria labels and alt text
8. **Performance** - Lazy load images and code split

## Example Conversion

### Original HTML
```html
<div class="container">
  <div class="row">
    <div class="col-md-6">
      <h2 class="text-primary">Hello</h2>
      <a href="about.html" class="btn btn-primary">Learn More</a>
    </div>
  </div>
</div>
```

### Converted JSX
```jsx
import { Link } from 'react-router-dom';

const Example = () => {
  return (
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div>
          <h2 className="text-orange text-3xl font-bold mb-4">Hello</h2>
          <Link 
            to="/about" 
            className="inline-block bg-orange text-white px-6 py-3 rounded-md hover:bg-secondary transition-colors"
          >
            Learn More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Example;
```

## Resources

- [React Docs](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [HTML to JSX Compiler](https://transform.tools/html-to-jsx)
- [Tailwind Classes](https://nerdcave.com/tailwind-cheat-sheet)

Happy converting! 🎉
