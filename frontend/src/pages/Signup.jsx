import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Signup = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const { name, email, password, confirm } = form
  const [showPass, setShowPass] = useState(false)

  const Navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.password !== form.confirm) return alert('Passwords do not match')

    const formdata = new FormData()
    formdata.append('name', name)
    formdata.append('email', email)
    formdata.append('password', password)

    console.log('Submitting registration...')
    axios.post('http://localhost:5000/api/auth/register', form)
      .then((res) => {
        alert(res.data.message)
        Navigate('/login')

      })
      .catch((err) => {
        alert(err.response.data.message || 'Registration failed')
      })
      console.log(form)
  }


  return (
    <div className='min-h-screen grid grid-cols-1 md:grid-cols-2'>

      {/* Left Form Panel */}
      <div className='bg-amber-50 flex flex-col justify-center px-8 md:px-16 py-12'>
        <div className='md:hidden mb-8 text-center'>
          <Link to="/" className='anton-regular text-3xl text-amber-950'>☕ Coffee</Link>
        </div>

        <span className='poppins-regular text-xs tracking-widest text-amber-600 uppercase mb-2'>Join Us</span>
        <h1 className='anton-regular text-4xl text-amber-950 mb-8'>Create Your Account</h1>

        <div className='space-y-5'>
          <div>
            <label className='poppins-regular text-xs text-amber-700 block mb-1'>Full Name</label>
            <input
              type="text" name="name" value={form.name} onChange={handleChange}
              placeholder='Ravi Kumar'
              className='w-full border border-amber-200 rounded-xl px-4 py-3 poppins-regular text-sm text-amber-950 bg-white focus:outline-none focus:border-amber-400'
            />
          </div>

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
                placeholder='Min 8 characters'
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

          <div>
            <label className='poppins-regular text-xs text-amber-700 block mb-1'>Confirm Password</label>
            <input
              type="password" name="confirm" value={form.confirm} onChange={handleChange}
              placeholder='Re-enter password'
              className='w-full border border-amber-200 rounded-xl px-4 py-3 poppins-regular text-sm text-amber-950 bg-white focus:outline-none focus:border-amber-400'
            />
          </div>

          <label className='flex items-start gap-2 poppins-regular text-xs text-amber-700 cursor-pointer'>
            <input type="checkbox" className='accent-amber-500 mt-0.5' />
            I agree to the <a href="#" className='text-amber-500 hover:underline'>Terms of Service</a> and <a href="#" className='text-amber-500 hover:underline'>Privacy Policy</a>
          </label>

          <button
            onClick={handleSubmit}
            className='w-full bg-amber-950 text-white poppins-regular py-3 rounded-full hover:bg-amber-800 transition-all text-sm'
          >
            Create Account
          </button>

          <div className='text-center poppins-regular text-xs text-amber-700'>
            Already have an account?{' '}
            <Link to="/login" className='text-amber-500 hover:underline font-semibold'>Login</Link>
          </div>
        </div>
      </div>

      {/* Right Image Panel */}
      <div className='hidden md:block relative'>
        <img
          src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=900&q=80"
          alt="coffee"
          className='w-full h-full object-cover'
        />
        <div className='absolute inset-0 bg-amber-950/60 flex flex-col justify-center px-14'>
          <h2 className='anton-regular text-3xl text-white leading-tight mb-3'>
            Your Perfect Cup <br />Awaits You.
          </h2>
          <p className='poppins-regular text-sm text-amber-200 mb-6'>
            Sign up to order your favourite brews, track orders, and unlock member-exclusive offers.
          </p>
          <div className='space-y-3'>
            {['Free delivery on your first order', 'Exclusive member discounts', 'Early access to new blends'].map(perk => (
              <div key={perk} className='flex items-center gap-3 poppins-regular text-sm text-white'>
                <span className='text-amber-300'>✔</span> {perk}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup
