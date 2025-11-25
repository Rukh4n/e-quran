import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-black text-yellow-400 py-6 border-t-2 border-yellow-400">
      <div className="text-center mb-3">
        <p className="font-semibold">Di buat oleh Nur Rukhan Saputra</p>
      </div>

      <div className="flex flex-col items-center gap-2 text-sm">

        <p className="hover:text-yellow-300">
          TikTok: @nur_rukhan
        </p>

        <p className="hover:text-yellow-300">
          Instagram: @nur_rukhan
        </p>

        <p className="hover:text-yellow-300">
          Email: nurrukhans@gmail.com
        </p>

      </div>
    </footer>
  )
}

export default Footer
