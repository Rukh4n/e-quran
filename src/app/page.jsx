import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl w-full">

        {/* CARD BACA AL-QURAN */}
        <Link
          href="/surah"
          className="bg-black border-2 border-yellow-400 text-yellow-400 rounded-2xl p-6 flex flex-col items-center justify-center shadow-xl hover:bg-yellow-400 hover:text-black transition"
        >
          <p className="text-2xl font-bold">Baca Al-Qur'an</p>
        </Link>

        {/* CARD BELAJAR DOA-DOA */}
        <Link
          href="/pray"
          className="bg-black border-2 border-yellow-400 text-yellow-400 rounded-2xl p-6 flex flex-col items-center justify-center shadow-xl hover:bg-yellow-400 hover:text-black transition"
        >
          <p className="text-2xl font-bold">Belajar Do'a-do'a</p>
        </Link>

      </div>
    </div>
  );
}
