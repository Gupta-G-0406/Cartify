import { FaShoppingCart } from "react-icons/fa";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const { cart } = useSelector((state) => state);

  return (
    <div className="bg-slate-900">
      <nav className="flex justify-between items-center h-20 max-w-6xl mx-auto px-4">
        <NavLink to="/">
          <img src="/logo.png" alt="Cartify Logo" className="h-12" />
        </NavLink>

        <div className="flex items-center gap-6 text-white">
          <NavLink to="/">Home</NavLink>

          <NavLink to="/cart">
            <div className="relative">
              <FaShoppingCart className="text-2xl" />

              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-green-600 text-xs w-5 h-5 flex justify-center items-center rounded-full animate-bounce">
                  {cart.length}
                </span>
              )}
            </div>
          </NavLink>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
