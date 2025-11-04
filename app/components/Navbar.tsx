interface NavbarProps {
  className?: string | undefined;
}

export default function Navbar({ className }: NavbarProps) {
  return (
    <nav className={`w-full flex flex-row justify-between items-center bg-neutral-900 p-4 shadow-md ${className}`}>
      <h1 className="md:text-xl text-md font-bold text-white">TOYA</h1>
      <div className="flex flex-row justify-center items-center">
        <a href="#about" className="md:text-sm text-xs text-white hover:text-teal-600 px-2">About</a>
        <a href="#contact" className="md:text-sm text-xs text-white hover:text-teal-600 px-2">Contact</a>
      </div>
    </nav>
  )
}