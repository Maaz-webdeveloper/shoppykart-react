import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import ClockHeading from "./Components/ClockHeading";
import Clockslogan from "./Components/Clockslogan";
import CurrentTime from "./Components/CurrentTime";
import Foodittems from "./Components/Foodittems";
import Errormesage from "./Components/Errormesage";

function App() {
  // let fooditems = ["Dal", "Roti", "Chawal", "Vegetable", "Fruit"];
  return (
    <center>
      <ClockHeading />
      <Clockslogan />
      <CurrentTime />
      <br />
      <h1>Healthy Foods</h1>
      <Foodittems items={fooditems} />
      <Errormesage items={fooditems} />
    </center>
  );
}

export default App;
