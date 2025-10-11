import React, { useState } from "react";
// import Navbar from "../components/Navbar";

export default function Home() {
  let [formdata, setFormdata] = useState({
    uname: "",
    uemail: "",
    uphone: "",
    umessage: "",
    index: "",
  });
  let [userdata, setUserdata] = useState([]);
  let getvalue = (event) => {
    let olddata = { ...formdata };
    let inputname = event.target.name;
    let inputvalue = event.target.value;
    olddata[inputname] = inputvalue;
    setFormdata(olddata);
  };
  let handlesubmit = (event) => {
    event.preventDefault();

    let currentuserformdata = {
      uname: formdata.uname,
      uemail: formdata.uemail,
      uphone: formdata.uphone,
      umessage: formdata.umessage,
    };

    if (formdata.index === "") {
      let emailExists = userdata.filter((v) => v.uemail === formdata.uemail);
      if (emailExists) {
        alert("Email already exists");
      } else {
        setUserdata([...userdata, currentuserformdata]);
        setFormdata({
          uname: "",
          uemail: "",
          uphone: "",
          umessage: "",
          index: "",
        });
      }
    } else {
      let index = formdata.index;
      let updatedData = [...userdata];
      updatedData[index] = currentuserformdata;
      setUserdata(updatedData);
      setFormdata({
        uname: "",
        uemail: "",
        uphone: "",
        umessage: "",
        index: "",
      });
    }
  };

  let editrow = (indexno) => {
    let getdata = userdata.filter((v, i) => i === indexno)[0];
    getdata["index"] = indexno;
    setFormdata(getdata);
  };
  let deleterow = (indexno) => {
    let remaining = userdata.filter((v, i) => i !== indexno);
    setUserdata(remaining);
  };
  return (
    <div>
      {/* <Navbar /> */}
      <h1>Home Page</h1>
      {userdata.length}
      <form onSubmit={handlesubmit}>
        <label htmlFor="">User Name</label>
        <input
          type="text"
          onChange={getvalue}
          name="uname"
          value={formdata.uname}
        />
        <label htmlFor="">email</label>
        <input
          type="text"
          onChange={getvalue}
          name="uemail"
          value={formdata.uemail}
        />
        <label htmlFor="">Phone</label>
        <input
          type="text"
          onChange={getvalue}
          name="uphone"
          value={formdata.uphone}
        />
        <label htmlFor="">message</label>
        <textarea
          type="text"
          onChange={getvalue}
          name="umessage"
          value={formdata.umessage}
        />
        <button>{formdata.index !== "" ? "Update" : "Save"}</button>
      </form>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Message</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {userdata.length >= 1 ? (
            userdata.map((obj, i) => {
              return (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{obj.uname}</td>
                  <td>{obj.uemail}</td>
                  <td>{obj.uphone}</td>
                  <td>{obj.umessage}</td>
                  <td>
                    <button onClick={() => editrow(i)}>Edit</button>
                    <button onClick={() => deleterow(i)}>Delete</button>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={6}>No Data Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
