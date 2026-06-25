function Navbar({ activePage, setActivePage }) {
  const links = ["Browse Cars", "My Bookings", "Admin"]

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      {/* Logo */}
      <h1 className="text-lg font-bold text-yellow-800">🚗 DriveNow</h1>

      {/* Nav Links */}
      <div className="flex gap-2">
        {links.map((link) => (
          <button
            key={link}
            onClick={() => setActivePage(link)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activePage === link
                ? "bg-yellow-100 text-yellow-700"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            {link}
          </button>
        ))}
      </div>
    </nav>
  )
}

export default Navbar
