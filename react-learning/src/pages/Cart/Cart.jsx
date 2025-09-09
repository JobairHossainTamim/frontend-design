import React from "react";
import { views } from "../course-details/course-details";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";

const Cart = () => {
  return (
    <div className="max-w-[1400px] mx-auto px-5 lg:px-10 py-10">
      <h1 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-gray-800">
        Shopping Cart
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {views.map((item, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 bg-white border border-gray-200 rounded-lg shadow-sm"
            >
              <div className="flex items-center gap-4 md:gap-6">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-28 h-24 object-cover rounded-md"
                />
                <div>
                  <h1 className="text-lg font-semibold text-gray-800 line-clamp-1">
                    {item.title}
                  </h1>
                  <p className="text-gray-600 text-sm mt-1">
                    By {item.tutorName}
                  </p>
                  <p className="text-md font-semibold text-purple-600 mt-2">
                    {item.price}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-4 md:mt-0 ">
                <button className="bg-gray-200 p-2 rounded-md cursor-pointer hover:bg-gray-300 transition-colors">
                  <AiOutlineMinus color="#000" size={15} />
                </button>
                <span className="text-md font-medium w-6 text-center">1</span>
                <button className="bg-gray-200 p-2 rounded-md cursor-pointer hover:bg-gray-300 transition-colors">
                  <AiOutlinePlus color="#000" size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 h-fit sticky top-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            Order Summary
          </h2>

          <div className="space-y-3 mb-6">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">$57.38</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Discount</span>
              <span className="text-green-600">-$10.00</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Tax</span>
              <span className="font-medium">$5.00</span>
            </div>
            <div className="border-t pt-3 mt-3">
              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span className="text-purple-600">$52.38</span>
              </div>
            </div>
          </div>

          <button className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors">
            Proceed to Checkout
          </button>

          <p className="text-sm text-gray-500 text-center mt-4">
            Free shipping on orders over $50
          </p>
        </div>
      </div>

      {/* Empty state (if needed) */}
      {views.length === 0 && (
        <div className="text-center py-16">
          <div className="text-5xl mb-4">🛒</div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">
            Your cart is empty
          </h2>
          <p className="text-gray-500">Add some courses to get started!</p>
        </div>
      )}
    </div>
  );
};
export default Cart;
