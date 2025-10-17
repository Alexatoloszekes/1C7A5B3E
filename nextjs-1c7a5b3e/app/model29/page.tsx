import Link from 'next/link';

export default function Model29() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigációs sáv */}
      <nav className="bg-gray-800 text-white p-4">
        <ul className="flex justify-center space-x-6">
          <li>
            <Link href="/" className="text-white hover:text-gray-300">
              Főoldal
            </Link>
          </li>
          <li>
            <Link href="/m1911" className="text-white hover:text-gray-300">
              M1911
            </Link>
          </li>
          <li>
            <Link 
              href="/model29" 
              className="text-white hover:text-gray-300 font-bold"
            >
              Model 29
            </Link>
          </li>
          <li>
            <Link href="/colt-saa" className="text-white hover:text-gray-300">
              Colt SAA
            </Link>
          </li>
        </ul>
      </nav>

      {/* Fejléc */}
      <header className="bg-blue-600 text-white py-12 text-center">
        <h1 className="text-4xl font-bold">Smith & Wesson Model 29</h1>
      </header>

      {/* Fő tartalom */}
      <main className="flex-grow container mx-auto px-4 py-8">
        <section className="space-y-8">
          <article className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">Története</h2>
            <p>
              A Smith & Wesson Model 29 egy hatlövetű, dupla működésű revolver, amelyet a .44 Magnum lőszerre terveztek. A fegyver 1955-ben jelent meg, és a "világ legerősebb kézifegyvereként" hirdették. Igazi hírnevét Clint Eastwood Piszkos Harry című filmje hozta meg 1971-ben.
            </p>
          </article>
          <article className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">Jellemzői</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Kaliber: .44 Magnum</li>
              <li>Tárkapacitás: 6 lőszer</li>
              <li>Működési elv: Dupla működésű revolver</li>
              <li>Csőhossz: Különböző változatokban (pl. 4", 6.5", 8.375")</li>
              <li>Súly: Kb. 1,3 kg (csőhossztól függően)</li>
            </ul>
          </article>
        </section>
      </main>

      {/* Lábléc */}
      <footer className="bg-gray-800 text-white py-4 text-center">
        <p>&copy; 2025 Híres Amerikai Kézifegyverek. Minden jog fenntartva.</p>
      </footer>
    </div>
  );
}