interface NavbarProps {
  className?: string | undefined;
}

export default function Navbar({ className }: NavbarProps) {
  return (
    <nav className={`w-full flex flex-row justify-between items-center bg-neutral-900 p-4 shadow-md ${className}`}>
      <h1 className="text-xl font-bold text-white">TOYA</h1>
      <div className="flex flex-row justify-center items-center">
        <a href="#about" className="text-sm text-white hover:text-teal-600 px-2">About</a>
        <a href="#contact" className="text-sm text-white hover:text-teal-600 px-2">Contact</a>
      </div>
    </nav>
  )
}