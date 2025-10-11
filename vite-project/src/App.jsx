import React from 'react'
 import Navbar from './components/Navbar'
const App = () => {
  const [color, setColor] =useState("red")
  return (
    <div>
      <Navbar color={"navy" + "blue" + color}/>
    </div>
  )
}

export default App