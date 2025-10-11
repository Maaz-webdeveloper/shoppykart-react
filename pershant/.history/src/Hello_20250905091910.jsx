import React from 'react'

function Hello() {
    let myname = "pershant"
    let fullname = () => {
        return '"\pershant kumar gupta";'
    }
  return (
                 <h3>My name is {fullname} </h3>
  )
}

export default Hello