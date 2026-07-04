import React, { useState } from 'react';
import { TbMenuDeep } from "react-icons/tb";
import { NavLink } from 'react-router-dom';
import { useAuth } from '../store/Auth';


const Navbar = () => {

  const [toggleMenu, setToggleMenu] = useState(false);
  const { islogin } = useAuth()

  return (
    <>
      <nav className='w-full bg-[#0F151B] text-white relative'>
        <div className='h-16 md:h-[8vw] flex justify-between items-center px-4 md:px-10'>
          <div className='text-lg md:text-4xl  useFont  '><NavLink to='/'>FitSole.</NavLink></div>
          <div className='hidden md:block'>
            <ul className='flex gap-6 font-thin tracking-widest '>
              {islogin ? <>
                <li>Course</li>
                <li> <NavLink to='/bmi'>BMI</NavLink></li>
                <li> <NavLink to='/contact'>Contact</NavLink></li>
                <li>Service</li>

              </> : <>
                <li>Course</li>
                <li> <NavLink to='/contact'>Contact</NavLink></li>
                <li>Service</li>
              </>}

            </ul>
          </div>
          {islogin ?
            <div className='hidden useAbodeL tracking-widest md:block px-5 py-2 bg-red-700 rounded-2xl hover:bg-red-400 font-extrabold'>
              <NavLink to='/logout'>LogOut..</NavLink>
            </div>
            : <div className='hidden useAbodeL tracking-widest md:block px-5 py-2 bg-red-700 rounded-2xl hover:bg-red-400 font-extrabold'>
              <NavLink to='/register'>Join Now</NavLink>
            </div>}

          <button
            className='md:hidden p-2 text-3xl text-black rounded-md font-extrabold'
            onClick={() => setToggleMenu(!toggleMenu)}
            aria-label='Toggle navigation menu'
          >
            <TbMenuDeep />
          </button>
        </div>

        {toggleMenu && (
          <div className='md:hidden px-4 pb-4 text-center'>
            <ul className='flex flex-col gap-3 font-extrabold bg-black/70 p-4 rounded-md ' onClick={() => setToggleMenu(!toggleMenu)}>
              <li>Course</li>
              <li><NavLink to='/bmi'>BMI</NavLink></li>
              <li>Contact</li>
              <li>Service</li>
              <li>
                <button className='w-1/5 px-5 py-2 bg-red-700 rounded-2xl hover:bg-red-400 font-extrabold'>
                  <NavLink to='/register'>Join Now</NavLink>
                </button>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </>
  )
}

export default Navbar