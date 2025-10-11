import React from 'react'
import items from './items';
const Foodittems = () => {
      let fooditems = ["Dal", "Roti", "Chawal", "Vegetable", "Fruit"];
  return (
   <ul className="list-group">
        {fooditems.map(item =>   
        <Items/>
)}

</ul>
  )
}

export default Foodittems