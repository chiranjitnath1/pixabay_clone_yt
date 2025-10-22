import React from 'react'
import { Link, NavLink } from 'react-router'
import pixa_logo from '../assets/images/pixa_logo.png'

const Header = () => {
  return (
    <div className='bg-gray-900 py-6 px-10'>
        <div className='flex justify-between'>
            <div>
                <Link to="/" className='flex justify-between text-2xl font-bold text-white gap-1.5'><img src={pixa_logo} alt='logo'/><span>Pixabay</span></Link>
            </div>
            <div>
                <div className='flex justify-between gap-8'>
                    <Link className='font-medium text-[16px] text-white' to="/">Home</Link>
                    <Link className='font-medium text-[16px] text-white' to="/About">About</Link>
                    <Link className='font-medium text-[16px] text-white' to="/Store">Store</Link>
                    <Link className='font-medium text-[16px] text-white' to="/Gallery">Gallery</Link>
                    <Link className='font-medium text-[16px] text-white' to="/Contact">Contact</Link>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Header