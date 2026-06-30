import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Layout from './components/Layout/Layout'
import Home from './components/Home/Home'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from './components/About/About'
import AboutNav from './components/AboutNav/AboutNav'
import ProjectsNav from './components/PorjectsNav/ProjectsNav'
import ContactNav from './components/ContactNav/ContactNav'
import { Toaster } from "sonner";

const App = () => {


  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          path:'/',
          element: <Home />
        },
        {
          path: '/about',
          element: <AboutNav />
        },
        {
          path: '/projects',
          element: <ProjectsNav />
        },
        {
          path: '/contact',
          element: <ContactNav />
        },
        

      ]

    }

    ]
  )
  return<><RouterProvider router={router} />
   <Toaster richColors position="top-center" />
  </>
  
}

export default App
