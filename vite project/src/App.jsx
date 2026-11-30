import { useState } from 'react'
import './App.css'
import { createBrowserRouter ,RouterProvider } from 'react-router-dom'
import Home from './home/Home'
import About from './About'
import Hero from './Hero'

import NotFound from './NotFound/NotFound'
import Layout from './Layout/Layout'



const router = createBrowserRouter([
    {path:"/" ,element:<Layout/>, children:[
      {index: true , element:<Home/> },
      {path:"About" , element:<About/> },
      {path:"Hero" , element:<Hero/> },
      {path:"*" , element:<NotFound/> },
    ]  },
  ])

function App() {

  

 
  

  return (

    <>
    <RouterProvider router={router} ></RouterProvider>
      
          
    </>
  )
}

export default App
