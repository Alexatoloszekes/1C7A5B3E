import Link from 'next/link';

export default function M1911() {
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
            <Link 
              href="/m1911" 
              className="text-white hover:text-gray-300 font-bold"
            >
              M1911
            </Link>
          </li>
          <li>
            <Link href="/model29" className="text-white hover:text-gray-300">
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
        <h1 className="text-4xl font-bold">M1911 Pisztoly</h1>
      </header>

      {/* Fő tartalom */}
      <main className="flex-grow container mx-auto px-4 py-8">
        <section className="space-y-8">
          <article className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">Története</h2>
            <p>
              Az M1911 egy félautomata pisztoly, amelyet John Browning tervezett. Az Amerikai Egyesült Államok hadserege 1911-ben rendszeresítette, és egészen 1986-ig volt a szabványos oldalfegyver. Számos háborúban és konfliktusban bizonyította megbízhatóságát és hatékonyságát.
            </p>
          </article>
          <article className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">Jellemzői</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Kaliber: .45 ACP</li>
              <li>Tárkapacitás: 7+1 lőszer</li>
              <li>Működési elv: Rövid csőhátrasiklásos, reteszelt záras</li>
              <li>Hossz: 219 mm</li>
              <li>Súly: 1,1 kg (üresen)</li>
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