import React from 'react'

import About from './Pages/About'
import Home from './Pages/Home'
import Chairmendesk from './Pages/Chairmendesk'
import Directormessage from './Pages/Directormessage'
import Principalmessage from './Pages/Principalmessage'
import Academicmentordesk from './Pages/Academicmentordesk'
import Campus from './Pages/Campus'
import Sportscomplex from './Pages/Sportscomplex'
import Apple from './Pages/Apple'
import Transport from './Pages/Transport'
import Library from './Pages/Library'
import Dining from './Pages/Dining'
import Auditorium from './Pages/Auditorium'
import Laboratories from './Pages/Laboratories'
import Smartclasses from './Pages/Smartclasses'
import Artisticarea from './Pages/Artisticarea'
import Schoolrules from './Pages/Schoolrules'
import Booklist from './Pages/Booklist'
import Holidaylist from './Pages/Holidaylist'
import Annualcalendar from './Pages/Annualcalendar'
import Event from './Pages/Event'
import Processandguidelines from './Pages/Processandguidelines'
import Admissions from './Pages/Admissions'
import TC from './Pages/TC'
import CBSE from './Pages/CBSE'
import Earlyyears from './Pages/Earlyyears'
import Middle from './Pages/Middle'
import Secondary from './Pages/Secondary'
import Contact from './Pages/Contact'
import AdminPanel from './Pages/AdminPanel'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/About' element={<About />} />
        <Route path='/Chairmendesk' element={<Chairmendesk />} />
        <Route path='/Directormessage' element={<Directormessage />} />
        <Route path='/Principalmessage' element={<Principalmessage />} />
        <Route path='/Academicmentordesk' element={<Academicmentordesk />} />
        <Route path='/Campus' element={<Campus />} />
        <Route path='/Sportscomplex' element={<Sportscomplex />} />
        <Route path='/Apple' element={<Apple />} />
        <Route path='/Transport' element={<Transport />} />
        <Route path='/Library' element={<Library />} />
        <Route path='/Contact' element={<Contact />} />
        <Route path='/Dining' element={<Dining />} />
        <Route path='/Auditorium' element={<Auditorium />} />
        <Route path='/Laboratories' element={<Laboratories />} />
        <Route path='/Smartclasses' element={<Smartclasses />} />
        <Route path='/Artisticarea' element={<Artisticarea />} />
        <Route path='/Schoolrules' element={<Schoolrules />} />
        <Route path='/Booklist' element={<Booklist />} />
        <Route path='/Holidaylist' element={<Holidaylist />} />
        <Route path='/Annualcalendar' element={<Annualcalendar />} />
        <Route path='/Event' element={<Event />} />
        <Route path='/Processandguidelines' element={<Processandguidelines />} />
        <Route path='/Admissions' element={<Admissions />} />
        <Route path='/TC' element={<TC />} />
        <Route path='/CBSE' element={<CBSE />} />
        <Route path='/Earlyyears' element={<Earlyyears />} />
        <Route path='/Middle' element={<Middle />} />
        <Route path='/Secondary' element={<Secondary />} />
        <Route path='/admin' element={<AdminPanel />} />
      </Routes>
    </BrowserRouter>


  )
}

export default App;