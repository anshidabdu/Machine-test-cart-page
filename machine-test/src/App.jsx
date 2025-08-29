import React from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import Cart from './Pages/Cart'
import { Link } from 'react-router-dom'

function App() {
  return (
   <Router>
       <nav className='nav-bar'>
        <Link className='nav' to="/" >Home</Link>
        <Link className='nav' to="/cart" >Cart</Link>
      </nav>
     
     <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/cart' element={<Cart/>}/>
     </Routes>
   </Router>
  )
}

export default App