import React from 'react'

const Errormesage = ({ items }) => {
  return (
    <>      {items.length === 0 ? <p>No food items available.</p> : null}
</>
  )
}

export default Errormesage