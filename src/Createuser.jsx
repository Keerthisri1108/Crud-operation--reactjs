import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

const Createuser = () => {
  const [state, setState] = useState({
    fname: "",
    email: "",
  });

  const { fname, email } = state;
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setState({ ...state, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { fname, email };
    axios
      .post("http://localhost:4000/employees", payload)
      .then(() => {
        toast.success("User data successfully submitted");
        navigate("/users");
      })
      .catch(() => {
        toast.error("Something went wrong!");
      });
  };

  return (
    <div>
      <h2>Create User</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="fname">First Name</label>
          <input type="text"
           id="fname" 
           name="fname" 
           value={fname} 
           onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input type="text" 
          id="email"
          name="email" 
          value={email}
           onChange={handleChange} />
        </div>
        <button type="submit">Create User</button>
      </form>
    </div>
  );
};
export default Createuser;
