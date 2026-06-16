import Link from 'next/link';

export function Navbar() {
  return (
    <nav className="border-b border-green-900 bg-black/95 backdrop-blur supports-[backdrop-filter]:bg-[#050b05]/80 shadow-[0_0_15px_rgba(0,255,65,0.2)]">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between mx-auto px-4">
        <div className="flex items-center space-x-4 lg:space-x-6 text-green-500">
          <Link href="/" className="font-bold text-xl flex items-center space-x-2">
            <span className="font-mono tracking-widest text-[#39ff14] drop-shadow-[0_0_8px_rgba(57,255,20,0.8)]">TECH_BLOG&gt;</span>
          </Link>
          <Link href="/" className="text-sm font-medium font-mono transition-all hover:text-[#39ff14] hover:drop-shadow-[0_0_5px_rgba(57,255,20,0.8)]">
            ~/home
          </Link>
          <Link href="/about" className="text-sm font-medium font-mono transition-all hover:text-[#39ff14] hover:drop-shadow-[0_0_5px_rgba(57,255,20,0.8)]">
            ~/about
          </Link>
          <Link href="/contact" className="text-sm font-medium font-mono transition-all hover:text-[#39ff14] hover:drop-shadow-[0_0_5px_rgba(57,255,20,0.8)]">
            ~/contact
          </Link>
        </div>
        <div className="flex items-center space-x-2">
          {/* Theme toggle could go here if available */}
        </div>
      </div>
    </nav>
  );
}
