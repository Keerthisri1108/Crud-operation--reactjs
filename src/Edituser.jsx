import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-hot-toast'

const Edituser = () => {
  const [state, setState] = useState({
    fname: "",
    email: "",
  });
 

  

  const { fname, email } = state
  const navigate = useNavigate()
  const handleChange = (e) => {
    const { name, value } = e.target;
    setState({ ...state, [name]: value });
  };

  // let Parameter=useParams()
  // console.log(Parameter.id);
  
  const parameter = useParams()
  console.log(parameter);
  const { id } = parameter
  console.log(id);

  useEffect(() => {
    axios.get(`http://localhost:4000/employees/${id}`)
      .then(Response => {
        console.log(Response.data);
        setState(Response.data)
      })
  }, [id])

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = state
    console.log(payload);
    axios.put(`http://localhost:4000/employees/${id}`, payload)
      .then(() => {
        toast.success("Data updated successfully");
        navigate("/users");
      }).catch(() => {
        toast.error("Failed to update data.");
      })
  }

  return (
    <div>
      <h2>Edit User</h2>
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
        <button type="submit">Update User</button>
      </form>
    </div>
  );



}
export default Edituser
