interface NavbarProps {
  className?: string | undefined;
}

export default function Navbar({ className }: NavbarProps) {
  return (
    <nav className={`w-full flex flex-row justify-between items-center border border-gray-200 bg-white p-4 shadow-md ${className}`}>
      <h1 className="text-xl font-bold text-teal-600">TOYA</h1>
      <div className="flex flex-row justify-center items-center">
        <a href="/about" className="text-sm text-gray-700 hover:text-teal-600 px-2">About</a>
        <a href="/welcome" className="text-sm text-gray-700 hover:text-teal-600 px-2">Contact</a>
      </div>
    </nav>
  )
}