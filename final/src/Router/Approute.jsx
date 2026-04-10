import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Main from '../Layout/Main'
import Home from '../page/Home'
import About from '../page/About'
import Service from '../page/Service'
import Contact from '../page/Contact'
import Detail from '../page/Detail'
import Addcard from '../page/Addcard'


const Approute = () => {
  return (
    <div>
      <Routes>
        <Route element={<Main/>}>

        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/service' element={<Service/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/detail/:id' element={<Detail/>}></Route>
        <Route path="/addcard" element={<Addcard/>} />
        {/* <Route path='/map' element={<Map/>}> </Route> */}
        </Route>
        <Route path='*' element="Not fond"></Route>
      </Routes>
    </div>
  )
}

export default Approute
