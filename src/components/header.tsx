import Navbar from "@/components/Navbar";

const Header = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">MyShop</h1>
        <Navbar />
      </div>
    </header>
  );
};

export default Header;
