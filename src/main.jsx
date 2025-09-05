import { StrictMode } from 'react'
import React from 'react';
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css'
import App from './App.jsx'
import Inicio from './inicio.jsx'

createRoot(document.getElementById('root')).render(

  <React.StrictMode>
    <Router>
       <Routes>
         <Route path='/Inicio' element={<Inicio></Inicio>}></Route>
          <Route path='/' element={<App></App>}></Route>
    </Routes>
    </Router>
  </React.StrictMode>,
)
