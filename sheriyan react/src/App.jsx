import React from "react";
import Card from "./Card";

const App = () => {
  const user = [
    {
      name: "Maaz Ahmed",
      city: "Karachi",
      age: 24,
      profession: "Web Developer",
      profile_photo: "https://randomuser.me/api/portraits/men/1.jpg",
    },
    {
      name: "Sara Khan",
      city: "Lahore",
      age: 22,
      profession: "UI/UX Designer",
      profile_photo: "https://randomuser.me/api/portraits/women/2.jpg",
    },
    {
      name: "Ali Raza",
      city: "Islamabad",
      age: 27,
      profession: "Mobile App Developer",
      profile_photo: "https://randomuser.me/api/portraits/men/3.jpg",
    },
    {
      name: "Fatima Noor",
      city: "Faisalabad",
      age: 25,
      profession: "Data Analyst",
      profile_photo: "https://randomuser.me/api/portraits/women/4.jpg",
    },
    {
      name: "Hassan Malik",
      city: "Rawalpindi",
      age: 29,
      profession: "Software Engineer",
      profile_photo: "https://randomuser.me/api/portraits/men/5.jpg",
    },
  ];
  return (
    <div>
      <div className="p-10">
        <Card />
        {user.map(function (elem, idx) {
          return (
            <Card
              key={idx}
              username={elem.name}
              age={elem.age}
              city={elem.city}
              profile_photo={elem.profile_photo}
              profession={elem.profession}
            />
          );
        })}
      </div>
    </div>
  );
};

export default App;
