# Managing Nested State in React 👤

React assignment: manage a user profile with nested state using the spread operator for immutable updates.

## 🚀 Getting Started

Open the folder in Visual Studio Code and run:

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

## 📂 Project Structure

```
profile-app/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── src/
    ├── main.jsx           # React entry point
    ├── App.jsx            # Root component
    ├── App.css
    ├── index.css          # Global styles
    ├── UserProfile.jsx    # ⭐ Main assignment component
    └── UserProfile.css    # Component styles
```

## ✅ Requirements Met

- **Nested state** initialized with `name`, `email`, and `address` (street, city, country)
- **`updateAddress` function** accepts street, city, and country parameters
- **Immutable updates** using spread operator at both the outer and nested levels
- **Input fields** for street, city, and country
- **Update button** that triggers `updateAddress` with the current input values
- **Live profile display** below the form reflecting state changes in real time

## 🎓 React Concepts Demonstrated

- `useState` with a nested object
- Functional state updates with the spread operator (`...prevProfile`, `...prevProfile.address`)
- Controlled inputs with `onChange` handlers
- Immutability — never mutating state directly
