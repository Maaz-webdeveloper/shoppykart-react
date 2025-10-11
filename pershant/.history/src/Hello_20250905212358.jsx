import React from "react";

function Hello() {
  let myname = "pershant";
  let fullname = () => {
    return 'uncle pershant'
  }
  return (
    <h3>My {myname} name is {fullname()} </h3>
  );
}

export default Hello;
