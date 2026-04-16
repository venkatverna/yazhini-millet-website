export const Navbar = () => {
  return (
    <nav className="sticky top-0 bg-white shadow-md border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="text-xl font-semibold text-emerald-900">Yazhini</div>
          <button className="bg-green-700 text-white px-6 py-3 rounded hover:bg-green-800 transition-colors text-sm font-semibold">
            WhatsApp
          </button>
        </div>
      </div>
    </nav>
  );
};