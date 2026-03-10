function Navbar({ handleInputChange, handleButtonClick, isLoading }) {
  return (
    <nav className="border-gray-200 bg-gray-900">
      <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-4">
        {/* Logo */}
        <a href="#" className="flex items-center space-x-3">
          <i className="bi bi-search text-white text-2xl"></i>
          <span className="text-white text-2xl font-semibold">DevFinder</span>
        </a>

        {/* Search */}
        <div className="flex items-center gap-2 mt-3 md:mt-0">
          <div className="relative">
            <div className="absolute inset-y-0 inset-s-0 flex items-center ps-3 pointer-events-none">
              <i className="bi bi-search text-gray-400"></i>
            </div>

            <input
              type="text"
              onChange={handleInputChange}
              className="block w-40 md:w-64 p-2 ps-10 text-sm border border-gray-300 rounded-lg"
              placeholder="Search username..."
            />
          </div>

          <button
            onClick={handleButtonClick}
            className="text-gray-900 bg-white hover:bg-gray-200 font-medium rounded-lg text-sm px-4 py-2"
          >
            {isLoading ? "Loading..." : "Search"}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
