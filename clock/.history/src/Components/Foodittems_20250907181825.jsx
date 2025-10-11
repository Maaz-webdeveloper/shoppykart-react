import React from "react";

const Foodittems = ({ items }) => {
  return (
    <ul className="list-group">
      {items.map((item) => (
        <li className="list-group-item" key={item}>
          {item}
        </li>
      ))}
    </ul>
  );
};

export default Foodittems;
