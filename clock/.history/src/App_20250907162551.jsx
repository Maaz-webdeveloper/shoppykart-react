import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import ClockHeading from './Components/ClockHeading'
import Clockslogan from './Components/Clockslogan'
import CurrentTime from './Components/CurrentTime'

function App() {
  let fooditems = ["Dal", "Roti", "Chawal", "Vegetable", "Fruit"];
  return (
    <center>
      <ClockHeading/>
      <Clockslogan/>
      <CurrentTime/><br />
      <h1>Healthy Foods</h1>
      <ul className="list-group">
        {fooditems.map(item => <li className="list-group-item" key={item}>{item}</li>)}
      </ul>
    </center>
  )
}

export default App