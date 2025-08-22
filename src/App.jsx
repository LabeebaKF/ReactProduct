import React from 'react'
import Home from './components/ReactProduct'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import AddProduct from './components/AddProduct'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/add' element={<AddProduct/>} />
      </Routes>

    </div>
  )
}

export default App
