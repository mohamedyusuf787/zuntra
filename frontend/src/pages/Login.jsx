import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const Navigate = useNavigate()
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    axios.post('http://localhost:5000/api/auth/login', form)
      .then((res) => {
        alert(res.data.message)
        console.log('Logged in user:', res.data.user)
        Navigate('/')

      })
      .catch((err) => {
        alert(err.response.data.message || 'Login failed')
      })
    console.log(form)

  }

  return (
    <div className='min-h-screen grid grid-cols-1 md:grid-cols-2'>

      {/* Left Image Panel */}
      <div className='hidden md:block relative'>
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80"
          alt="coffee"
          className='w-full h-full object-cover'
        />
        <div className='absolute inset-0 bg-amber-950/60 flex flex-col justify-center px-14'>
          <Link to="/" className='anton-regular text-4xl text-white mb-4'>☕ Coffee</Link>
          <h2 className='anton-regular text-3xl text-white leading-tight mb-3'>
            Welcome Back, <br />Coffee Lover.
          </h2>
          <p className='poppins-regular text-sm text-amber-200'>
            Log in to continue your journey with the richest brews in the city.
          </p>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className='bg-amber-50 flex flex-col justify-center px-8 md:px-16 py-12'>
        <div className='md:hidden mb-8 text-center'>
          <Link to="/" className='anton-regular text-3xl text-amber-950'>☕ Coffee</Link>
        </div>

        <span className='poppins-regular text-xs tracking-widest text-amber-600 uppercase mb-2'>Welcome Back</span>
        <h1 className='anton-regular text-4xl text-amber-950 mb-8'>Login to Your Account</h1>

        <div className='space-y-5'>
          <div>
            <label className='poppins-regular text-xs text-amber-700 block mb-1'>Email Address</label>
            <input
              type="email" name="email" value={form.email} onChange={handleChange}
              placeholder='you@example.com'
              className='w-full border border-amber-200 rounded-xl px-4 py-3 poppins-regular text-sm text-amber-950 bg-white focus:outline-none focus:border-amber-400'
            />
          </div>

          <div>
            <label className='poppins-regular text-xs text-amber-700 block mb-1'>Password</label>
            <div className='relative'>
              <input
                type={showPass ? 'text' : 'password'} name="password" value={form.password} onChange={handleChange}
                placeholder='••••••••'
                className='w-full border border-amber-200 rounded-xl px-4 py-3 poppins-regular text-sm text-amber-950 bg-white focus:outline-none focus:border-amber-400 pr-12'
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className='absolute right-4 top-1/2 -translate-y-1/2 text-amber-500'
              >
                {showPass ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <div className='flex justify-between items-center poppins-regular text-xs text-amber-700'>
            <label className='flex items-center gap-2 cursor-pointer'>
              <input type="checkbox" className='accent-amber-500' /> Remember me
            </label>
            <a href="#" className='hover:text-amber-500 transition-colors'>Forgot password?</a>
          </div>

          <button
            onClick={handleSubmit}
            className='w-full bg-amber-950 text-white poppins-regular py-3 rounded-full hover:bg-amber-800 transition-all text-sm'
          >
            Login
          </button>

          <div className='text-center poppins-regular text-xs text-amber-700'>
            Don't have an account?{' '}
            <Link to="/signup" className='text-amber-500 hover:underline font-semibold'>Sign up</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
