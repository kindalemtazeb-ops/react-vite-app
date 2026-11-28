import { useState } from 'react';
import './App.css';

function App() {
  // State: stores the current count (starts at 0)
  const [count, setCount] = useState(0);

  // Event handlers: functions that update the state
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div style={{ textAlign: 'center', marginTop: '60px', fontFamily: 'sans-serif' }}>
      <h1>React + Vite Counter</h1>
      <h2>Current Count: {count}</h2>

      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button onClick={decrement}>- Decrease</button>
        <button onClick={reset}>Reset</button>
        <button onClick={increment}>+ Increase</button>
      </div>
    </div>
  );
}

export default App;