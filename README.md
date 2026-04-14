# JavaScript Topics - React Demo App

An interactive React application for learning and demonstrating all major JavaScript concepts with live code examples.

## 📁 Project Structure

```
javascript-topics-demo/
├── src/
│   ├── components/          # React components
│   │   ├── ExampleTabs.jsx
│   │   ├── TabButton.jsx
│   │   ├── CodeSection.jsx
│   │   └── OutputSection.jsx
│   ├── data/
│   │   └── examples.js      # All code examples
│   ├── styles/              # Component styles
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html               # HTML entry point
├── vite.config.js          # Vite configuration
├── package.json
└── README.md
```

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The app will automatically open at `http://localhost:3000`

### 3. Build for Production
```bash
npm run build
```

## 📚 Topics Covered

### Data Types
- **Primitives** - String, Number, Boolean, null, undefined, Symbol
- **Objects** - Objects, Arrays, Functions

### Variables & Scope
- **var, let, const** - Variable declarations
- **Scope & Closure** - Global, function, block scope, closures

### Functions
- **Function Declarations** - Regular and arrow functions
- **Parameters & Callbacks** - Default parameters, callbacks, higher-order functions

### Objects & Arrays
- **Object Creation** - Literals, constructors, Object.create()
- **Array Methods** - map, filter, reduce, find, some, forEach

### OOP & Prototypes
- **Classes** - Class declarations, getters/setters
- **Inheritance** - Class inheritance, prototypal chain

### Async Programming
- **Promises & Async/Await** - Promise handling, async functions
- **Callbacks & Event Loop** - setTimeout, microtask/macrotask queue

### Error Handling
- **try/catch/finally** - Error handling blocks
- **Custom Errors** - Throwing and creating custom error classes

### DOM & Events
- **DOM Manipulation** - Selectors, properties, element creation
- **Event Handling** - Event listeners, delegation, event object

### Operators & Control Flow
- **Operators** - Arithmetic, comparison, logical, ternary
- **Control Flow** - if/else, switch, loops (for, while, do-while)

### ES6+ Features
- **Destructuring & Spread** - Array/object destructuring, spread operator, template literals
- **Modules & Generators** - import/export, generator functions

## 🎯 Features

✅ **Live Code Examples** - 16+ interactive code snippets
✅ **Executable Code** - Run code and see results instantly
✅ **Console Output** - Real-time console.log display
✅ **Error Handling** - Try/catch error display
✅ **Responsive Design** - Works on desktop and tablet
✅ **Modern Stack** - React + Vite + ES Modules

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool & dev server
- **Modern CSS** - Flexbox & Grid
- **Vanilla JavaScript** - Code examples

## 📝 Files

| File | Purpose |
|------|---------|
| `App.jsx` | Main app component |
| `ExampleTabs.jsx` | Tab management & code execution |
| `examples.js` | All code example data |
| `CodeSection.jsx` | Code display component |
| `OutputSection.jsx` | Console output display |

## 🎨 Styling

Each component has its own CSS file in `src/styles/`:
- `ExampleTabs.css` - Tab layout
- `TabButton.css` - Tab button styling
- `CodeSection.css` - Code display styling
- `OutputSection.css` - Output console styling

## 🔧 How It Works

1. **Select a Topic** - Click any tab to view that topic
2. **Read Code** - Code example displays on the left
3. **Run Code** - Click "▶ Run Code" button
4. **See Output** - Results display on the right in console format
5. **Learn** - Repeat with different topics!

## 🎓 Learning Tips

- Start with Primitives and work your way through Data Types
- Use the Control Flow examples before moving to Functions
- Test closures by running the code multiple times
- Observe the Event Loop example carefully - note the execution order
- Experiment! Modify the code and see what happens

## 📦 Adding More Examples

To add a new example, edit `src/data/examples.js`:

```javascript
'Topic Name': {
  title: 'Full Topic Title',
  code: `// Your JavaScript code here
const example = "code";
console.log(example);`
},
```

## 🐛 Troubleshooting

**Port 3000 is already in use?**
```bash
npm run dev -- --port 3001
```

**Dependencies not installing?**
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📄 License

Educational material for learning JavaScript concepts.

## 🤝 Contributing

Feel free to add more examples or improve existing ones!
