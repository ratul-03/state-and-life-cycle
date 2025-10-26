# 🧮 Simple Counter App

A beginner-friendly React project to learn and practice **useState** hook.  
This app allows users to increase, decrease, and reset a counter value in real-time.

---

## 🚀 Overview

The **Simple Counter App** demonstrates the concept of **React state management**.  
It’s an ideal project for beginners who are just learning how to use `useState()` and handle user interactions in React.

---

## 🧰 Technologies Used

- ⚛️ React.js  
- 💻 JavaScript (ES6+)  
- 🧱 HTML + JSX  
- 🎨 CSS (Inline Styling)

---

## 📦 Setup Instructions

### Step 1: Create a React App
```bash
npx create-react-app counter-app
cd counter-app
npm start
```

### Step 2: Add Counter Component
Create a new file:  
`src/Counter.jsx`

Paste the following code:
```jsx
import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Simple Counter App</h1>
      <h2>{count}</h2>
      <div style={{ marginTop: "20px" }}>
        <button onClick={() => setCount(count + 1)}>Increase</button>
        <button onClick={() => setCount(count - 1)}>Decrease</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
};

export default Counter;
```

### Step 3: Use It in App.jsx
```jsx
import Counter from "./Counter";

function App() {
  return <Counter />;
}

export default App;
```

---

## 🧠 How It Works

1. **useState Hook**  
   - Declares a state variable `count` with initial value `0`.
   - `setCount` updates the value when buttons are clicked.

2. **Event Handlers**  
   - `Increase`: Adds +1 to count  
   - `Decrease`: Subtracts -1 from count  
   - `Reset`: Resets count to 0

3. **Dynamic UI Update**  
   Whenever `count` changes, React re-renders the UI instantly.

---

## 🎨 Example Output

```
Simple Counter App
[ 0 ]

[Increase] [Decrease] [Reset]
```
> Click the buttons to see the counter update live!

---

## 🌟 Bonus Challenges

Try adding these features to level up your skills:

- Show “Limit Reached!” if count > 100  
- Save count value in **localStorage**  
- Add a **Dark/Light Mode** toggle  
- Add smooth CSS animations  

---

## 🎯 Learning Outcomes

✅ Understanding of **React useState Hook**  
✅ Handling **Events and State Updates**  
✅ Creating a **Dynamic UI**  
✅ Building confidence with **React basics**

---

## 👨‍💻 Author

**MD Arifin Hasan Ratul**  
Guided by a Senior Software Engineer  
📅 *October 2025*  

---

> “The best way to learn React is to build small, functional projects.”
