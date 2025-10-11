import React from 'react'

const Foodittems = () => {
  return (
   <ul className="list-group">
        {fooditems.map(item =>   <li key={item} className="list-group-item">{item}</li>
)}

</ul>
  )
}

export default Foodittems