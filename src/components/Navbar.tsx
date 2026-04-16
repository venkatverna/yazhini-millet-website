export const Navbar = () => {
  return (
    <nav className="sticky top-0 bg-white shadow-md p-4">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <div className="text-xl font-bold">Yazhini</div>
        <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
          WhatsApp
        </button>
      </div>
    </nav>
  );
};