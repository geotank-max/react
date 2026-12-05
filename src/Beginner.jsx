import React, { useState } from 'react';

export default function Beginner() {
  const [count, setCount] = useState(0);

  const [name , setName] = useState('laksdjdkfajs');

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif'}}>
      <h1>React useState Basics</h1>
      <div style={{ marginBottom: '20px'}}>
        <h2>Counter: {count}</h2>
        <button onClick={() => setCount(count + 1)}>+</button>
        <button onClick={() => setCount(count - 1)} style={{ margin: '0 10px'}}>-</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>

    <hr />

    <div style={{ marginTop: '20px'}}>
      <h2>Live Text Input</h2>
      <input 
        type="text" 
        placeholder='Type your name...'
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>Hello, {name ? name: 'stranger'}!</p>
    </div>
    </div>
  )
}