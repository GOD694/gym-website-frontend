import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { lazy } from 'react'


import Register from './components/pages/Register'
import Login from './components/pages/Login'
import Home from './components/pages/Home'
import Navbar from './components/layout/Navbar'
import Bmi from './components/pages/Bmi'
import Logout from './components/pages/Logout'
import Form from './components/pages/Form'

const App = () => {
  return (
   <>
  

<Navbar />

  <Routes>
    <Route path='/' element={ <Home />}/>
    <Route path='/bmi' element={ <Bmi />}/>
    <Route path='/register' element={<Register />}/>
    <Route path='/logout' element={<Logout />}/>
    <Route path='/login' element={<Login />}/>
    <Route path='/contact' element={<Form />}/>
  </Routes>

   </>
  )
}

export default App