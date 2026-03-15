import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { add, remove } from "../redux/Slices/CartSlice";

const Product = ({ post }) => {
  const { cart } = useSelector((state) => state);
  const dispatch = useDispatch();

  const addToCart = () => {
    dispatch(add(post));
    toast.success("Item Added");
  };

  const removeFromCart = () => {
    dispatch(remove(post.id));
    toast.error("Item Removed");
  };

  return (
    <div
      className="flex flex-col justify-between 
      bg-white rounded-xl shadow-md p-4 
      hover:shadow-2xl hover:scale-105 
      transition duration-300"
    >
      {/* Image */}
      <div className="h-[180px] flex justify-center items-center">
        <img
          src={post.image}
          alt={post.title}
          className="h-full object-contain"
        />
      </div>

      {/* Title */}
      <h2 className="text-sm font-semibold text-gray-800 mt-3 line-clamp-2 text-center">
        {post.title}
      </h2>

      {/* Description */}
      <p className="text-gray-500 text-xs text-center mt-2">
        {post.description.split(" ").slice(0, 10).join(" ")}...
      </p>

      {/* Price + Button */}
      <div className="flex items-center justify-between mt-4">
        <p className="text-green-600 font-bold text-lg">${post.price}</p>

        {cart.some((p) => p.id === post.id) ? (
          <button
            onClick={removeFromCart}
            className="border border-red-500 text-red-500 
              px-3 py-1 rounded-full text-xs 
              hover:bg-red-500 hover:text-white transition"
          >
            Remove
          </button>
        ) : (
          <button
            onClick={addToCart}
            className="border border-green-600 text-green-600 
              px-3 py-1 rounded-full text-xs 
              hover:bg-green-600 hover:text-white transition"
          >
            Add
          </button>
        )}
      </div>
    </div>
  );
};

export default Product;
