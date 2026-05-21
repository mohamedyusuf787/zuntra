import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className='relative h-60 overflow-hidden'>
        <img
          src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=1200&q=80"
          alt="contact"
          className='w-full h-full object-cover'
        />
        <div className='absolute inset-0 bg-amber-950/70 flex flex-col items-center justify-center text-white text-center'>
          <span className='poppins-regular text-xs tracking-widest text-amber-300 uppercase mb-2'>We'd Love to Hear From You</span>
          <h1 className='anton-regular text-5xl'>Contact Us</h1>
        </div>
      </section>

      {/* Contact Grid */}
      <section className='bg-amber-50 py-20 px-8'>
        <div className='max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14'>

          {/* Info */}
          <div>
            <span className='poppins-regular text-xs tracking-widest text-amber-600 uppercase'>Find Us</span>
            <h2 className='anton-regular text-3xl text-amber-950 mt-2 mb-8'>Get in Touch</h2>

            <div className='space-y-6'>
              <div className='flex items-start gap-4'>
                <div className='bg-amber-950 text-amber-300 p-3 rounded-xl'>
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <p className='poppins-regular text-sm font-semibold text-amber-950'>Address</p>
                  <p className='poppins-regular text-sm text-amber-700'>12, Anna Salai, T. Nagar,<br />Chennai – 600 017, Tamil Nadu</p>
                </div>
              </div>
              <div className='flex items-start gap-4'>
                <div className='bg-amber-950 text-amber-300 p-3 rounded-xl'>
                  <FaPhone />
                </div>
                <div>
                  <p className='poppins-regular text-sm font-semibold text-amber-950'>Phone</p>
                  <p className='poppins-regular text-sm text-amber-700'>+91 98765 43210</p>
                </div>
              </div>
              <div className='flex items-start gap-4'>
                <div className='bg-amber-950 text-amber-300 p-3 rounded-xl'>
                  <FaEnvelope />
                </div>
                <div>
                  <p className='poppins-regular text-sm font-semibold text-amber-950'>Email</p>
                  <p className='poppins-regular text-sm text-amber-700'>hello@coffee.in</p>
                </div>
              </div>
              <div className='flex items-start gap-4'>
                <div className='bg-amber-950 text-amber-300 p-3 rounded-xl'>
                  <FaClock />
                </div>
                <div>
                  <p className='poppins-regular text-sm font-semibold text-amber-950'>Hours</p>
                  <p className='poppins-regular text-sm text-amber-700'>Mon–Fri: 7 AM – 10 PM<br />Sat–Sun: 8 AM – 11 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className='bg-white rounded-2xl p-8 shadow-sm'>
            {submitted ? (
              <div className='flex flex-col items-center justify-center h-full gap-4 text-center py-12'>
                <div className='text-5xl'>☕</div>
                <h3 className='anton-regular text-2xl text-amber-950'>Message Sent!</h3>
                <p className='poppins-regular text-sm text-amber-700'>We'll get back to you within 24 hours. Grab a cup while you wait!</p>
                <button onClick={() => setSubmitted(false)} className='mt-4 poppins-regular text-sm bg-amber-500 text-white px-6 py-2 rounded-full hover:bg-amber-400 transition-all'>
                  Send Another
                </button>
              </div>
            ) : (
              <>
                <h3 className='anton-regular text-2xl text-amber-950 mb-6'>Send a Message</h3>
                <div className='space-y-4'>
                  <div>
                    <label className='poppins-regular text-xs text-amber-700 block mb-1'>Your Name</label>
                    <input
                      type="text" name="name" value={form.name} onChange={handleChange}
                      placeholder='e.g. Ravi Kumar'
                      className='w-full border border-amber-200 rounded-xl px-4 py-2.5 poppins-regular text-sm text-amber-950 focus:outline-none focus:border-amber-400'
                    />
                  </div>
                  <div>
                    <label className='poppins-regular text-xs text-amber-700 block mb-1'>Email Address</label>
                    <input
                      type="email" name="email" value={form.email} onChange={handleChange}
                      placeholder='you@example.com'
                      className='w-full border border-amber-200 rounded-xl px-4 py-2.5 poppins-regular text-sm text-amber-950 focus:outline-none focus:border-amber-400'
                    />
                  </div>
                  <div>
                    <label className='poppins-regular text-xs text-amber-700 block mb-1'>Subject</label>
                    <input
                      type="text" name="subject" value={form.subject} onChange={handleChange}
                      placeholder='How can we help?'
                      className='w-full border border-amber-200 rounded-xl px-4 py-2.5 poppins-regular text-sm text-amber-950 focus:outline-none focus:border-amber-400'
                    />
                  </div>
                  <div>
                    <label className='poppins-regular text-xs text-amber-700 block mb-1'>Message</label>
                    <textarea
                      name="message" value={form.message} onChange={handleChange} rows={4}
                      placeholder='Write your message...'
                      className='w-full border border-amber-200 rounded-xl px-4 py-2.5 poppins-regular text-sm text-amber-950 focus:outline-none focus:border-amber-400 resize-none'
                    />
                  </div>
                  <button
                    onClick={handleSubmit}
                    className='w-full bg-amber-950 text-white poppins-regular py-3 rounded-full hover:bg-amber-800 transition-all'
                  >
                    Send Message
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className='px-8 pb-16 bg-amber-50'>
        <div className='max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-sm h-64 bg-amber-200 flex items-center justify-center'>
          <p className='poppins-regular text-amber-700 text-sm'>📍 Google Maps Embed Goes Here</p>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Contact
