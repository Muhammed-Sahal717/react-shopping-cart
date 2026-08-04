# 🛒 React Shopping Cart Application

A clean, modern, and beginner-friendly **React Shopping Cart** built with **React.js**, **Vite**, and **React Icons**. This project is specifically designed to demonstrate core React hooks—**`useState`**, **`useReducer`**, and **`useContext`**—alongside top-down prop passing in a structured, readable architecture.

---

## 🌟 Key Features

- **🔍 Live Product Search**: Filter products in real time using the search bar powered by `useState`.
- **🏷️ Category Filtering**: Filter items by categories (`All`, `Electronics`, `Accessories`, `Footwear`).
- **🛍️ Complete Shopping Cart**:
  - Add items to cart (automatically increments quantity if already added).
  - Modify item quantities (`+` / `-` buttons).
  - Auto-remove product when quantity falls below 1.
  - Remove individual products manually.
  - Clear the entire cart with one click.
  - Real-time Total Item Count & Total Price calculations.
- **🌙 Light & Dark Mode**: Seamless theme switching powered by `useContext(ThemeContext)` and CSS custom variables.
- **🎨 Shadcn-Inspired Visual Style (Pure CSS)**: Ultra-clean, modern visual design featuring sharp rectangular corners (`border-radius: 0px`), sleek borders, and responsive grid layouts.

---

## 🧠 Core React Concepts & Architecture

| Concept | Primary Responsibility | Implementation Details |
| :--- | :--- | :--- |
| **`useState`** | Simple & Local UI State | Defined in `App.jsx`: `searchText`, `category`, and `isCartOpen`. Passed down as props. |
| **`useReducer`** | Cart State Management | Centralized cart logic in `cartReducer.js` handling `ADD_TO_CART`, `REMOVE_FROM_CART`, `INCREASE_QUANTITY`, `DECREASE_QUANTITY`, and `CLEAR_CART`. |
| **`useContext` & `useState`** | Application Theme | `ThemeProvider` stores the theme state (`light`/`dark`) with `useState`, while child components (like `Navbar`) consume `theme` and `toggleTheme()` via `useContext(ThemeContext)`. |
| **Props** | Component Data Flow | Explicit unidirectional data flow from parent (`App.jsx`) to child components (`Navbar`, `ProductList`, `ProductCard`, `Cart`). |

---

## 📁 File Structure

```
shopping-cart/
├── public/
├── src/
│   ├── components/
│   │   ├── Cart.jsx            # Shopping cart drawer overlay & item list
│   │   ├── Navbar.jsx          # Header with logo, search bar, theme toggle & cart badge
│   │   ├── ProductCard.jsx     # Individual product card component
│   │   └── ProductList.jsx     # Category pills & product grid with search filtering
│   ├── context/
│   │   └── ThemeContext.jsx    # React Context & Provider for Light/Dark mode
│   ├── data/
│   │   └── products.js         # Mock product database array
│   ├── reducers/
│   │   └── cartReducer.js      # Cart reducer handling state actions
│   ├── App.css                 # Shadcn-inspired CSS layout & component styles
│   ├── App.jsx                 # Main component managing useState & useReducer
│   ├── index.css               # Global CSS reset & Light/Dark theme CSS variables
│   └── main.jsx                # Entry point wrapping <App /> with <ThemeProvider>
├── index.html                  # HTML document template
├── package.json                # Project dependencies & scripts
├── vite.config.js              # Vite configuration
└── README.md                   # Documentation
```

---

## 🛠️ Tech Stack & Dependencies

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Icons**: [React Icons (`react-icons/fi`)](https://react-icons.github.io/react-icons/)
- **Styling**: Pure CSS3 (CSS Custom Properties, Flexbox, CSS Grid) with a Shadcn-inspired visual style.

---

## ⚡ Detailed Implementation & Logics

### 1. Cart Reducer (`reducers/cartReducer.js`)
Cart actions are managed deterministically using a pure reducer function:

```js
export function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const product = action.payload;
      const existingItem = state.find((item) => item.id === product.id);
      if (existingItem) {
        return state.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...state, { ...product, quantity: 1 }];
    }

    case "REMOVE_FROM_CART":
      return state.filter((item) => item.id !== action.payload);

    case "INCREASE_QUANTITY":
      return state.map((item) =>
        item.id === action.payload ? { ...item, quantity: item.quantity + 1 } : item
      );

    case "DECREASE_QUANTITY":
      return state
        .map((item) =>
          item.id === action.payload ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0); // Auto-remove if quantity < 1

    case "CLEAR_CART":
      return [];

    default:
      return state;
  }
}
```

### 2. Theme Context (`context/ThemeContext.jsx` & `App.jsx`)
`ThemeProvider` manages `theme` state (`light`/`dark`) and passes `toggleTheme()` via Context. In `App.jsx`, `useContext(ThemeContext)` binds `data-theme={theme}` directly to the app container wrapper:

```js
// ThemeContext.jsx
export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// App.jsx
const { theme } = useContext(ThemeContext);

return (
  <div className="app-container" data-theme={theme}>
    ...
  </div>
);
```

### 3. Product Filtering Logic (`components/ProductList.jsx`)
Products are filtered using standard JavaScript `.filter()` based on search string and selected category:

```js
const filteredProducts = products.filter((product) => {
  const matchesCategory = category === "All" || product.category === category;
  const matchesSearch =
    product.name.toLowerCase().includes(searchText.toLowerCase()) ||
    product.description.toLowerCase().includes(searchText.toLowerCase());

  return matchesCategory && matchesSearch;
});
```

---

## 🚀 Getting Started

### Prerequisites
Make sure you have **Node.js** (v18 or higher) installed on your system.

### Installation

1. **Clone the repository** (or navigate to project directory):
   ```bash
   cd shopping-cart
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

---

## 📝 License

This project is created for educational and assignment purposes.
