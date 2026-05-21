import React, { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Shop', path: '/shop' },
    { name: 'Contact Us', path: '/contact' },
  ]

  return (
    <nav className='flex justify-between items-center px-8 py-4 bg-amber-950 text-white relative z-50'>
      <div className="logo">
        <Link to="/" className='anton-regular text-2xl tracking-wide'> Coffee</Link>
      </div>

      {/* Desktop Links */}
      <ul className="navlinks hidden md:flex space-x-6 list-none poppins-regular text-sm">
        {links.map(link => (
          <li key={link.name}>
            <Link
              to={link.path}
              className={`hover:text-amber-300 transition-colors duration-200 ${
                location.pathname === link.path ? 'text-amber-300 border-b border-amber-300 pb-1' : ''
              }`}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>

      {/* Auth Buttons */}
      <div className="hidden md:flex items-center gap-3">
        <Link to="/login" className='poppins-regular text-sm border border-white px-4 py-1.5 rounded-full hover:bg-white hover:text-amber-950 transition-all duration-200'>
          Login
        </Link>
        <Link to="/signup" className='poppins-regular text-sm bg-amber-500 text-white px-4 py-1.5 rounded-full hover:bg-amber-400 transition-all duration-200'>
          Sign Up
        </Link>
      </div>

      {/* Mobile Menu Toggle */}
      <button className='md:hidden text-white text-xl' onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-amber-950 flex flex-col items-center gap-4 py-6 poppins-regular text-sm md:hidden">
          {links.map(link => (
            <Link key={link.name} to={link.path} onClick={() => setMenuOpen(false)}
              className='hover:text-amber-300 transition-colors'>
              {link.name}
            </Link>
          ))}
          <Link to="/login" onClick={() => setMenuOpen(false)}
            className='border border-white px-6 py-1.5 rounded-full hover:bg-white hover:text-amber-950 transition-all'>
            Login
          </Link>
          <Link to="/signup" onClick={() => setMenuOpen(false)}
            className='bg-amber-500 px-6 py-1.5 rounded-full hover:bg-amber-400 transition-all'>
            Sign Up
          </Link>
        </div>
      )}
    </nav>
  )
}

export default Navbar
