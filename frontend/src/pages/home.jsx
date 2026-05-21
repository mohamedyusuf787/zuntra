import React from 'react';
import {Link} from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import landingimg from '../assets/landing-page.jpg';

const features = [
  { icon: '🌱', title: 'Ethically Sourced', desc: 'Every bean is hand-picked from sustainable farms across the globe.' },
  { icon: '🔥', title: 'Freshly Roasted', desc: 'We roast in small batches daily to lock in peak flavor and aroma.' },
  { icon: '👨‍🍳', title: 'Expert Baristas', desc: 'Our team of skilled baristas craft each cup with passion and precision.' },
]

const popularItems = [
  {
    name: 'Espresso Royale',
    price: '₹199',
    desc: 'Bold, intense, and perfectly balanced.',
    img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&q=80',
  },
  {
    name: 'Caramel Latte',
    price: '₹249',
    desc: 'Smooth espresso with silky caramel drizzle.',
    img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400&q=80',
  },
  {
    name: 'Cold Brew',
    price: '₹229',
    desc: 'Slow-steeped for 12 hours. Refreshingly rich.',
    img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80',
  },
]

const testimonials = [
  { name: 'Priya S.', text: 'The best cappuccino I ve ever had. This place is pure magic!', stars: 5 },
  { name: 'Arjun R.', text: 'Cozy vibe, amazing coffee. My go-to spot every morning.', stars: 5 },
  { name: 'Sneha M.', text: 'Their cold brew is absolutely out of this world. Love it!', stars: 5 },
]

const Home = () => {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <div className="hero-section relative">
        <img className='w-full h-[85vh] object-cover' src={landingimg} alt="landing page" />
        <div className="absolute inset-0 bg-black/40" />
       
        <div className="flex flex-col gap-3 anton-regular absolute 
  top-1/2 -translate-y-1/2
  right-4 w-[90%] text-center
  sm:right-8 sm:w-[60%]
  md:right-14 md:w-[35%] md:text-right
  text-white">

  <span className='poppins-regular text-sm tracking-widest text-amber-300 uppercase'>
    Premium Brews
  </span>
  <h2 className='text-xl md:text-2xl'>Welcome</h2>
  <h1 className='text-2xl md:text-4xl leading-tight'>
    We Serve the Richest Coffee in the City.
  </h1>
  <p className='poppins-regular text-sm text-amber-100 font-light'>
    From bean to cup — crafted with love, served with soul.
  </p>

  <div className='flex justify-center md:justify-end gap-3 mt-2'>
    <Link to="/shop" className='poppins-regular bg-amber-500 text-white text-sm md:text-base px-5 py-2 md:px-6 md:py-2.5 rounded-full hover:bg-amber-400 transition-all'>
      Shop Now
    </Link>
    <Link to="/about" className='poppins-regular bg-white/10 border border-white text-white text-sm md:text-base px-5 py-2 md:px-6 md:py-2.5 rounded-full hover:bg-white/20 transition-all'>
      Our Story
    </Link>
  </div>
</div>
      </div>

      {/* Why Us */}
      <section className='bg-amber-50 py-20 px-8'>
        <div className='max-w-5xl mx-auto text-center mb-12'>
          <span className='poppins-regular text-xs tracking-widest text-amber-600 uppercase'>Why Choose Us</span>
          <h2 className='anton-regular text-4xl text-amber-950 mt-2'>More Than Just Coffee</h2>
        </div>
        <div className='max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8'>
          {features.map(f => (
            <div key={f.title} className='bg-white rounded-2xl p-8 shadow-sm text-center hover:shadow-md transition-shadow'>
              <div className='text-5xl mb-4'>{f.icon}</div>
              <h3 className='anton-regular text-xl text-amber-950 mb-2'>{f.title}</h3>
              <p className='poppins-regular text-sm text-amber-700 leading-relaxed'>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Items */}
      <section className='bg-amber-950 py-20 px-8'>
        <div className='max-w-5xl mx-auto text-center mb-12'>
          <span className='poppins-regular text-xs tracking-widest text-amber-300 uppercase'>Menu Highlights</span>
          <h2 className='anton-regular text-4xl text-white mt-2'>Fan Favourites</h2>
        </div>
        <div className='max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8'>
          {popularItems.map(item => (
            <div key={item.name} className='bg-amber-900 rounded-2xl overflow-hidden hover:scale-105 transition-transform duration-300'>
              <img src={item.img} alt={item.name} className='w-full h-48 object-cover' />
              <div className='p-6'>
                <div className='flex justify-between items-center mb-2'>
                  <h3 className='anton-regular text-xl text-white'>{item.name}</h3>
                  <span className='poppins-regular text-amber-300 font-semibold'>{item.price}</span>
                </div>
                <p className='poppins-regular text-sm text-amber-200'>{item.desc}</p>
                <Link to="/shop" className='block mt-4 text-center poppins-regular text-sm bg-amber-500 text-white py-2 rounded-full hover:bg-amber-400 transition-all'>
                  Order Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Banner CTA */}
      <section className='relative py-24 px-8 overflow-hidden'>
        <img
          src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1200&q=80"
          alt="coffee beans"
          className='absolute inset-0 w-full h-full object-cover'
        />
        <div className='absolute inset-0 bg-amber-950/80' />
        <div className='relative max-w-2xl mx-auto text-center text-white'>
          <h2 className='anton-regular text-5xl mb-4'>Start Your Morning Right</h2>
          <p className='poppins-regular text-amber-200 mb-8 leading-relaxed'>
            Order online or visit us in store. Your perfect cup is just a click away.
          </p>
          <Link to="/shop" className='poppins-regular bg-amber-500 text-white px-10 py-3 rounded-full text-lg hover:bg-amber-400 transition-all'>
            Explore the Menu
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className='bg-amber-50 py-20 px-8'>
        <div className='max-w-5xl mx-auto text-center mb-12'>
          <span className='poppins-regular text-xs tracking-widest text-amber-600 uppercase'>What People Say</span>
          <h2 className='anton-regular text-4xl text-amber-950 mt-2'>Loved by Coffee Lovers</h2>
        </div>
        <div className='max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8'>
          {testimonials.map(t => (
            <div key={t.name} className='bg-white rounded-2xl p-8 shadow-sm'>
              <div className='text-amber-400 text-lg mb-3'>{'★'.repeat(t.stars)}</div>
              <p className='poppins-regular text-sm text-amber-800 italic leading-relaxed mb-4'>"{t.text}"</p>
              <p className='poppins-regular text-xs font-semibold text-amber-950'>— {t.name}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Home
