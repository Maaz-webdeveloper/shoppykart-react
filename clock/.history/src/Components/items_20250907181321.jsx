import React from 'react'

const Items = ({ item }) => {
  return (
    <li key={item} className="list-group-item">{item}</li>
  )
}

export default items