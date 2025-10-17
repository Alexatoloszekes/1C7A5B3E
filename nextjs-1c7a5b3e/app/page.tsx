import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigációs sáv */}
      <nav className="bg-gray-800 text-white p-4">
        <ul className="flex justify-center space-x-6">
          <li>
            <Link href="/" className="text-white hover:text-gray-300 font-bold">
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
            <Link href="/colt-saa" className="text-white hover:text-gray-300">
              Colt SAA
            </Link>
          </li>
        </ul>
      </nav>

      {/* Fejléc */}
      <header className="bg-blue-600 text-white py-12 text-center">
        <h1 className="text-4xl font-bold">
          Üdvözöljük a Híres Amerikai Kézifegyverek oldalon!
        </h1>
      </header>

      <main className="flex-grow container mx-auto px-4 py-8">
        {/* Bevezető szekció */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Mit találhat az oldalunkon?</h2>
          <p className="text-lg">
            Oldalunkon minden fontos információt megtalál a három leghíresebb amerikai kézifegyverről.
          </p>
        </section>

        {/* Funkciók rács */}
        <section className="grid md:grid-cols-3 gap-8">
          {/* M1911 kártya */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold mb-3">M1911</h3>
            <p className="mb-4">
              Ismerje meg az M1911 pisztolyt, egy igazi klasszikust.
            </p>
            <Link
              href="/m1911"
              className="inline-block bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors"
            >
              További információ
            </Link>
          </div>

          {/* Model 29 kártya */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold mb-3">Smith & Wesson Model 29</h3>
            <p className="mb-4">
              A .44 Magnum ereje egy revolverben.
            </p>
            <Link
              href="/model29"
              className="inline-block bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors"
            >
              További információ
            </Link>
          </div>

          {/* Colt SAA kártya */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold mb-3">Colt Single Action Army</h3>
            <p className="mb-4">
              A "Peacemaker", amely meghódította a Vadnyugatot.
            </p>
            <Link
              href="/colt-saa"
              className="inline-block bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors"
            >
              További információ
            </Link>
          </div>
        </section>
      </main>
      {/* Lábléc */}
      <footer className="bg-gray-800 text-white py-4 text-center">
        <p>&copy; 2025 Híres Amerikai Kézifegyverek. Minden jog fenntartva.</p>
      </footer>
    </div>
  );
}
