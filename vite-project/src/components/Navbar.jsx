import React from 'react'
 import { useEffect } from 'react'
const Navbar = (color) => {
    useEffect(() => {
      alert('Navbar mounted');
    }, [color])
    return(
        <div>heloo {color}</div>
    )
}

export default Navbar