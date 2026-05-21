import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const team = [
  {
    name: 'Ravi Kumar',
    role: 'Head Roaster',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80',
  },
  {
    name: 'Ananya Mehta',
    role: 'Lead Barista',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80',
  },
  {
    name: 'Kiran Das',
    role: 'Café Manager',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80',
  },
]

const stats = [
  { value: '15+', label: 'Years of Brewing' },
  { value: '50K+', label: 'Happy Customers' },
  { value: '30+', label: 'Signature Blends' },
  { value: '3', label: 'Locations in City' },
]

const About = () => {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className='relative h-72 overflow-hidden'>
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=80"
          alt="about us"
          className='w-full h-full object-cover'
        />
        <div className='absolute inset-0 bg-amber-950/70 flex flex-col items-center justify-center text-white text-center'>
          <span className='poppins-regular text-xs tracking-widest text-amber-300 uppercase mb-2'>Our Story</span>
          <h1 className='anton-regular text-5xl'>About Us</h1>
        </div>
      </section>

      {/* Story Section */}
      <section className='py-20 px-8 bg-amber-50'>
        <div className='max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center'>
          <div>
            <span className='poppins-regular text-xs tracking-widest text-amber-600 uppercase'>Who We Are</span>
            <h2 className='anton-regular text-4xl text-amber-950 mt-2 mb-5 leading-tight'>
              A Cup of Passion, <br />Poured with Purpose
            </h2>
            <p className='poppins-regular text-sm text-amber-800 leading-relaxed mb-4'>
              Founded in 2010, our coffee shop was born out of a simple obsession — the perfect cup. 
              What started as a small corner café in Chennai has grown into a beloved community space 
              where people come not just for coffee, but for warmth, connection, and creativity.
            </p>
            <p className='poppins-regular text-sm text-amber-800 leading-relaxed'>
              We source our beans directly from farms in Coorg, Chikmagalur, and international estates in 
              Ethiopia and Colombia. Every batch is roasted in-house with care and served fresh daily.
            </p>
          </div>
          <div className='rounded-2xl overflow-hidden shadow-lg'>
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80"
              alt="our cafe"
              className='w-full h-80 object-cover'
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className='bg-amber-950 py-16 px-8'>
        <div className='max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white'>
          {stats.map(s => (
            <div key={s.label}>
              <p className='anton-regular text-5xl text-amber-300'>{s.value}</p>
              <p className='poppins-regular text-sm text-amber-100 mt-1'>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className='bg-white py-20 px-8'>
        <div className='max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center'>
          <div className='rounded-2xl overflow-hidden shadow-lg'>
            <img
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80"
              alt="coffee beans"
              className='w-full h-80 object-cover'
            />
          </div>
          <div>
            <span className='poppins-regular text-xs tracking-widest text-amber-600 uppercase'>Our Mission</span>
            <h2 className='anton-regular text-4xl text-amber-950 mt-2 mb-5 leading-tight'>
              Sustainable Coffee, <br />Soulful Experience
            </h2>
            <p className='poppins-regular text-sm text-amber-800 leading-relaxed mb-4'>
              We believe great coffee should never come at a cost to the planet. That's why we partner 
              only with farms that use ethical, eco-friendly practices and pay fair wages to their workers.
            </p>
            <p className='poppins-regular text-sm text-amber-800 leading-relaxed'>
              Our packaging is 100% compostable, and we offer discounts when you bring your own cup. 
              Because every choice matters — including yours.
            </p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className='bg-amber-50 py-20 px-8'>
        <div className='max-w-5xl mx-auto text-center mb-12'>
          <span className='poppins-regular text-xs tracking-widest text-amber-600 uppercase'>The People</span>
          <h2 className='anton-regular text-4xl text-amber-950 mt-2'>Meet Our Team</h2>
        </div>
        <div className='max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8'>
          {team.map(member => (
            <div key={member.name} className='bg-white rounded-2xl overflow-hidden shadow-sm text-center hover:shadow-md transition-shadow'>
              <img src={member.img} alt={member.name} className='w-full h-56 object-cover' />
              <div className='p-5'>
                <h3 className='anton-regular text-xl text-amber-950'>{member.name}</h3>
                <p className='poppins-regular text-sm text-amber-600 mt-1'>{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  )
}

export default About
