import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity } = useShop();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const shipping = 15;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <section className="bg-[#3f535c] py-20 bg-cover bg-center h-96">
        <div className="container mx-auto px-4 text-center pt-40">
          <h1 className="text-5xl font-poppins font-bold text-white mb-4">
            Shopping Cart
          </h1>
          <p className="text-gray-600">
            <Link to="/" className="text-orange text-1xl">
              Home
            </Link>{" "}
            / Cart
          </p>
        </div>
      </section>

      {/* Cart Table */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {cart.length > 0 ? (
            <>
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-6 py-4 text-left">Product</th>
                      <th className="px-6 py-4 text-left">Price</th>
                      <th className="px-6 py-4 text-left">Quantity</th>
                      <th className="px-6 py-4 text-left">Total</th>
                      <th className="px-6 py-4 text-left">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map((item) => (
                      <tr key={item.id} className="border-b">
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-4">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-16 h-16 rounded"
                            />
                            <span className="font-medium">{item.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">${item.price}</td>
                        <td className="px-6 py-4">
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) =>
                              updateQuantity(item.id, parseInt(e.target.value))
                            }
                            className="w-16 border rounded px-2 py-1"
                          />
                        </td>
                        <td className="px-6 py-4 font-bold">
                          ${item.price * item.quantity}
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <i className="fas fa-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-8 max-w-md ml-auto bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-2xl font-bold text-secondary mb-4">
                  Cart Total
                </h3>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="font-bold">${subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping:</span>
                    <span className="font-bold">${shipping}</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold text-orange border-t pt-2">
                    <span>Total:</span>
                    <span>${total}</span>
                  </div>
                </div>
                <Link
                  to="/checkout"
                  className="block w-full bg-orange text-white text-center px-6 py-3 rounded hover:bg-secondary transition-colors font-bold"
                >
                  Proceed to Checkout
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-20">
              <i className="fas fa-shopping-cart text-gray-300 text-9xl mb-6"></i>
              <h2 className="text-3xl font-bold text-secondary mb-4">
                Your Cart is Empty
              </h2>
              <Link
                to="/shop"
                className="inline-block bg-orange text-white px-8 py-3 rounded hover:bg-secondary transition-colors font-bold"
              >
                Start Shopping
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Cart;
