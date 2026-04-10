
import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { BiSolidCartAdd } from "react-icons/bi";

const Header = () => {
  const [open, setOpen] = useState(false)

  return (
    <section className='w-full bg-white h-18 shadow-lg flex items-center sticky top-0 z-50'>
      <nav className='flex w-[85%] m-auto justify-between items-center'>

        {/* logo */}
        <div>
          <img className='w-15 h-15' src="https://i.pinimg.com/1200x/93/cf/ee/93cfee647720efbc623d094f069bd991.jpg" alt="" />
        </div>

        {/* desktop menu */}
        <div className='hidden md:flex gap-10 text-lg font-medium'>
          <NavLink to={"/"} className={({isActive})=>
            isActive ? "text-blue-600" : "text-black hover:text-blue-600"
          }>
            Home
          </NavLink>

          <NavLink to={"/about"} className={({isActive})=>
            isActive
           ? "text-blue-600" 
          : "text-black hover:text-blue-600"
          }>
            About
          </NavLink>

          <NavLink to={"/service"} className={({isActive})=>
          isActive
           ? "text-blue-600" 
          : "text-black hover:text-blue-600"
          } >Service</NavLink>
          <NavLink to={"/contact"} className={({isActive})=>
          isActive
          ? "text-blue-600" 
          : "text-black hover:text-blue-600"
          }>Contact</NavLink>

          <NavLink to={"/add-to-cart"} className={({isActive})=>
            isActive ? "text-blue-600" : "text-black hover:text-blue-600"
          }>
            {/* <BiSolidCartAdd /> */}
            Addcard
          </NavLink>
        </div>
       

        {/* mobile button */}
        <div className='md:hidden'>
          <button onClick={() => setOpen(!open)}>
            ☰
          </button>
        </div>
      </nav>

      {/* mobile menu */}
      {open && (
        <div className='absolute top-15 left-0 w-full bg-white shadow-md flex flex-col items-center gap-5 py-5 md:hidden'>
          
          <NavLink to={"/"} onClick={()=>setOpen(false)} className={({isActive})=>
          isActive
           ? "text-blue-600" 
          : "text-black hover:text-blue-600"
          }>
            Home
          </NavLink>

          <NavLink to={"/about"} onClick={()=>setOpen(false)} className={({isActive})=>
          isActive
           ? "text-blue-600" 
          : "text-black hover:text-blue-600"
          }>
            About
          </NavLink>

          <NavLink to={"/service"} onClick={()=>setOpen(false)} className={({isActive})=>
          isActive
           ? "text-blue-600" 
          : "text-black hover:text-blue-600"
          }>
            Service
          </NavLink>

          <NavLink to={"/contact"} onClick={()=>setOpen(false)} className={({isActive})=>
          isActive
           ? "text-blue-600" 
          : "text-black hover:text-blue-600"
          }>
            Contact
          </NavLink>

        </div>
      )}
    </section>
  )
}

export default Header