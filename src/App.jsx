import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Etapi from './page/Etapi/Etapi.jsx'
import Zakaz from './page/Zakaz/Zakaz.jsx'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Etapi />} />
        <Route path="/zakaz" element={<Zakaz />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
