import React from 'react'
import SurahList from './components/SurahList'

const page = () => {
  return (
    <div className="p-6 bg-black min-h-screen text-yellow-400">
      
      {/* JUDUL DAFTAR SURAH */}
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-8">
        Daftar Surah
      </h1>

      <SurahList />
    </div>
  )
}

export default page
