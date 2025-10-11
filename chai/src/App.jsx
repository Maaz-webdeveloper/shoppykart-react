import React, { useState } from 'react'
import Card from './components/Card'

function App() {
  const [value, setValue] = useState(0)
  const [multipliedValue, setMultipliedValue] = useState(0)

  const multiplyByFive = () => {
    setMultipliedValue(value * 5)
    setValue(value + 1)
  }
  return (
    <>
      {/* <Card btnText="Join Now"/>
      <Card/> */}
      <h1>Main value: {value}</h1>
      <button onClick={multiplyByFive}>Click to multiply by 5</button>
      <h2>Multiplied value: {multipliedValue} </h2>
    </>
  )
}

export default App