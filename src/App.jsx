import { useState } from 'react'
import './App.css'
import axios from "axios";
import { Route, Routes, useNavigate, Link } from 'react-router-dom';
import SIgnin from './SIgnin';
import Login from './Login';


function App() {

  return (
    <Routes>
      <Route path='/' element={<Login />}></Route>
      <Route path='/Signin' element={<SIgnin />} />
    
    </Routes>


  )
}

export default App
