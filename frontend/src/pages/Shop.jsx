import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { FaShoppingCart, FaPlus, FaMinus } from 'react-icons/fa'

const products = [
  { id: 1, name: 'Espresso Royale', price: 199, category: 'Hot', img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&q=80', desc: 'Bold, intense, perfectly balanced shot.' },
  { id: 2, name: 'Caramel Latte', price: 249, category: 'Hot', img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400&q=80', desc: 'Smooth espresso with silky caramel.' },
  { id: 3, name: 'Cold Brew', price: 229, category: 'Cold', img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80', desc: 'Slow-steeped 12 hours. Refreshingly rich.' },
  { id: 4, name: 'Hazelnut Cappuccino', price: 269, category: 'Hot', img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80', desc: 'Creamy foam with roasted hazelnut notes.' },
  { id: 5, name: 'Iced Mocha', price: 259, category: 'Cold', img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aWNlZCUyMG1vY2hhfGVufDB8fDB8fHww?w=400&q=80', desc: 'Chilled espresso meets rich dark chocolate.' },
  { id: 6, name: 'Filter Coffee', price: 89, category: 'Hot', img: 'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=400&q=80', desc: 'South Indian classic. Strong and frothy.' },
  { id: 7, name: 'Vanilla Frappe', price: 279, category: 'Cold', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNYh-lzFWElMoJBqnZpbDDLhiAKbguVXnNSQ&s?w=400&q=80', desc: 'Blended ice with creamy vanilla sweetness.' },
  { id: 8, name: 'Affogato', price: 219, category: 'Special', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJw_uye1GfB8169j2FHkxfNuGzdCVYHHtJnA&s?w=400&q=80', desc: 'Hot espresso poured over vanilla gelato.' },
  { id: 9, name: 'Matcha Latte', price: 239, category: 'Special', img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80', desc: 'Ceremonial grade matcha, oat milk blend.' },
]

const categories = ['All', 'Hot', 'Cold', 'Special']

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)

  const filtered = activeCategory === 'All' ? products : products.filter(p => p.category === activeCategory)

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id)
      if (exists) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...product, qty: 1 }]
    })
  }

  const updateQty = (id, delta) => {
    setCart(prev =>
      prev.map(i => i.id === id ? { ...i, qty: i.qty + delta } : i).filter(i => i.qty > 0)
    )
  }

  function handleCheckout() {
    
    alert('Checkout functionality coming soon!')
  }
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0)
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0)

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className='relative h-60 overflow-hidden'>
        <img
          src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1200&q=80"
          alt="shop"
          className='w-full h-full object-cover'
        />
        <div className='absolute inset-0 bg-amber-950/70 flex flex-col items-center justify-center text-white text-center'>
          <span className='poppins-regular text-xs tracking-widest text-amber-300 uppercase mb-2'>Order Online</span>
          <h1 className='anton-regular text-5xl'>Our Menu</h1>
        </div>
      </section>

      {/* Filter + Cart Button */}
      <section className='bg-amber-50 py-8 px-8'>
        <div className='max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-4'>
          <div className='flex gap-3 flex-wrap'>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`poppins-regular text-sm px-5 py-2 rounded-full border transition-all ${
                  activeCategory === cat
                    ? 'bg-amber-950 text-white border-amber-950'
                    : 'border-amber-300 text-amber-800 hover:bg-amber-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <button
            onClick={() => setCartOpen(true)}
            className='relative flex items-center gap-2 poppins-regular text-sm bg-amber-500 text-white px-5 py-2 rounded-full hover:bg-amber-400 transition-all'
          >
            <FaShoppingCart />
            Cart
            {cartCount > 0 && (
              <span className='absolute -top-2 -right-2 bg-amber-950 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center'>
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </section>

      {/* Products Grid */}
      <section className='bg-amber-50 pb-20 px-8'>
        <div className='max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8'>
          {filtered.map(product => (
            <div key={product.id} className='bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow'>
              <img src={product.img} alt={product.name} className='w-full h-48 object-cover' />
              <div className='p-5'>
                <div className='flex justify-between items-center mb-1'>
                  <h3 className='anton-regular text-xl text-amber-950'>{product.name}</h3>
                  <span className='poppins-regular text-sm text-amber-600 font-semibold'>₹{product.price}</span>
                </div>
                <span className='poppins-regular text-xs text-white bg-amber-400 px-2 py-0.5 rounded-full'>{product.category}</span>
                <p className='poppins-regular text-sm text-amber-700 mt-2 mb-4'>{product.desc}</p>
                <button
                  onClick={() => addToCart(product)}
                  className='w-full poppins-regular text-sm bg-amber-950 text-white py-2 rounded-full hover:bg-amber-800 transition-all'
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cart Drawer */}
      {cartOpen && (
        <div className='fixed inset-0 z-50 flex justify-end'>
          <div className='absolute inset-0 bg-black/40' onClick={() => setCartOpen(false)} />
          <div className='relative bg-white w-full max-w-sm h-full flex flex-col shadow-2xl'>
            <div className='flex justify-between items-center p-6 bg-amber-950 text-white'>
              <h2 className='anton-regular text-2xl'>Your Cart</h2>
              <button onClick={() => setCartOpen(false)} className='text-2xl'>✕</button>
            </div>
            <div className='flex-1 overflow-y-auto p-6 space-y-4'>
              {cart.length === 0 ? (
                <p className='poppins-regular text-sm text-amber-600 text-center mt-10'>Your cart is empty.</p>
              ) : (
                cart.map(item => (
                  <div key={item.id} className='flex items-center gap-4 border-b border-amber-100 pb-4'>
                    <img src={item.img} alt={item.name} className='w-14 h-14 rounded-xl object-cover' />
                    <div className='flex-1'>
                      <p className='poppins-regular text-sm font-semibold text-amber-950'>{item.name}</p>
                      <p className='poppins-regular text-xs text-amber-600'>₹{item.price}</p>
                    </div>
                    <div className='flex items-center gap-2'>
                      <button onClick={() => updateQty(item.id, -1)} className='text-amber-700 hover:text-amber-950'><FaMinus size={12}/></button>
                      <span className='poppins-regular text-sm w-4 text-center'>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)} className='text-amber-700 hover:text-amber-950'><FaPlus size={12}/></button>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className='p-6 border-t border-amber-100'>
                <div className='flex justify-between poppins-regular text-sm font-semibold text-amber-950 mb-4'>
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
                <button onClick={handleCheckout} className='w-full bg-amber-500 text-white poppins-regular py-3 rounded-full hover:bg-amber-400 transition-all'>
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
    </>
  )
}

export default Shop
