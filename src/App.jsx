import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout'
import Edituser from './Edituser'
import Users from './Users'
import Createuser from './Createuser'

// json server ->npx json-server --watch backend/data.json --port 4000 

const crudPath = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '/createuser',
        element: <Createuser />
      },
      {
        path: '/edituser/:id',
        element: <Edituser />
      },
      {
        path: '/users',
        element: <Users />
      },
    ]
  }
])

const App = () => {
  return (
    <RouterProvider router={crudPath} />
  )
}

export default App
