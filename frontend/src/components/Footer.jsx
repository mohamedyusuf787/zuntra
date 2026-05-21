import React from 'react'
import { Link } from 'react-router-dom'
import { FaInstagram, FaFacebookF, FaTwitter } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className='bg-amber-950 text-white py-12 px-8'>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        
        <div>
          <h2 className='anton-regular text-3xl mb-3'>☕ Coffee</h2>
          <p className='poppins-regular text-sm text-amber-200 leading-relaxed'>
            Serving the richest, most aromatic brews in the city since 2010. Every cup is a story.
          </p>
          <div className="flex gap-4 mt-4">
            <a href="#" className='hover:text-amber-300 transition-colors'><FaInstagram size={18}/></a>
            <a href="#" className='hover:text-amber-300 transition-colors'><FaFacebookF size={18}/></a>
            <a href="#" className='hover:text-amber-300 transition-colors'><FaTwitter size={18}/></a>
          </div>
        </div>

        <div>
          <h3 className='anton-regular text-lg mb-4 text-amber-300'>Quick Links</h3>
          <ul className='poppins-regular text-sm space-y-2 text-amber-100'>
            {[['Home','/'],['About Us','/about'],['Shop','/shop'],['Contact Us','/contact']].map(([name, path]) => (
              <li key={name}>
                <Link to={path} className='hover:text-amber-300 transition-colors'>{name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className='anton-regular text-lg mb-4 text-amber-300'>Opening Hours</h3>
          <ul className='poppins-regular text-sm space-y-2 text-amber-100'>
            <li>Mon – Fri: 7:00 AM – 10:00 PM</li>
            <li>Saturday: 8:00 AM – 11:00 PM</li>
            <li>Sunday: 9:00 AM – 9:00 PM</li>
          </ul>
        </div>
      </div>

      <div className='mt-10 border-t border-amber-800 pt-6 text-center poppins-regular text-xs text-amber-400'>
        © {new Date().getFullYear()} Coffee. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
