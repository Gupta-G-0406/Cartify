import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";

const Cart = () => {
  const { cart } = useSelector((state) => state);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    setTotalAmount(cart.reduce((acc, curr) => acc + curr.price, 0));
  }, [cart]);

  return (
    <div className="flex-1 flex flex-col gap-6 max-h-[70vh] overflow-y-auto">
      {cart.length > 0 ? (
        <div className="max-w-6xl mx-auto px-4 flex flex-col lg:flex-row gap-10">
          {/* Cart Items */}
          <div className="flex-1 flex flex-col gap-6">
            {cart.map((item, index) => (
              <CartItem key={item.id} item={item} itemIndex={index} />
            ))}
          </div>

          {/* Summary Section */}
          <div className="w-full lg:w-[350px] bg-white rounded-lg shadow-md p-6 h-fit">
            <div className="border-b pb-4 mb-4">
              <p className="text-gray-500 text-sm uppercase">Your Cart</p>
              <h2 className="text-2xl font-semibold text-gray-800">Summary</h2>
            </div>

            <p className="text-gray-600 mb-4">
              Total Items:
              <span className="font-bold ml-2">{cart.length}</span>
            </p>

            <div className="border-t pt-4 flex flex-col gap-4">
              <p className="text-xl font-bold text-gray-800">
                Total Amount:
                <span className="text-green-600 ml-2">
                  ${totalAmount.toFixed(2)}
                </span>
              </p>

              <button className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-md font-semibold transition">
                Checkout Now
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-6 mt-20">
          <h1 className="text-2xl font-semibold text-gray-700">
            Your Cart is Empty
          </h1>

          <Link to="/">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-md font-semibold transition">
              Shop Now
            </button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;
