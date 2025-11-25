'use client'

import React, { useEffect, useState, useRef } from 'react'
import axios from 'axios'
import Link from 'next/link'
import { Amiri } from 'next/font/google'
import { Play, Pause, Download } from 'lucide-react'

const amiri = Amiri({
  weight: ['400', '700'],
  subsets: ['arabic'],
})

const Detail = ({ id }) => {
  const [detail, setDetail] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hide, setHide] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}surat/${id}`)
        const data = res.data.data
        setDetail(data)
      } catch (err) {
        console.error(err)
      }
    }

    fetchDetail()
  }, [id])

  if (!detail) return <div className="text-yellow-400 p-6 bg-black min-h-screen">Loading...</div>

  const firstAudio = detail.audioFull
    ? detail.audioFull[Object.keys(detail.audioFull).sort()[0]]
    : null

  const togglePlay = () => {
    if (!audioRef.current) return
    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current.play()
      setIsPlaying(true)
    }
  }

  return (
    <div className="bg-black min-h-screen p-6 text-yellow-400">
      <div className="max-w-3xl mx-auto">

        <div className="mb-6">
          <Link 
            href="/surah"
            className="text-yellow-400 underline text-lg hover:text-yellow-300"
          >
            Lihat Daftar Surah
          </Link>
        </div>

        <div className="text-center mb-4">
          <p className="text-4xl font-bold">{detail.nama}</p>
          <p className="text-xl italic text-yellow-300">{detail.namaLatin}</p>
        </div>

        <div className="flex justify-center mb-10">
          <label className="flex items-center gap-3 cursor-pointer select-none">
            <span className="text-yellow-300 text-sm">Sembunyikan Latin & Indonesia</span>

            <div className="relative">
              <input
                type="checkbox"
                checked={hide}
                onChange={() => setHide(!hide)}
                className="peer appearance-none w-12 h-6 bg-gray-700 rounded-full cursor-pointer
                           transition-colors duration-300 checked:bg-yellow-400"
              />

              <span
                className="absolute top-0 left-0 w-6 h-6 bg-white rounded-full transform transition-all duration-300
                           peer-checked:translate-x-6 shadow"
              ></span>
            </div>
          </label>
        </div>

        {firstAudio && (
          <div className="flex flex-col items-center mb-10">
            <audio ref={audioRef} src={firstAudio} />

            <div className="flex items-center gap-4 mt-4">
              <button
                onClick={togglePlay}
                className="flex items-center gap-3 px-6 py-3 bg-black border border-yellow-400 rounded-full text-yellow-400 text-lg font-bold shadow-lg"
              >
                {isPlaying ? <Pause size={28} /> : <Play size={28} />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>

              <a
                href={firstAudio}
                download
                className="flex items-center gap-2 px-5 py-3 bg-black border border-yellow-400 rounded-full text-yellow-400 font-bold shadow-lg"
              >
                <Download size={24} />
                <span>Download</span>
              </a>
            </div>
          </div>
        )}

        <div className="space-y-16">
          {detail.ayat.map((ayat) => (
            <div key={ayat.nomorAyat} className="relative p-1">

              {/* Nomor ayat ditumpuk di kiri atas, tidak mengganggu teks Arab */}
              <div className="absolute left-0 top-0">
                <div className="w-9 h-9 rounded-full bg-yellow-400 flex items-center justify-center shadow-md">
                  <p className="text-black font-bold text-sm">{ayat.nomorAyat}</p>
                </div>
              </div>

              <div className="pt-10 pl-2">
                <p className={`${amiri.className} text-yellow-400 text-3xl font-bold leading-[4.2rem] text-right mb-4`}>
                  {ayat.teksArab}
                </p>

                {!hide && (
                  <>
                    <p className="italic text-yellow-300 text-sm mb-1">{ayat.teksLatin}</p>
                    <p className="text-sm text-yellow-400">{ayat.teksIndonesia}</p>
                  </>
                )}
              </div>

            </div>
          ))}
        </div>

        {detail.suratSelanjutnya && (
          <div className="text-center mt-20">
            <Link
              href={`/surah/${detail.suratSelanjutnya.nomor}`}
              className="inline-block bg-yellow-400 text-black px-6 py-3 rounded-full font-bold text-lg shadow-lg hover:bg-yellow-300 transition"
            >
              Surah Selanjutnya: {detail.suratSelanjutnya.namaLatin}
            </Link>
          </div>
        )}

      </div>
    </div>
  )
}

export default Detail
