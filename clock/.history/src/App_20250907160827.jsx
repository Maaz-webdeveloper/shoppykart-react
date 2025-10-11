import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import ClockHeading from './Components/ClockHeading'
import Clockslogan from './Components/Clockslogan'
import CurrentTime from './Components/CurrentTime'

function App() {
  return (
    <center>
      <ClockHeading/>
      <Clockslogan/>
      <CurrentTime/>
      <br />
      <h1>Healthy Foods</h1>
      let fruititems = ['Dal', 'Roti', 'Chawal', 'Vegetable', 'Fruit'];
      <ul className="list-group">
  <li className="list-group-item">Dal</li>
  <li className="list-group-item">Roti</li>
  <li className="list-group-item">Chawal</li>
  <li className="list-group-item">Vegetable</li>
  <li className="list-group-item">Fruit</li>
</ul>
    </center>
  )
}

export default App