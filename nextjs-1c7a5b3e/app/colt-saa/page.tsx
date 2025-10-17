import Link from 'next/link';

export default function ColtSaa() {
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
            <Link href="/model29" className="text-white hover:text-gray-300">
              Model 29
            </Link>
          </li>
          <li>
            <Link 
              href="/colt-saa" 
              className="text-white hover:text-gray-300 font-bold"
            >
              Colt SAA
            </Link>
          </li>
        </ul>
      </nav>

      {/* Fejléc */}
      <header className="bg-blue-600 text-white py-12 text-center">
        <h1 className="text-4xl font-bold">Colt Single Action Army</h1>
      </header>

      {/* Fő tartalom */}
      <main className="flex-grow container mx-auto px-4 py-8">
        <section className="space-y-8">
          <article className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">Története</h2>
            <p>
              A Colt Single Action Army (SAA), más néven "Peacemaker" (Béketeremtő), a Vadnyugat ikonikus revolvere. 1873-ban mutatták be, és az amerikai hadsereg szabványos oldalfegyvere volt 1892-ig. A fegyver a western filmek elengedhetetlen kelléke, és a mai napig gyártják különböző változatait.
            </p>
          </article>
          <article className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">Jellemzői</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Kaliber: Eredetileg .45 Colt</li>
              <li>Tárkapacitás: 6 lőszer</li>
              <li>Működési elv: Single-action revolver</li>
              <li>Csőhossz: Tipikusan 4.75", 5.5", vagy 7.5"</li>
              <li>Súly: Kb. 1,2 kg</li>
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
