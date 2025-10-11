import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import ClockHeading from './Components/ClockHeading'
import Clockslogan from './Components/Clockslogan'
import CurrentTime from './Components/CurrentTime'

function App() {
  let fooditems = ['DAl', 'roti', 'chawal', 'vegetable', 'fruit'];
  return (
    <center>
      <ClockHeading/>
      <Clockslogan/>
      <CurrentTime/><br />
      <h1>Healthy food</h1>
      <ul className="list-group">
  <li className="list-group-item">DAl</li>
  <li className="list-group-item">roti</li>
  <li className="list-group-item">chawal</li>
  <li className="list-group-item">vegetable</li>
  <li className="list-group-item">fruit</li>
</ul>
    </center>
  )
}

export default App