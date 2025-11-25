'use client'

import axios from 'axios'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const SurahList = () => {

  const [surah, setSurah] = useState([])

  useEffect(() => {
    const fetchSurah = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}surat`)
        const data = res.data.data
        setSurah(data)
      } catch (err) {
        console.error(err)
      }
    }

    fetchSurah()
  }, [])

  return (
    <div className="bg-black min-h-screen p-6 text-yellow-400">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {surah.map((item) => (
          <Link 
            href={`/surah/${item.nomor}`} 
            key={item.nomor}
            className="border border-yellow-400 rounded-xl p-4 hover:bg-yellow-900/20 transition"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-yellow-400 text-black flex items-center justify-center font-bold">
                {item.nomor}
              </div>

              <div>
                <p className="text-xl font-bold">{item.nama}</p>
                <p className="text-md italic text-yellow-300">{item.namaLatin}</p>
              </div>
            </div>

            <p className="mt-3"><span className="font-semibold">Arti:</span> {item.arti}</p>
            <p className="mt-1"><span className="font-semibold">Tempat Turun:</span> {item.tempatTurun}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default SurahList
