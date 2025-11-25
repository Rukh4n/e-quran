'use client'

import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Prayers = () => {
  const [prayers, setPrayers] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const fetchPrayers = async () => {
      try {
        const res = await axios.get(process.env.NEXT_PUBLIC_BASE_URL_DOA)
        setPrayers(res.data.data)
      } catch (err) {
        console.error(err)
      }
    }

    fetchPrayers()
  }, [])

  // Filter berdasarkan nama doa
  const filteredPrayers =
    filter === 'all'
      ? prayers
      : prayers.filter((item) => item.nama === filter)

  // Buat list nama doa unik untuk select option
  const prayerNames = ['all', ...prayers.map((item) => item.nama)]

  return (
    <div className="min-h-screen bg-black p-6 text-yellow-400">
      <h1 className="text-3xl font-bold mb-6 text-center">Daftar Do'a</h1>

      <div className="mb-6">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="p-2 rounded-lg bg-black text-yellow-400 border border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        >
          {prayerNames.map((name) => (
            <option
              key={name}
              value={name}
              className="bg-black text-yellow-400"
            >
              {name}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-6">
        {filteredPrayers.map((item) => (
          <div key={item.id} className="border border-yellow-400 p-4 rounded-xl">
            <p className="text-xl font-bold mb-2">{item.nama}</p>
            <p className="text-3xl mb-3 leading-relaxed text-right">{item.ar}</p>
            <p className="italic text-yellow-300 mb-2">{item.tr}</p>
            <p className="text-base">{item.idn}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Prayers
