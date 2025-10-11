import React from 'react'
import items from './items';
const Foodittems = () => {
      let fooditems = ["Dal", "Roti", "Chawal", "Vegetable", "Fruit"];
  return (
   <ul className="list-group">
        {fooditems.map(item =>   <li key={item} className="list-group-item">{item}</li>
)}

</ul>
  )
}

export default Foodittems