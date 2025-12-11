import React from 'react'
import {RouterProvider } from 'react-router-dom'
import {Routers} from './routes/Routers.jsx'
import './assets/styles/style.css'
const App = () => {
  return (
    <RouterProvider router={Routers}/>
  )
}

export default App
