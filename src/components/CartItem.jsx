import { FcDeleteDatabase } from "react-icons/fc";
import { useDispatch } from "react-redux";
import { remove } from "../redux/Slices/CartSlice";
import { toast } from "react-hot-toast";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  const removeFromCart = () => {
    dispatch(remove(item.id));
    toast.error("Item Removed");
  };

  return (
    <div className="flex gap-6 bg-white shadow-md rounded-lg p-4">
      {/* Image */}
      <div className="w-[120px] h-[120px]">
        <img src={item.image} alt="" className="w-full h-full object-contain" />
      </div>

      {/* Content */}
      <div className="flex flex-col justify-between flex-1">
        <div>
          <h1 className="text-lg font-semibold text-gray-800">{item.title}</h1>

          <p className="text-gray-500 text-sm mt-2">
            {item.description.split(" ").slice(0, 15).join(" ")}...
          </p>
        </div>

        <div className="flex justify-between items-center mt-4">
          <p className="text-green-600 font-bold text-lg">${item.price}</p>

          <button
            onClick={removeFromCart}
            className="text-red-500 text-2xl hover:scale-110 transition"
          >
            <FcDeleteDatabase />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
