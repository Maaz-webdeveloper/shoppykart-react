import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import ClockHeading from './Components/ClockHeading'
import Clockslogan from './Components/Clockslogan'
import CurrentTime from './Components/CurrentTime'

function App() {
  let fooditems = ["Dal", "Roti", "Chawal", "Vegetable", "Fruit"];
  // let fooditems =[];
  if(fooditems.length === 0) {
    return <p>No food items available.</p>;
  }
  return (
    <center>
      <ClockHeading/>
      <Clockslogan/>
      <CurrentTime/><br />
      <h1>Healthy Foods</h1>
      {fooditems.length === 0 ? <p>No food items available.</p> : null}
      <ul className="list-group">
        {fooditems.map(item =>   <li key={item} className="list-group-item">{item}</li>
)}

</ul>
    </center>
  )
}

export default App