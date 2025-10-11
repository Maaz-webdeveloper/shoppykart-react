import React from 'react'

const CurrentTime = () => {
    let time = new Date();
  return (
    <p>This is the Current Time: {time.to}</p>
  )
}

export default CurrentTime