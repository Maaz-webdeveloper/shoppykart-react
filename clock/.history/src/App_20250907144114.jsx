import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'

import ClockHeading from './Components/ClockHeading'
import Clockslogan from './Components/Clockslogan'
import CurrentTime from './Components/CurrentTime'

function App() {
  return (
    <div>
      <ClockHeading/>
      <Clockslogan/>
      <CurrentTime/>
    </div>
  )
}

export default App