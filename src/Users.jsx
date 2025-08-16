import React, { useState } from 'react'
import { useEffect} from 'react'
import axios from 'axios'

import { MdDelete } from "react-icons/md";
import { MdUpdate } from "react-icons/md";
import { Link } from 'react-router-dom';
const Users = () => {
   let [users,setUsers]=useState([])
   
   
  async function getData(){
         let response=await axios.get("http://localhost:4000/employees")
        console.log(response)
        let{data}=(response);
        console.log(data);
        setUsers(data)
  }
          
    useEffect(()=>{
        getData()
    },[])

        let handleDelete=(id)=>{
                axios.delete(`http://localhost:4000/employees/${id}`)
                .then(()=>{
                    getData()
                })

            }
        return (
            <>
            <h2>Users</h2>
            <table>
                <thead>
                <tr>
                    <th>FirstName</th>
                    <th>Email Id</th>
                    <th>Update</th>
                    <th>Delete</th>
                </tr>
                </thead>
                <tbody>
                {users.map((value) => {
                    return (
                    <tr key={value.id}>
                        <td>{value.fname}</td>
                        <td>{value.email}</td>
                        {/* used to change icon as dyanamic icon  */}
                        <td><Link to={`/edituser/${value.id}`}> <MdUpdate /> </Link></td>
                        {/* <td> <MdUpdate /></td> */}
                        <td><span><MdDelete onClick={()=>handleDelete(value.id)} /></span></td>
                    </tr>
                    );
                })}
                </tbody>
            </table>
            </>
        )
}

export default Users
