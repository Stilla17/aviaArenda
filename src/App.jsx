import React from 'react'
import Header from './Components/Header/Header'

import About1 from './Components/About1/About1'
import About from './Components/About/About'
import Centre from './Components/Centre/Centre'
import Sharq from './Components/Sharq/Sharq'
import Boks from './Components/Boks/Boks'
import Book from './Components/Book/Book'
import AboutF from './Components/AboutF/AboutF'
import Footer from './Components/Footer/Footer'


const App = () => {
  return (
    <div>
       <Header />
       <About />
       <About1 />
       <Centre />
       <Sharq />
       <Boks />
       <Book />
       <AboutF />
       <Footer />
    </div>
  )
}

export default App