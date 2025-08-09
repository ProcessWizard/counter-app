import React, { useState, useEffect } from 'react'
//Counter App Function with state setters, useState and useEffect
let CounterApp: React.FC = () => {
  let [count, setCount] = useState<number>(0)
  let [stepValue, setStepValue] = useState<number>(1)
  let [countHistory, setCountHistory] = useState<number[]>([0])
  let [saved, setSaved] = useState<boolean>(false)
//History Tracking
   let updateCount = (newCount: number) => {
    setCount(newCount)
    setCountHistory(prev => [...prev, newCount])
    setSaved(true)

    setTimeout(() => setSaved(false), 1500)
  }

  let increment = () => updateCount(count + stepValue)
  let decrement = () => updateCount(count - stepValue)
  let reset = () => {
    setCount(0)
    setCountHistory([0])
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

    useEffect (() => {
    let handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') {
        increment()
      } else if (e.key === 'ArrowDown') {
        decrement()
      }
    }
    //Keyboard Event Listeners
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [count, stepValue])

 return (
  <div style={{
      maxWidth: '320px',
      margin: '41px auto',
      padding: '20px',
      textAlign: 'center',
      background: '#333',
      color: '#fff',
      borderRadius: '7px',
      fontFamily: 'sans-serif'
    }}>
        <h1>Counter</h1>

      <h2>Current Count: {count}</h2>

      <div style={{ marginBottom: '16px' }}>
        <button onClick={decrement}>Decrement</button>
        <button onClick={increment} style={{ margin: '0 8px' }}>
          Increment
        </button>
        <button
          onClick={reset}
          style={{ background: 'red', color: '#fff' }}
        >
          Reset
        </button>
      </div>

      <p>Step Value: {stepValue}</p>

      {saved && <p>Changes Saved.</p>}

      <h3>Count History:</h3>
      <ul style={{ textAlign: 'left', maxHeight: '120px', overflowY: 'auto' }}>
        {countHistory.map((value, idx) => (
          <li key={idx}>{value}</li>
        ))}
      </ul>

      <p style={{ marginTop: '12px', fontSize: '0.9em' }}>
        Use ArrowUp to increment and ArrowDown to decrement.
      </p>
    </div>
  )
      
}
export default CounterApp