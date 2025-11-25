import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className="bg-black py-4 border-b-2 border-yellow-400">
      <div className="flex justify-center gap-10">

        <Link 
          href="/" 
          className="text-yellow-400 text-lg font-bold hover:text-yellow-300"
        >
          Home
        </Link>

        <Link 
          href="/surah" 
          className="text-yellow-400 text-lg font-bold hover:text-yellow-300"
        >
          Al-Quran
        </Link>

        <Link 
          href="/pray" 
          className="text-yellow-400 text-lg font-bold hover:text-yellow-300"
        >
          Do'a
        </Link>

      </div>
    </nav>
  )
}

export default Navbar
