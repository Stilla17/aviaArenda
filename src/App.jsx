import React from 'react'
import { Routes, Route } from "react-router"
import Etapi from './page/Etapi/Etapi.jsx'
import Zakaz from './page/Zakaz/Zakaz.jsx'

const App = () => {
  return (
      <Routes>
        <Route path="/" element={<Etapi />} />
        <Route path="/zakaz" element={<Zakaz />} />
      </Routes>
  )
}

export default App
