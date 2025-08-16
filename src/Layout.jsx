import React from 'react'
import {NavLink,Link,Outlet} from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

const Layout = () => {
  return (
    <div>
      <Toaster/>
        <h2>CRUD OPERATION</h2>
      <ul>
        <li><NavLink to='/createuser'
         style={({ isActive }) => {
          return {
            color: isActive ? "red" : "black",
            textDecoration: isActive ? "underline" : "none"
          }         
         }}>Create User</NavLink>
        </li>

        <li ><NavLink to='/users'
         style={({ isActive }) => {
          return {
            color: isActive ? "red" : "black",
            textDecoration: isActive ? "underline" : "none"
          }         
         }}
        >Users</NavLink></li>
      </ul>
      <hr />
      <Outlet/>
    </div>
  )
}

export default Layout
