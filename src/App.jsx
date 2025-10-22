import React from 'react'
import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import About from './pages/About'
import Store from './pages/Store'
import Contact from './pages/Contact'
import CoursesDetails from './pages/CourseDetails'
import Gallery from './pages/Gallery'

const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/About' element={<About />} />
        <Route path='/Store' element={<Store />} /> 
        <Route path='/CourseDetails/:Id' element={<CoursesDetails />}/>
        <Route path='/Gallery' element={<Gallery />} />
        <Route path='/Contact' element={<Contact />} />
      </Routes>
    </>
  )
}

export default App