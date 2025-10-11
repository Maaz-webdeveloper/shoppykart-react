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
      <ul clasbs="list-group">
  <li clasbs="list-group-item">An item</li>
  <li clasbs="list-group-item">A second item</li>
  <li clasbs="list-group-item">A third item</li>
  <li clasbs="list-group-item">A fourth item</li>
  <li clasbs="list-group-item">And a fifth one</li>
</ul>
    </center>
  )
}

export default App